"use client";
import Link from "next/link";
import { BarChart3, TrendingUp, Download, Calendar, FileText } from "lucide-react";
import { mockMonthlyData, mockMinistryPerformance, mockLGAPerformance, mockProgressReports, mockProjects } from "@/lib/mockData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { formatNaira } from "@/lib/utils";

const reportGallery = mockProgressReports.map((report) => ({
  ...report,
  project: mockProjects.find((project) => project.id === report.projectId),
})).filter((item) => item.project);

export default function GovernorReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Executive Reports</h1>
          <p className="text-[#8BA3BE] text-sm mt-1">Comprehensive performance analytics across all ministries and LGAs</p>
        </div>
        <Link href="/api/dashboard/stats" className="btn-primary flex items-center gap-2 text-sm">
          <Download className="w-4 h-4" /> Export PDF
        </Link>
      </div>

      {/* Monthly spend */}
      <div className="card p-6">
        <h2 className="font-semibold text-white mb-4 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-green-400" /> Monthly Budget Utilization (₦ Billions)</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={mockMonthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="month" tick={{ fill: "#8BA3BE", fontSize: 12 }} axisLine={false} />
            <YAxis tick={{ fill: "#8BA3BE", fontSize: 12 }} axisLine={false} />
            <Tooltip contentStyle={{ background: "#0A1628", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#EDF2FF" }} />
            <Bar dataKey="budget" name="Budget (₦B)" fill="#00C864" radius={[4,4,0,0]} />
            <Bar dataKey="spent" name="Spent (₦B)" fill="#F5A623" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Completion trend */}
      <div className="card p-6">
        <h2 className="font-semibold text-white mb-4 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-cyan-400" /> Project Completion Trend</h2>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={mockMonthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="month" tick={{ fill: "#8BA3BE", fontSize: 12 }} axisLine={false} />
            <YAxis tick={{ fill: "#8BA3BE", fontSize: 12 }} axisLine={false} />
            <Tooltip contentStyle={{ background: "#0A1628", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#EDF2FF" }} />
            <Line type="monotone" dataKey="completedProjects" name="Completed" stroke="#00C864" strokeWidth={2} dot={{ fill: "#00C864" }} />
            <Line type="monotone" dataKey="newProjects" name="New" stroke="#06B6D4" strokeWidth={2} dot={{ fill: "#06B6D4" }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Ministry table */}
      <div className="card p-6">
        <h2 className="font-semibold text-white mb-4 flex items-center gap-2"><FileText className="w-5 h-5 text-amber-400" /> Ministry Performance Report</h2>
        <div className="overflow-x-auto">
          <table className="data-table w-full">
            <thead><tr><th>Ministry</th><th>Projects</th><th>Completed</th><th>Budget</th><th>Score</th></tr></thead>
            <tbody>
              {mockMinistryPerformance.map((m) => (
                <tr key={m.ministry}>
                  <td className="text-white font-medium">{m.ministry}</td>
                  <td>{m.totalProjects}</td>
                  <td>{m.completedProjects}</td>
                  <td>{formatNaira(m.totalBudget)}</td>
                  <td><span className={`badge ${m.performanceScore >= 80 ? "badge-success" : m.performanceScore >= 60 ? "badge-warning" : "badge-danger"}`}>{m.performanceScore}%</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="font-semibold text-white flex items-center gap-2"><FileText className="w-5 h-5 text-cyan-400" /> Report Evidence Gallery</h2>
            <p className="text-sm text-[#8BA3BE] mt-1">Images, videos, notes, and map-axis links from the latest submitted field reports.</p>
          </div>
          <Link href="/projects/map" className="btn-ghost text-xs py-1.5 px-3">Open full map</Link>
        </div>
        <div className="space-y-5">
          {reportGallery.map((entry) => (
            <div key={entry.id} className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <Link href={`/projects/${entry.project?.id}`} className="text-white font-medium hover:text-green-300 transition-colors">{entry.project?.title}</Link>
                  <p className="text-xs text-[#4A6580] mt-1">{entry.submittedByName} · {entry.reportDate.toLocaleDateString("en-NG")}</p>
                </div>
                <Link href={`/projects/map?projectId=${entry.project?.id}&reportId=${entry.id}`} className="text-xs text-cyan-300 hover:text-white transition-colors">Open map axis</Link>
              </div>
              <p className="text-sm text-[#8BA3BE] leading-6 mt-3">{entry.description}</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
                {entry.imageUrls.slice(0, 2).map((url) => (
                  <img key={url} src={url} alt={`${entry.project?.title} evidence`} className="h-36 w-full rounded-xl border border-white/8 object-cover" />
                ))}
                {entry.videoUrls.slice(0, 1).map((url) => (
                  <img key={url} src={url} alt={`${entry.project?.title} video evidence`} className="h-36 w-full rounded-xl border border-white/8 object-cover" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
