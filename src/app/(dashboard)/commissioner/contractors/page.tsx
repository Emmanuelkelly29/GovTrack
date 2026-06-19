"use client";
import { useState } from "react";
import { Search, Star, Award, TrendingUp } from "lucide-react";
import { mockContractors } from "@/lib/mockData";
import { cn, getScoreColor } from "@/lib/utils";

export default function CommissionerContractorsPage() {
  const [search, setSearch] = useState("");

  const filtered = mockContractors.filter((c) =>
    c.companyName.toLowerCase().includes(search.toLowerCase()) ||
    c.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Ministry Contractors</h1>
        <p className="text-[#8BA3BE] text-sm mt-1">Contractors engaged under your ministry with performance scores</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4A6580]" size={16} />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search contractors..." className="input-field pl-9 w-full max-w-sm" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((c) => (
          <div key={c.id} className="card p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-white">{c.companyName}</h3>
                <p className="text-sm text-[#8BA3BE] mt-0.5">{c.category}</p>
                <p className="text-xs text-[#4A6580]">RC: {c.rcNumber}</p>
              </div>
              <div className={cn("text-2xl font-bold", getScoreColor(c.performanceScore))}>
                {c.performanceScore}<span className="text-sm text-[#4A6580]">/100</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-white/5 rounded-lg p-2">
                <div className="text-white font-bold">{c.completedProjects}</div>
                <div className="text-[#4A6580] text-xs">Completed</div>
              </div>
              <div className="bg-white/5 rounded-lg p-2">
                <div className="text-white font-bold">{c.activeProjects}</div>
                <div className="text-[#4A6580] text-xs">Active</div>
              </div>
              <div className="bg-white/5 rounded-lg p-2">
                <div className="text-white font-bold">{c.defaultCount}</div>
                <div className="text-[#4A6580] text-xs">Defaults</div>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span className={cn("badge",
                c.isBlacklisted ? "badge-danger" :
                c.performanceScore >= 80 ? "badge-success" :
                c.performanceScore >= 60 ? "badge-warning" : "badge-danger")}>
                {c.isBlacklisted ? "Blacklisted" : c.performanceScore >= 80 ? "High Performer" : c.performanceScore >= 60 ? "Average" : "Underperformer"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
