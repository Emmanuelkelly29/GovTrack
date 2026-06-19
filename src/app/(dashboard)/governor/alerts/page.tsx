"use client";
import Link from "next/link";
import { useState } from "react";
import { AlertTriangle, Bell, CheckCircle, Clock, Filter, Search, RefreshCw } from "lucide-react";
import { mockAlerts } from "@/lib/mockData";
import { getAlertConfig, formatDate, timeAgo } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function GovernorAlertsPage() {
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  const filtered = mockAlerts.filter((a) => {
    const matchLevel = filter === "ALL" || a.level === filter;
    const matchSearch = a.projectTitle.toLowerCase().includes(search.toLowerCase());
    return matchLevel && matchSearch;
  });

  const counts = {
    ALL: mockAlerts.length,
    FLASHING_RED: mockAlerts.filter((a) => a.level === "FLASHING_RED").length,
    RED: mockAlerts.filter((a) => a.level === "RED").length,
    YELLOW: mockAlerts.filter((a) => a.level === "YELLOW").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Project Alerts</h1>
          <p className="text-[#8BA3BE] text-sm mt-1">{mockAlerts.filter((a) => !a.isRead).length} unread alerts requiring attention</p>
        </div>
        <button onClick={() => window.location.reload()} className="btn-ghost flex items-center gap-2 text-sm">
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Alerts", count: counts.ALL, color: "text-white", bg: "bg-white/5" },
          { label: "Critical (Flashing)", count: counts.FLASHING_RED, color: "text-red-400", bg: "bg-red-500/10" },
          { label: "Red Alerts", count: counts.RED, color: "text-orange-400", bg: "bg-orange-500/10" },
          { label: "Warnings", count: counts.YELLOW, color: "text-yellow-400", bg: "bg-yellow-500/10" },
        ].map((s) => (
          <div key={s.label} className={cn("card p-4", s.bg)}>
            <div className={cn("text-2xl font-bold", s.color)}>{s.count}</div>
            <div className="text-xs text-[#8BA3BE] mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters + Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4A6580]" size={16} />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search alerts..." className="input-field pl-9 w-full" />
        </div>
        <div className="flex gap-2">
          {["ALL", "FLASHING_RED", "RED", "YELLOW"].map((lvl) => (
            <button key={lvl} onClick={() => setFilter(lvl)}
              className={cn("text-xs px-3 py-2 rounded-lg border transition-colors",
                filter === lvl ? "bg-green-500/20 border-green-500/40 text-green-400" : "bg-white/5 border-white/10 text-[#8BA3BE] hover:bg-white/10")}>
              {lvl === "FLASHING_RED" ? "🔴 Critical" : lvl === "RED" ? "🟠 Red" : lvl === "YELLOW" ? "🟡 Warning" : "All"}
            </button>
          ))}
        </div>
      </div>

      {/* Alert cards */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="card p-10 text-center text-[#4A6580]">No alerts match your filter.</div>
        ) : filtered.map((alert) => {
          const cfg = getAlertConfig(alert.level);
          return (
            <div key={alert.id} className={cn("card p-5 border-l-4", alert.level === "FLASHING_RED" ? "border-red-500 animate-pulse" : alert.level === "RED" ? "border-orange-500" : "border-yellow-500")}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className={cn("w-5 h-5 mt-0.5 flex-shrink-0", alert.level === "FLASHING_RED" ? "text-red-400" : alert.level === "RED" ? "text-orange-400" : "text-yellow-400")} />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn("text-xs px-2 py-0.5 rounded-full font-semibold", cfg.badge)}>{cfg.label}</span>
                      {!alert.isRead && <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-400">NEW</span>}
                    </div>
                    <h3 className="font-semibold text-white">{alert.projectTitle}</h3>
                    <p className="text-sm text-[#8BA3BE] mt-1">{alert.message}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-[#4A6580]">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{alert.daysOverdue} days overdue</span>
                      <span>{timeAgo(alert.createdAt)}</span>
                    </div>
                  </div>
                </div>
                <Link href={`/projects/${alert.projectId}`} className="btn-ghost text-xs px-3 py-1.5 flex-shrink-0">View Project</Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
