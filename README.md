# IndiePro Frontend

Next.js App Router site for IndiePro (exact UI rebuild).

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

App: `http://localhost:3000`

## Versions

See `../IMPLEMENTATION-PLANS.md`

- **V0 (current):** design system, Header/Footer, homepage hero shell, route stubs  
- **V1:** full marketing page UI match  
- **V2:** news + contact API  
- **V3:** player portal + intake form  

## Stack

- Next.js 16 + React 19 + Tailwind 4  
- Deploy target: Vercel  
- API: `NEXT_PUBLIC_API_URL` → Railway backend  
