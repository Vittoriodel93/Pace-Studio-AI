# Provider architecture

Pace Studio AI uses one responsive web interface and a server-side inference gateway. Phones, tablets and PCs all use the same hosted model; no model download, Ollama installation or local GPU is required.

## Pace AI Engine — hosted text model

The default model is **OpenAI GPT-OSS 20B**, hosted by **Groq**:

- Model ID: `openai/gpt-oss-20b`
- Endpoint: `https://api.groq.com/openai/v1`
- Server function: `netlify/functions/pace-ai.ts`
- Browser calls only the Pace endpoint. The provider key stays in Netlify.
- The model is used for text assistance and prompt improvement. It does not itself generate image, video or audio files.

Configure this Netlify environment variable:

| Variable | Required | Purpose |
| --- | --- | --- |
| `GROQ_API_KEY` | Yes | Secret key created in the Groq console |
| `PACE_AI_BASE_URL` | No | Override endpoint; defaults to Groq OpenAI-compatible endpoint |
| `PACE_AI_MODEL` | No | Override model; defaults to `openai/gpt-oss-20b` |
| `PACE_AI_PROVIDER` | No | Display name; defaults to Groq · GPT-OSS 20B |
| `PACE_AI_API_KEY` | No | Optional generic-key fallback for compatible providers |

Create the key in the [Groq Console](https://console.groq.com/keys), then add it to Netlify Site configuration → Environment variables as `GROQ_API_KEY`. Never put it in GitHub source, frontend code, `VITE_*` variables or browser storage. Redeploy the site after setting it.

## Free-tier limits and public access

Groq's free tier is subject to model-specific limits. Its published base limits for GPT-OSS 20B are 10 requests/minute, 100 requests/day and 8,000 tokens/minute; limits apply to the organization, so all Pace Studio users share the same pool. The exact limits shown in the Groq account dashboard take precedence.

This is a free hosted inference allowance, not unlimited hosting and not an OpenAI API subscription. Groq is a third-party inference provider. If the free quota is exhausted, requests may be rejected until the quota resets or a paid plan is enabled.

**Before opening the endpoint to the public**, implement Supabase authentication, per-user rate limits, abuse protection and usage monitoring. The current gateway validates requests and keeps secrets server-side, but does not yet enforce per-user quotas. Do not treat the shared provider quota as a safe public-user quota.

## What this model does and does not do

- Text assistant and prompt improvement: supported by this gateway once the Groq key is configured.
- Image/video/audio generation: not enabled by this text model. Those require separate media-generation adapters and services.
- Mobile/tablet support: inference runs in the cloud; the device only sends text to the Pace endpoint.
- No local model installation or device GPU required.

## Security requirements

- Store API secrets only in Netlify environment variables or a dedicated secret manager.
- Never put secrets in VITE_* variables, committed files, browser storage or client bundles.
- Authenticate and authorize every job.
- Enforce per-user quotas, request-size limits, timeouts and idempotency.
- Validate uploads and use signed URLs for private assets.
- Keep provider-specific payloads behind adapters.

## Video publishing

YouTube publishing is separate from video generation. Follow `docs/YOUTUBE_PUBLISHING.md` for OAuth, token storage, resumable uploads, metadata, explicit publication confirmation and operational requirements. A generated asset must exist in controlled storage before it can be sent to YouTube.
