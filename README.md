# Correia Solutions — ROK-style Pre-approval Starter

This is a deployable scaffold (development-ready) for a pre-approval lending funnel.
**Important**: This scaffold uses mocked vendor integrations and is NOT production-ready
until you wire real vendor keys (Plaid, credit bureaus, ACH) and complete required legal/compliance steps.

## Quick start (local)
1. Install Node 18+ and npm.
2. Copy `.env.example` to `.env` and edit values.
3. Run `npm install`
4. Run `npm run dev`
5. Open http://localhost:3000

To run with Docker (requires Docker Engine):
1. `docker-compose up --build`
2. Open http://localhost:3000

See `schema.sql` for database schema.
