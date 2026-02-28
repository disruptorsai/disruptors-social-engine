"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import {
  Lightbulb,
  FileText,
  Film,
  CheckCircle2,
  TrendingUp,
  Eye,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { mockContentItems, mockAnalytics, mockWeeklyViews } from "@/lib/mock-data";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

const stageCount = (stage: string) =>
  mockContentItems.filter((c) => c.kanban_stage === stage).length;

const statCards = [
  {
    label: "Ideas in Pipeline",
    value: stageCount("idea"),
    icon: Lightbulb,
    color: "text-yellow-500",
    bg: "bg-yellow-500/10",
  },
  {
    label: "In Production",
    value: stageCount("scripting") + stageCount("to_film") + stageCount("to_edit"),
    icon: Film,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    label: "Awaiting Review",
    value: stageCount("needs_review"),
    icon: FileText,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
  {
    label: "Ready to Post",
    value: stageCount("to_post"),
    icon: CheckCircle2,
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
];

const totalViews = mockAnalytics.reduce((sum, a) => sum + a.views, 0);
const totalEngagement = mockAnalytics.reduce(
  (sum, a) => sum + a.likes + a.comments + a.shares,
  0
);
const avgWatchPct =
  mockAnalytics.reduce((sum, a) => sum + a.avg_watch_percentage, 0) /
  mockAnalytics.length;

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Image src="/logo-gold.png" alt="Disruptors" width={32} height={32} className="h-8 w-auto" />
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Disruptors Social Engine</h1>
          <p className="text-sm text-muted-foreground">
            Content pipeline overview and performance at a glance.
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-4 p-5">
              <div className={`rounded-lg p-2.5 ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts + Performance */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Weekly Views</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockWeeklyViews}>
                  <defs>
                    <linearGradient id="viewsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(210, 100%, 60%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(210, 100%, 60%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 20%)" />
                  <XAxis dataKey="day" stroke="hsl(0, 0%, 45%)" fontSize={12} />
                  <YAxis stroke="hsl(0, 0%, 45%)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(0, 0%, 12%)",
                      border: "1px solid hsl(0, 0%, 20%)",
                      borderRadius: "8px",
                      color: "white",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="views"
                    stroke="hsl(210, 100%, 60%)"
                    fillOpacity={1}
                    fill="url(#viewsGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Performance Snapshot</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-500/10 p-2">
                <Eye className="h-4 w-4 text-blue-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Total Views</p>
                <p className="text-lg font-bold">{(totalViews / 1000).toFixed(1)}K</p>
              </div>
              <Badge variant="secondary" className="gap-1">
                <ArrowUpRight className="h-3 w-3" /> 24%
              </Badge>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-green-500/10 p-2">
                <TrendingUp className="h-4 w-4 text-green-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Engagement</p>
                <p className="text-lg font-bold">{(totalEngagement / 1000).toFixed(1)}K</p>
              </div>
              <Badge variant="secondary" className="gap-1">
                <ArrowUpRight className="h-3 w-3" /> 18%
              </Badge>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-purple-500/10 p-2">
                <Clock className="h-4 w-4 text-purple-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Avg Watch %</p>
                <p className="text-lg font-bold">{avgWatchPct.toFixed(0)}%</p>
              </div>
              <Badge variant="secondary" className="gap-1">
                <ArrowUpRight className="h-3 w-3" /> 5%
              </Badge>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-orange-500/10 p-1">
                <Image src="/logo-gold.png" alt="Disruptors" width={24} height={24} className="h-6 w-auto" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Pipeline Items</p>
                <p className="text-lg font-bold">{mockContentItems.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Recent Pipeline Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockContentItems.slice(0, 5).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.topic_title}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.assignee_name
                      ? `Assigned to ${item.assignee_name}`
                      : "Unassigned"}{" "}
                    · {new Date(item.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <Badge
                    variant={
                      item.priority === "urgent"
                        ? "destructive"
                        : item.priority === "high"
                        ? "default"
                        : "secondary"
                    }
                    className="text-[10px]"
                  >
                    {item.priority}
                  </Badge>
                  <Badge variant="outline" className="text-[10px] capitalize">
                    {item.kanban_stage.replace("_", " ")}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
