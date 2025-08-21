# AgentFlow

AI-powered notes-to-blog and micro-monetization hub with USDC transactions and Farcaster integration.

## Features

- 🤖 **AI Content Generation**: Transform notes into blog drafts or summaries
- 💰 **USDC Micro-transactions**: Monetize content with X402 payments
- 🌐 **Farcaster Integration**: Share content directly to decentralized social
- 📝 **Note Organization**: Clean interface for managing thoughts and ideas
- 🎨 **Modern UI**: Dark theme with responsive design

## Tech Stack

- React + Vite
- Tailwind CSS
- Wagmi + RainbowKit (Web3)
- OpenAI/OpenRouter (AI)
- X402 (Payments)

## Getting Started

1. Clone the repository
2. Copy `.env.example` to `.env` and add your API keys
3. Install dependencies: `npm install`
4. Start development server: `npm run dev`

## Docker Deployment

Build and run with Docker:

```bash
docker build -t agentflow .
docker run -p 3000:3000 agentflow
```

## Environment Variables

- `VITE_OPENAI_API_KEY`: OpenAI/OpenRouter API key
- `VITE_NEYNAR_API_KEY`: Farcaster API key (optional)
- `VITE_SUPABASE_URL`: Supabase URL (future feature)
- `VITE_SUPABASE_ANON_KEY`: Supabase anon key (future feature)

## License

MIT