"use client";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { mockMonthlyData, mockProjects } from "@/lib/mockData";
import { formatNaira } from "@/lib/utils";

const ministryStats = [
  { name: "Total Projects", value: 12, color: "text-cyan-400" },
  { name: "On Schedule", value: 7, color: "text-green-400" },
  { name: "Delayed", value: 3, color: "text-yellow-400" },
  { name: "Budget Utilized", value: "72%", color: "text-blue-400" },
];

export default function CommissionerReportsPage() {
  const completed = mockProjects.filter((p) => p.status === "COMPLETED").length;
  const inProgress = mockProjects.filter((p) => p.status === "IN_PROGRESS").length;
  const delayed = mockProjects.filter((p) => p.status === "DELAYED").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Ministry Reports</h1>
        <p className="text-[#8BA3BE] text-sm mt-1">Performance overview for Ministry of Works & Infrastructure</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {ministryStats.map((s) => (
          <div key={s.name} className="card p-4 text-center">
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-[#8BA3BE] mt-1">{s.name}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly spending */}
        <div className="card p-5">
          <h3 className="font-semibold text-white mb-4">Monthly Budget Expenditure (₦M)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={mockMonthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3A5F" />
              <XAxis dataKey="month" stroke="#4A6580" tick={{ fontSize: 11 }} />
              <YAxis stroke="#4A6580" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ background: "#0D2137", border: "1px solid #1E3A5F", borderRadius: 8, color: "#fff" }} />
              <Bar dataKey="disbursed" fill="#00C864" radius={[4, 4, 0, 0]} name="Disbursed (₦M)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Completion trend */}
        <div className="card p-5">
          <h3 className="font-semibold text-white mb-4">Project Completion Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={mockMonthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E3A5F" />
              <XAxis dataKey="month" stroke="#4A6580" tick={{ fontSize: 11 }} />
              <YAxis stroke="#4A6580" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ background: "#0D2137", border: "1px solid #1E3A5F", borderRadius: 8, color: "#fff" }} />
              <Line type="monotone" dataKey="completedProjects" stroke="#06B6D4" strokeWidth={2} dot={{ fill: "#06B6D4", r: 3 }} name="Completed" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Project summary table */}
      <div className="card p-5">
        <h3 className="font-semibold text-white mb-4">Project Status Summary</h3>
        <div className="overflow-x-auto">
          <table className="data-table w-full">
            <thead>
              <tr>
                <th>Project</th>
                <th>LGA</th>
                <th>Budget</th>
                <th>Progress</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {mockProjects.map((p) => (
                <tr key={p.id}>
                  <td className="font-medium">{p.title}</td>
                  <td>{p.lga}</td>
                  <td>{formatNaira(p.contractValue)}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="progress-bar-track flex-1">
                        <div className="progress-bar-fill" style={{ width: `${p.completionPercentage}%` }} />
                      </div>
                      <span className="text-xs text-white w-8">{p.completionPercentage}%</span>
                    </div>
                  </td>
                  <td><span className="badge badge-info">{p.status.replace("_"," ")}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
