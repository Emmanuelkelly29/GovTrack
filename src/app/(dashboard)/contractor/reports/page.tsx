"use client";
import Link from "next/link";
import { useState } from "react";
import { FileText, Upload, CheckCircle, ImageIcon, PlayCircle } from "lucide-react";
import { mockProjects, mockProgressReports } from "@/lib/mockData";

const REPORT_TYPES = ["Progress Update", "Milestone Completion", "Issue / Delay Report", "Material Delivery Note", "Final Completion Report"];

export default function ContractorReportsPage() {
  const [projectId, setProjectId] = useState("");
  const [reportType, setReportType] = useState("");
  const [periodFrom, setPeriodFrom] = useState("");
  const [periodTo, setPeriodTo] = useState("");
  const [completion, setCompletion] = useState(0);
  const [narrative, setNarrative] = useState("");
  const [challenges, setChallenges] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectId || !reportType) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setProjectId(""); setReportType(""); setNarrative(""); setChallenges(""); setCompletion(0);
    }, 5000);
  };

  const recentReports = [...mockProgressReports]
    .sort((left, right) => right.reportDate.getTime() - left.reportDate.getTime())
    .slice(0, 4)
    .map((report) => ({
      ...report,
      project: mockProjects.find((project) => project.id === report.projectId),
    }));

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Submit Progress Report</h1>
        <p className="text-[#8BA3BE] text-sm mt-1">Submit periodic updates on your active construction projects</p>
      </div>

      {submitted && (
        <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-3">
          <CheckCircle className="w-5 h-5" />
          Report submitted successfully and sent to the Commissioner for review.
        </div>
      )}

      <form onSubmit={handleSubmit} className="card p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Project</label>
            <select value={projectId} onChange={(e) => setProjectId(e.target.value)} required className="input-field w-full">
              <option value="">— Select project —</option>
              {mockProjects.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Report Type</label>
            <select value={reportType} onChange={(e) => setReportType(e.target.value)} required className="input-field w-full">
              <option value="">— Select type —</option>
              {REPORT_TYPES.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Period From</label>
            <input type="date" value={periodFrom} onChange={(e) => setPeriodFrom(e.target.value)} className="input-field w-full" />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Period To</label>
            <input type="date" value={periodTo} onChange={(e) => setPeriodTo(e.target.value)} className="input-field w-full" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#8BA3BE] mb-2">
            Completion Percentage: <span className="text-green-400 font-bold">{completion}%</span>
          </label>
          <input type="range" min={0} max={100} value={completion} onChange={(e) => setCompletion(Number(e.target.value))}
            className="w-full accent-green-500" />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Progress Narrative</label>
          <textarea value={narrative} onChange={(e) => setNarrative(e.target.value)} rows={4}
            required placeholder="Describe work completed during this period..." className="input-field w-full resize-none" />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Challenges & Observations</label>
          <textarea value={challenges} onChange={(e) => setChallenges(e.target.value)} rows={3}
            placeholder="Any challenges, delays, or issues encountered..." className="input-field w-full resize-none" />
        </div>

        <div className="p-3 rounded-xl border border-dashed border-white/20 text-center text-[#4A6580] text-sm">
          <Upload className="w-6 h-6 mx-auto mb-1" />
          Attach supporting photos/documents <br />
          <span className="text-xs">(Use the Uploads section to add media files. They will appear on the project detail page after submission.)</span>
        </div>

        <button type="submit" disabled={!projectId || !reportType}
          className="btn-primary w-full justify-center disabled:opacity-50">
          <FileText className="w-4 h-4" /> Submit Report
        </button>
      </form>

      {/* Previous reports */}
      <div className="card p-5">
        <h3 className="font-semibold text-white mb-4">Recent Reports</h3>
        <div className="space-y-3">
          {recentReports.map((report) => (
            <div key={report.id} className="flex items-center justify-between gap-3 py-2 border-b border-white/5 last:border-0">
              <div>
                <Link href={report.project ? `/projects/${report.project.id}` : "/projects"} className="text-sm font-medium text-white hover:text-green-300 transition-colors">
                  {report.project?.title ?? "Project report"}
                </Link>
                <div className="text-xs text-[#8BA3BE]">{report.status.replaceAll("_", " ")} · {report.reportDate.toLocaleDateString("en-NG")}</div>
                <div className="mt-1 flex items-center gap-3 text-[11px] text-[#4A6580]">
                  <span className="inline-flex items-center gap-1"><ImageIcon className="w-3 h-3" /> {report.imageUrls.length} images</span>
                  <span className="inline-flex items-center gap-1"><PlayCircle className="w-3 h-3" /> {report.videoUrls.length} videos</span>
                </div>
              </div>
              <span className={`badge ${report.status === "FLAGGED" ? "badge-danger" : report.status === "PENDING_REVIEW" ? "badge-warning" : "badge-info"}`}>
                {report.status.replaceAll("_", " ")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
