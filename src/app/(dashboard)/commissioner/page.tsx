"use client";

import Link from "next/link";
import {
  FolderKanban, CheckCircle2, Clock, AlertTriangle, DollarSign,
  Plus, ChevronRight, Flag, Wrench, TrendingUp, Eye,
} from "lucide-react";
import Header from "@/components/layout/Header";
import { mockProjects, mockContractors } from "@/lib/mockData";
import { formatNaira, getStatusConfig, getScoreColor } from "@/lib/utils";

// Commissioner sees Works ministry projects by default
const MINISTRY = "Ministry of Works & Infrastructure";
const ministryProjects = mockProjects.filter((p) => p.ministry === MINISTRY);

const stats = [
  { label: "Ministry Projects", value: "38", icon: FolderKanban, color: "text-green-400 bg-green-500/10", href: "/commissioner/projects" },
  { label: "Ongoing",           value: "18", icon: Clock,        color: "text-cyan-400 bg-cyan-500/10", href: "/commissioner/projects" },
  { label: "Completed",         value: "12", icon: CheckCircle2, color: "text-emerald-400 bg-emerald-500/10", href: "/commissioner/reports" },
  { label: "Delayed",           value: "8",  icon: AlertTriangle, color: "text-red-400 bg-red-500/10", href: "/commissioner/flag" },
];

export default function CommissionerDashboard() {
  return (
    <div className="min-h-screen bg-[#050D1B]">
      <Header
        title="Commissioner Dashboard"
        subtitle="Ministry of Works & Infrastructure"
        userName="Hon. Comm. Adekunle Akinlade"
        userRole="Commissioner"
      />

      <div className="p-6 space-y-6 max-w-[1400px]">
        {/* Ministry banner */}
        <div className="bg-gradient-to-r from-[#0A1F3A] to-[#0A1628] border border-cyan-500/20 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#4A6580] mb-1">Your Portfolio</p>
              <h2 className="text-xl font-black text-white">{MINISTRY}</h2>
              <p className="text-[#8BA3BE] text-sm mt-1">Total Budget: <strong className="text-white">₦12.4B</strong> · FY 2025/2026</p>
            </div>
            <Link href="/commissioner/projects" className="btn-primary text-sm">
              <Plus className="w-4 h-4" />
              New Project Proposal
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ label, value, icon: Icon, color, href }) => (
            <Link key={label} href={href} className="stat-card block transition-transform hover:-translate-y-0.5">
              <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-3`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-black text-white">{value}</div>
              <div className="text-sm text-[#8BA3BE] font-medium">{label}</div>
            </Link>
          ))}
        </div>

        {/* Projects Table */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-white font-bold text-base">Ministry Projects</h3>
              <p className="text-xs text-[#4A6580] mt-0.5">All projects under your ministry</p>
            </div>
            <div className="flex gap-2">
              <Link href="/commissioner/projects" className="btn-ghost text-xs py-1.5 px-3">
                <Eye className="w-3.5 h-3.5" /> Filter
              </Link>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>LGA</th>
                  <th>Budget</th>
                  <th>Contractor</th>
                  <th>Progress</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {(ministryProjects.length ? ministryProjects : mockProjects).slice(0, 6).map((project) => {
                  const sc = getStatusConfig(project.status);
                  return (
                    <tr key={project.id}>
                      <td>
                        <Link href={`/projects/${project.id}`} className="text-sm text-white font-medium hover:text-green-300 transition-colors">{project.title.slice(0, 38)}{project.title.length > 38 ? "..." : ""}</Link>
                        <div className="text-xs text-[#4A6580]">Due: {new Date(project.endDate).toLocaleDateString("en-NG")}</div>
                      </td>
                      <td><span className="text-xs text-[#8BA3BE]">{project.lga}</span></td>
                      <td><span className="text-sm text-white font-medium">{formatNaira(project.budget, true)}</span></td>
                      <td>
                        <span className="text-xs text-[#8BA3BE]">
                          {project.contractorName || <span className="text-[#4A6580]">Unassigned</span>}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <div className="w-16 progress-bar-track">
                            <div className="progress-bar-fill" style={{ width: `${project.completionPercentage}%` }} />
                          </div>
                          <span className="text-xs text-[#8BA3BE]">{project.completionPercentage}%</span>
                        </div>
                      </td>
                      <td>
                        <span className={`badge border text-xs ${sc.color} ${sc.bg} ${sc.border}`}>
                          {sc.label}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <Link href={`/projects/${project.id}`} className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors">View</Link>
                          <span className="text-[#4A6580]">·</span>
                          <Link href="/commissioner/flag" className="text-xs text-red-400 hover:text-red-300 transition-colors flex items-center gap-1">
                            <Flag className="w-3 h-3" /> Flag
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Flag a Project - Quality Control */}
        <div className="card p-6 border-red-500/15">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-red-500/15 border border-red-500/25 flex items-center justify-center">
              <Flag className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <h3 className="text-white font-bold text-base">Quality Control — Flag a Project</h3>
              <p className="text-xs text-[#4A6580]">Flag poor work, wrong materials, or unsafe conditions</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            {[
              { label: "Poor Quality",    emoji: "⚠️", color: "border-red-500/30 bg-red-500/8 hover:bg-red-500/12" },
              { label: "Wrong Materials", emoji: "🚫", color: "border-orange-500/30 bg-orange-500/8 hover:bg-orange-500/12" },
              { label: "Work Delayed",    emoji: "⏰", color: "border-yellow-500/30 bg-yellow-500/8 hover:bg-yellow-500/12" },
              { label: "Unsafe Work",     emoji: "☠️", color: "border-red-700/40 bg-red-900/10 hover:bg-red-900/15" },
            ].map(({ label, emoji, color }) => (
              <Link
                key={label}
                href="/commissioner/flag"
                className={`block p-4 rounded-xl border ${color} text-center transition-all cursor-pointer group`}
              >
                <div className="text-2xl mb-2">{emoji}</div>
                <div className="text-sm text-white font-semibold group-hover:text-red-300 transition-colors">{label}</div>
              </Link>
            ))}
          </div>
          <div className="p-3 bg-amber-500/8 border border-amber-500/20 rounded-xl">
            <p className="text-xs text-amber-400">
              ⚠️ Flagging a project notifies the Governor, contractor, and auditors immediately. A mandatory comment is required. The contractor must respond within 48 hours.
            </p>
          </div>
        </div>

        {/* Contractors under ministry */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-white font-bold text-base">Ministry Contractors</h3>
            <Link href="/commissioner/contractors" className="btn-ghost text-xs py-1.5 px-3">
              <Wrench className="w-3.5 h-3.5" /> Assign Contractor
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {mockContractors.slice(0, 4).map((c) => (
              <div key={c.id} className="flex items-center gap-3 p-4 bg-white/3 border border-white/8 rounded-xl hover:bg-white/5 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-white/8 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">
                    {c.companyName.split(" ").slice(0, 2).map((w) => w[0]).join("")}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white font-semibold truncate">{c.companyName}</div>
                  <div className="text-xs text-[#4A6580]">{c.ongoingProjects} active · {c.completedProjects} done</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className={`text-lg font-black ${getScoreColor(c.performanceScore)}`}>{c.performanceScore}</div>
                  <div className="text-xs text-[#4A6580]">/100</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
