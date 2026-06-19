"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Search, Plus, MapPin, SlidersHorizontal, Download, ArrowUpRight,
  Eye,
} from "lucide-react";
import Header from "@/components/layout/Header";
import { OGUN_LGAS, MINISTRIES } from "@/lib/mockData";
import { formatNaira, formatDate, getStatusConfig, getAlertConfig } from "@/lib/utils";
import type { ProjectStatus } from "@/types";

type ProjectRecord = {
  id: string;
  title: string;
  description: string;
  ministry: string;
  lga: string;
  location: string;
  budget: number;
  fundingSource: string;
  startDate: Date;
  endDate: Date;
  status: ProjectStatus;
  completionPercentage: number;
  contractorName?: string;
  alertLevel: "GREEN" | "YELLOW" | "RED" | "FLASHING_RED";
};

const STATUS_FILTERS: { label: string; value: ProjectStatus | "ALL" }[] = [
  { label: "All", value: "ALL" },
  { label: "Proposed", value: "PROPOSED" },
  { label: "Ongoing", value: "ONGOING" },
  { label: "Delayed", value: "DELAYED" },
  { label: "Completed", value: "COMPLETED" },
  { label: "Suspended", value: "SUSPENDED" },
];

export default function ProjectsClient({ projects }: { projects: ProjectRecord[] }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatus] = useState<string>("ALL");
  const [lgaFilter, setLGA] = useState("ALL");
  const [minFilter, setMin] = useState("ALL");
  const [showFilters, setFilters] = useState(false);
  const [viewMode, setView] = useState<"table" | "grid">("table");

  const filtered = projects.filter((project) => {
    const matchSearch =
      search === "" ||
      project.title.toLowerCase().includes(search.toLowerCase()) ||
      project.lga.toLowerCase().includes(search.toLowerCase()) ||
      (project.contractorName || "").toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "ALL" || project.status === statusFilter;
    const matchLGA = lgaFilter === "ALL" || project.lga === lgaFilter;
    const matchMin = minFilter === "ALL" || project.ministry === minFilter;
    return matchSearch && matchStatus && matchLGA && matchMin;
  });

  return (
    <div className="min-h-screen bg-[#050D1B]">
      <Header
        title="All Projects"
        subtitle={`${filtered.length} of ${projects.length} projects`}
        userName="H.E. Gov. Dapo Abiodun"
        userRole="Governor"
      />

      <div className="p-6 space-y-5 max-w-[1600px]">
        <div className="card p-5 bg-[linear-gradient(135deg,rgba(0,200,100,0.08),rgba(6,182,212,0.05))] border-green-500/15">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                <MapPin className="w-3.5 h-3.5" /> Live Map Available
              </div>
              <h2 className="text-white font-semibold text-lg mt-3">Open the statewide map from All Projects</h2>
              <p className="text-sm text-[#8BA3BE] mt-2 max-w-3xl">Use the live map to see the whole state, click a project signal to zoom into its axis, and keep the selected report notes visible below the map while you inspect the area.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/projects/map" className="btn-primary text-sm py-2 px-4">
                <MapPin className="w-4 h-4" /> Open Live Map
              </Link>
              {filtered[0] && (
                <Link href={`/projects/map?projectId=${filtered[0].id}`} className="btn-ghost text-sm py-2 px-4">
                  Jump to first filtered project
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4A6580]" />
            <input
              className="input-field pl-10"
              placeholder="Search projects by title, LGA, contractor..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="flex items-center gap-1 bg-white/4 border border-white/8 rounded-xl p-1">
            {STATUS_FILTERS.map(({ label, value }) => (
              <button
                key={value}
                onClick={() => setStatus(value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  statusFilter === value
                    ? "bg-green-500 text-white shadow-[0_0_10px_rgba(0,200,100,0.3)]"
                    : "text-[#8BA3BE] hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button onClick={() => setFilters(!showFilters)} className="btn-ghost text-sm py-2 px-3">
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
            <Link href="/api/projects?limit=100" className="btn-ghost text-sm py-2 px-3">
              <Download className="w-4 h-4" /> Export
            </Link>
            <Link href="/commissioner/projects" className="btn-primary text-sm py-2 px-4">
              <Plus className="w-4 h-4" /> New Project
            </Link>
          </div>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-white/3 border border-white/8 rounded-2xl">
            <div>
              <label className="block text-xs text-[#8BA3BE] font-medium mb-2">Filter by LGA</label>
              <select className="input-field text-sm" value={lgaFilter} onChange={(event) => setLGA(event.target.value)}>
                <option value="ALL">All LGAs</option>
                {OGUN_LGAS.map((lga) => <option key={lga} value={lga}>{lga}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-[#8BA3BE] font-medium mb-2">Filter by Ministry</label>
              <select className="input-field text-sm" value={minFilter} onChange={(event) => setMin(event.target.value)}>
                <option value="ALL">All Ministries</option>
                {MINISTRIES.map((ministry) => <option key={ministry} value={ministry}>{ministry.replace("Ministry of ", "")}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-[#8BA3BE] font-medium mb-2">Filter by Alert</label>
              <select className="input-field text-sm">
                <option>All Alerts</option>
                <option>Critical (Flashing Red)</option>
                <option>Overdue (Red)</option>
                <option>Warning (Yellow)</option>
                <option>On Track (Green)</option>
              </select>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between">
          <p className="text-sm text-[#8BA3BE]">
            Showing <strong className="text-white">{filtered.length}</strong> projects
          </p>
          <div className="flex items-center gap-2">
            <button onClick={() => setView("table")} className={`p-2 rounded-lg transition-colors ${viewMode === "table" ? "bg-white/10 text-white" : "text-[#4A6580] hover:text-white"}`}>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
                <path d="M0 2a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H2a2 2 0 01-2-2V2zm4 0v4h8V2H4zm8 6H4v4h8V8z" />
              </svg>
            </button>
            <button onClick={() => setView("grid")} className={`p-2 rounded-lg transition-colors ${viewMode === "grid" ? "bg-white/10 text-white" : "text-[#4A6580] hover:text-white"}`}>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
                <path d="M1 2.5A1.5 1.5 0 012.5 1h3A1.5 1.5 0 017 2.5v3A1.5 1.5 0 015.5 7h-3A1.5 1.5 0 011 5.5v-3zm8 0A1.5 1.5 0 0110.5 1h3A1.5 1.5 0 0115 2.5v3A1.5 1.5 0 0113.5 7h-3A1.5 1.5 0 019 5.5v-3zm-8 8A1.5 1.5 0 012.5 9h3A1.5 1.5 0 017 10.5v3A1.5 1.5 0 015.5 15h-3A1.5 1.5 0 011 13.5v-3zm8 0A1.5 1.5 0 0110.5 9h3a1.5 1.5 0 011.5 1.5v3a1.5 1.5 0 01-1.5 1.5h-3A1.5 1.5 0 019 13.5v-3z" />
              </svg>
            </button>
          </div>
        </div>

        {viewMode === "table" && (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Project Title</th>
                    <th>Ministry</th>
                    <th>LGA</th>
                    <th>Budget</th>
                    <th>Dates</th>
                    <th>Progress</th>
                    <th>Contractor</th>
                    <th>Status</th>
                    <th>Alert</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="text-center py-12 text-[#4A6580]">
                        No projects match your filters.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((project) => {
                      const status = getStatusConfig(project.status);
                      const alert = getAlertConfig(project.alertLevel);
                      return (
                        <tr key={project.id} className="group">
                          <td className="min-w-[220px]">
                            <div className="text-white font-medium text-sm">
                              {project.title.slice(0, 42)}{project.title.length > 42 ? "..." : ""}
                            </div>
                            <div className="text-xs text-[#4A6580] mt-0.5">{project.fundingSource.replaceAll("_", " ")}</div>
                          </td>
                          <td>
                            <span className="text-xs text-[#8BA3BE]">
                              {project.ministry.replace("Ministry of ", "")}
                            </span>
                          </td>
                          <td>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-[#4A6580]" />
                              <Link href={`/projects/map?projectId=${project.id}`} className="text-xs text-[#8BA3BE] hover:text-white transition-colors">{project.lga}</Link>
                            </div>
                          </td>
                          <td>
                            <span className="text-sm font-bold text-white">
                              {formatNaira(project.budget, true)}
                            </span>
                          </td>
                          <td>
                            <div className="text-xs text-[#8BA3BE]">{formatDate(project.startDate)} →</div>
                            <div className="text-xs text-[#8BA3BE]">{formatDate(project.endDate)}</div>
                          </td>
                          <td>
                            <div className="flex items-center gap-2">
                              <div className="w-16 progress-bar-track">
                                <div className="progress-bar-fill" style={{ width: `${project.completionPercentage}%` }} />
                              </div>
                              <span className="text-xs text-[#8BA3BE] w-7">{project.completionPercentage}%</span>
                            </div>
                          </td>
                          <td>
                            <span className="text-xs text-[#8BA3BE]">
                              {project.contractorName || <span className="text-[#4A6580] italic">Unassigned</span>}
                            </span>
                          </td>
                          <td>
                            <span className={`badge border text-xs ${status.color} ${status.bg} ${status.border}`}>
                              {status.label}
                            </span>
                          </td>
                          <td>
                            <div className="flex items-center gap-1.5">
                              <div className={`pulse-dot ${
                                project.alertLevel === "FLASHING_RED" ? "red" :
                                project.alertLevel === "RED" ? "red" :
                                project.alertLevel === "YELLOW" ? "yellow" : "green"
                              }`} style={{ width: 8, height: 8 }} />
                              <span className={`text-xs font-medium ${alert.color}`}>{alert.label}</span>
                            </div>
                          </td>
                          <td>
                            <div className="flex items-center gap-1">
                              <Link href={`/projects/${project.id}`} className="p-1.5 rounded-lg hover:bg-white/8 text-[#8BA3BE] hover:text-white transition-all">
                                <Eye className="w-3.5 h-3.5" />
                              </Link>
                              <Link href={`/projects/map?projectId=${project.id}`} className="p-1.5 rounded-lg hover:bg-white/8 text-[#8BA3BE] hover:text-white transition-all">
                                <MapPin className="w-3.5 h-3.5" />
                              </Link>
                              <Link href={`/projects/${project.id}`} className="p-1.5 rounded-lg hover:bg-white/8 text-[#8BA3BE] hover:text-white transition-all">
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {viewMode === "grid" && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((project) => {
              const status = getStatusConfig(project.status);
              const alert = getAlertConfig(project.alertLevel);
              return (
                <div key={project.id} className="card p-5 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-white font-semibold leading-tight">{project.title}</h3>
                      <p className="text-xs text-[#8BA3BE] mt-1">{project.lga} · {project.ministry.replace("Ministry of ", "")}</p>
                    </div>
                    <span className={`badge border text-xs ${status.color} ${status.bg} ${status.border}`}>{status.label}</span>
                  </div>
                  <p className="text-sm text-[#8BA3BE] line-clamp-3">{project.description}</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#4A6580]">Budget</span>
                      <span className="text-white font-medium">{formatNaira(project.budget, true)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#4A6580]">Contractor</span>
                      <span className="text-white font-medium">{project.contractorName || "Pending"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#4A6580]">Map View</span>
                      <Link href={`/projects/map?projectId=${project.id}`} className="font-medium text-cyan-300 hover:text-white transition-colors">Open axis</Link>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="text-[#8BA3BE]">Progress</span>
                      <span className="text-white font-semibold">{project.completionPercentage}%</span>
                    </div>
                    <div className="progress-bar-track">
                      <div className="progress-bar-fill" style={{ width: `${project.completionPercentage}%` }} />
                    </div>
                  </div>
                  <Link href={`/projects/${project.id}`} className="btn-ghost justify-center py-2 text-sm">
                    View project
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}