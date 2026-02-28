"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Sparkles,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Timer,
} from "lucide-react";
import { mockScripts, mockTopics } from "@/lib/mock-data";
import { Script } from "@/lib/types";

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  draft: { color: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20", icon: FileText },
  review: { color: "bg-orange-500/10 text-orange-400 border-orange-500/20", icon: Eye },
  approved: { color: "bg-green-500/10 text-green-400 border-green-500/20", icon: CheckCircle2 },
  rejected: { color: "bg-red-500/10 text-red-400 border-red-500/20", icon: XCircle },
};

function ScriptCard({
  script,
  onClick,
}: {
  script: Script;
  onClick: () => void;
}) {
  const topic = mockTopics.find((t) => t.id === script.topic_id);
  const config = statusConfig[script.status];

  return (
    <Card
      className="cursor-pointer transition-all hover:border-primary/30 hover:shadow-md"
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <Badge variant="outline" className={`text-[10px] ${config.color}`}>
            <config.icon className="mr-1 h-3 w-3" />
            {script.status}
          </Badge>
          <span className="text-[10px] text-muted-foreground">v{script.version}</span>
        </div>

        <h3 className="text-sm font-semibold mb-1.5 line-clamp-2">
          {topic?.title || "Untitled Topic"}
        </h3>

        <p className="text-xs text-muted-foreground mb-3 line-clamp-2 italic">
          &ldquo;{script.hook}&rdquo;
        </p>

        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
          <span className="flex items-center gap-1">
            <Timer className="h-3 w-3" /> {script.estimated_duration_seconds}s
          </span>
          <Badge variant="secondary" className="text-[10px]">
            {script.framework_used}
          </Badge>
        </div>

        {script.voice_alignment_score != null && (
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-muted-foreground">Voice Alignment</span>
              <span className="font-medium">
                {(script.voice_alignment_score * 100).toFixed(0)}%
              </span>
            </div>
            <Progress value={script.voice_alignment_score * 100} className="h-1.5" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function ScriptDetail({ script, onClose }: { script: Script; onClose: () => void }) {
  const topic = mockTopics.find((t) => t.id === script.topic_id);
  const config = statusConfig[script.status];

  return (
    <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
      <DialogHeader>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className={`text-[10px] ${config.color}`}>
            {script.status}
          </Badge>
          <Badge variant="secondary" className="text-[10px]">
            {script.framework_used}
          </Badge>
          <span className="text-[10px] text-muted-foreground ml-auto">
            v{script.version} · {script.estimated_duration_seconds}s
          </span>
        </div>
        <DialogTitle className="text-lg">{topic?.title || "Untitled"}</DialogTitle>
      </DialogHeader>

      <div className="space-y-4 pt-2">
        {/* Hook */}
        <div>
          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Hook
          </h4>
          <div className="rounded-lg bg-primary/5 border border-primary/10 p-3">
            <p className="text-sm font-medium italic">&ldquo;{script.hook}&rdquo;</p>
          </div>
        </div>

        <Separator />

        {/* Body */}
        <div>
          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Script Body
          </h4>
          <div className="rounded-lg bg-muted/30 p-4">
            <p className="text-sm leading-relaxed whitespace-pre-line">{script.body}</p>
          </div>
        </div>

        <Separator />

        {/* CTA */}
        <div>
          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            Call to Action
          </h4>
          <div className="rounded-lg bg-green-500/5 border border-green-500/10 p-3">
            <p className="text-sm">{script.call_to_action}</p>
          </div>
        </div>

        {/* Voice Score */}
        {script.voice_alignment_score != null && (
          <>
            <Separator />
            <div>
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Voice Alignment Score
              </h4>
              <div className="flex items-center gap-3">
                <Progress value={script.voice_alignment_score * 100} className="h-2 flex-1" />
                <span className="text-sm font-bold">
                  {(script.voice_alignment_score * 100).toFixed(0)}%
                </span>
              </div>
            </div>
          </>
        )}

        {/* Actions */}
        <Separator />
        <div className="flex items-center gap-2">
          {script.status === "draft" && (
            <Button className="gap-1.5">
              <Eye className="h-3.5 w-3.5" /> Submit for Review
            </Button>
          )}
          {script.status === "review" && (
            <>
              <Button className="gap-1.5 bg-green-600 hover:bg-green-700">
                <ThumbsUp className="h-3.5 w-3.5" /> Approve
              </Button>
              <Button variant="destructive" className="gap-1.5">
                <ThumbsDown className="h-3.5 w-3.5" /> Reject
              </Button>
            </>
          )}
          <Button variant="outline" className="gap-1.5 ml-auto">
            <Copy className="h-3.5 w-3.5" /> Copy Script
          </Button>
          <Button variant="outline" className="gap-1.5">
            <Sparkles className="h-3.5 w-3.5" /> Regenerate
          </Button>
        </div>
      </div>
    </DialogContent>
  );
}

export default function ScriptsPage() {
  const [selectedScript, setSelectedScript] = useState<Script | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Scripts</h1>
        <p className="text-sm text-muted-foreground">
          View, review, and manage generated scripts.
        </p>
      </div>

      {/* Status filters */}
      <div className="flex gap-2">
        {["all", "draft", "review", "approved", "rejected"].map((status) => (
          <Badge
            key={status}
            variant="outline"
            className="cursor-pointer capitalize hover:bg-accent"
          >
            {status} (
            {status === "all"
              ? mockScripts.length
              : mockScripts.filter((s) => s.status === status).length}
            )
          </Badge>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mockScripts.map((script) => (
          <ScriptCard
            key={script.id}
            script={script}
            onClick={() => setSelectedScript(script)}
          />
        ))}
      </div>

      <Dialog
        open={selectedScript !== null}
        onOpenChange={(open) => !open && setSelectedScript(null)}
      >
        {selectedScript && (
          <ScriptDetail
            script={selectedScript}
            onClose={() => setSelectedScript(null)}
          />
        )}
      </Dialog>
    </div>
  );
}
