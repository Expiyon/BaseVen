// Contract addresses and ABIs for BaseVen protocol
import { Address } from "viem";

// Export contract addresses (set after deployment)
export const CONTRACTS = {
    EVENT_FACTORY: (process.env.NEXT_PUBLIC_EVENT_FACTORY_ADDRESS || "0x") as Address,
    CHECK_IN: (process.env.NEXT_PUBLIC_CHECK_IN_ADDRESS || "0x") as Address,
};

// TicketNFT ABI - key functions only
export const TICKET_NFT_ABI = [
    {
        inputs: [
            { name: "ticketType", type: "uint256" },
            { name: "amount", type: "uint256" },
        ],
        name: "purchaseTicket",
        outputs: [],
        stateMutability: "payable",
        type: "function",
    },
    {
        inputs: [
            { name: "to", type: "address" },
            { name: "ticketType", type: "uint256" },
            { name: "amount", type: "uint256" },
        ],
        name: "giftTicket",
        outputs: [],
        stateMutability: "nonpayable",
        type: "function",
    },
    {
        inputs: [{ name: "holder", type: "address" }],
        name: "hasTicket",
        outputs: [{ name: "", type: "bool" }],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [{ name: "holder", type: "address" }],
        name: "getTicketInfo",
        outputs: [
            { name: "standard", type: "uint256" },
            { name: "vip", type: "uint256" },
            { name: "community", type: "uint256" },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [],
        name: "getEventDetails",
        outputs: [
            { name: "name", type: "string" },
            { name: "date", type: "uint256" },
            { name: "eventVenue", type: "string" },
            { name: "max", type: "uint256" },
            { name: "sold", type: "uint256" },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [{ name: "ticketType", type: "uint256" }],
        name: "ticketPrices",
        outputs: [{ name: "", type: "uint256" }],
        stateMutability: "view",
        type: "function",
    },
] as const;

// EventFactory ABI - key functions only
export const EVENT_FACTORY_ABI = [
    {
        inputs: [
            { name: "_name", type: "string" },
            { name: "_date", type: "uint256" },
            { name: "_venue", type: "string" },
            { name: "_maxTickets", type: "uint256" },
            { name: "_standardPrice", type: "uint256" },
            { name: "_vipPrice", type: "uint256" },
            { name: "_baseUri", type: "string" },
        ],
        name: "createEvent",
        outputs: [{ name: "", type: "address" }],
        stateMutability: "nonpayable",
        type: "function",
    },
    {
        inputs: [],
        name: "getAllEvents",
        outputs: [{ name: "", type: "address[]" }],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [],
        name: "getUpcomingEvents",
        outputs: [{ name: "", type: "address[]" }],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [{ name: "organizer", type: "address" }],
        name: "getOrganizerEvents",
        outputs: [{ name: "", type: "address[]" }],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [{ name: "", type: "address" }],
        name: "eventInfo",
        outputs: [
            { name: "contractAddress", type: "address" },
            { name: "organizer", type: "address" },
            { name: "name", type: "string" },
            { name: "date", type: "uint256" },
            { name: "venue", type: "string" },
            { name: "maxTickets", type: "uint256" },
            { name: "createdAt", type: "uint256" },
        ],
        stateMutability: "view",
        type: "function",
    },
] as const;

// CheckIn ABI - key functions only
export const CHECK_IN_ABI = [
    {
        inputs: [
            { name: "_eventContract", type: "address" },
            { name: "_checkInStart", type: "uint256" },
            { name: "_checkInEnd", type: "uint256" },
            { name: "_poapUri", type: "string" },
        ],
        name: "registerEvent",
        outputs: [],
        stateMutability: "nonpayable",
        type: "function",
    },
    {
        inputs: [
            { name: "_eventContract", type: "address" },
            { name: "_attendee", type: "address" },
            { name: "_ticketType", type: "uint256" },
            { name: "_signature", type: "bytes" },
        ],
        name: "validateCheckIn",
        outputs: [],
        stateMutability: "nonpayable",
        type: "function",
    },
    {
        inputs: [
            { name: "_attendee", type: "address" },
            { name: "_eventContract", type: "address" },
        ],
        name: "getCheckInMessage",
        outputs: [{ name: "", type: "bytes32" }],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [
            { name: "_eventContract", type: "address" },
            { name: "_attendee", type: "address" },
        ],
        name: "isCheckedIn",
        outputs: [{ name: "", type: "bool" }],
        stateMutability: "view",
        type: "function",
    },
] as const;

// Ticket types
export const TICKET_TYPES = {
    STANDARD: 1,
    VIP: 2,
    COMMUNITY_GATED: 3,
} as const;
