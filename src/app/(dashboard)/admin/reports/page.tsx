"use client";
import Link from "next/link";
import { BarChart3, Download, TrendingUp, PieChart } from "lucide-react";
import { mockDashboardStats, mockMonthlyData, mockMinistryPerformance } from "@/lib/mockData";
import { formatNaira, abbreviateNumber } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPie, Pie, Cell, Legend } from "recharts";

const COLORS = ["#00C864","#06B6D4","#F5A623","#EF4444","#8B5CF6","#F43F5E"];

const pieData = [
  { name: "Completed", value: mockDashboardStats.completedProjects },
  { name: "Ongoing", value: mockDashboardStats.ongoingProjects },
  { name: "Delayed", value: mockDashboardStats.delayedProjects },
  { name: "Suspended", value: mockDashboardStats.suspendedProjects },
  { name: "Abandoned", value: mockDashboardStats.abandonedProjects },
];

export default function AdminReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">System Reports</h1>
          <p className="text-[#8BA3BE] text-sm mt-1">Comprehensive analytics for system administrators</p>
        </div>
        <Link href="/api/dashboard/stats" className="btn-primary flex items-center gap-2 text-sm"><Download className="w-4 h-4" />Export</Link>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Projects", value: mockDashboardStats.totalProjects, color: "text-white" },
          { label: "Total Budget", value: formatNaira(mockDashboardStats.totalBudget), color: "text-green-400" },
          { label: "Utilised", value: formatNaira(mockDashboardStats.utilizedBudget), color: "text-cyan-400" },
          { label: "Active Contractors", value: mockDashboardStats.totalContractors, color: "text-amber-400" },
        ].map((k) => (
          <div key={k.label} className="card p-4">
            <div className={`text-xl font-bold ${k.color}`}>{k.value}</div>
            <div className="text-xs text-[#8BA3BE] mt-1">{k.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar chart */}
        <div className="card p-6">
          <h2 className="font-semibold text-white mb-4">Monthly Spend (₦B)</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={mockMonthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: "#8BA3BE", fontSize: 11 }} axisLine={false} />
              <YAxis tick={{ fill: "#8BA3BE", fontSize: 11 }} axisLine={false} />
              <Tooltip contentStyle={{ background: "#0A1628", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#EDF2FF" }} />
              <Bar dataKey="spent" name="Spent" fill="#00C864" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="card p-6">
          <h2 className="font-semibold text-white mb-4">Project Status Distribution</h2>
          <ResponsiveContainer width="100%" height={240}>
            <RechartsPie>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "#0A1628", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#EDF2FF" }} />
              <Legend formatter={(v) => <span style={{ color: "#8BA3BE" }}>{v}</span>} />
            </RechartsPie>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Ministry table */}
      <div className="card p-6">
        <h2 className="font-semibold text-white mb-4">Ministry Breakdown</h2>
        <div className="overflow-x-auto">
          <table className="data-table w-full">
            <thead><tr><th>Ministry</th><th>Total Projects</th><th>Completed</th><th>Budget</th><th>Score</th></tr></thead>
            <tbody>
              {mockMinistryPerformance.slice(0, 8).map((m) => (
                <tr key={m.ministry}>
                  <td className="text-white">{m.ministry}</td>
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
    </div>
  );
}
