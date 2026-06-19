"use client";
import { Shield, BarChart3, ClipboardList, AlertTriangle, CheckCircle, Clock, TrendingUp } from "lucide-react";
import { mockProjects, mockAlerts } from "@/lib/mockData";
import { formatNaira, getStatusConfig } from "@/lib/utils";
import { cn } from "@/lib/utils";

const auditStats = [
  { label: "Inspections This Month", value: "14", icon: ClipboardList, color: "text-cyan-400", bg: "bg-cyan-400/10" },
  { label: "Flags Raised", value: "3", icon: AlertTriangle, color: "text-red-400", bg: "bg-red-400/10" },
  { label: "Projects Cleared", value: "8", icon: CheckCircle, color: "text-green-400", bg: "bg-green-400/10" },
  { label: "Pending Review", value: "5", icon: Clock, color: "text-yellow-400", bg: "bg-yellow-400/10" },
];

export default function AuditorPage() {
  const flagged = mockProjects.filter((p) => p.alertLevel === "FLASHING_RED" || p.alertLevel === "RED" || p.alertLevel === "YELLOW");
  const cleared = mockProjects.filter((p) => p.status === "COMPLETED");
  const inProgress = mockProjects.filter((p) => p.status === "ONGOING");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Auditor Dashboard</h1>
          <p className="text-[#8BA3BE] text-sm mt-1">Real-time audit intelligence for Ogun State projects</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F5A623]/10 border border-[#F5A623]/20">
          <Shield className="w-4 h-4 text-[#F5A623]" />
          <span className="text-[#F5A623] text-sm font-medium">Auditor Access</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {auditStats.map((s) => (
          <div key={s.label} className="card p-4">
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-3", s.bg)}>
              <s.icon className={cn("w-5 h-5", s.color)} />
            </div>
            <div className={cn("text-2xl font-bold", s.color)}>{s.value}</div>
            <div className="text-[#8BA3BE] text-xs mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Flagged projects */}
        <div className="card p-5">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-400" /> Flagged / At-Risk Projects
          </h3>
          <div className="space-y-3">
            {flagged.length === 0 && <p className="text-[#4A6580] text-sm">No flagged projects at this time.</p>}
            {flagged.map((p) => {
              const cfg = getStatusConfig(p.status);
              return (
                <div key={p.id} className="p-3 rounded-xl bg-red-500/5 border border-red-500/15">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-medium text-white">{p.title}</h4>
                      <p className="text-xs text-[#8BA3BE]">{p.lga} · {p.contractorName || "Pending assignment"}</p>
                    </div>
                    <span className={cn("badge flex-shrink-0", cfg.badge)}>{cfg.label}</span>
                  </div>
                  <div className="mt-2">
                    <div className="progress-bar-track">
                      <div className="progress-bar-fill" style={{ width: `${p.completionPercentage}%` }} />
                    </div>
                    <div className="text-xs text-[#8BA3BE] mt-1">{p.completionPercentage}% complete · {formatNaira(p.budget)}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active project oversight */}
        <div className="card p-5">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-cyan-400" /> Active Project Oversight
          </h3>
          <div className="space-y-3">
            {inProgress.slice(0, 5).map((p) => (
              <div key={p.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{p.title}</p>
                  <p className="text-xs text-[#8BA3BE]">{p.lga}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-sm font-bold text-green-400">{p.completionPercentage}%</span>
                  <div className="w-16 progress-bar-track">
                    <div className="progress-bar-fill" style={{ width: `${p.completionPercentage}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent alerts */}
      <div className="card p-5">
        <h3 className="font-semibold text-white mb-4">Recent System Alerts</h3>
        <div className="space-y-2">
          {mockAlerts.slice(0, 6).map((a) => (
            <div key={a.id} className="flex items-start gap-3 py-2 border-b border-white/5 last:border-0">
              <div className={cn("w-2 h-2 rounded-full mt-1.5 flex-shrink-0",
                a.level === "FLASHING_RED" || a.level === "RED" ? "bg-red-400" : a.level === "YELLOW" ? "bg-yellow-400" : "bg-cyan-400")} />
              <div className="flex-1">
                <p className="text-sm text-white">{a.message}</p>
                <p className="text-xs text-[#4A6580]">{a.projectTitle} · {new Date(a.createdAt).toLocaleDateString()}</p>
              </div>
              <span className={cn("badge flex-shrink-0 text-xs",
                a.level === "FLASHING_RED" || a.level === "RED" ? "badge-danger" : a.level === "YELLOW" ? "badge-warning" : "badge-info")}>
                {a.level}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
