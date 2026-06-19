"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Upload, FileText, Image, Video, MapPin, Clock,
  CheckCircle2, AlertTriangle, MessageSquare, Plus, Eye,
  Send, Calendar, Camera, Loader2,
} from "lucide-react";
import Header from "@/components/layout/Header";
import { mockProjects } from "@/lib/mockData";
import { formatNaira, formatDate } from "@/lib/utils";

// Contractor sees only their assigned projects
const myProjects = mockProjects.filter((p) => p.contractorId === "c1");

export default function ContractorDashboard() {
  const [uploadStep, setUploadStep] = useState<"idle" | "uploading" | "done">("idle");
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [extensionStep, setExtensionStep] = useState<"idle" | "submitting" | "done">("idle");

  const handleUpload = async () => {
    setUploadStep("uploading");
    await new Promise((r) => setTimeout(r, 2000));
    setUploadStep("done");
    setTimeout(() => setUploadStep("idle"), 3000);
  };

  const handleExtensionRequest = async () => {
    setExtensionStep("submitting");
    await new Promise((r) => setTimeout(r, 1500));
    setExtensionStep("done");
    setTimeout(() => setExtensionStep("idle"), 2500);
  };

  return (
    <div className="min-h-screen bg-[#050D1B]">
      <Header
        title="Contractor Portal"
        subtitle="Delta Works Construction Ltd — Project Reports"
        userName="Engr. Emmanuel Okonkwo"
        userRole="Contractor"
      />

      <div className="p-6 space-y-6 max-w-[1400px]">
        {/* Company Banner */}
        <div className="bg-gradient-to-r from-[#0A1F3A] to-[#0A1628] border border-amber-500/20 rounded-2xl p-5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="badge bg-green-500/15 text-green-400 border border-green-500/25 text-xs">✓ Verified</span>
                <span className="badge bg-amber-500/15 text-amber-400 border border-amber-500/25 text-xs">Score: 94/100</span>
              </div>
              <h2 className="text-xl font-black text-white">Delta Works Construction Ltd</h2>
              <p className="text-[#8BA3BE] text-sm mt-1">
                <strong className="text-white">2</strong> active projects · <strong className="text-white">12</strong> completed · CAC: RC-2018-091847
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-black gradient-text">94</div>
              <div className="text-xs text-[#8BA3BE]">Performance Score</div>
              <div className="text-xs text-[#4A6580]">out of 100</div>
            </div>
          </div>
        </div>

        {/* My Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(myProjects.length ? myProjects : mockProjects.slice(0, 2)).map((project) => (
            <div key={project.id} className="card p-5 hover:border-green-500/20">
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <h4 className="text-white font-bold text-sm">{project.title}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <MapPin className="w-3 h-3 text-[#4A6580]" />
                    <span className="text-xs text-[#8BA3BE]">{project.lga}, Ogun State</span>
                  </div>
                </div>
                <span className={`badge border text-xs flex-shrink-0 ${
                  project.status === "ONGOING"   ? "text-cyan-400 bg-cyan-500/15 border-cyan-500/25" :
                  project.status === "DELAYED"   ? "text-orange-400 bg-orange-500/15 border-orange-500/25" :
                  project.status === "COMPLETED" ? "text-green-400 bg-green-500/15 border-green-500/25" :
                  "text-gray-400 bg-gray-500/15 border-gray-500/25"
                }`}>
                  {project.status.replace("_", " ")}
                </span>
              </div>

              {/* Progress */}
              <div className="mb-4">
                <div className="flex justify-between mb-1.5">
                  <span className="text-xs text-[#8BA3BE]">Progress</span>
                  <span className="text-xs text-white font-bold">{project.completionPercentage}%</span>
                </div>
                <div className="progress-bar-track">
                  <div className="progress-bar-fill" style={{ width: `${project.completionPercentage}%` }} />
                </div>
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white/3 rounded-xl p-2.5">
                  <div className="text-xs text-[#4A6580]">Budget</div>
                  <div className="text-sm font-bold text-white">{formatNaira(project.budget, true)}</div>
                </div>
                <div className="bg-white/3 rounded-xl p-2.5">
                  <div className="text-xs text-[#4A6580]">Due Date</div>
                  <div className="text-sm font-bold text-white">{formatDate(project.endDate)}</div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setSelectedProject(project.id);
                    document.getElementById("progress-report-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="btn-primary text-xs py-2 px-3 flex-1 justify-center"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Submit Update
                </button>
                <Link href={`/projects/${project.id}`} className="btn-ghost text-xs py-2 px-3">
                  <Eye className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Upload Progress Report */}
        <div id="progress-report-form" className="card p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-green-500/15 border border-green-500/25 flex items-center justify-center">
              <Upload className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <h3 className="text-white font-bold text-base">Submit Progress Report</h3>
              <p className="text-xs text-[#4A6580]">
                GPS coordinates and timestamp are captured automatically. Every upload is verified.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Form */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Select Project</label>
                <select className="input-field" value={selectedProject ?? ""} onChange={(event) => setSelectedProject(event.target.value)}>
                  <option value="">Choose project...</option>
                  {(myProjects.length ? myProjects : mockProjects.slice(0, 2)).map((p) => (
                    <option key={p.id} value={p.id}>{p.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Completion % (Your Estimate)</label>
                <input type="range" min={0} max={100} defaultValue={60} className="w-full accent-green-500" />
                <div className="flex justify-between text-xs text-[#4A6580] mt-1">
                  <span>0%</span><span>50%</span><span>100%</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Progress Description</label>
                <textarea
                  className="input-field resize-none"
                  rows={4}
                  placeholder="Describe work done since last report. Be specific about materials used, sections completed, and challenges faced..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Expected Next Milestone</label>
                <input type="date" className="input-field" />
              </div>
            </div>

            {/* File Upload */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#8BA3BE] mb-2">
                  Upload Photos (Required)
                </label>
                <div className="border-2 border-dashed border-white/10 hover:border-green-500/30 rounded-xl p-6 text-center cursor-pointer transition-colors">
                  <Camera className="w-8 h-8 text-[#4A6580] mx-auto mb-2" />
                  <p className="text-sm text-[#8BA3BE]">Drop photos here or <span className="text-green-400">browse</span></p>
                  <p className="text-xs text-[#4A6580] mt-1">JPG, PNG · Max 10MB each · Up to 20 photos</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#8BA3BE] mb-2">
                  Upload Video (Optional but recommended)
                </label>
                <div className="border-2 border-dashed border-white/10 hover:border-green-500/30 rounded-xl p-4 text-center cursor-pointer transition-colors">
                  <Video className="w-6 h-6 text-[#4A6580] mx-auto mb-2" />
                  <p className="text-sm text-[#8BA3BE]">Upload site walkthrough video</p>
                  <p className="text-xs text-[#4A6580] mt-1">MP4 · Max 500MB</p>
                </div>
              </div>

              {/* Geo-location indicator */}
              <div className="flex items-center gap-3 p-3 bg-green-500/8 border border-green-500/20 rounded-xl">
                <MapPin className="w-4 h-4 text-green-400 flex-shrink-0" />
                <div>
                  <p className="text-xs text-green-400 font-semibold">GPS Auto-Capture Active</p>
                  <p className="text-xs text-[#8BA3BE]">Your location will be recorded with every upload to verify on-site presence</p>
                </div>
              </div>

              <button
                onClick={handleUpload}
                disabled={uploadStep !== "idle"}
                className="btn-primary w-full justify-center py-3"
              >
                {uploadStep === "uploading" ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Uploading & Verifying...</>
                ) : uploadStep === "done" ? (
                  <><CheckCircle2 className="w-5 h-5" /> Report Submitted!</>
                ) : (
                  <><Send className="w-5 h-5" /> Submit Progress Report</>
                )}
              </button>

              {uploadStep === "done" && (
                <div className="p-3 bg-green-500/10 border border-green-500/25 rounded-xl">
                  <p className="text-xs text-green-400 text-center">
                    ✅ Report submitted successfully. AI analysis will review within 2 hours. Commissioner has been notified.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Extension Request */}
        <div className="card p-6 border-amber-500/15">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="text-white font-bold text-base">Request Project Extension</h3>
              <p className="text-xs text-[#4A6580]">Extension requests require Commissioner review and Governor approval</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Project</label>
              <select className="input-field">
                <option>Select project...</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#8BA3BE] mb-2">New Proposed End Date</label>
              <input type="date" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Reason</label>
              <select className="input-field">
                <option>Material shortage</option>
                <option>Weather conditions</option>
                <option>Design changes</option>
                <option>Funding delay</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Detailed Justification</label>
            <textarea className="input-field resize-none" rows={3} placeholder="Provide detailed justification for extension request..." />
          </div>
          <button onClick={handleExtensionRequest} disabled={extensionStep !== "idle"} className="btn-gold mt-4 text-sm disabled:opacity-60">
            {extensionStep === "submitting" ? <><Loader2 className="w-4 h-4 animate-spin" />Submitting...</> : extensionStep === "done" ? <><CheckCircle2 className="w-4 h-4" />Request Sent</> : <><Send className="w-4 h-4" />Submit Extension Request</>}
          </button>
          {extensionStep === "done" && (
            <p className="mt-3 text-xs text-green-400">Extension request captured. Commissioner review is the next step.</p>
          )}
        </div>

      </div>
    </div>
  );
}
