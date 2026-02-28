# findings.md — Research, Discoveries & Constraints

**Created:** 2026-02-28
**Last Updated:** 2026-02-28

---

## Open Research Items (Phase 1 — Blueprint)

### VistaSocial API
- **Status:** Needs investigation
- **Questions:**
  - Does VistaSocial expose a public API for scheduling and publishing?
  - What auth method (OAuth, API key)?
  - Can we pull analytics data back from VistaSocial?
  - Rate limits?

### Supabase
- **Status:** Needs configuration
- **Questions:**
  - Which Supabase plan is required for Realtime + RLS + Storage?
  - Row-level security policies needed for multi-user team access
  - Realtime subscription limits for Kanban live updates

### Trend Scraping APIs
- **Status:** Needs investigation per platform
- **Reddit:** API access via OAuth. Rate limit: 60 requests/min (authenticated). Subreddit-level scraping for r/artificial, r/machinelearning, etc.
- **X/Twitter:** API v2 access tiers — Free tier is extremely limited. Basic ($100/mo) or Pro ($5,000/mo) may be needed for search endpoints.
- **YouTube Data API:** Free quota of 10,000 units/day. Search costs 100 units per call. May need to be strategic with polling frequency.
- **RSS Feeds:** No rate limits. Free. Good for AI news sources (MIT Tech Review, The Verge AI, etc.)

### Slack Integration
- **Status:** Needs workspace + webhook setup
- **Notes:** Incoming Webhooks are simplest for one-way notifications. Bot Token needed if we want richer interactions later.

### Claude API
- **Status:** Available (this session uses it)
- **Notes:** Need to design prompt templates for research generation and script writing. Token usage costs need monitoring.

### File Storage
- **Status:** Decision pending — Dropbox vs Google Drive
- **Notes:** Recommend starting with Google Drive (better API, tighter Google ecosystem). Dropbox is viable fallback.

---

## Constraints Identified

1. **X/Twitter API cost** — Free tier won't support trend scraping. Budget decision required.
2. **VistaSocial API availability** — Must verify before committing to it as the publishing layer. Fallback: direct platform APIs.
3. **YouTube API quotas** — 10k units/day limits polling frequency. May need caching layer.
4. **Video file sizes** — Raw footage can be 100MB–2GB+. External storage is mandatory, not optional.
5. **Multi-platform scheduling** — Each platform has different optimal posting times. The scheduling system must support per-platform time slots.

---

## Discoveries

*(Will be populated as research progresses)*
