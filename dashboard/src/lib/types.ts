export type KanbanStage =
  | "idea"
  | "scripting"
  | "to_film"
  | "to_edit"
  | "needs_review"
  | "to_post"
  | "posted";

export type Platform = "x" | "linkedin" | "instagram" | "meta" | "youtube_shorts";

export type TopicSource = "scraped" | "manual";
export type SourcePlatform = "reddit" | "x" | "youtube" | "rss" | "manual" | "other";

export interface Topic {
  id: string;
  created_at: string;
  source_type: TopicSource;
  source_platform: SourcePlatform;
  source_url: string | null;
  title: string;
  summary: string;
  engagement_signal: {
    upvotes?: number;
    comments?: number;
    shares?: number;
    views?: number;
    trending_score?: number;
  };
  tags: string[];
  status: "new" | "approved" | "rejected" | "archived";
}

export interface Script {
  id: string;
  topic_id: string;
  created_at: string;
  version: number;
  hook: string;
  body: string;
  call_to_action: string;
  full_script: string;
  framework_used: string;
  estimated_duration_seconds: number;
  voice_alignment_score: number | null;
  status: "draft" | "review" | "approved" | "rejected";
}

export interface ContentItem {
  id: string;
  created_at: string;
  topic_id: string;
  script_id: string | null;
  kanban_stage: KanbanStage;
  assigned_to: string | null;
  priority: "low" | "medium" | "high" | "urgent";
  scheduled_post_time: string | null;
  notes: string | null;
  // Joined data for display
  topic_title?: string;
  assignee_name?: string;
}

export interface MediaAsset {
  id: string;
  content_item_id: string;
  created_at: string;
  asset_type: "raw_footage" | "edited_video" | "thumbnail" | "other";
  file_name: string;
  file_size_bytes: number;
  mime_type: string;
  storage_provider: "dropbox" | "google_drive" | "supabase_storage";
  uploaded_by: string;
  status: "uploading" | "available" | "archived" | "deleted";
}

export interface PublishingRecord {
  id: string;
  content_item_id: string;
  platform: Platform;
  published_at: string;
  post_url: string | null;
  caption: string;
  status: "scheduled" | "published" | "failed" | "retrying";
}

export interface AnalyticsSnapshot {
  id: string;
  platform: Platform;
  content_item_id: string;
  snapshot_at: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  watch_time_seconds: number;
  avg_watch_percentage: number;
  topic_title?: string;
}

export interface PostingScheduleSlot {
  id: string;
  day_of_week: string;
  time_utc: string;
  platforms: Platform[];
  active: boolean;
}
