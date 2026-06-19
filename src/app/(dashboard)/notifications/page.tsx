"use client";
import Link from "next/link";

import { Bell, Clock3, Filter } from "lucide-react";
import { mockAlerts } from "@/lib/mockData";
import { formatDateTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Notifications</h1>
          <p className="text-[#8BA3BE] text-sm mt-1">System alerts, oversight reminders, and escalations</p>
        </div>
        <Link href="/governor/alerts" className="btn-ghost py-2 px-3 text-sm">
          <Filter className="w-4 h-4" /> Latest first
        </Link>
      </div>

      <div className="card p-5 space-y-3">
        {mockAlerts.map((alert) => (
          <div key={alert.id} className="rounded-2xl border border-white/8 bg-white/3 p-4 flex gap-3">
            <div className={cn(
              "mt-1 h-9 w-9 rounded-xl flex items-center justify-center flex-shrink-0",
              alert.level === "FLASHING_RED"
                ? "bg-red-500/15 text-red-400"
                : alert.level === "RED"
                  ? "bg-red-500/10 text-red-300"
                  : alert.level === "YELLOW"
                    ? "bg-yellow-500/10 text-yellow-300"
                    : "bg-cyan-500/10 text-cyan-300"
            )}>
              <Bell className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className={cn(
                  "badge",
                  alert.level === "FLASHING_RED" || alert.level === "RED"
                    ? "badge-danger"
                    : alert.level === "YELLOW"
                      ? "badge-warning"
                      : "badge-info"
                )}>
                  {alert.level.replace("_", " ")}
                </span>
                <Link href={`/projects/${alert.projectId}`} className="text-white font-medium hover:text-green-300 transition-colors">{alert.projectTitle}</Link>
              </div>
              <p className="text-sm text-[#8BA3BE] mt-2">{alert.message}</p>
              <div className="mt-2 flex items-center gap-2 text-xs text-[#4A6580]">
                <Clock3 className="w-3.5 h-3.5" />
                {formatDateTime(alert.createdAt)}
              </div>
            </div>
            <Link href={`/projects/${alert.projectId}`} className="self-start btn-ghost text-xs py-1.5 px-3">Open project</Link>
          </div>
        ))}
      </div>
    </div>
  );
}