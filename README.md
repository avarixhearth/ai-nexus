# Mantle AI Nexus

**The unified AI-powered platform for Mantle Network — combining mETH yield optimization, token launching, and AI agent deployment in one application.**

Built for the **Mantle Squad Bounty** — Topic 2: Design an AI Tool for Mantle.

---

## What is Mantle AI Nexus?

Mantle AI Nexus is a comprehensive AI tool that serves as the central hub for three core activities on Mantle:

1. **mETH Navigator** — AI-guided yield optimization for mETH/cmETH ecosystem
2. **Token Launchpad** — Launch tokens on Mantle with AI-generated tokenomics
3. **AI Agent Hub** — Create and deploy autonomous AI trading agents with their own tokens

All three modules share a unified AI assistant (Nexus AI) that can answer questions across all domains.

---

## Features

### mETH Navigator
- Real-time mETH and cmETH balance tracking from wallet
- AI Yield Optimizer — select your risk tolerance and get personalized strategy recommendations
- Interactive Yield Calculator — compare APY across strategies (Direct Staking, Pendle PT/YT, Aave, Loop Strategy)
- Powder Points tracker and COOK token estimator
- Beginner-friendly guides with accordion FAQ

### Token Launchpad
- 4-step Token Creation Wizard (Info → AI Tokenomics → Preview → Deploy)
- AI generates optimal tokenomics: supply, distribution, tax structure, vesting schedule
- Bonding curve pricing for fair token launches
- Trending tokens gallery with real-time stats
- Auto LP lock after graduation threshold

### AI Agent Hub
- 4-step Agent Creation Wizard (Identity → AI Profile → Config → Deploy)
- AI generates agent personality, trading strategy, risk management profile
- Multi-skill agents: DeFi Yield, DEX Trading, NFT Sniping, Governance, Arbitrage, Social Trading
- Agent marketplace with performance leaderboard
- Co-ownership through agent tokens — holders share profits
- Performance fee model: 7% creator / 3% protocol

### Unified AI Chat
- Single AI assistant covering all three modules
- Context-aware quick prompts organized by topic
- Markdown rendering for rich responses
- Powered by OpenAI GPT-4o-mini

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS (Emerald theme) |
| AI | OpenAI GPT-4o-mini |
| Blockchain | ethers.js v6 + Mantle RPC |
| Smart Contracts | Solidity ^0.8.20 + OpenZeppelin |
| Wallet | MetaMask (Mantle Mainnet) |

---

## Project Structure

```
mantle-ai-nexus/
├── app/
│   ├── layout.js              # Root layout with sidebar + header
│   ├── globals.css            # Emerald theme + glassmorphism
│   ├── page.js                # Dashboard / Hero
│   ├── meth/page.js           # mETH Navigator
│   ├── launchpad/page.js      # Token Launchpad
│   ├── agents/page.js         # AI Agent Hub
│   ├── chat/page.js           # Unified AI Chat
│   ├── components/
│   │   ├── WalletProvider.jsx # Wallet context (MetaMask)
│   │   ├── ToastProvider.jsx  # Toast notifications
│   │   ├── Sidebar.jsx        # Navigation sidebar
│   │   ├── Header.jsx         # Top header bar
│   │   ├── YieldCalculator.jsx
│   │   ├── TokenWizard.jsx
│   │   ├── AgentWizard.jsx
│   │   ├── AgentCard.jsx
│   │   └── ChatPanel.jsx
│   └── api/
│       ├── ai/
│       │   ├── chat/route.js       # Unified AI chat
│       │   ├── yield/route.js      # AI yield strategy
│       │   ├── tokenomics/route.js # AI tokenomics generator
│       │   └── agent/route.js      # AI agent profile
│       └── chain/
│           ├── balance/route.js    # Wallet balance
│           └── meth/route.js       # mETH/cmETH data
├── lib/
│   ├── openai.js              # OpenAI client
│   ├── mantle.js              # Mantle RPC helpers
│   ├── constants.js           # Prompts + data
│   └── store.js               # In-memory store
├── contracts/
│   ├── NexusLaunchpad.sol     # Token factory + bonding curve
│   └── AgentToken.sol         # Agent tokenization
└── README.md
```

---

## Smart Contracts

### NexusLaunchpad.sol
- **Token Factory**: Deploy ERC-20 tokens via `createToken(name, symbol, supply)`
- **Bonding Curve**: Price increases with supply — `price = coefficient × supply`
- **Buy/Sell**: Trade tokens through the curve with automatic pricing
- **Graduation**: Once a token reaches the MNT threshold, it graduates and LP is locked
- **Protocol Fee**: 1% on all trades

### AgentToken.sol
- **Agent Factory**: Deploy AI agents with their own ERC-20 tokens
- **Performance Tracking**: On-chain trade recording with PnL metrics
- **Fee Distribution**: 10% performance fee on profits (7% creator, 3% protocol)
- **Co-ownership**: Token holders share in agent profits
- **Leaderboard Data**: Win rate, ROI, and trade history on-chain

---

## Getting Started

### Prerequisites
- Node.js 18+
- MetaMask wallet
- MNT tokens on Mantle Mainnet

### Installation

```bash
cd mantle-ai-nexus
npm install
```

### Environment Setup

Create `.env.local`:
```
OPENAI_API_KEY=your_openai_api_key
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## How It Works

### AI Integration
All AI features use OpenAI's GPT-4o-mini model with a specialized system prompt that has deep knowledge of:
- Mantle Network architecture and ecosystem
- mETH/cmETH liquid staking mechanisms
- Powder Points and COOK token economics
- DeFi yield strategies (Pendle, Aave, Loop)
- Token launch best practices
- AI agent trading strategies

### Blockchain Integration
- **Mantle RPC** (`https://rpc.mantle.xyz`) for on-chain data
- **Routescan API** for transaction and token data
- **ethers.js v6** for wallet interactions and contract calls
- **MetaMask** for wallet connection with auto chain switching to Mantle (Chain ID: 5000)

---

## Mantle Network

- **Chain ID**: 5000 (0x1388)
- **RPC**: https://rpc.mantle.xyz
- **Explorer**: https://mantlescan.xyz
- **Native Token**: MNT

---

## Why Mantle AI Nexus?

1. **All-in-One**: Three powerful AI tools unified in a single platform — no need to switch between apps
2. **AI-Native**: Every feature is enhanced by AI — from yield recommendations to tokenomics generation to agent personality creation
3. **Mantle-Specific**: Deep integration with Mantle's unique ecosystem (mETH, cmETH, Powder Points, COOK)
4. **Fair Launch**: Bonding curve ensures fair token distribution without pre-sales
5. **Agent Economy**: First platform to combine AI agents with tokenized co-ownership on Mantle

---

## License

MIT
