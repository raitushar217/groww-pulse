# Groww Weekly Pulse

AI-powered weekly health report for the Groww app, built from public Play Store reviews.
**100% free** — uses Groq API (Llama 3). No credit card needed.

## Live demo
→ [your Vercel link here after deploying]

## Tech stack
- Next.js 14 (App Router)
- Tailwind CSS
- Groq API — Llama 3 (completely free)

---

## Run locally

**Step 1 — Get your free Groq API key**
1. Go to https://console.groq.com → Sign up free (no card needed)
2. Go to API Keys → Create Key → copy it

**Step 2 — Set up the project**
```bash
npm install
cp .env.example .env.local
# Open .env.local and replace "your_groq_key_here" with your actual key
```

**Step 3 — Start the app**
```bash
npm run dev
# Open http://localhost:3000
```

---

## Deploy to Vercel (free)

1. Push this repo to GitHub
2. Go to vercel.com → New Project → import your repo
3. Add environment variable:
   - Key: `GROQ_API_KEY`
   - Value: your Groq key
4. Click Deploy → get your live link in ~60 seconds

---

## Re-run for a new week

1. Run `groww_scraper.py` locally to fetch fresh reviews
2. Replace the data in `lib/reviews.js` with the new reviews
3. Push to GitHub — Vercel auto-deploys

---

## Theme legend

| Theme | What it covers |
|---|---|
| App Stability & Performance | Crashes, freezes, slow load, OTP/login failures |
| KYC & Onboarding | KYC delays, document rejections, new user confusion |
| Withdrawals & Payments | Stuck withdrawals, duplicate debits, SIP order failures |
| Statements & Reports | PDF download errors, capital gains, P&L report bugs |
| Overall Satisfaction | Positive reviews, feature praise, SIP love |

---

## Constraints met
- Max 5 themes ✅
- Note under 250 words ✅
- No PII in quotes ✅
- Public Play Store data only ✅
