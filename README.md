# BaseVen - Farcaster Mini-App for Event Ticketing

On-chain event ticketing protocol built on Base, native to Farcaster.

![BaseVen Banner](https://img.shields.io/badge/Built%20on-Base-0052FF?style=for-the-badge)
![Farcaster](https://img.shields.io/badge/Farcaster-Native-8B5CF6?style=for-the-badge)

## Features

- 🎫 **NFT Tickets** - ERC-1155 based tickets stored in your wallet
- ⚡ **Instant Verification** - QR code check-in with POAP minting
- 🔗 **Social Sharing** - Auto-cast when purchasing tickets
- 💰 **Referral Rewards** - Earn rewards for inviting friends
- 🔒 **Community Gating** - Exclusive tickets for channel followers

## Tech Stack

- **Blockchain**: Base L2
- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **Wallet**: Coinbase Smart Wallet (OnchainKit)
- **Farcaster**: Frame SDK v2
- **Social Data**: Neynar API

## Getting Started

### Prerequisites

- Node.js 18+
- Coinbase Developer API Key
- Neynar API Key (for social features)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/baseven.git
cd baseven

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
# Edit .env.local with your API keys

# Run development server
npm run dev
```

### Environment Variables

Create a `.env.local` file:

```env
# Coinbase OnchainKit (https://portal.cdp.coinbase.com/)
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_key_here

# Neynar API (https://neynar.com/)
NEXT_PUBLIC_NEYNAR_API_KEY=your_key_here

# Contract Addresses (after deployment)
NEXT_PUBLIC_EVENT_FACTORY_ADDRESS=0x...
NEXT_PUBLIC_CHECK_IN_ADDRESS=0x...
```

## Smart Contracts

Located in `/contracts`:

| Contract | Description |
|----------|-------------|
| `EventFactory.sol` | Deploys new event ticket contracts |
| `TicketNFT.sol` | ERC-1155 ticket minting and management |
| `CheckIn.sol` | Event check-in and POAP distribution |

### Deploying Contracts

```bash
# Install Hardhat (if not installed)
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox

# Deploy to Base Sepolia
npx hardhat run scripts/deploy.ts --network baseSepolia

# Deploy to Base mainnet
npx hardhat run scripts/deploy.ts --network base
```

## Project Structure

```
baseven/
├── contracts/          # Solidity smart contracts
├── src/
│   ├── app/            # Next.js app router pages
│   ├── components/     # React components
│   └── lib/            # Utilities and helpers
├── lib/                # Contract ABIs and configs
└── public/             # Static assets
```

## Farcaster Frame Integration

This app works as a Farcaster Mini-App (Frame v2). Frame meta tags are configured in `layout.tsx`:

```tsx
export const metadata = {
  other: {
    "fc:frame": "vNext",
    "fc:frame:button:1": "Explore Events",
    "fc:frame:button:2": "Create Event",
  },
};
```

## Roadmap

- [x] Phase 1: MVP Foundation
  - [x] Smart contracts
  - [x] Basic UI
  - [x] Wallet connection
- [ ] Phase 2: Social Features
  - [ ] Neynar API integration
  - [ ] Follow-to-buy mechanism
  - [ ] Auto-cast sharing
- [ ] Phase 3: Event Experience
  - [ ] QR check-in system
  - [ ] POAP distribution
  - [ ] Post-event airdrops

## Contributing

Contributions are welcome! Please open an issue or submit a PR.

## License

MIT License

---

Built with ❤️ for the Farcaster community
