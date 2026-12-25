# Provider architecture

Pace Studio uses a provider-neutral job contract. The browser must never call model vendors with secret credentials.

## Planned request flow

1. The client submits a validated generation request to a Netlify Function.
2. The function authenticates the user and checks quotas/credits.
3. A server-side adapter translates the request into the selected vendor API.
4. The job manager stores the vendor job ID and normalized status.
5. The client polls or subscribes to status updates.
6. Completed assets are copied to controlled storage and attached to a project.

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
