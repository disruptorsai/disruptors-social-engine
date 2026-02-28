# gemini.md — Project Constitution

**Project:** Kyle's Social Media Scripting Engine
**Codename:** BLAST Content Engine
**Last Updated:** 2026-02-28
**Status:** Protocol 0 — Schema Defined, Awaiting Blueprint Approval

---

## 1. Mission Statement

Build a self-contained AI content infrastructure that converts cultural AI momentum and original insight into strategically engineered, high-retention short-form content — managed end-to-end from trend discovery to analytics — while preserving Kyle's voice, authority, and brand identity at scale.

---

## 2. Architectural Invariants (Rules That Never Break)

1. **No code in `tools/` until the Blueprint is approved.**
2. **Data schema changes require updating this file FIRST, then code.**
3. **No content publishes without manual human approval.** The system assists; Kyle decides.
4. **Brand voice is non-negotiable.** Every script output must pass voice alignment checks.
5. **Virality never compromises integrity.** Accuracy > engagement bait.
6. **Stage progression is enforced.** No skipping Kanban stages. No auto-publishing without approval.
7. **Scheduled posting windows are law.** Nothing publishes outside defined timeframes.
8. **Rolling data retention.** Posted items auto-clean after a configurable retention window.
9. **Raw footage lives externally.** Supabase stores references, not video files.
10. **SOPs update before code updates.** If logic changes, `architecture/` docs change first.

---

## 3. Data Schemas

### 3.1 Core Entities

#### `topics`
The origin point for all content — either scraped from trends or manually entered.

```json
{
  "id": "uuid",
  "created_at": "timestamp",
  "updated_at": "timestamp",
  "source_type": "scraped | manual",
  "source_platform": "reddit | x | youtube | rss | manual | other",
  "source_url": "string | null",
  "title": "string",
  "summary": "string",
  "engagement_signal": {
    "upvotes": "integer | null",
    "comments": "integer | null",
    "shares": "integer | null",
    "views": "integer | null",
    "trending_score": "float | null"
  },
  "tags": ["string"],
  "status": "new | approved | rejected | archived",
  "created_by": "uuid (user_id) | system"
}
```

#### `research`
Deep-dive research output generated after a topic is approved for scripting.

```json
{
  "id": "uuid",
  "topic_id": "uuid (FK → topics)",
  "created_at": "timestamp",
  "research_summary": "string (markdown)",
  "key_facts": ["string"],
  "counter_arguments": ["string"],
  "source_references": [
    {
      "title": "string",
      "url": "string",
      "credibility_note": "string | null"
    }
  ],
  "recommended_angle": "string",
  "status": "in_progress | complete"
}
```

#### `scripts`
The generated short-form script, tied to a topic and its research.

```json
{
  "id": "uuid",
  "topic_id": "uuid (FK → topics)",
  "research_id": "uuid (FK → research) | null",
  "created_at": "timestamp",
  "updated_at": "timestamp",
  "version": "integer",
  "hook": "string",
  "body": "string (markdown)",
  "call_to_action": "string",
  "full_script": "string (markdown)",
  "framework_used": "string (e.g., 'tension-resolution', 'myth-bust', 'hot-take')",
  "estimated_duration_seconds": "integer",
  "voice_alignment_score": "float | null",
  "status": "draft | review | approved | rejected",
  "reviewed_by": "uuid (user_id) | null",
  "review_notes": "string | null"
}
```

#### `content_items`
The master workflow entity. Tracks a piece of content through the entire Kanban pipeline.

```json
{
  "id": "uuid",
  "created_at": "timestamp",
  "updated_at": "timestamp",
  "topic_id": "uuid (FK → topics)",
  "script_id": "uuid (FK → scripts) | null",
  "kanban_stage": "idea | scripting | to_film | to_edit | needs_review | to_post | posted",
  "assigned_to": "uuid (user_id) | null",
  "priority": "low | medium | high | urgent",
  "scheduled_post_time": "timestamp | null",
  "notes": "string | null",
  "stage_history": [
    {
      "stage": "string",
      "entered_at": "timestamp",
      "moved_by": "uuid (user_id) | system"
    }
  ]
}
```

#### `media_assets`
References to raw footage and edited video files (stored externally).

```json
{
  "id": "uuid",
  "content_item_id": "uuid (FK → content_items)",
  "created_at": "timestamp",
  "asset_type": "raw_footage | edited_video | thumbnail | other",
  "file_name": "string",
  "file_size_bytes": "integer | null",
  "mime_type": "string",
  "storage_provider": "dropbox | google_drive | supabase_storage",
  "storage_url": "string",
  "storage_ref": "string (provider-specific ID)",
  "uploaded_by": "uuid (user_id)",
  "status": "uploading | available | archived | deleted"
}
```

#### `publishing_records`
Tracks each platform publish event for a content item.

```json
{
  "id": "uuid",
  "content_item_id": "uuid (FK → content_items)",
  "platform": "x | linkedin | instagram | meta | youtube_shorts",
  "published_at": "timestamp",
  "scheduled_at": "timestamp | null",
  "vistasocial_post_id": "string | null",
  "post_url": "string | null",
  "caption": "string",
  "hashtags": ["string"],
  "status": "scheduled | published | failed | retrying",
  "error_message": "string | null"
}
```

#### `analytics_snapshots`
Performance metrics pulled periodically per published post.

```json
{
  "id": "uuid",
  "publishing_record_id": "uuid (FK → publishing_records)",
  "content_item_id": "uuid (FK → content_items)",
  "platform": "x | linkedin | instagram | meta | youtube_shorts",
  "snapshot_at": "timestamp",
  "views": "integer",
  "likes": "integer",
  "comments": "integer",
  "shares": "integer",
  "watch_time_seconds": "integer | null",
  "avg_watch_percentage": "float | null",
  "click_throughs": "integer | null",
  "saves": "integer | null",
  "impressions": "integer | null",
  "reach": "integer | null"
}
```

#### `users`
Team members with role-based access.

```json
{
  "id": "uuid",
  "email": "string",
  "display_name": "string",
  "role": "owner | editor | reviewer | viewer",
  "created_at": "timestamp",
  "last_active_at": "timestamp"
}
```

#### `slack_notifications`
Log of all Slack messages sent by the system.

```json
{
  "id": "uuid",
  "content_item_id": "uuid (FK → content_items)",
  "trigger_event": "moved_to_edit | moved_to_review | approved_to_post | published",
  "slack_channel": "string",
  "message_text": "string",
  "sent_at": "timestamp",
  "status": "sent | failed",
  "error_message": "string | null"
}
```

### 3.2 Knowledge / Voice Entities

#### `brand_voice_rules`
Stored rules and examples that define Kyle's voice.

```json
{
  "id": "uuid",
  "category": "tone | vocabulary | structure | philosophy | do_not",
  "rule": "string",
  "example": "string | null",
  "priority": "critical | important | nice_to_have",
  "created_at": "timestamp"
}
```

#### `scripting_frameworks`
Proven short-form scripting templates/mechanics.

```json
{
  "id": "uuid",
  "name": "string",
  "description": "string",
  "structure": "string (markdown — step-by-step framework)",
  "example_script": "string | null",
  "best_for": ["string (e.g., 'hot-take', 'educational', 'storytelling')"],
  "avg_retention_score": "float | null",
  "created_at": "timestamp"
}
```

### 3.3 System Configuration

#### `retention_policy`
```json
{
  "posted_item_max_age_days": 30,
  "posted_item_max_count": 100,
  "cleanup_frequency": "daily",
  "archive_before_delete": true,
  "archive_destination": "supabase_archive_table | external"
}
```

#### `posting_schedule`
```json
{
  "id": "uuid",
  "day_of_week": "monday | tuesday | ... | sunday | daily",
  "time_slots": [
    {
      "time_utc": "HH:MM",
      "platforms": ["x", "linkedin", "instagram", "meta", "youtube_shorts"]
    }
  ],
  "timezone": "string (e.g., 'America/New_York')",
  "active": "boolean"
}
```

---

## 4. Behavioral Rules (System Law)

### Voice Rules
- All scripts must reflect Kyle's philosophical-yet-tactical tone
- No generic AI commentary or corporate language
- Authority + relatability must coexist in every output
- Brand voice rules in `brand_voice_rules` table are binding

### Content Rules
- Virality optimization must never sacrifice accuracy or credibility
- Every script must use a defined `scripting_framework`
- Scripts require human approval before advancing past "review"

### Workflow Rules
- Kanban stages are sequential — no skipping
- Manual approval required at `needs_review` before `to_post`
- Content only publishes during defined `posting_schedule` windows

### Notification Rules (Slack)
Slack notifications trigger ONLY at these transitions:
1. `to_edit` — "Raw footage uploaded, ready for editing"
2. `needs_review` — "Editing complete, awaiting approval"
3. `to_post` — "Approved, publishing automation triggered"
4. `posted` — "Content is live across platforms"

### Data Rules
- Rolling retention: oldest Posted items auto-delete per `retention_policy`
- Raw video stored externally (Dropbox/Google Drive), reference in Supabase
- Analytics snapshots pulled periodically (frequency TBD based on API limits)
- `gemini.md` updates require explicit justification

---

## 5. Integration Map

| Service | Purpose | Auth Method | Status |
|---------|---------|-------------|--------|
| Supabase | Database, Auth, Realtime | API Key + Service Role | Not configured |
| Claude API | Script generation, research | API Key | Not configured |
| VistaSocial | Multi-platform publishing | API/OAuth | Not configured |
| Slack | Workflow notifications | Webhook / Bot Token | Not configured |
| Dropbox/Google Drive | Raw footage storage | OAuth | Not configured |
| Reddit API | Trend scraping | OAuth | Not configured |
| X/Twitter API | Trend scraping | OAuth v2 | Not configured |
| YouTube Data API | Trend scraping | API Key | Not configured |
| RSS Feeds | AI news aggregation | Direct fetch | Not configured |

---

## 6. Technology Stack (Proposed)

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Frontend | Next.js + React | SSR, API routes, modern DX |
| UI Components | Tailwind CSS + shadcn/ui | Rapid, clean UI |
| Kanban | React DnD or dnd-kit | Native drag-and-drop |
| Backend/DB | Supabase (PostgreSQL) | Auth, realtime, RLS, storage |
| LLM | Claude API (Anthropic) | Superior reasoning for scripts |
| Scraping | Python scripts in `tools/` | Deterministic, testable |
| Publishing | VistaSocial API | Multi-platform from single integration |
| Notifications | Slack Webhooks | Simple, reliable |
| Hosting | Vercel (frontend) + Supabase (backend) | Seamless Next.js deploy |
| File Storage | Dropbox/Google Drive | Cost-effective for large video |

---

## 7. Maintenance Log

| Date | Change | Reason | Author |
|------|--------|--------|--------|
| 2026-02-28 | Initial constitution created | Protocol 0 initialization | System Pilot |
