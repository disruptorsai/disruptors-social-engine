"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Users,
  Shield,
  Trash2,
  Database,
  Link2,
  Bell,
  Clock,
  Plus,
  Check,
  X,
  Settings as SettingsIcon,
  ExternalLink,
} from "lucide-react";

const teamMembers = [
  { name: "Kyle", email: "kyle@example.com", role: "owner", active: true },
  { name: "Marcus", email: "marcus@example.com", role: "editor", active: true },
  { name: "Sarah", email: "sarah@example.com", role: "reviewer", active: true },
  { name: "Alex", email: "alex@example.com", role: "viewer", active: false },
];

const integrations = [
  { name: "Supabase", status: "not_configured", description: "Database, Auth, Realtime" },
  { name: "Claude API", status: "not_configured", description: "Script generation & research" },
  { name: "VistaSocial", status: "not_configured", description: "Multi-platform publishing" },
  { name: "Slack", status: "not_configured", description: "Workflow notifications" },
  { name: "Google Drive", status: "not_configured", description: "Raw footage storage" },
  { name: "Reddit API", status: "not_configured", description: "Trend scraping" },
  { name: "X / Twitter API", status: "not_configured", description: "Trend scraping" },
  { name: "YouTube Data API", status: "not_configured", description: "Trend scraping" },
];

const roleColors: Record<string, string> = {
  owner: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  editor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  reviewer: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  viewer: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
};

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage team, integrations, retention policy, and system configuration.
        </p>
      </div>

      <Tabs defaultValue="team">
        <TabsList>
          <TabsTrigger value="team" className="gap-1.5">
            <Users className="h-3.5 w-3.5" /> Team
          </TabsTrigger>
          <TabsTrigger value="integrations" className="gap-1.5">
            <Link2 className="h-3.5 w-3.5" /> Integrations
          </TabsTrigger>
          <TabsTrigger value="retention" className="gap-1.5">
            <Database className="h-3.5 w-3.5" /> Data Retention
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-1.5">
            <Bell className="h-3.5 w-3.5" /> Notifications
          </TabsTrigger>
        </TabsList>

        {/* Team Tab */}
        <TabsContent value="team" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">Team Members</CardTitle>
                  <CardDescription>Manage who has access to the content engine.</CardDescription>
                </div>
                <Button size="sm" className="gap-1.5">
                  <Plus className="h-3.5 w-3.5" /> Invite
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {teamMembers.map((member) => (
                  <div key={member.email} className="flex items-center justify-between rounded-lg border p-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                        {member.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{member.name}</p>
                        <p className="text-xs text-muted-foreground">{member.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={`text-[10px] capitalize ${roleColors[member.role]}`}>
                        <Shield className="mr-1 h-2.5 w-2.5" />
                        {member.role}
                      </Badge>
                      {!member.active && (
                        <Badge variant="secondary" className="text-[10px] text-zinc-500">Inactive</Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Integrations Tab */}
        <TabsContent value="integrations" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Connected Services</CardTitle>
              <CardDescription>API keys and service connections for the engine.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {integrations.map((integration) => (
                  <div key={integration.name} className="flex items-center justify-between rounded-lg border p-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                        <Link2 className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{integration.name}</p>
                        <p className="text-xs text-muted-foreground">{integration.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-[10px] text-yellow-400 border-yellow-500/20">
                        <Clock className="mr-1 h-2.5 w-2.5" /> Not Configured
                      </Badge>
                      <Button size="sm" variant="outline" className="h-7 text-xs gap-1">
                        <SettingsIcon className="h-3 w-3" /> Configure
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Data Retention Tab */}
        <TabsContent value="retention" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Retention Policy</CardTitle>
              <CardDescription>Control how long posted content and associated data are stored.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium">Max Age After Posting (days)</label>
                  <Input type="number" defaultValue={30} className="mt-1.5" />
                  <p className="text-[10px] text-muted-foreground mt-1">
                    Items older than this will be eligible for cleanup.
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium">Max Posted Items</label>
                  <Input type="number" defaultValue={100} className="mt-1.5" />
                  <p className="text-[10px] text-muted-foreground mt-1">
                    Keep only this many items in the Posted column.
                  </p>
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Archive Before Deleting</p>
                  <p className="text-xs text-muted-foreground">
                    Save a copy to the archive table before permanent deletion.
                  </p>
                </div>
                <Badge variant="outline" className="text-[10px] text-green-400 border-green-500/20">
                  <Check className="mr-1 h-2.5 w-2.5" /> Enabled
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Cleanup Frequency</p>
                  <p className="text-xs text-muted-foreground">
                    How often the system checks for expired items.
                  </p>
                </div>
                <Badge variant="secondary" className="text-[10px]">Daily</Badge>
              </div>

              <Button className="gap-1.5">
                <Check className="h-3.5 w-3.5" /> Save Retention Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Slack Notification Rules</CardTitle>
              <CardDescription>
                Configure which workflow transitions trigger Slack messages.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { event: "Moved to Edit", description: "Raw footage uploaded, ready for editing team", enabled: true },
                  { event: "Moved to Review", description: "Editing complete, awaiting Kyle's approval", enabled: true },
                  { event: "Approved to Post", description: "Content approved, publishing automation triggered", enabled: true },
                  { event: "Published", description: "Content is live across all platforms", enabled: true },
                ].map((rule) => (
                  <div key={rule.event} className="flex items-center justify-between rounded-lg border p-3">
                    <div>
                      <p className="text-sm font-medium">{rule.event}</p>
                      <p className="text-xs text-muted-foreground">{rule.description}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className={`text-[10px] ${
                        rule.enabled
                          ? "text-green-400 border-green-500/20"
                          : "text-zinc-500 border-zinc-500/20"
                      }`}
                    >
                      {rule.enabled ? (
                        <span className="flex items-center gap-1"><Check className="h-2.5 w-2.5" /> Active</span>
                      ) : (
                        <span className="flex items-center gap-1"><X className="h-2.5 w-2.5" /> Disabled</span>
                      )}
                    </Badge>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              <div>
                <label className="text-sm font-medium">Slack Channel</label>
                <Input defaultValue="#content-pipeline" className="mt-1.5 max-w-xs" />
              </div>

              <Button className="mt-4 gap-1.5">
                <Check className="h-3.5 w-3.5" /> Save Notification Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
