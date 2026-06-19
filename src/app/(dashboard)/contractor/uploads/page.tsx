"use client";
import Link from "next/link";
import { useState } from "react";
import { Upload, Image, Film, File, CheckCircle } from "lucide-react";
import { mockProjects, mockProgressReports } from "@/lib/mockData";

const UPLOAD_TYPES = ["Site Photos", "Progress Video", "Architectural Drawing", "Bill of Quantities", "Completion Certificate", "Material Receipts", "Lab Test Results"];

type FileItem = { name: string; size: string; type: string; project: string; date: string; href?: string; preview?: string; projectId?: string };

const SAMPLE_UPLOADS: FileItem[] = [
  { name: "abeokuta_asphalt_frame.svg", size: "Preview", type: "Site Photos", project: "Abeokuta-Lagos Expressway Dualisation", date: "2026-06-08", href: "/report-media/road-asphalt-progress.svg", preview: "/report-media/road-asphalt-progress.svg", projectId: "p1" },
  { name: "hospital_walkthrough.svg", size: "Preview", type: "Progress Video", project: "Ijebu Ode General Hospital Expansion", date: "2026-06-14", href: "/report-media/hospital-walkthrough.svg", preview: "/report-media/hospital-walkthrough.svg", projectId: "p2" },
  { name: "school_finishing_frame.svg", size: "Preview", type: "Site Photos", project: "Odeda Model School Complex", date: "2026-06-11", href: "/report-media/school-library-finishing.svg", preview: "/report-media/school-library-finishing.svg", projectId: "p9" },
];

export default function ContractorUploadsPage() {
  const [projectId, setProjectId] = useState("");
  const [uploadType, setUploadType] = useState("");
  const [description, setDescription] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 4000);
  };

  const featuredEvidence = mockProgressReports.slice(0, 2).map((report) => ({
    ...report,
    project: mockProjects.find((project) => project.id === report.projectId),
  }));

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Site Evidence Uploads</h1>
        <p className="text-[#8BA3BE] text-sm mt-1">Upload photos, videos, and documents to verify project progress</p>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-3">
          <CheckCircle className="w-5 h-5" /> Files uploaded successfully.
        </div>
      )}

      <form onSubmit={handleUpload} className="card p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Associated Project</label>
            <select value={projectId} onChange={(e) => setProjectId(e.target.value)} className="input-field w-full">
              <option value="">— Select project —</option>
              {mockProjects.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Upload Category</label>
            <select value={uploadType} onChange={(e) => setUploadType(e.target.value)} className="input-field w-full">
              <option value="">— Select category —</option>
              {UPLOAD_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Description / Caption</label>
          <input type="text" value={description} onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief description of the uploaded content..." className="input-field w-full" />
        </div>

        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={() => setDragOver(false)}
          className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors ${
            dragOver ? "border-green-500/50 bg-green-500/5" : "border-white/15 hover:border-white/30"}`}>
          <Upload className="w-10 h-10 text-[#4A6580] mx-auto mb-3" />
          <p className="text-white font-medium mb-1">Drag & drop files here</p>
          <p className="text-sm text-[#8BA3BE]">or click to browse</p>
          <p className="text-xs text-[#4A6580] mt-2">Supported: JPG, PNG, MP4, PDF, DWG · Max 100MB</p>
          <div className="flex gap-4 justify-center mt-4 text-[#4A6580]">
            <Image className="w-5 h-5" />
            <Film className="w-5 h-5" />
            <File className="w-5 h-5" />
          </div>
        </div>

        <button type="submit" className="btn-primary w-full justify-center">
          <Upload className="w-4 h-4" /> Upload Files
        </button>

        <div className="rounded-2xl border border-cyan-500/15 bg-cyan-500/5 p-4 text-sm text-[#8BA3BE]">
          Uploaded evidence shows up on the relevant <Link href="/projects" className="text-cyan-300 hover:text-white">project detail page</Link> under <span className="text-white font-medium">Field Reports & Media Evidence</span>.
        </div>
      </form>

      <div className="card p-5">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="font-semibold text-white">Media Placement Preview</h3>
            <p className="text-xs text-[#4A6580] mt-1">This is how submitted evidence is rendered to reviewers on the project pages.</p>
          </div>
          <Link href="/projects" className="btn-ghost text-xs py-1.5 px-3">Open project pages</Link>
        </div>
        <div className="space-y-4">
          {featuredEvidence.map((report) => (
            <div key={report.id} className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div>
                  <Link href={report.project ? `/projects/${report.project.id}` : "/projects"} className="text-sm font-medium text-white hover:text-green-300 transition-colors">
                    {report.project?.title ?? "Project detail page"}
                  </Link>
                  <div className="text-xs text-[#8BA3BE] mt-1">{report.imageUrls.length} images and {report.videoUrls.length} video previews attached</div>
                </div>
                <span className="badge badge-info">Reviewer view</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {report.imageUrls.slice(0, 2).map((url) => (
                  <img key={url} src={url} alt="Report evidence preview" className="h-28 w-full rounded-xl border border-white/8 object-cover" />
                ))}
                {report.videoUrls.slice(0, 1).map((url) => (
                  <div key={url} className="h-28 w-full rounded-xl border border-white/8 overflow-hidden relative bg-[#07111f]">
                    <img src={url} alt="Video evidence preview" className="h-full w-full object-cover opacity-90" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="rounded-full bg-black/40 p-2">
                        <Film className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Previous uploads */}
      <div className="card p-5">
        <h3 className="font-semibold text-white mb-4">Recent Uploads</h3>
        <div className="space-y-3">
          {SAMPLE_UPLOADS.map((f, i) => (
            <div key={i} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
              <div className="w-14 h-14 rounded-lg overflow-hidden border border-white/8 bg-white/8 flex items-center justify-center flex-shrink-0">
                {f.preview ? (
                  <img src={f.preview} alt={f.name} className="h-full w-full object-cover" />
                ) : f.type.includes("Photo") ? <Image className="w-5 h-5 text-cyan-400" /> :
                 f.type.includes("Video") ? <Film className="w-5 h-5 text-purple-400" /> :
                 <File className="w-5 h-5 text-yellow-400" />}
              </div>
              <div className="flex-1 min-w-0">
                {f.href ? <Link href={f.href} target="_blank" className="text-sm font-medium text-white truncate hover:text-green-300 transition-colors">{f.name}</Link> : <div className="text-sm font-medium text-white truncate">{f.name}</div>}
                <div className="text-xs text-[#8BA3BE]">{f.type} · {f.project} · {f.size}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-[#4A6580]">{f.date}</div>
                {f.projectId && <Link href={`/projects/${f.projectId}`} className="text-[11px] text-cyan-300 hover:text-white">Open project</Link>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
