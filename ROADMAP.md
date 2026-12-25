# Pace Studio AI roadmap

## Phase 1 — Web foundation
- [x] Responsive creative workspace shell
- [x] Image, video and audio modes
- [x] Prompt and generation settings UI
- [x] Model catalogue and provider-neutral job shape
- [x] Local project/job history
- [x] Netlify build and health-function foundation
- [ ] Verify first Netlify production deployment

## Phase 2 — Real generation
- [ ] Select first image provider and implement server adapter
- [ ] Add video provider adapter and asynchronous job polling
- [ ] Upload/reference image handling
- [ ] Secure media storage and project persistence
- [ ] Error handling, retries and cancellation

## Phase 3 — Accounts and commercial controls
- [ ] Supabase authentication and database schema
- [ ] User workspaces and asset library
- [ ] Credit ledger, cost estimates and usage limits
- [ ] Admin dashboard and provider health

## Phase 4 — Creative workflows
- [ ] Storyboard and multi-scene video builder
- [ ] Character/style reference consistency
- [ ] Voice, dubbing, subtitles and lip-sync adapters
- [ ] Upscaling and post-processing
- [ ] Workflow templates and shareable projects

## Current limitation
The initial UI does not fabricate generated media. Until a provider adapter and server-side credentials are configured, generation actions explain that the service is not yet connected.
