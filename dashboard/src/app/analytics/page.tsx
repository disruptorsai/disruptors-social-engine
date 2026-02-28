"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Eye,
  TrendingUp,
  MessageCircle,
  Share2,
  Clock,
  ThumbsUp,
  ArrowUpRight,
} from "lucide-react";
import {
  mockAnalytics,
  mockWeeklyViews,
  mockPlatformBreakdown,
} from "@/lib/mock-data";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  Legend,
} from "recharts";
import { Platform } from "@/lib/types";

const platformLabels: Record<Platform, string> = {
  x: "X",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  meta: "Meta",
  youtube_shorts: "YT Shorts",
};

const platformChartColors: Record<Platform, string> = {
  x: "#71717a",
  linkedin: "#2563eb",
  instagram: "#ec4899",
  meta: "#3b82f6",
  youtube_shorts: "#ef4444",
};

const totalViews = mockAnalytics.reduce((sum, a) => sum + a.views, 0);
const totalLikes = mockAnalytics.reduce((sum, a) => sum + a.likes, 0);
const totalComments = mockAnalytics.reduce((sum, a) => sum + a.comments, 0);
const totalShares = mockAnalytics.reduce((sum, a) => sum + a.shares, 0);
const avgWatch =
  mockAnalytics.reduce((sum, a) => sum + a.avg_watch_percentage, 0) /
  mockAnalytics.length;

const overviewStats = [
  { label: "Total Views", value: `${(totalViews / 1000).toFixed(1)}K`, icon: Eye, change: "+24%", color: "text-blue-500", bg: "bg-blue-500/10" },
  { label: "Total Likes", value: `${(totalLikes / 1000).toFixed(1)}K`, icon: ThumbsUp, change: "+18%", color: "text-green-500", bg: "bg-green-500/10" },
  { label: "Comments", value: totalComments.toLocaleString(), icon: MessageCircle, change: "+31%", color: "text-orange-500", bg: "bg-orange-500/10" },
  { label: "Shares", value: `${(totalShares / 1000).toFixed(1)}K`, icon: Share2, change: "+12%", color: "text-purple-500", bg: "bg-purple-500/10" },
  { label: "Avg Watch %", value: `${avgWatch.toFixed(0)}%`, icon: Clock, change: "+5%", color: "text-cyan-500", bg: "bg-cyan-500/10" },
];

const pieData = mockPlatformBreakdown.map((item) => ({
  name: item.platform,
  value: item.views,
  color: item.color,
}));

const tooltipStyle = {
  backgroundColor: "hsl(0, 0%, 12%)",
  border: "1px solid hsl(0, 0%, 20%)",
  borderRadius: "8px",
  color: "white",
};

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
        <p className="text-sm text-muted-foreground">
          Track performance across platforms. Identify what works.
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        {overviewStats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className={`rounded-md p-1.5 ${stat.bg}`}>
                  <stat.icon className={`h-3.5 w-3.5 ${stat.color}`} />
                </div>
                <Badge variant="secondary" className="text-[9px] gap-0.5 text-green-400">
                  <ArrowUpRight className="h-2.5 w-2.5" />
                  {stat.change}
                </Badge>
              </div>
              <p className="text-xl font-bold">{stat.value}</p>
              <p className="text-[10px] text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Views Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockWeeklyViews}>
                  <defs>
                    <linearGradient id="analyticsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(210, 100%, 60%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(210, 100%, 60%)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="engagementGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(150, 100%, 50%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(150, 100%, 50%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 20%)" />
                  <XAxis dataKey="day" stroke="hsl(0, 0%, 45%)" fontSize={12} />
                  <YAxis stroke="hsl(0, 0%, 45%)" fontSize={12} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend />
                  <Area type="monotone" dataKey="views" stroke="hsl(210, 100%, 60%)" fill="url(#analyticsGrad)" strokeWidth={2} />
                  <Area type="monotone" dataKey="engagement" stroke="hsl(150, 100%, 50%)" fill="url(#engagementGrad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Platform Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                    {pieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-2">
              {mockPlatformBreakdown.map((item) => (
                <div key={item.platform} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span>{item.platform}</span>
                  </div>
                  <span className="font-medium">{(item.views / 1000).toFixed(1)}K</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Per-Platform Bar Chart */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Platform Performance Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={mockAnalytics.map((a) => ({
                  platform: platformLabels[a.platform],
                  views: a.views,
                  likes: a.likes,
                  comments: a.comments,
                  shares: a.shares,
                }))}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 20%)" />
                <XAxis dataKey="platform" stroke="hsl(0, 0%, 45%)" fontSize={12} />
                <YAxis stroke="hsl(0, 0%, 45%)" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Bar dataKey="views" fill="hsl(210, 100%, 60%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="likes" fill="hsl(150, 70%, 50%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="comments" fill="hsl(30, 100%, 60%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="shares" fill="hsl(270, 70%, 60%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Content Attribution */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Content Attribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockAnalytics.map((entry) => (
              <div key={entry.id} className="flex items-center justify-between rounded-lg border p-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{entry.topic_title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Badge
                      className="text-[9px] px-1.5 py-0"
                      style={{
                        backgroundColor: `${platformChartColors[entry.platform]}20`,
                        color: platformChartColors[entry.platform],
                      }}
                    >
                      {platformLabels[entry.platform]}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground">
                      {entry.avg_watch_percentage}% avg watch
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {(entry.views / 1000).toFixed(1)}K</span>
                  <span className="flex items-center gap-1"><ThumbsUp className="h-3 w-3" /> {entry.likes}</span>
                  <span className="flex items-center gap-1"><Share2 className="h-3 w-3" /> {entry.shares}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
