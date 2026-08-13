# Sataro Ecosystem — Base44 Setup

## Overview
The repo arrived with only README/LICENSE/.gitignore — no source. A Vite + React + TypeScript + Tailwind starter was scaffolded based on the README description (portfolio landing page for the Sataro AI app suite: HabitBot, Prompt Perfecter, Sataro Search, with Reviews and FAQ sections).

## Running
```
docker compose -f docker-compose.base44.yml up -d
```
- Web service: `node:22` base image, source bind-mounted at `/app`, runs `npm install && npm run dev` (Vite dev server with HMR).
- Port 3000 → container 5173.
- Vite configured with `host: true` and `allowedHosts: true` so the preview's external hostname works.

## Verification
- `curl -sf http://localhost:3000/` returns the live HTML with Vite HMR client.
- `curl -sf -H "Host: 3000-$BASE44_PUBLIC_HOST_SUFFIX" http://localhost:3000/` returns the same (external host accepted).

## Secrets
None required. The README mentions Stripe integration but no Stripe code exists yet; when payment features are added, a Stripe secret key will be needed.
