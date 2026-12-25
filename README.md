# Pace Studio AI

**Creative AI workspace for image, video, audio and cinematic production.**

Pace Studio AI is an independent Pace product inspired by the multi-model creative-workspace approach: one interface, multiple generation engines, reusable projects, queued jobs and a media library.

## Current release: foundation
- Responsive dark creative-studio interface.
- Image, video and audio workspaces.
- Prompt composer, aspect ratio, quality and duration controls.
- Model catalogue with capability/provider labels.
- Local project and job history (browser storage).
- Provider-neutral API contract and Netlify Functions proxy foundation.
- Honest demo state: generation is not simulated; connect a provider to execute real jobs.

## Stack
- React 18, TypeScript, Vite.
- Netlify hosting and Functions.
- Optional Supabase for authentication, database and storage.
- Provider adapters are server-side only. Never expose API keys in VITE_* variables.

## Run locally
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy .env.example to .env. Configure provider secrets in Netlify site environment variables, not in client-side code. See docs/PROVIDERS.md.

## Deployment
Build command: npm run build; publish directory: dist; Functions directory: netlify/functions.

## Roadmap
See ROADMAP.md. Authentication, durable cloud projects, provider billing/credits and real generation adapters require external service credentials and deployment configuration.