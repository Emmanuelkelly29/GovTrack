"use client";

import { useState } from "react";
import { CheckCircle, MessageSquare, Send } from "lucide-react";
import { mockProjects, OGUN_LGAS } from "@/lib/mockData";

const observationTypes = [
  "Community feedback",
  "Delayed workmanship",
  "Site safety concern",
  "Environmental issue",
  "Positive milestone update",
];

export default function LGAObservationsPage() {
  const [lga, setLga] = useState("Abeokuta South");
  const [projectId, setProjectId] = useState("");
  const [category, setCategory] = useState(observationTypes[0]);
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const localProjects = mockProjects.filter((project) => project.lga === lga);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!projectId || !details.trim()) {
      return;
    }

    setSubmitted(true);
    setProjectId("");
    setDetails("");

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-white">LGA Observations</h1>
        <p className="text-[#8BA3BE] text-sm mt-1">Record field observations from residents, supervisors, and site visits</p>
      </div>

      {submitted && (
        <div className="rounded-xl border border-green-500/20 bg-green-500/10 p-4 text-green-400 flex items-center gap-3">
          <CheckCircle className="w-5 h-5" />
          Observation submitted. It is now visible to the assigned ministry and system admin teams.
        </div>
      )}

      <form onSubmit={handleSubmit} className="card p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-[#8BA3BE] mb-2">Local Government Area</label>
            <select value={lga} onChange={(e) => setLga(e.target.value)} className="input-field w-full">
              {OGUN_LGAS.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#8BA3BE] mb-2">Observation Type</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="input-field w-full">
              {observationTypes.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm text-[#8BA3BE] mb-2">Project</label>
          <select value={projectId} onChange={(e) => setProjectId(e.target.value)} className="input-field w-full" required>
            <option value="">Select a local project</option>
            {localProjects.map((project) => (
              <option key={project.id} value={project.id}>{project.title}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-[#8BA3BE] mb-2">Observation Details</label>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            rows={5}
            className="input-field w-full resize-none"
            placeholder="Describe what was observed on site, who reported it, and any action required..."
            required
          />
        </div>

        <div className="rounded-2xl border border-dashed border-white/15 bg-white/3 p-4 text-sm text-[#8BA3BE]">
          <div className="flex items-center gap-2 text-white font-medium mb-1">
            <MessageSquare className="w-4 h-4 text-cyan-400" />
            Manual follow-up
          </div>
          Attachments, photos, and resident phone logs can be added when the backend storage service is connected.
        </div>

        <button type="submit" className="btn-primary justify-center w-full">
          <Send className="w-4 h-4" /> Submit Observation
        </button>
      </form>
    </div>
  );
}