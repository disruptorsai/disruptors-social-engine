"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Lightbulb,
  Pen,
  Video,
  Scissors,
  Eye,
  Send,
  CheckCircle2,
  GripVertical,
  Clock,
  User,
} from "lucide-react";
import { mockContentItems } from "@/lib/mock-data";
import { KanbanStage, ContentItem } from "@/lib/types";

const stages: { id: KanbanStage; label: string; icon: React.ElementType; color: string }[] = [
  { id: "idea", label: "Idea", icon: Lightbulb, color: "text-yellow-500" },
  { id: "scripting", label: "Scripting", icon: Pen, color: "text-blue-500" },
  { id: "to_film", label: "To Film", icon: Video, color: "text-purple-500" },
  { id: "to_edit", label: "To Edit", icon: Scissors, color: "text-pink-500" },
  { id: "needs_review", label: "Needs Review", icon: Eye, color: "text-orange-500" },
  { id: "to_post", label: "To Post", icon: Send, color: "text-cyan-500" },
  { id: "posted", label: "Posted", icon: CheckCircle2, color: "text-green-500" },
];

const priorityColors: Record<string, string> = {
  urgent: "bg-red-500/10 text-red-400 border-red-500/20",
  high: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  medium: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  low: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
};

function KanbanCard({ item }: { item: ContentItem }) {
  return (
    <Card className="cursor-grab active:cursor-grabbing transition-all hover:border-primary/30 hover:shadow-md">
      <CardContent className="p-3">
        <div className="flex items-start gap-2">
          <GripVertical className="mt-0.5 h-4 w-4 flex-shrink-0 text-muted-foreground/40" />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold leading-snug mb-2 line-clamp-2">
              {item.topic_title}
            </p>
            <div className="flex items-center gap-1.5 flex-wrap">
              <Badge
                variant="outline"
                className={`text-[9px] px-1.5 py-0 ${priorityColors[item.priority]}`}
              >
                {item.priority}
              </Badge>
              {item.assignee_name && (
                <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                  <User className="h-2.5 w-2.5" />
                  {item.assignee_name}
                </span>
              )}
              {item.scheduled_post_time && (
                <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                  <Clock className="h-2.5 w-2.5" />
                  {new Date(item.scheduled_post_time).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              )}
            </div>
            {item.notes && (
              <p className="mt-2 text-[10px] text-muted-foreground line-clamp-2">
                {item.notes}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function KanbanPage() {
  const [items] = useState(mockContentItems);

  const getStageItems = (stage: KanbanStage) =>
    items.filter((item) => item.kanban_stage === stage);

  return (
    <div className="space-y-4 h-full">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Kanban Board</h1>
        <p className="text-sm text-muted-foreground">
          Track content through every stage of production.
        </p>
      </div>

      <ScrollArea className="w-full">
        <div className="flex gap-4 pb-4" style={{ minWidth: "fit-content" }}>
          {stages.map((stage) => {
            const stageItems = getStageItems(stage.id);
            return (
              <div
                key={stage.id}
                className="w-[260px] flex-shrink-0 rounded-xl bg-muted/30 border"
              >
                {/* Column Header */}
                <div className="flex items-center gap-2 px-3 py-3 border-b">
                  <stage.icon className={`h-4 w-4 ${stage.color}`} />
                  <span className="text-xs font-semibold">{stage.label}</span>
                  <Badge
                    variant="secondary"
                    className="ml-auto h-5 w-5 rounded-full p-0 text-[10px] flex items-center justify-center"
                  >
                    {stageItems.length}
                  </Badge>
                </div>

                {/* Cards */}
                <div className="space-y-2 p-2 min-h-[200px]">
                  {stageItems.map((item) => (
                    <KanbanCard key={item.id} item={item} />
                  ))}
                  {stageItems.length === 0 && (
                    <div className="flex items-center justify-center h-24 rounded-lg border border-dashed text-xs text-muted-foreground">
                      Drop items here
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
