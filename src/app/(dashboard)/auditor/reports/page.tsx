"use client";
import { useState } from "react";
import { FileSearch, Plus, Send, CheckCircle } from "lucide-react";
import { mockProjects } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const PAST_REPORTS = [
  { id: "AUD-2025-011", project: "Ijebu-Ode Ring Road", date: "2025-07-15", type: "Compliance Audit", status: "SUBMITTED", score: 86 },
  { id: "AUD-2025-010", project: "Sagamu Market Complex", date: "2025-07-08", type: "Quality Inspection", status: "APPROVED", score: 64 },
  { id: "AUD-2025-009", project: "Abeokuta Water Treatment", date: "2025-07-05", type: "Stop-Work Assessment", status: "APPROVED", score: 32 },
  { id: "AUD-2025-008", project: "Ilaro Road Dualisation", date: "2025-07-01", type: "Progress Audit", status: "APPROVED", score: 91 },
];

export default function AuditorReportsPage() {
  const [showForm, setShowForm] = useState(false);
  const [projectId, setProjectId] = useState("");
  const [reportType, setReportType] = useState("");
  const [findings, setFindings] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [score, setScore] = useState(50);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setShowForm(false); setProjectId(""); setFindings(""); setScore(50); }, 5000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Audit Reports</h1>
          <p className="text-[#8BA3BE] text-sm mt-1">Formal audit reports submitted to the Governor and Admin</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          <Plus className="w-4 h-4" /> New Report
        </button>
      </div>

      {submitted && (
        <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-3">
          <CheckCircle className="w-5 h-5" /> Audit report submitted and forwarded to the Governor.
        </div>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          <h3 className="font-semibold text-white">New Audit Report</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-[#8BA3BE] mb-2">Project</label>
              <select value={projectId} onChange={(e) => setProjectId(e.target.value)} required className="input-field w-full">
                <option value="">— Select project —</option>
                {mockProjects.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-[#8BA3BE] mb-2">Report Type</label>
              <select value={reportType} onChange={(e) => setReportType(e.target.value)} required className="input-field w-full">
                <option value="">— Select type —</option>
                {["Compliance Audit", "Quality Inspection", "Financial Audit", "Progress Audit", "Stop-Work Assessment", "Final Sign-Off"].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm text-[#8BA3BE] mb-2">
              Compliance Score: <span className={cn("font-bold", score >= 75 ? "text-green-400" : score >= 50 ? "text-yellow-400" : "text-red-400")}>{score}/100</span>
            </label>
            <input type="range" min={0} max={100} value={score} onChange={(e) => setScore(Number(e.target.value))} className="w-full accent-green-500" />
          </div>
          <div>
            <label className="block text-sm text-[#8BA3BE] mb-2">Key Findings</label>
            <textarea value={findings} onChange={(e) => setFindings(e.target.value)} rows={3} required
              placeholder="Describe your audit findings..." className="input-field w-full resize-none" />
          </div>
          <div>
            <label className="block text-sm text-[#8BA3BE] mb-2">Recommendations</label>
            <textarea value={recommendation} onChange={(e) => setRecommendation(e.target.value)} rows={3}
              placeholder="Provide actionable recommendations..." className="input-field w-full resize-none" />
          </div>
          <button type="submit" className="btn-primary">
            <Send className="w-4 h-4" /> Submit Report
          </button>
        </form>
      )}

      {/* Past reports */}
      <div className="card p-5">
        <h3 className="font-semibold text-white mb-4">Submitted Reports</h3>
        <div className="overflow-x-auto">
          <table className="data-table w-full">
            <thead>
              <tr>
                <th>Report ID</th>
                <th>Project</th>
                <th>Type</th>
                <th>Score</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {PAST_REPORTS.map((r) => (
                <tr key={r.id}>
                  <td className="font-mono text-xs text-[#8BA3BE]">{r.id}</td>
                  <td className="font-medium">{r.project}</td>
                  <td>{r.type}</td>
                  <td>
                    <span className={cn("font-bold", r.score >= 75 ? "text-green-400" : r.score >= 50 ? "text-yellow-400" : "text-red-400")}>
                      {r.score}
                    </span>
                  </td>
                  <td>{r.date}</td>
                  <td><span className={cn("badge", r.status === "APPROVED" ? "badge-success" : "badge-info")}>{r.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
