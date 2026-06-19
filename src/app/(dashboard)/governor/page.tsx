"use client";

import Link from "next/link";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend,
} from "recharts";
import {
  FolderKanban, CheckCircle2, Clock, AlertTriangle, DollarSign,
  TrendingUp, TrendingDown, Building2, MapPin, Award, ChevronRight,
  ArrowUpRight, Zap, Eye, Calendar,
} from "lucide-react";
import Header from "@/components/layout/Header";
import {
  mockDashboardStats, mockAlerts, mockMinistryPerformance,
  mockLGAPerformance, mockMonthlyData, mockContractors, mockProjects,
} from "@/lib/mockData";
import { formatNaira, getScoreColor, getScoreGradient } from "@/lib/utils";

// ─── Chart colors ─────────────────────────────────────────────
const CHART_COLORS = {
  completed: "#00C864",
  ongoing:   "#06B6D4",
  delayed:   "#F59E0B",
  proposed:  "#8B5CF6",
};

const PIE_COLORS = ["#00C864", "#06B6D4", "#F59E0B", "#EF4444", "#8B5CF6"];

// ─── Stat Card Component ──────────────────────────────────────
function StatCard({
  title, value, subtitle, icon: Icon, trend, trendLabel,
  accentColor = "green", urgent = false,
}: {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ElementType;
  trend?: number;
  trendLabel?: string;
  accentColor?: "green" | "cyan" | "gold" | "red" | "purple";
  urgent?: boolean;
  href?: string;
}) {
  const colorMap = {
    green:  { icon: "text-green-400",  bg: "bg-green-500/10",  border: "border-green-500/20",  glow: "shadow-[0_0_20px_rgba(0,200,100,0.12)]" },
    cyan:   { icon: "text-cyan-400",   bg: "bg-cyan-500/10",   border: "border-cyan-500/20",   glow: "shadow-[0_0_20px_rgba(6,182,212,0.12)]" },
    gold:   { icon: "text-amber-400",  bg: "bg-amber-500/10",  border: "border-amber-500/20",  glow: "shadow-[0_0_20px_rgba(245,166,35,0.12)]" },
    red:    { icon: "text-red-400",    bg: "bg-red-500/10",    border: "border-red-500/20",    glow: "shadow-[0_0_20px_rgba(239,68,68,0.15)]"  },
    purple: { icon: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20", glow: "" },
  };
  const c = colorMap[accentColor];

  const content = (
    <>
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${c.icon}`} />
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-medium ${trend >= 0 ? "text-green-400" : "text-red-400"}`}>
            {trend >= 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div className="text-2xl font-black text-white mb-1">{value}</div>
      <div className="text-sm text-[#8BA3BE] font-medium">{title}</div>
      {subtitle && <div className="text-xs text-[#4A6580] mt-1">{subtitle}</div>}
      {trendLabel && <div className="text-xs text-[#4A6580] mt-1">{trendLabel}</div>}
    </>
  );

  if (href) {
    return <Link href={href} className={`stat-card block ${c.glow} ${urgent ? "border-red-500/30 bg-red-500/5" : ""} transition-transform hover:-translate-y-0.5`}>{content}</Link>;
  }

  return <div className={`stat-card ${c.glow} ${urgent ? "border-red-500/30 bg-red-500/5" : ""}`}>{content}</div>;
}

// ─── Custom Chart Tooltip ─────────────────────────────────────
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0A1628] border border-white/10 rounded-xl p-3 shadow-xl">
        <p className="text-white font-semibold text-sm mb-2">{label}</p>
        {payload.map((entry: any) => (
          <div key={entry.name} className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
            <span className="text-[#8BA3BE] capitalize">{entry.name}:</span>
            <span className="text-white font-bold">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// ─── Project status for pie chart ────────────────────────────
const pieData = [
  { name: "Completed",  value: 43  },
  { name: "Ongoing",    value: 67  },
  { name: "Delayed",    value: 18  },
  { name: "Suspended",  value: 5   },
  { name: "Proposed",   value: 15  },
];

export default function GovernorDashboard() {
  const s = mockDashboardStats;
  const budgetPct = Math.round((s.utilizedBudget / s.totalBudget) * 100);
  const today = new Date().toLocaleDateString("en-NG", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  return (
    <div className="min-h-screen bg-[#050D1B]">
      <Header
        title="Executive Dashboard"
        subtitle={`Good morning, Your Excellency · ${today}`}
        userName="H.E. Gov. Dapo Abiodun"
        userRole="Governor"
      />

      <div className="p-6 space-y-6 max-w-[1600px]">

        {/* ─── Welcome Banner ──────────────────────────────── */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#0A1F3A] via-[#0D2040] to-[#0A1628] border border-green-500/20 rounded-2xl p-6">
          <div className="absolute top-0 right-0 w-96 h-full bg-gradient-to-l from-green-500/5 to-transparent" />
          <div className="absolute -top-8 -right-8 w-40 h-40 bg-green-500/8 rounded-full blur-2xl" />
          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="pulse-dot green" style={{ width: 8, height: 8 }} />
                <span className="text-green-400 text-xs font-semibold uppercase tracking-wider">Live System</span>
              </div>
              <h2 className="text-2xl font-black text-white">
                Ogun State Project Command Center
              </h2>
              <p className="text-[#8BA3BE] mt-1 text-sm">
                Monitoring <strong className="text-white">{s.totalProjects} active projects</strong> across{" "}
                <strong className="text-white">20 LGAs</strong> · Total budget:{" "}
                <strong className="text-white">{formatNaira(s.totalBudget, true)}</strong>
              </p>
            </div>
            <div className="flex items-center gap-3">
              {s.redAlerts > 0 && (
                <div className="flex items-center gap-2 px-4 py-2 bg-red-500/15 border border-red-500/30 rounded-xl animate-pulse">
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                  <span className="text-red-300 font-semibold text-sm">
                    {s.redAlerts} Critical Alert{s.redAlerts > 1 ? "s" : ""}
                  </span>
                </div>
              )}
              <Link href="/governor/reports" className="btn-primary text-sm px-4 py-2">
                <Calendar className="w-4 h-4" />
                Monthly Report
              </Link>
            </div>
          </div>
        </div>

        {/* ─── Stats Grid ──────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          <StatCard
            title="Total Projects"
            value={s.totalProjects.toString()}
            icon={FolderKanban}
            trend={12}
            trendLabel="vs last quarter"
            accentColor="green"
            href="/projects"
          />
          <StatCard
            title="Ongoing"
            value={s.ongoingProjects.toString()}
            subtitle={`${Math.round((s.ongoingProjects / s.totalProjects) * 100)}% of total`}
            icon={Clock}
            accentColor="cyan"
            href="/projects"
          />
          <StatCard
            title="Completed"
            value={s.completedProjects.toString()}
            subtitle="This fiscal year"
            icon={CheckCircle2}
            trend={8}
            accentColor="green"
            href="/projects"
          />
          <StatCard
            title="Delayed"
            value={s.delayedProjects.toString()}
            subtitle={`${s.redAlerts} critical`}
            icon={AlertTriangle}
            accentColor="red"
            urgent
            href="/governor/alerts"
          />
          <StatCard
            title="Budget Utilized"
            value={formatNaira(s.utilizedBudget, true)}
            subtitle={`${budgetPct}% of ₦${(s.totalBudget / 1e9).toFixed(0)}B`}
            icon={DollarSign}
            accentColor="gold"
            href="/governor/reports"
          />
          <StatCard
            title="Avg Contractor Score"
            value={`${s.avgContractorScore}/100`}
            subtitle={`${s.totalContractors} contractors`}
            icon={Award}
            accentColor="purple"
            href="/governor/contractors"
          />
        </div>

        {/* ─── Alert Strip ─────────────────────────────────── */}
        <div className="space-y-2">
          {mockAlerts.filter((a) => !a.isRead).slice(0, 3).map((alert) => (
            <div
              key={alert.id}
              className={`flex items-center gap-4 px-5 py-3.5 rounded-xl border ${
                alert.level === "FLASHING_RED"
                  ? "bg-red-500/8 border-red-500/25 animate-pulse"
                  : "bg-yellow-500/6 border-yellow-500/20"
              }`}
            >
              <div
                className={`pulse-dot ${alert.level.includes("RED") ? "red" : "yellow"}`}
                style={{ width: 10, height: 10, flexShrink: 0 }}
              />
              <div className="flex-1 min-w-0">
                <span
                  className={`text-xs font-bold uppercase tracking-wider mr-2 ${
                    alert.level.includes("RED") ? "text-red-400" : "text-yellow-400"
                  }`}
                >
                  {alert.level === "FLASHING_RED" ? "CRITICAL" : alert.level === "RED" ? "OVERDUE" : "WARNING"}
                </span>
                <span className="text-white text-sm font-semibold">{alert.projectTitle}</span>
                <span className="text-[#8BA3BE] text-sm ml-2">— {alert.message}</span>
              </div>
              {alert.daysOverdue && alert.daysOverdue > 0 && (
                <span className="text-xs text-red-400 font-bold bg-red-500/10 px-2.5 py-1 rounded-lg whitespace-nowrap">
                  {alert.daysOverdue} days overdue
                </span>
              )}
              <Link href={`/projects/${alert.projectId}`} className="text-xs text-[#8BA3BE] hover:text-white transition-colors flex items-center gap-1 whitespace-nowrap">
                View <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
          ))}
        </div>

        {/* ─── Charts Row ──────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Monthly Activity Chart */}
          <div className="lg:col-span-2 card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-white font-bold text-base">Project Activity</h3>
                <p className="text-xs text-[#4A6580] mt-0.5">Monthly breakdown — 2026</p>
              </div>
              <div className="flex items-center gap-4">
                {Object.entries(CHART_COLORS).map(([key, color]) => (
                  <div key={key} className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
                    <span className="text-xs text-[#8BA3BE] capitalize">{key}</span>
                  </div>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={mockMonthlyData} barSize={14} barGap={3}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "#8BA3BE", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#8BA3BE", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                <Bar dataKey="completed" fill={CHART_COLORS.completed} radius={[3, 3, 0, 0]} />
                <Bar dataKey="ongoing"   fill={CHART_COLORS.ongoing}   radius={[3, 3, 0, 0]} />
                <Bar dataKey="delayed"   fill={CHART_COLORS.delayed}   radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Project Status Pie */}
          <div className="card p-6">
            <div className="mb-6">
              <h3 className="text-white font-bold text-base">Project Status</h3>
              <p className="text-xs text-[#4A6580] mt-0.5">Overall distribution</p>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {pieData.map((item, i) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: PIE_COLORS[i] }} />
                    <span className="text-xs text-[#8BA3BE]">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white font-bold">{item.value}</span>
                    <span className="text-xs text-[#4A6580]">
                      {Math.round((item.value / s.totalProjects) * 100)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ─── Ministry & LGA Performance ──────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Ministry Performance */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-white font-bold text-base">Ministry Performance</h3>
                <p className="text-xs text-[#4A6580] mt-0.5">Ranked by project score</p>
              </div>
              <Link href="/governor/reports" className="text-xs text-green-400 hover:text-green-300 transition-colors flex items-center gap-1">
                View all <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="space-y-4">
              {mockMinistryPerformance.slice(0, 6).map((m, i) => (
                <div key={m.ministry}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#4A6580] font-mono w-4">{i + 1}</span>
                      <span className="text-sm text-white font-medium truncate max-w-[200px]">
                        {m.ministry.replace("Ministry of ", "")}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[#8BA3BE]">
                        {m.completedProjects}/{m.totalProjects}
                      </span>
                      <span className={`text-sm font-black ${getScoreColor(m.performanceScore)}`}>
                        {m.performanceScore}%
                      </span>
                    </div>
                  </div>
                  <div className="progress-bar-track">
                    <div
                      className={`progress-bar-fill bg-gradient-to-r ${getScoreGradient(m.performanceScore)}`}
                      style={{ width: `${m.performanceScore}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* LGA Performance */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-white font-bold text-base">LGA Performance</h3>
                <p className="text-xs text-[#4A6580] mt-0.5">Top 10 local governments</p>
              </div>
              <Link href="/governor/map" className="text-xs text-green-400 hover:text-green-300 transition-colors flex items-center gap-1">
                View all <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="space-y-2">
              {mockLGAPerformance.slice(0, 8).map((lga, i) => (
                <div
                  key={lga.lga}
                  className="flex items-center gap-3 py-2 px-3 rounded-xl hover:bg-white/3 transition-colors cursor-pointer group"
                >
                  <span className="text-xs text-[#4A6580] font-mono w-5 flex-shrink-0">{i + 1}</span>
                  <MapPin className="w-3.5 h-3.5 text-[#4A6580] flex-shrink-0" />
                  <span className="text-sm text-white flex-1 group-hover:text-green-400 transition-colors">{lga.lga}</span>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className="text-xs text-[#8BA3BE]">{lga.totalProjects} proj.</span>
                    <div className="w-12 progress-bar-track">
                      <div
                        className={`progress-bar-fill h-full bg-gradient-to-r ${getScoreGradient(lga.performanceScore)}`}
                        style={{ width: `${lga.performanceScore}%`, height: "6px" }}
                      />
                    </div>
                    <span className={`text-sm font-black w-8 text-right ${getScoreColor(lga.performanceScore)}`}>
                      {lga.performanceScore}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ─── Budget Utilization Bar ───────────────────────── */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white font-bold text-base">Budget Utilization</h3>
              <p className="text-xs text-[#4A6580] mt-0.5">2025/2026 Fiscal Year</p>
            </div>
            <div className="text-right">
              <div className="text-lg font-black gradient-text">{budgetPct}%</div>
              <div className="text-xs text-[#4A6580]">utilized</div>
            </div>
          </div>
          <div className="w-full bg-white/5 rounded-full h-3 mb-4">
            <div
              className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-400"
              style={{ width: `${budgetPct}%` }}
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Approved Budget",   value: s.totalBudget,    color: "text-white" },
              { label: "Released Funds",    value: s.utilizedBudget, color: "text-green-400" },
              { label: "Remaining",         value: s.totalBudget - s.utilizedBudget, color: "text-[#8BA3BE]" },
            ].map(({ label, value, color }) => (
              <div key={label} className="bg-white/3 rounded-xl p-3 text-center">
                <div className={`font-black text-lg ${color}`}>{formatNaira(value, true)}</div>
                <div className="text-xs text-[#4A6580] mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── Top & Worst Contractors ──────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Performers */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-xl bg-green-500/15 border border-green-500/20 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-green-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm">Top Performing Contractors</h3>
                <p className="text-xs text-[#4A6580]">Highest performance scores</p>
              </div>
            </div>
            <div className="space-y-3">
              {mockContractors
                .filter((c) => c.performanceScore >= 75)
                .sort((a, b) => b.performanceScore - a.performanceScore)
                .slice(0, 4)
                .map((contractor, i) => (
                  <div key={contractor.id} className="flex items-center gap-3 p-3 bg-green-500/4 border border-green-500/10 rounded-xl">
                    <div className="w-7 h-7 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-green-400 font-black text-xs">#{i + 1}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-white font-semibold truncate">{contractor.companyName}</div>
                      <div className="text-xs text-[#4A6580]">
                        {contractor.completedProjects} completed · {contractor.ongoingProjects} ongoing
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className={`text-lg font-black ${getScoreColor(contractor.performanceScore)}`}>
                        {contractor.performanceScore}
                      </div>
                      <div className="text-xs text-[#4A6580]">/100</div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Worst Performers */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-xl bg-red-500/15 border border-red-500/20 flex items-center justify-center">
                <TrendingDown className="w-4 h-4 text-red-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm">Underperforming Contractors</h3>
                <p className="text-xs text-[#4A6580]">Require immediate attention</p>
              </div>
            </div>
            <div className="space-y-3">
              {mockContractors
                .filter((c) => c.performanceScore < 50)
                .sort((a, b) => a.performanceScore - b.performanceScore)
                .slice(0, 4)
                .map((contractor, i) => (
                  <div key={contractor.id} className="flex items-center gap-3 p-3 bg-red-500/4 border border-red-500/10 rounded-xl">
                    <div className="w-7 h-7 rounded-lg bg-red-500/15 flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-white font-semibold truncate">{contractor.companyName}</div>
                      <div className="text-xs text-[#4A6580]">
                        {contractor.delayedProjects} delayed · {contractor.ongoingProjects} ongoing
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className={`text-lg font-black ${getScoreColor(contractor.performanceScore)}`}>
                        {contractor.performanceScore}
                      </div>
                      <div className="text-xs text-[#4A6580]">/100</div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* ─── Recent Projects ──────────────────────────────── */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-white font-bold text-base">Recent Projects</h3>
              <p className="text-xs text-[#4A6580] mt-0.5">Latest project activity across the state</p>
            </div>
            <Link href="/projects" className="btn-ghost text-xs py-1.5 px-3">
              View all projects <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Ministry</th>
                  <th>LGA</th>
                  <th>Budget</th>
                  <th>Progress</th>
                  <th>Status</th>
                  <th>Alert</th>
                </tr>
              </thead>
              <tbody>
                {mockProjects.slice(0, 6).map((project) => (
                  <tr key={project.id}>
                    <td>
                      <div>
                        <div className="text-white font-medium text-sm">{project.title.slice(0, 40)}{project.title.length > 40 ? "..." : ""}</div>
                        <div className="text-xs text-[#4A6580]">{project.contractorName || "No contractor"}</div>
                      </div>
                    </td>
                    <td>
                      <span className="text-xs text-[#8BA3BE]">{project.ministry.replace("Ministry of ", "")}</span>
                    </td>
                    <td>
                      <span className="text-xs text-[#8BA3BE]">{project.lga}</span>
                    </td>
                    <td>
                      <span className="text-sm text-white font-medium">{formatNaira(project.budget, true)}</span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="w-16 progress-bar-track">
                          <div
                            className="progress-bar-fill"
                            style={{ width: `${project.completionPercentage}%` }}
                          />
                        </div>
                        <span className="text-xs text-[#8BA3BE] w-8">{project.completionPercentage}%</span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge text-xs ${
                        project.status === "COMPLETED" ? "bg-green-500/15 text-green-400 border border-green-500/25" :
                        project.status === "ONGOING"   ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/25" :
                        project.status === "DELAYED"   ? "bg-orange-500/15 text-orange-400 border border-orange-500/25" :
                        "bg-gray-500/15 text-gray-400 border border-gray-500/25"
                      }`}>
                        {project.status.replace("_", " ")}
                      </span>
                    </td>
                    <td>
                      <div className={`pulse-dot ${
                        project.alertLevel === "FLASHING_RED" ? "red" :
                        project.alertLevel === "RED" ? "red" :
                        project.alertLevel === "YELLOW" ? "yellow" : "green"
                      }`} style={{ width: 10, height: 10 }} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
