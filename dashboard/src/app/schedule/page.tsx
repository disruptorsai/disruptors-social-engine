"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Separator } from "@/components/ui/separator";
import {
  CalendarClock,
  Clock,
  Plus,
  Check,
  X,
} from "lucide-react";
import { mockScheduleSlots, mockContentItems } from "@/lib/mock-data";
import { Platform } from "@/lib/types";

const platformLabels: Record<Platform, string> = {
  x: "X",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  meta: "Meta",
  youtube_shorts: "YT Shorts",
};

const platformColors: Record<Platform, string> = {
  x: "bg-zinc-700 text-white",
  linkedin: "bg-blue-600 text-white",
  instagram: "bg-pink-600 text-white",
  meta: "bg-blue-500 text-white",
  youtube_shorts: "bg-red-600 text-white",
};

const dayLabels: Record<string, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

const scheduledItems = mockContentItems.filter(
  (item) => item.kanban_stage === "to_post" && item.scheduled_post_time
);

export default function SchedulePage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Publishing Schedule</h1>
          <p className="text-sm text-muted-foreground">
            Manage posting windows and schedule content.
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> Add Time Slot
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calendar */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <CalendarClock className="h-4 w-4" /> Calendar
            </CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md"
            />
          </CardContent>
        </Card>

        {/* Upcoming Scheduled Posts */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Upcoming Scheduled Posts</CardTitle>
          </CardHeader>
          <CardContent>
            {scheduledItems.length > 0 ? (
              <div className="space-y-3">
                {scheduledItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.topic_title}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                        <Clock className="h-3 w-3" />
                        {item.scheduled_post_time &&
                          new Date(item.scheduled_post_time).toLocaleString("en-US", {
                            weekday: "short",
                            month: "short",
                            day: "numeric",
                            hour: "numeric",
                            minute: "2-digit",
                          })}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-[10px] text-green-400 border-green-500/20">
                        Approved
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-center text-sm text-muted-foreground">
                <CalendarClock className="h-8 w-8 mb-2 text-muted-foreground/40" />
                No posts currently scheduled.
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Weekly Schedule Grid */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Weekly Posting Windows</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockScheduleSlots.map((slot) => (
              <div
                key={slot.id}
                className={`flex items-center justify-between rounded-lg border p-3 transition-opacity ${
                  !slot.active ? "opacity-40" : ""
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-24">
                    <p className="text-sm font-medium">{dayLabels[slot.day_of_week]}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    {slot.time_utc} UTC
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {slot.platforms.map((platform) => (
                      <Badge
                        key={platform}
                        className={`text-[9px] px-1.5 py-0 ${platformColors[platform]}`}
                      >
                        {platformLabels[platform]}
                      </Badge>
                    ))}
                  </div>
                  <Separator orientation="vertical" className="h-4 mx-1" />
                  <Badge
                    variant="outline"
                    className={`text-[10px] ${
                      slot.active
                        ? "text-green-400 border-green-500/20"
                        : "text-zinc-500 border-zinc-500/20"
                    }`}
                  >
                    {slot.active ? (
                      <span className="flex items-center gap-1"><Check className="h-2.5 w-2.5" /> Active</span>
                    ) : (
                      <span className="flex items-center gap-1"><X className="h-2.5 w-2.5" /> Inactive</span>
                    )}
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
