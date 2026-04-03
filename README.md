# Federal RFP Radar

AI-scored federal government contract opportunities, delivered daily to small contractors.

**GitHub:** https://github.com/ParikhHoldings/federal-rfp-radar

## Stack
- Next.js 14 + TypeScript + Tailwind CSS
- Clerk · Stripe · Resend · Railway (PostgreSQL)
- SAM.gov API (opportunity data) · OpenAI (scoring)

## Pricing
- $49/mo Starter · $99/mo Pro · $249/mo Team
- 14-day free trial

## Setup
```bash
git clone https://github.com/ParikhHoldings/federal-rfp-radar.git
cd federal-rfp-radar && git checkout staging
npm install
cp .env.local.example .env.local
npm run dev
```

See `PHASE1-COMPLETE.md` for full status.
