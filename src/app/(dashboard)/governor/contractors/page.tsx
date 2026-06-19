"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { mockContractors } from "@/lib/mockData";
import { getScoreColor } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function GovernorContractorsPage() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"score" | "name">("score");

  const filtered = mockContractors
    .filter((c) => c.companyName.toLowerCase().includes(search.toLowerCase()) || c.directorName.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sort === "score" ? b.performanceScore - a.performanceScore : a.companyName.localeCompare(b.companyName));

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Contractor Overview</h1>
          <p className="text-[#8BA3BE] text-sm mt-1">{mockContractors.length} registered contractors — performance rankings</p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Contractors", value: mockContractors.length, icon: "🏗️" },
          { label: "Excellent (≥80)", value: mockContractors.filter((c) => c.performanceScore >= 80).length, icon: "⭐" },
          { label: "Average (60–79)", value: mockContractors.filter((c) => c.performanceScore >= 60 && c.performanceScore < 80).length, icon: "⚠️" },
          { label: "Poor (<60)", value: mockContractors.filter((c) => c.performanceScore < 60).length, icon: "🔴" },
        ].map((s) => (
          <div key={s.label} className="card p-4">
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="text-xl font-bold text-white">{s.value}</div>
            <div className="text-xs text-[#8BA3BE]">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search + Sort */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4A6580]" size={16} />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search contractors..." className="input-field pl-9 w-full" />
        </div>
        <select value={sort} onChange={(e) => setSort(e.target.value as any)} className="input-field w-40">
          <option value="score">Sort: Score</option>
          <option value="name">Sort: Name</option>
        </select>
      </div>

      {/* Contractor grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((c, i) => (
          <div key={c.id} className="card p-5 hover:shadow-card-hover transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center font-bold text-white text-sm">
                  #{i + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-white text-sm">{c.companyName}</h3>
                  <p className="text-xs text-[#4A6580]">Director: {c.directorName}</p>
                </div>
              </div>
              <div className={cn("text-lg font-bold", getScoreColor(c.performanceScore))}>{c.performanceScore}</div>
            </div>
            <div className="progress-bar-track mb-2">
              <div className="progress-bar-fill" style={{ width: `${c.performanceScore}%`, background: c.performanceScore >= 80 ? "#00C864" : c.performanceScore >= 60 ? "#F5A623" : "#EF4444" }} />
            </div>
            <div className="flex justify-between text-xs text-[#8BA3BE] mt-3">
              <span>✅ {c.completedProjects} completed</span>
              <span>🔄 {c.ongoingProjects} active</span>
              <span className={cn("font-medium", c.isVerified ? "text-green-400" : "text-yellow-400")}>{c.isVerified ? "Verified" : "Pending"}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
