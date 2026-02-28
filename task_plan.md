# task_plan.md — BLAST Content Engine

**Created:** 2026-02-28
**Status:** Phase 1 (Blueprint) — Awaiting Approval

---

## Phase 1: B — Blueprint (Vision & Logic)

### Goals
- Define North Star, integrations, data schema, and behavioral rules
- Research existing tools, APIs, and patterns for each integration
- Confirm technology stack and architecture

### Checklist
- [x] Discovery Questions answered (all 5)
- [x] Data Schema defined in `gemini.md`
- [x] Behavioral Rules codified in `gemini.md`
- [x] Integration Map documented
- [x] Technology Stack proposed
- [ ] **Research Phase** — Investigate APIs, rate limits, auth flows for each integration
  - [ ] Supabase project setup requirements
  - [ ] VistaSocial API capabilities and limitations
  - [ ] Slack Webhook/Bot setup
  - [ ] Reddit API access and rate limits
  - [ ] X/Twitter API v2 access tiers and costs
  - [ ] YouTube Data API quotas
  - [ ] Dropbox/Google Drive API for file references
  - [ ] Claude API scripting patterns and token management
- [ ] Blueprint approved by Kyle

---

## Phase 1.5: Dashboard Design (UI Prototype)

### Goals
- Build a functional Next.js dashboard with mock data
- Visualize all core screens before committing to integrations
- Get Kyle's approval on UX/layout before wiring real APIs

### Checklist
- [ ] Next.js project initialized with Tailwind + shadcn/ui
- [ ] App layout (sidebar navigation, responsive shell)
- [ ] **Dashboard / Home** — Overview stats, recent activity, quick actions
- [ ] **Topic Discovery** — Two tabs: Trending (scraped) + My Ideas (manual entry)
- [ ] **Kanban Board** — 7-column drag-and-drop workflow board
- [ ] **Script Viewer/Editor** — View generated scripts, approve/reject
- [ ] **Media / Assets** — Upload interface, file list, status indicators
- [ ] **Publishing / Schedule** — Calendar view, time slot picker, platform toggles
- [ ] **Analytics** — Charts, performance metrics, topic attribution
- [ ] **Settings** — Team management, retention policy, posting schedule, integrations
- [ ] Kyle reviews and approves dashboard design

---

## Phase 2: L — Link (Connectivity)

### Goals
- Verify all API credentials and connections
- Build minimal handshake scripts in `tools/` for each integration

### Checklist
- [ ] `.env` file created with all required keys
- [ ] Supabase project created, schema migrated
- [ ] Supabase connection verified (read/write test)
- [ ] Claude API connection verified (test prompt)
- [ ] VistaSocial API connection verified (auth + test call)
- [ ] Slack Webhook verified (test message)
- [ ] Trend source APIs verified (Reddit, X, YouTube, RSS)
- [ ] File storage connection verified (Dropbox or Google Drive)
- [ ] All handshake scripts passing in `tools/`

---

## Phase 3: A — Architect (3-Layer Build)

### Goals
- Build the full application across all three layers
- Architecture SOPs written before each tool is coded

### Layer 1: Architecture SOPs (write these first)
- [ ] `architecture/trend-scraping.md` — How topic discovery works
- [ ] `architecture/research-engine.md` — How deep research is generated
- [ ] `architecture/script-generation.md` — How scripts are produced (LLM + frameworks + voice)
- [ ] `architecture/kanban-workflow.md` — Stage transitions, rules, and guards
- [ ] `architecture/media-management.md` — Upload, storage, and reference flows
- [ ] `architecture/publishing-pipeline.md` — VistaSocial integration and scheduling
- [ ] `architecture/slack-notifications.md` — Trigger events and message formats
- [ ] `architecture/analytics-pipeline.md` — Data collection and dashboard logic
- [ ] `architecture/retention-policy.md` — Auto-cleanup rules and execution
- [ ] `architecture/auth-and-roles.md` — User roles, permissions, RLS policies

### Layer 3: Tools (Python scripts — deterministic execution)
- [ ] `tools/scrape_reddit.py`
- [ ] `tools/scrape_x.py`
- [ ] `tools/scrape_youtube.py`
- [ ] `tools/scrape_rss.py`
- [ ] `tools/aggregate_trends.py`
- [ ] `tools/generate_research.py`
- [ ] `tools/generate_script.py`
- [ ] `tools/voice_alignment_check.py`
- [ ] `tools/publish_to_vistasocial.py`
- [ ] `tools/send_slack_notification.py`
- [ ] `tools/fetch_analytics.py`
- [ ] `tools/run_retention_cleanup.py`
- [ ] `tools/upload_media.py`

### Frontend Application
- [ ] Next.js project initialized
- [ ] Supabase client configured
- [ ] Auth flow (login, roles)
- [ ] Kanban board (drag-and-drop, real-time updates)
- [ ] Topic Discovery page (scraped + manual entry)
- [ ] Script Editor/Viewer
- [ ] Media Upload interface
- [ ] Publishing scheduler (calendar + time picker)
- [ ] Analytics dashboard
- [ ] Settings page (retention, posting schedule, team management)

---

## Phase 4: S — Stylize (Refinement & UI)

### Goals
- Polish UI/UX for production readiness
- Format all outputs (Slack blocks, script previews)
- User feedback round

### Checklist
- [ ] Kanban board polished (animations, status indicators)
- [ ] Slack message formatting (rich blocks)
- [ ] Script preview/export formatting
- [ ] Analytics dashboard visualizations (charts, filters)
- [ ] Responsive design verified
- [ ] User feedback collected and addressed

---

## Phase 5: T — Trigger (Deployment)

### Goals
- Deploy to production
- Set up automation triggers
- Finalize documentation

### Checklist
- [ ] Frontend deployed to Vercel
- [ ] Supabase production environment configured
- [ ] Cron jobs set up (trend scraping, analytics pulls, retention cleanup)
- [ ] Webhooks configured (Slack, VistaSocial callbacks)
- [ ] Environment variables secured in production
- [ ] Maintenance Log finalized in `gemini.md`
- [ ] Team onboarding/walkthrough completed
