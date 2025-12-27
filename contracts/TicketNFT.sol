// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

/**
 * @title TicketNFT
 * @dev ERC-1155 based event ticketing contract
 * Token IDs: 1 = Standard, 2 = VIP, 3 = Community-Gated
 */
contract TicketNFT is ERC1155, Ownable {
    using Strings for uint256;

    // Ticket Types
    uint256 public constant STANDARD = 1;
    uint256 public constant VIP = 2;
    uint256 public constant COMMUNITY_GATED = 3;

    // Event Info
    string public eventName;
    uint256 public eventDate;
    string public venue;
    uint256 public maxTickets;
    uint256 public ticketsSold;
    
    // Pricing (in wei)
    mapping(uint256 => uint256) public ticketPrices;
    
    // Track minted tickets per address
    mapping(address => mapping(uint256 => uint256)) public ticketBalance;
    
    // Max tickets per type
    mapping(uint256 => uint256) public maxPerType;
    mapping(uint256 => uint256) public soldPerType;
    
    // Community gate settings
    address public communityGateVerifier;
    
    // Events
    event TicketPurchased(address indexed buyer, uint256 ticketType, uint256 amount);
    event TicketGifted(address indexed from, address indexed to, uint256 ticketType, uint256 amount);
    event TicketRefunded(address indexed holder, uint256 ticketType, uint256 amount);

    constructor(
        string memory _eventName,
        uint256 _eventDate,
        string memory _venue,
        uint256 _maxTickets,
        uint256 _standardPrice,
        uint256 _vipPrice,
        string memory _baseUri,
        address _owner
    ) ERC1155(_baseUri) Ownable(_owner) {
        eventName = _eventName;
        eventDate = _eventDate;
        venue = _venue;
        maxTickets = _maxTickets;
        
        ticketPrices[STANDARD] = _standardPrice;
        ticketPrices[VIP] = _vipPrice;
        ticketPrices[COMMUNITY_GATED] = _standardPrice; // Same as standard by default
        
        // Default distribution: 70% Standard, 20% VIP, 10% Community
        maxPerType[STANDARD] = (_maxTickets * 70) / 100;
        maxPerType[VIP] = (_maxTickets * 20) / 100;
        maxPerType[COMMUNITY_GATED] = (_maxTickets * 10) / 100;
    }

    /**
     * @dev Purchase tickets with ETH
     */
    function purchaseTicket(uint256 ticketType, uint256 amount) external payable {
        require(ticketType >= STANDARD && ticketType <= COMMUNITY_GATED, "Invalid ticket type");
        require(soldPerType[ticketType] + amount <= maxPerType[ticketType], "Sold out for this type");
        require(ticketsSold + amount <= maxTickets, "Event sold out");
        require(msg.value >= ticketPrices[ticketType] * amount, "Insufficient payment");
        
        // Community gated tickets require verification
        if (ticketType == COMMUNITY_GATED) {
            require(communityGateVerifier != address(0), "Community gate not configured");
            // Verification happens off-chain via signature
        }
        
        _mint(msg.sender, ticketType, amount, "");
        ticketBalance[msg.sender][ticketType] += amount;
        soldPerType[ticketType] += amount;
        ticketsSold += amount;
        
        emit TicketPurchased(msg.sender, ticketType, amount);
        
        // Refund excess payment
        uint256 excess = msg.value - (ticketPrices[ticketType] * amount);
        if (excess > 0) {
            payable(msg.sender).transfer(excess);
        }
    }

    /**
     * @dev Gift a ticket to another address
     */
    function giftTicket(address to, uint256 ticketType, uint256 amount) external {
        require(balanceOf(msg.sender, ticketType) >= amount, "Insufficient tickets");
        require(to != address(0), "Invalid recipient");
        
        safeTransferFrom(msg.sender, to, ticketType, amount, "");
        ticketBalance[msg.sender][ticketType] -= amount;
        ticketBalance[to][ticketType] += amount;
        
        emit TicketGifted(msg.sender, to, ticketType, amount);
    }

    /**
     * @dev Set community gate verifier address
     */
    function setCommunityGateVerifier(address _verifier) external onlyOwner {
        communityGateVerifier = _verifier;
    }

    /**
     * @dev Update ticket prices
     */
    function setTicketPrice(uint256 ticketType, uint256 price) external onlyOwner {
        require(ticketType >= STANDARD && ticketType <= COMMUNITY_GATED, "Invalid ticket type");
        ticketPrices[ticketType] = price;
    }

    /**
     * @dev Withdraw collected funds
     */
    function withdraw() external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No funds to withdraw");
        payable(owner()).transfer(balance);
    }

    /**
     * @dev Get ticket holder info
     */
    function getTicketInfo(address holder) external view returns (
        uint256 standard,
        uint256 vip,
        uint256 community
    ) {
        return (
            balanceOf(holder, STANDARD),
            balanceOf(holder, VIP),
            balanceOf(holder, COMMUNITY_GATED)
        );
    }

    /**
     * @dev Check if address owns any ticket
     */
    function hasTicket(address holder) external view returns (bool) {
        return balanceOf(holder, STANDARD) > 0 || 
               balanceOf(holder, VIP) > 0 || 
               balanceOf(holder, COMMUNITY_GATED) > 0;
    }

    /**
     * @dev Get event details
     */
    function getEventDetails() external view returns (
        string memory name,
        uint256 date,
        string memory eventVenue,
        uint256 max,
        uint256 sold
    ) {
        return (eventName, eventDate, venue, maxTickets, ticketsSold);
    }

    /**
     * @dev URI for token metadata
     */
    function uri(uint256 tokenId) public view override returns (string memory) {
        return string(abi.encodePacked(super.uri(tokenId), tokenId.toString(), ".json"));
    }
}
