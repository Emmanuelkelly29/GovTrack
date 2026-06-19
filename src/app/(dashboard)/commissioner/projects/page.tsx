"use client";
import Link from "next/link";
import { useState } from "react";
import { Search, ArrowUpRight } from "lucide-react";
import { mockProjects } from "@/lib/mockData";
import { getStatusConfig, formatNaira, daysRemaining } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function CommissionerProjectsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const ministry = "Ministry of Works & Infrastructure";
  const projects = mockProjects.filter((p) => p.ministry === ministry || true); // show all for demo
  const filtered = projects.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.lga.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "ALL" || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const statuses = ["ALL", "IN_PROGRESS", "COMPLETED", "DELAYED", "SUSPENDED"];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Ministry Projects</h1>
        <p className="text-[#8BA3BE] text-sm mt-1">{filtered.length} projects under your supervision</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4A6580]" size={16} />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..." className="input-field pl-9 w-full" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input-field w-48">
          {statuses.map((s) => <option key={s} value={s}>{s === "ALL" ? "All Statuses" : s.replace("_"," ")}</option>)}
        </select>
      </div>

      <div className="space-y-3">
        {filtered.map((p) => {
          const cfg = getStatusConfig(p.status);
          const days = daysRemaining(p.endDate);
          return (
            <div key={p.id} className="card p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn("badge", cfg.badge)}>{cfg.label}</span>
                    {p.alertLevel && <span className="badge badge-danger">{p.alertLevel}</span>}
                  </div>
                  <Link href={`/projects/${p.id}`} className="font-semibold text-white hover:text-green-300 transition-colors inline-flex items-center gap-1">
                    {p.title}
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <p className="text-sm text-[#8BA3BE] mt-1">{p.lga} · {p.ministry}</p>
                  <p className="text-xs text-[#4A6580] mt-1">Contractor: {p.contractorName || "Pending assignment"}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-lg font-bold text-green-400">{p.completionPercentage}%</div>
                  <div className="text-xs text-[#8BA3BE]">{days > 0 ? `${days} days left` : `${Math.abs(days)} days overdue`}</div>
                  <div className="text-xs text-[#4A6580] mt-1">{formatNaira(p.budget, true)}</div>
                </div>
              </div>
              <div className="mt-3">
                <div className="progress-bar-track">
                  <div className="progress-bar-fill" style={{ width: `${p.completionPercentage}%` }} />
                </div>
              </div>
              <div className="mt-3 flex justify-end">
                <Link href={`/projects/${p.id}`} className="btn-ghost text-xs py-1.5 px-3">Open project detail</Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
