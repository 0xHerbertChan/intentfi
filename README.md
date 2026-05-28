# IntentFi ⚡

> Control your on-chain assets with natural language — powered by AI on Mantle Network.

## What is IntentFi?

IntentFi is an AI-powered wallet agent that lets users interact with DeFi on Mantle through plain English commands. No more complex interfaces, no manual protocol navigation — just say what you want and the AI executes it.

**Examples:**
- `"Check my MNT balance"`
- `"Send 1 MNT to 0x1234..."`
- `"Swap 10 USDT to MNT"`

## How It Works

```
User Input (natural language)
        ↓
  AI Intent Parser (LLaMA 3.1 via Groq)
        ↓
  Execution Planner
        ↓
  Mantle On-Chain Execution
        ↓
  Real-time UI Feedback
```

## Tech Stack

- **Frontend**: React + TypeScript + Vite + RainbowKit
- **Backend**: Node.js + Express
- **AI**: LLaMA 3.1 8B via Groq API
- **Blockchain**: Mantle Sepolia (testnet) / Mantle Mainnet
- **Web3**: viem + wagmi

## Getting Started

### Prerequisites
- Node.js >= 20
- pnpm
- MetaMask with Mantle Sepolia network

### Setup

```bash
# Clone the repo
git clone https://github.com/0xHerbertChan/intentfi
cd intentfi

# Install dependencies
pnpm install

# Configure backend
cp packages/backend/.env.example packages/backend/.env
# Add your GROQ_API_KEY to .env

# Start development
pnpm dev
```

Frontend: `http://localhost:5173`
Backend: `http://localhost:3001`

### Mantle Sepolia Network Config

| Field | Value |
|-------|-------|
| Network Name | Mantle Sepolia Testnet |
| RPC URL | https://rpc.sepolia.mantle.xyz |
| Chain ID | 5003 |
| Symbol | MNT |
| Explorer | https://explorer.sepolia.mantle.xyz |

## Architecture

```
intentfi/
├── packages/
│   ├── frontend/          # React + TypeScript UI
│   │   └── src/
│   │       ├── components/
│   │       │   ├── IntentInput.tsx   # Natural language input
│   │       │   └── ActivityFeed.tsx  # Transaction history
│   │       ├── config/
│   │       │   ├── chains.ts         # Mantle chain config
│   │       │   └── wagmi.ts          # Wallet config
│   │       └── App.tsx
│   └── backend/           # Node.js API
│       └── src/
│           ├── index.js    # Express server
│           ├── intent.js   # AI intent parsing
│           └── executor.js # On-chain execution
```

## Supported Actions

| Intent | Example | Status |
|--------|---------|--------|
| Balance | "Check my MNT balance" | ✅ |
| Transfer | "Send 1 MNT to 0x..." | 🚧 |
| Swap | "Swap 10 USDT to MNT" | 🚧 |
| Stake | "Stake my MNT" | 🚧 |

## Why Mantle?

Mantle's low gas fees make frequent AI agent interactions economically viable. Every natural language command triggers on-chain actions — this only works at scale on a low-fee network like Mantle.

## Builder

10+ years frontend engineering · React / Node.js · Ex crypto exchange developer · Bitget Wallet SDK contributor
