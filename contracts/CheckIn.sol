// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./TicketNFT.sol";
import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";
import "@openzeppelin/contracts/utils/cryptography/MessageHashUtils.sol";
import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";

/**
 * @title CheckIn
 * @dev Handles event check-in verification and POAP minting
 */
contract CheckIn is ERC1155 {
    using ECDSA for bytes32;
    using MessageHashUtils for bytes32;

    // POAP token ID (single type for attendance proof)
    uint256 public constant POAP_TOKEN_ID = 1;
    
    // Mapping: event contract => check-in data
    mapping(address => EventCheckIn) public eventCheckIns;
    
    // Mapping: event => attendee => checked in
    mapping(address => mapping(address => bool)) public hasCheckedIn;
    
    // Mapping: event => attendee => check-in time
    mapping(address => mapping(address => uint256)) public checkInTime;
    
    struct EventCheckIn {
        address eventContract;
        address organizer;
        uint256 checkInStart;
        uint256 checkInEnd;
        uint256 totalCheckIns;
        bool active;
        string poapUri;
    }
    
    // Events
    event CheckInRegistered(address indexed eventContract, address indexed organizer);
    event AttendeeCheckedIn(address indexed eventContract, address indexed attendee, uint256 timestamp);
    event POAPMinted(address indexed attendee, address indexed eventContract);

    constructor(string memory _baseUri) ERC1155(_baseUri) {}

    /**
     * @dev Register an event for check-in
     */
    function registerEvent(
        address _eventContract,
        uint256 _checkInStart,
        uint256 _checkInEnd,
        string memory _poapUri
    ) external {
        TicketNFT ticketContract = TicketNFT(_eventContract);
        require(ticketContract.owner() == msg.sender, "Not event owner");
        require(_checkInEnd > _checkInStart, "Invalid time range");
        require(!eventCheckIns[_eventContract].active, "Already registered");
        
        eventCheckIns[_eventContract] = EventCheckIn({
            eventContract: _eventContract,
            organizer: msg.sender,
            checkInStart: _checkInStart,
            checkInEnd: _checkInEnd,
            totalCheckIns: 0,
            active: true,
            poapUri: _poapUri
        });
        
        emit CheckInRegistered(_eventContract, msg.sender);
    }

    /**
     * @dev Validate check-in with signature (called by organizer's scanner)
     * @param _eventContract The event contract address
     * @param _attendee The attendee's address
     * @param _ticketType The ticket type (1, 2, or 3)
     * @param _signature Signature from attendee's wallet
     */
    function validateCheckIn(
        address _eventContract,
        address _attendee,
        uint256 _ticketType,
        bytes memory _signature
    ) external {
        EventCheckIn storage checkIn = eventCheckIns[_eventContract];
        
        require(checkIn.active, "Event not registered");
        require(block.timestamp >= checkIn.checkInStart, "Check-in not started");
        require(block.timestamp <= checkIn.checkInEnd, "Check-in ended");
        require(!hasCheckedIn[_eventContract][_attendee], "Already checked in");
        
        // Verify attendee owns a ticket
        TicketNFT ticketContract = TicketNFT(_eventContract);
        require(ticketContract.balanceOf(_attendee, _ticketType) > 0, "No ticket found");
        
        // Verify signature (attendee signed their address + event + timestamp window)
        bytes32 messageHash = keccak256(abi.encodePacked(
            _attendee,
            _eventContract,
            checkIn.checkInStart
        ));
        bytes32 ethSignedHash = messageHash.toEthSignedMessageHash();
        address signer = ethSignedHash.recover(_signature);
        require(signer == _attendee, "Invalid signature");
        
        // Mark as checked in
        hasCheckedIn[_eventContract][_attendee] = true;
        checkInTime[_eventContract][_attendee] = block.timestamp;
        checkIn.totalCheckIns++;
        
        emit AttendeeCheckedIn(_eventContract, _attendee, block.timestamp);
        
        // Mint POAP
        _mintPOAP(_attendee, _eventContract);
    }

    /**
     * @dev Mint POAP to attendee (internal)
     */
    function _mintPOAP(address _attendee, address _eventContract) internal {
        // Encode event address into token ID for uniqueness
        uint256 tokenId = uint256(uint160(_eventContract));
        _mint(_attendee, tokenId, 1, "");
        
        emit POAPMinted(_attendee, _eventContract);
    }

    /**
     * @dev Check if attendee has checked in
     */
    function isCheckedIn(address _eventContract, address _attendee) external view returns (bool) {
        return hasCheckedIn[_eventContract][_attendee];
    }

    /**
     * @dev Get check-in stats for an event
     */
    function getCheckInStats(address _eventContract) external view returns (
        uint256 totalCheckIns,
        uint256 checkInStart,
        uint256 checkInEnd,
        bool active
    ) {
        EventCheckIn storage checkIn = eventCheckIns[_eventContract];
        return (
            checkIn.totalCheckIns,
            checkIn.checkInStart,
            checkIn.checkInEnd,
            checkIn.active
        );
    }

    /**
     * @dev Generate check-in message for attendee to sign (view function for frontend)
     */
    function getCheckInMessage(
        address _attendee,
        address _eventContract
    ) external view returns (bytes32) {
        EventCheckIn storage checkIn = eventCheckIns[_eventContract];
        return keccak256(abi.encodePacked(
            _attendee,
            _eventContract,
            checkIn.checkInStart
        ));
    }

    /**
     * @dev Update POAP URI for an event
     */
    function updatePoapUri(address _eventContract, string memory _newUri) external {
        EventCheckIn storage checkIn = eventCheckIns[_eventContract];
        require(checkIn.organizer == msg.sender, "Not organizer");
        checkIn.poapUri = _newUri;
    }

    /**
     * @dev Deactivate check-in for an event
     */
    function deactivateCheckIn(address _eventContract) external {
        EventCheckIn storage checkIn = eventCheckIns[_eventContract];
        require(checkIn.organizer == msg.sender, "Not organizer");
        checkIn.active = false;
    }

    /**
     * @dev Get POAP URI for an event
     */
    function uri(uint256 tokenId) public view override returns (string memory) {
        address eventContract = address(uint160(tokenId));
        return eventCheckIns[eventContract].poapUri;
    }
}
