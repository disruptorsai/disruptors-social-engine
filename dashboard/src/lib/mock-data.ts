import {
  Topic,
  Script,
  ContentItem,
  MediaAsset,
  AnalyticsSnapshot,
  PostingScheduleSlot,
} from "./types";

// ── Topics ──────────────────────────────────────────────
export const mockTopics: Topic[] = [
  {
    id: "t1",
    created_at: "2026-02-27T10:00:00Z",
    source_type: "scraped",
    source_platform: "reddit",
    source_url: "https://reddit.com/r/artificial/comments/example1",
    title: "OpenAI's new agent framework is changing how developers build AI apps",
    summary:
      "A viral thread on r/artificial discussing how OpenAI's agent SDK compares to existing solutions. 2.4k upvotes in 6 hours.",
    engagement_signal: { upvotes: 2400, comments: 312, trending_score: 92 },
    tags: ["AI agents", "OpenAI", "developer tools"],
    status: "new",
  },
  {
    id: "t2",
    created_at: "2026-02-27T08:30:00Z",
    source_type: "scraped",
    source_platform: "x",
    source_url: null,
    title: "Why most AI startups will fail in 2026",
    summary:
      "A trending X thread by a prominent VC arguing that 90% of AI wrapper startups have no moat. 15k impressions in 3 hours.",
    engagement_signal: { views: 15000, shares: 820, trending_score: 88 },
    tags: ["AI startups", "venture capital", "market analysis"],
    status: "approved",
  },
  {
    id: "t3",
    created_at: "2026-02-26T14:00:00Z",
    source_type: "scraped",
    source_platform: "youtube",
    source_url: null,
    title: "Claude 4.5 vs GPT-5: The real benchmark nobody is talking about",
    summary:
      "A comparison video with 200k views in 24 hours. Comments highlight reasoning capabilities as the differentiator.",
    engagement_signal: { views: 200000, comments: 1843, trending_score: 95 },
    tags: ["Claude", "GPT-5", "benchmarks", "LLM comparison"],
    status: "approved",
  },
  {
    id: "t4",
    created_at: "2026-02-26T09:00:00Z",
    source_type: "manual",
    source_platform: "manual",
    source_url: null,
    title: "The 3 AI skills every business owner needs in 2026",
    summary:
      "My take on the non-technical AI skills that separate successful business owners from those falling behind.",
    engagement_signal: {},
    tags: ["business", "AI skills", "leadership"],
    status: "approved",
  },
  {
    id: "t5",
    created_at: "2026-02-25T16:00:00Z",
    source_type: "scraped",
    source_platform: "rss",
    source_url: null,
    title: "Apple announces on-device AI models for iPhone 18",
    summary:
      "MIT Technology Review reports Apple's shift to fully on-device AI processing, eliminating cloud dependency for core features.",
    engagement_signal: { views: 50000, trending_score: 78 },
    tags: ["Apple", "on-device AI", "privacy", "mobile"],
    status: "new",
  },
  {
    id: "t6",
    created_at: "2026-02-25T11:00:00Z",
    source_type: "manual",
    source_platform: "manual",
    source_url: null,
    title: "I automated my entire content pipeline with AI — here's what happened",
    summary:
      "A behind-the-scenes look at building this very content engine. Meta-content about AI building AI workflows.",
    engagement_signal: {},
    tags: ["automation", "content creation", "meta", "AI tools"],
    status: "approved",
  },
];

// ── Scripts ─────────────────────────────────────────────
export const mockScripts: Script[] = [
  {
    id: "s1",
    topic_id: "t2",
    created_at: "2026-02-27T12:00:00Z",
    version: 2,
    hook: "90% of AI startups will be dead by next year. Here's why — and what the survivors know that you don't.",
    body: `The AI gold rush created a wave of "wrapper" startups — companies that just put a UI on top of GPT and called it a product.

But here's the uncomfortable truth: if your only moat is a prompt, you don't have a business. You have a feature.

The startups that will survive 2026 have three things in common:
1. They own proprietary data that makes their AI smarter over time
2. They solve a workflow problem, not just an intelligence problem
3. They've built switching costs through deep integration

The rest? They're competing on vibes.`,
    call_to_action:
      "Follow me for more breakdowns on AI business strategy. Drop a comment — what's the biggest AI startup mistake you've seen?",
    full_script: "",
    framework_used: "myth-bust",
    estimated_duration_seconds: 58,
    voice_alignment_score: 0.92,
    status: "approved",
  },
  {
    id: "s2",
    topic_id: "t4",
    created_at: "2026-02-26T15:00:00Z",
    version: 1,
    hook: "You don't need to learn to code to win with AI. But you DO need these 3 skills.",
    body: `Everyone's talking about prompt engineering and fine-tuning. But the business owners actually winning with AI?

They've mastered something simpler:

Skill 1: Problem Framing — knowing WHAT to ask AI to do. Most people give AI tasks. Winners give AI problems.

Skill 2: Workflow Design — understanding where AI fits in your existing process. It's not about replacement. It's about augmentation at the right bottleneck.

Skill 3: Output Judgment — knowing when AI output is good enough and when it's confidently wrong. This is the skill nobody teaches.`,
    call_to_action:
      "Which skill do you think matters most? Comment below. And follow for daily AI strategy breakdowns.",
    full_script: "",
    framework_used: "listicle-authority",
    estimated_duration_seconds: 52,
    voice_alignment_score: 0.89,
    status: "review",
  },
  {
    id: "s3",
    topic_id: "t3",
    created_at: "2026-02-27T09:00:00Z",
    version: 1,
    hook: "Everyone's comparing Claude and GPT-5 on benchmarks. But they're measuring the wrong thing entirely.",
    body: `Benchmarks tell you how smart a model is in a lab. But business doesn't happen in a lab.

The real question isn't "which model scores higher on MMLU." It's: which model makes fewer catastrophic mistakes when the stakes are real?

And that's where the conversation gets interesting. Because the models that score similarly on benchmarks behave very differently when you give them ambiguous, real-world problems.

One model guesses confidently. The other asks clarifying questions.

Guess which one I trust with my business.`,
    call_to_action:
      "What matters more to you — raw intelligence or reliability? Let me know in the comments.",
    full_script: "",
    framework_used: "tension-resolution",
    estimated_duration_seconds: 48,
    voice_alignment_score: 0.95,
    status: "draft",
  },
];

// ── Content Items (Kanban) ──────────────────────────────
export const mockContentItems: ContentItem[] = [
  {
    id: "c1",
    created_at: "2026-02-27T10:00:00Z",
    topic_id: "t1",
    script_id: null,
    kanban_stage: "idea",
    assigned_to: null,
    priority: "medium",
    scheduled_post_time: null,
    notes: "High engagement on Reddit — worth scripting",
    topic_title: "OpenAI's new agent framework is changing how developers build AI apps",
  },
  {
    id: "c2",
    created_at: "2026-02-27T08:30:00Z",
    topic_id: "t5",
    script_id: null,
    kanban_stage: "idea",
    assigned_to: null,
    priority: "low",
    scheduled_post_time: null,
    notes: null,
    topic_title: "Apple announces on-device AI models for iPhone 18",
  },
  {
    id: "c3",
    created_at: "2026-02-26T15:00:00Z",
    topic_id: "t3",
    script_id: "s3",
    kanban_stage: "scripting",
    assigned_to: null,
    priority: "high",
    scheduled_post_time: null,
    notes: "Draft script ready — needs voice refinement",
    topic_title: "Claude 4.5 vs GPT-5: The real benchmark nobody is talking about",
  },
  {
    id: "c4",
    created_at: "2026-02-26T12:00:00Z",
    topic_id: "t4",
    script_id: "s2",
    kanban_stage: "to_film",
    assigned_to: "Kyle",
    priority: "high",
    scheduled_post_time: null,
    notes: "Script in review — film once approved",
    topic_title: "The 3 AI skills every business owner needs in 2026",
    assignee_name: "Kyle",
  },
  {
    id: "c5",
    created_at: "2026-02-25T14:00:00Z",
    topic_id: "t2",
    script_id: "s1",
    kanban_stage: "to_edit",
    assigned_to: "Marcus",
    priority: "urgent",
    scheduled_post_time: null,
    notes: "Filmed yesterday — rush edit needed",
    topic_title: "Why most AI startups will fail in 2026",
    assignee_name: "Marcus",
  },
  {
    id: "c6",
    created_at: "2026-02-24T10:00:00Z",
    topic_id: "t6",
    script_id: null,
    kanban_stage: "needs_review",
    assigned_to: "Kyle",
    priority: "medium",
    scheduled_post_time: null,
    notes: "Edit complete — Kyle needs to review final cut",
    topic_title: "I automated my entire content pipeline with AI — here's what happened",
    assignee_name: "Kyle",
  },
  {
    id: "c7",
    created_at: "2026-02-23T09:00:00Z",
    topic_id: "t2",
    script_id: "s1",
    kanban_stage: "to_post",
    assigned_to: null,
    priority: "high",
    scheduled_post_time: "2026-03-01T14:00:00Z",
    notes: "Approved — scheduled for Saturday 2pm EST",
    topic_title: "AI startup survival guide (part 1)",
    assignee_name: undefined,
  },
  {
    id: "c8",
    created_at: "2026-02-20T09:00:00Z",
    topic_id: "t4",
    script_id: null,
    kanban_stage: "posted",
    assigned_to: null,
    priority: "medium",
    scheduled_post_time: null,
    notes: "Published Feb 22 — performing well on LinkedIn",
    topic_title: "The hidden cost of not using AI in your business",
    assignee_name: undefined,
  },
];

// ── Media Assets ────────────────────────────────────────
export const mockMediaAssets: MediaAsset[] = [
  {
    id: "m1",
    content_item_id: "c5",
    created_at: "2026-02-26T08:00:00Z",
    asset_type: "raw_footage",
    file_name: "ai_startups_take_raw_v1.mov",
    file_size_bytes: 524_288_000,
    mime_type: "video/quicktime",
    storage_provider: "google_drive",
    uploaded_by: "Kyle",
    status: "available",
  },
  {
    id: "m2",
    content_item_id: "c6",
    created_at: "2026-02-25T10:00:00Z",
    asset_type: "edited_video",
    file_name: "content_pipeline_final_v2.mp4",
    file_size_bytes: 89_200_000,
    mime_type: "video/mp4",
    storage_provider: "google_drive",
    uploaded_by: "Marcus",
    status: "available",
  },
  {
    id: "m3",
    content_item_id: "c6",
    created_at: "2026-02-24T15:00:00Z",
    asset_type: "raw_footage",
    file_name: "content_pipeline_raw.mov",
    file_size_bytes: 1_200_000_000,
    mime_type: "video/quicktime",
    storage_provider: "google_drive",
    uploaded_by: "Kyle",
    status: "available",
  },
  {
    id: "m4",
    content_item_id: "c7",
    created_at: "2026-02-23T14:00:00Z",
    asset_type: "edited_video",
    file_name: "ai_startup_survival_final.mp4",
    file_size_bytes: 75_600_000,
    mime_type: "video/mp4",
    storage_provider: "google_drive",
    uploaded_by: "Marcus",
    status: "available",
  },
  {
    id: "m5",
    content_item_id: "c7",
    created_at: "2026-02-23T14:30:00Z",
    asset_type: "thumbnail",
    file_name: "ai_startup_thumb.png",
    file_size_bytes: 245_000,
    mime_type: "image/png",
    storage_provider: "supabase_storage",
    uploaded_by: "Marcus",
    status: "available",
  },
];

// ── Analytics ───────────────────────────────────────────
export const mockAnalytics: AnalyticsSnapshot[] = [
  // Past 7 days of content performance
  {
    id: "a1",
    platform: "x",
    content_item_id: "c8",
    snapshot_at: "2026-02-28T00:00:00Z",
    views: 12400,
    likes: 340,
    comments: 89,
    shares: 156,
    watch_time_seconds: 38,
    avg_watch_percentage: 72,
    topic_title: "The hidden cost of not using AI in your business",
  },
  {
    id: "a2",
    platform: "linkedin",
    content_item_id: "c8",
    snapshot_at: "2026-02-28T00:00:00Z",
    views: 28500,
    likes: 890,
    comments: 234,
    shares: 412,
    watch_time_seconds: 44,
    avg_watch_percentage: 84,
    topic_title: "The hidden cost of not using AI in your business",
  },
  {
    id: "a3",
    platform: "instagram",
    content_item_id: "c8",
    snapshot_at: "2026-02-28T00:00:00Z",
    views: 8900,
    likes: 1200,
    comments: 67,
    shares: 89,
    watch_time_seconds: 32,
    avg_watch_percentage: 61,
    topic_title: "The hidden cost of not using AI in your business",
  },
  {
    id: "a4",
    platform: "youtube_shorts",
    content_item_id: "c8",
    snapshot_at: "2026-02-28T00:00:00Z",
    views: 45200,
    likes: 2100,
    comments: 312,
    shares: 567,
    watch_time_seconds: 41,
    avg_watch_percentage: 78,
    topic_title: "The hidden cost of not using AI in your business",
  },
  {
    id: "a5",
    platform: "meta",
    content_item_id: "c8",
    snapshot_at: "2026-02-28T00:00:00Z",
    views: 6700,
    likes: 445,
    comments: 34,
    shares: 78,
    watch_time_seconds: 29,
    avg_watch_percentage: 55,
    topic_title: "The hidden cost of not using AI in your business",
  },
];

// Weekly trend data for charts
export const mockWeeklyViews = [
  { day: "Mon", views: 12000, engagement: 340 },
  { day: "Tue", views: 18500, engagement: 520 },
  { day: "Wed", views: 24000, engagement: 780 },
  { day: "Thu", views: 31000, engagement: 920 },
  { day: "Fri", views: 28000, engagement: 850 },
  { day: "Sat", views: 42000, engagement: 1340 },
  { day: "Sun", views: 38000, engagement: 1100 },
];

export const mockPlatformBreakdown = [
  { platform: "YouTube Shorts", views: 45200, color: "#FF0000" },
  { platform: "LinkedIn", views: 28500, color: "#0A66C2" },
  { platform: "X", views: 12400, color: "#000000" },
  { platform: "Instagram", views: 8900, color: "#E4405F" },
  { platform: "Meta", views: 6700, color: "#1877F2" },
];

// ── Posting Schedule ────────────────────────────────────
export const mockScheduleSlots: PostingScheduleSlot[] = [
  { id: "ps1", day_of_week: "monday", time_utc: "14:00", platforms: ["x", "linkedin"], active: true },
  { id: "ps2", day_of_week: "tuesday", time_utc: "12:00", platforms: ["instagram", "meta"], active: true },
  { id: "ps3", day_of_week: "wednesday", time_utc: "14:00", platforms: ["x", "linkedin", "youtube_shorts"], active: true },
  { id: "ps4", day_of_week: "thursday", time_utc: "12:00", platforms: ["instagram", "meta"], active: true },
  { id: "ps5", day_of_week: "friday", time_utc: "14:00", platforms: ["x", "linkedin", "youtube_shorts"], active: true },
  { id: "ps6", day_of_week: "saturday", time_utc: "11:00", platforms: ["x", "linkedin", "instagram", "meta", "youtube_shorts"], active: true },
  { id: "ps7", day_of_week: "sunday", time_utc: "11:00", platforms: ["youtube_shorts"], active: false },
];
