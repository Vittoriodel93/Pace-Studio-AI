# Provider architecture

Pace Studio uses a provider-neutral job contract. The browser must never call model vendors with secret credentials.

## Planned request flow

1. The client submits a validated generation request to a Netlify Function.
2. The function authenticates the user and checks quotas/credits.
3. A server-side adapter translates the request into the selected vendor API.
4. The job manager stores the vendor job ID and normalized status.
5. The client polls or subscribes to status updates.
6. Completed assets are copied to controlled storage and attached to a project.

## Pace AI Engine — first gateway

The first server-side gateway is `netlify/functions/pace-ai.ts`. It currently supports text tasks (prompt improvement and a basic assistant request) through the OpenAI Chat Completions-compatible API. The browser calls only the Pace endpoint; vendor credentials remain on the server.

Configure these Netlify environment variables:

| Variable | Required | Purpose |
| --- | --- | --- |
| `PACE_AI_API_KEY` | Yes | Provider API key (or use `OPENAI_API_KEY`) |
| `PACE_AI_BASE_URL` | No | API base URL; defaults to `https://api.openai.com/v1` |
| `PACE_AI_MODEL` | No | Model ID; defaults to `gpt-4o-mini` |
| `PACE_AI_PROVIDER` | No | Display name for the selected provider |

This makes OpenAI the initial default, while allowing another OpenAI-compatible API endpoint to be selected without changing the frontend. The default model is an API model, not the user's ChatGPT subscription. API access and billing are separate from ChatGPT plans. A provider is not free just because its model is open-weight; hosting/inference may still cost money.

**Launch safety gate:** before exposing a paid provider to public users, add user authentication, per-user rate limits/quotas, usage metering, cost estimates and abuse protection. Do not publish a real API key in the repository or any `VITE_*` variable. The gateway currently limits input size and request duration but is not a complete public multi-user billing system.

## Initial provider candidates

- Fal.ai: broad image/video model catalogue and asynchronous jobs.
- Replicate: hosted open-model inference.
- OpenAI: image and audio capabilities where available to the account.
- Runway: video generation, subject to API access and commercial terms.
- Local inference: future connector for ComfyUI or self-hosted inference.

These are integration candidates, not active integrations. No provider is enabled until credentials, API terms, billing and adapter tests are configured.

## Security requirements

- Store API secrets only in Netlify environment variables or a dedicated secret manager.
- Never put secrets in VITE_* variables, committed files, browser storage or client bundles.
- Authenticate and authorize every job.
- Enforce per-user quotas, request-size limits, timeouts and idempotency.
- Validate uploads and use signed URLs for private assets.
- Keep provider-specific payloads behind adapters.

## Video publishing

YouTube publishing is a separate integration from video generation. Follow `docs/YOUTUBE_PUBLISHING.md` for OAuth, token storage, resumable uploads, metadata, explicit publication confirmation and operational requirements. A generated asset must exist in controlled storage before it can be sent to YouTube.
