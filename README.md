# SKYG AI Sales System

Modular Next.js App Router application for an AI Sales System connected to Supabase.

The system is designed to run standalone first and later connect with SKYG OS, SKYG Academy, SIRF, RenaSer, or future client systems.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase client
- Modular architecture
- Vercel-ready

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` from `.env.example`:

```bash
cp .env.example .env.local
```

3. Run the dev server:

```bash
npm run dev
```

4. Open `http://localhost:3000`.

## Supabase

Required public environment variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Do not hardcode service role keys. This frontend does not use `rls_auto_enable`.

## Architecture

- `/app` routes and pages
- `/components` shared UI
- `/lib/supabase` Supabase client
- `/modules` business modules
- `/services` data access and server actions
- `/types` database types
- `/integrations` future n8n, WhatsApp, Google Calendar, and SKYG OS connectors

## Business Rules

- AI is SDR, not closer.
- AI can prospect, qualify, educate, follow up, and attempt scheduling.
- Human approval is required for negotiation, quote, and closing.
- Use "Prospecto calificado" instead of "lead caliente".
- AI prospector must not contact prospects without admin approval.
- Knowledge comes from manual config first, then connected sources if enabled.
- Connected sources: landing, store, booking, academy, documents.
- Everything must be editable from frontend.
- The system must remain modular and reusable across clients.

## TODO

- n8n workflows
- WhatsApp Cloud API
- Google Calendar
- Security Hardening V1
- PDF quote generator
