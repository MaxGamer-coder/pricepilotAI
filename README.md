# PricePilot AI — Vaal Web Studios

[![Available on Agensi](https://img.shields.io/badge/Agensi-Available%20Now-16a34a)](https://agensi.io/skills/pricepilot-ai)

**Search smarter. Spend less.**

PricePilot AI helps shoppers research candidate prices across online retailers, filter mismatched products and compare offers within a budget.

## Commercial AI agent skill

PricePilot AI launched on Agensi on 7 December 2026, for a one-time purchase of $4.99. The separately packaged skill uses supported Agensi shopping tools; buyers pay tool usage separately from the purchase price.

[Get PricePilot AI on Agensi](https://agensi.io/skills/pricepilot-ai)

## Public developer edition

This repository contains the standalone source, not the paid marketplace skill. The web app and Python runner require separate provider credentials for fresh searches. Offline tests require no API key.

Development release; original repository preserved separately. Standalone web search uses SerpApi Google Shopping, not Agensi. The Agensi skill is separately packaged and uses the buyer's agent's approved tools.
New: see LOCAL-TEST.md for the Python runner, recorded live fixture and direct Serper mode.
## Setup (Windows PowerShell)
Install Node.js, then from this folder:
    npm install
    Copy-Item apps/web-next/.env.example apps/web-next/.env.local
Edit apps/web-next/.env.local and supply your own authorised SERPAPI_KEY. Check quota and costs before searching.
    npm run web:dev
Open localhost:3000/dashboard. No demo prices are returned without a provider key.
## Tests
    node --test tests/shopping.test.mjs
Six offline tests passed; provider calls mocked. No live paid requests performed. Link may point to Google Shopping, not necessarily merchant. Condition, stock and checkout fees are unknown unless provider supplies them; currency is market-based and must be verified at checkout. Candidate matching is conservative and does not certify exact product identity. Local browser history supports manual snapshots only. No scheduled tracking, authenticated public deployment or production rate limiting. Mobile screen and Supabase prototype retained but not integrated or tested. Do not expose the paid provider endpoint publicly until authentication and quota controls are added.
## Changelog
- Removed random product endpoint; added documented live shopping adapter with timeout and error reporting.
- Added search, markets, item budget and match filtering, source links and local snapshots.
- Added deterministic candidate exclusion and duplicate handling.
- No keys included.
