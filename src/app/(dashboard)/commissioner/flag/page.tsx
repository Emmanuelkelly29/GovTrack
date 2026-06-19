"use client";
import { useState } from "react";
import { AlertTriangle, Flag, Send, CheckCircle } from "lucide-react";
import { mockProjects } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const FLAG_TYPES = [
  { value: "POOR_QUALITY", label: "Poor Quality Work", color: "text-orange-400" },
  { value: "WRONG_MATERIALS", label: "Wrong Materials Used", color: "text-yellow-400" },
  { value: "DELAYED", label: "Significant Delay", color: "text-red-400" },
  { value: "UNSAFE", label: "Safety Hazard", color: "text-red-500" },
  { value: "ABANDONED", label: "Project Abandoned", color: "text-red-600" },
  { value: "CORRUPTION", label: "Suspected Corruption", color: "text-purple-400" },
];

export default function CommissionerFlagPage() {
  const [selected, setSelected] = useState("");
  const [flagType, setFlagType] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !flagType) return;
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setSelected(""); setFlagType(""); setNotes(""); }, 4000);
  };

  const project = mockProjects.find((p) => p.id === selected);

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Flag a Project</h1>
        <p className="text-[#8BA3BE] text-sm mt-1">Raise a formal quality or compliance flag — this triggers an alert to the Governor</p>
      </div>

      {submitted && (
        <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-3">
          <CheckCircle className="w-5 h-5" />
          Flag submitted successfully. The Governor and Admin have been notified.
        </div>
      )}

      <form onSubmit={handleSubmit} className="card p-6 space-y-5">
        {/* Select project */}
        <div>
          <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Select Project</label>
          <select value={selected} onChange={(e) => setSelected(e.target.value)} required className="input-field w-full">
            <option value="">— Choose a project —</option>
            {mockProjects.map((p) => (
              <option key={p.id} value={p.id}>{p.title} ({p.lga})</option>
            ))}
          </select>
        </div>

        {project && (
          <div className="p-3 rounded-xl bg-white/5 text-sm text-[#8BA3BE] space-y-1">
            <div>Contractor: <span className="text-white">{project.contractor}</span></div>
            <div>Progress: <span className="text-green-400 font-bold">{project.completionPercentage}%</span></div>
            <div>LGA: <span className="text-white">{project.lga}</span></div>
          </div>
        )}

        {/* Flag type */}
        <div>
          <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Flag Type</label>
          <div className="grid grid-cols-2 gap-2">
            {FLAG_TYPES.map((f) => (
              <button key={f.value} type="button" onClick={() => setFlagType(f.value)}
                className={cn("p-3 rounded-xl border text-sm text-left transition-all",
                  flagType === f.value ? "border-green-500/50 bg-green-500/10" : "border-white/10 bg-white/3 hover:bg-white/8")}>
                <Flag className={cn("w-4 h-4 mb-1", f.color)} />
                <div className={cn("font-medium", f.color)}>{f.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Detailed Observations</label>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={4}
            placeholder="Describe what you observed on-site..." className="input-field w-full resize-none" />
        </div>

        <button type="submit" disabled={!selected || !flagType}
          className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed">
          <Send className="w-4 h-4" /> Submit Flag
        </button>
      </form>
    </div>
  );
}
