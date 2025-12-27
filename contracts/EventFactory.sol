// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./TicketNFT.sol";

/**
 * @title EventFactory
 * @dev Factory contract for deploying event ticket contracts
 */
contract EventFactory {
    // Protocol fee (basis points, e.g., 250 = 2.5%)
    uint256 public protocolFeeBps = 250;
    address public protocolFeeRecipient;
    address public owner;
    
    // All deployed events
    address[] public events;
    mapping(address => bool) public isEvent;
    mapping(address => address[]) public organizerEvents;
    
    // Event metadata
    struct EventInfo {
        address contractAddress;
        address organizer;
        string name;
        uint256 date;
        string venue;
        uint256 maxTickets;
        uint256 createdAt;
    }
    mapping(address => EventInfo) public eventInfo;
    
    // Events
    event EventCreated(
        address indexed eventContract,
        address indexed organizer,
        string name,
        uint256 date,
        uint256 maxTickets
    );
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor(address _feeRecipient) {
        owner = msg.sender;
        protocolFeeRecipient = _feeRecipient;
    }

    /**
     * @dev Create a new event with ticket contract
     */
    function createEvent(
        string memory _name,
        uint256 _date,
        string memory _venue,
        uint256 _maxTickets,
        uint256 _standardPrice,
        uint256 _vipPrice,
        string memory _baseUri
    ) external returns (address) {
        require(_date > block.timestamp, "Event date must be in future");
        require(_maxTickets > 0, "Must have at least 1 ticket");
        
        TicketNFT ticketContract = new TicketNFT(
            _name,
            _date,
            _venue,
            _maxTickets,
            _standardPrice,
            _vipPrice,
            _baseUri,
            msg.sender
        );
        
        address eventAddress = address(ticketContract);
        events.push(eventAddress);
        isEvent[eventAddress] = true;
        organizerEvents[msg.sender].push(eventAddress);
        
        eventInfo[eventAddress] = EventInfo({
            contractAddress: eventAddress,
            organizer: msg.sender,
            name: _name,
            date: _date,
            venue: _venue,
            maxTickets: _maxTickets,
            createdAt: block.timestamp
        });
        
        emit EventCreated(eventAddress, msg.sender, _name, _date, _maxTickets);
        
        return eventAddress;
    }

    /**
     * @dev Get all events
     */
    function getAllEvents() external view returns (address[] memory) {
        return events;
    }

    /**
     * @dev Get events by organizer
     */
    function getOrganizerEvents(address organizer) external view returns (address[] memory) {
        return organizerEvents[organizer];
    }

    /**
     * @dev Get total number of events
     */
    function getEventCount() external view returns (uint256) {
        return events.length;
    }

    /**
     * @dev Get upcoming events (not past)
     */
    function getUpcomingEvents() external view returns (address[] memory) {
        uint256 count = 0;
        for (uint256 i = 0; i < events.length; i++) {
            if (eventInfo[events[i]].date > block.timestamp) {
                count++;
            }
        }
        
        address[] memory upcoming = new address[](count);
        uint256 index = 0;
        for (uint256 i = 0; i < events.length; i++) {
            if (eventInfo[events[i]].date > block.timestamp) {
                upcoming[index] = events[i];
                index++;
            }
        }
        
        return upcoming;
    }

    /**
     * @dev Update protocol fee
     */
    function setProtocolFee(uint256 _feeBps) external onlyOwner {
        require(_feeBps <= 1000, "Fee too high"); // Max 10%
        protocolFeeBps = _feeBps;
    }

    /**
     * @dev Update fee recipient
     */
    function setFeeRecipient(address _recipient) external onlyOwner {
        require(_recipient != address(0), "Invalid address");
        protocolFeeRecipient = _recipient;
    }

    /**
     * @dev Transfer ownership
     */
    function transferOwnership(address newOwner) external onlyOwner {
        require(newOwner != address(0), "Invalid address");
        owner = newOwner;
    }
}
