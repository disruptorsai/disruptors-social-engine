"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  TrendingUp,
  Plus,
  ExternalLink,
  MessageCircle,
  ArrowUp,
  Eye,
  Sparkles,
  Search,
  Check,
  X,
} from "lucide-react";
import { mockTopics } from "@/lib/mock-data";
import { Topic } from "@/lib/types";

const platformColors: Record<string, string> = {
  reddit: "bg-orange-500/10 text-orange-500",
  x: "bg-zinc-500/10 text-zinc-400",
  youtube: "bg-red-500/10 text-red-500",
  rss: "bg-amber-500/10 text-amber-500",
  manual: "bg-purple-500/10 text-purple-500",
};

const statusColors: Record<string, string> = {
  new: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  approved: "bg-green-500/10 text-green-400 border-green-500/20",
  rejected: "bg-red-500/10 text-red-400 border-red-500/20",
  archived: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
};

function TopicCard({ topic }: { topic: Topic }) {
  return (
    <Card className="transition-colors hover:border-primary/30">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <Badge className={`text-[10px] ${platformColors[topic.source_platform]}`}>
              {topic.source_platform}
            </Badge>
            <Badge variant="outline" className={`text-[10px] ${statusColors[topic.status]}`}>
              {topic.status}
            </Badge>
          </div>
          {topic.engagement_signal.trending_score && (
            <div className="flex items-center gap-1 text-xs text-green-400">
              <TrendingUp className="h-3 w-3" />
              {topic.engagement_signal.trending_score}
            </div>
          )}
        </div>

        <h3 className="text-sm font-semibold mb-2 line-clamp-2">{topic.title}</h3>
        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{topic.summary}</p>

        {/* Engagement signals */}
        <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground">
          {topic.engagement_signal.upvotes != null && (
            <span className="flex items-center gap-1">
              <ArrowUp className="h-3 w-3" /> {(topic.engagement_signal.upvotes / 1000).toFixed(1)}k
            </span>
          )}
          {topic.engagement_signal.views != null && (
            <span className="flex items-center gap-1">
              <Eye className="h-3 w-3" /> {(topic.engagement_signal.views / 1000).toFixed(1)}k
            </span>
          )}
          {topic.engagement_signal.comments != null && (
            <span className="flex items-center gap-1">
              <MessageCircle className="h-3 w-3" /> {topic.engagement_signal.comments}
            </span>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {topic.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-[10px]">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {topic.status === "new" && (
            <>
              <Button size="sm" className="h-7 text-xs gap-1">
                <Check className="h-3 w-3" /> Approve
              </Button>
              <Button size="sm" variant="ghost" className="h-7 text-xs gap-1">
                <X className="h-3 w-3" /> Reject
              </Button>
            </>
          )}
          {topic.status === "approved" && (
            <Button size="sm" className="h-7 text-xs gap-1">
              <Sparkles className="h-3 w-3" /> Generate Script
            </Button>
          )}
          {topic.source_url && (
            <Button size="sm" variant="ghost" className="h-7 text-xs gap-1 ml-auto">
              <ExternalLink className="h-3 w-3" /> Source
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function TopicsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const scrapedTopics = mockTopics.filter((t) => t.source_type === "scraped");
  const manualTopics = mockTopics.filter((t) => t.source_type === "manual");

  const filterTopics = (topics: Topic[]) =>
    topics.filter(
      (t) =>
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Topics</h1>
          <p className="text-sm text-muted-foreground">
            Discover trending topics or add your own ideas.
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> New Idea
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Your Own Idea</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div>
                <label className="text-sm font-medium">Title</label>
                <Input placeholder="What's your idea about?" className="mt-1.5" />
              </div>
              <div>
                <label className="text-sm font-medium">Description</label>
                <Textarea
                  placeholder="Describe what you want to talk about or demonstrate..."
                  className="mt-1.5 min-h-[100px]"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Tags</label>
                <Input placeholder="AI, business, leadership (comma separated)" className="mt-1.5" />
              </div>
              <Button className="w-full gap-2">
                <Plus className="h-4 w-4" /> Add to Ideas
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search topics or tags..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      <Tabs defaultValue="trending">
        <TabsList>
          <TabsTrigger value="trending" className="gap-1.5">
            <TrendingUp className="h-3.5 w-3.5" /> Trending ({scrapedTopics.length})
          </TabsTrigger>
          <TabsTrigger value="my-ideas" className="gap-1.5">
            <Sparkles className="h-3.5 w-3.5" /> My Ideas ({manualTopics.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="trending" className="mt-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filterTopics(scrapedTopics).map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>
          {filterTopics(scrapedTopics).length === 0 && (
            <div className="py-12 text-center text-sm text-muted-foreground">
              No trending topics match your search.
            </div>
          )}
        </TabsContent>

        <TabsContent value="my-ideas" className="mt-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filterTopics(manualTopics).map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>
          {filterTopics(manualTopics).length === 0 && (
            <div className="py-12 text-center text-sm text-muted-foreground">
              No ideas yet. Click &quot;New Idea&quot; to add one.
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
