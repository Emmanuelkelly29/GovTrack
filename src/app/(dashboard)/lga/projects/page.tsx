"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FolderKanban, MapPin, Search, ArrowUpRight } from "lucide-react";
import { mockProjects, OGUN_LGAS } from "@/lib/mockData";
import { formatDate, formatNaira, getStatusConfig } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function LGAProjectsPage() {
  const [selectedLGA, setSelectedLGA] = useState("Abeokuta South");
  const [search, setSearch] = useState("");

  const filteredProjects = useMemo(() => {
    return mockProjects.filter((project) => {
      const matchLGA = project.lga === selectedLGA;
      const query = search.toLowerCase();
      const matchSearch =
        query.length === 0 ||
        project.title.toLowerCase().includes(query) ||
        project.ministry.toLowerCase().includes(query) ||
        (project.contractorName || "").toLowerCase().includes(query);

      return matchLGA && matchSearch;
    });
  }, [search, selectedLGA]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Local Projects</h1>
        <p className="text-[#8BA3BE] text-sm mt-1">Track project delivery across a selected Ogun State LGA</p>
      </div>

      <div className="card p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-4">
          <div>
            <label className="block text-sm text-[#8BA3BE] mb-2">Select LGA</label>
            <select value={selectedLGA} onChange={(e) => setSelectedLGA(e.target.value)} className="input-field w-full">
              {OGUN_LGAS.map((lga) => (
                <option key={lga} value={lga}>{lga}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#8BA3BE] mb-2">Search Projects</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4A6580]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title, ministry, contractor..."
                className="input-field w-full pl-9"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredProjects.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-white/10 bg-white/3 p-8 text-center">
              <FolderKanban className="w-9 h-9 text-[#4A6580] mx-auto mb-3" />
              <p className="text-white font-medium">No projects found for {selectedLGA}</p>
              <p className="text-sm text-[#8BA3BE] mt-1">Try a different search term or switch to another LGA.</p>
            </div>
          ) : (
            filteredProjects.map((project) => {
              const status = getStatusConfig(project.status);

              return (
                <div key={project.id} className="card p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <span className={cn("badge", status.badge)}>{status.label}</span>
                      <h2 className="text-white font-semibold mt-2">{project.title}</h2>
                      <p className="text-xs text-[#8BA3BE] mt-1">{project.ministry}</p>
                    </div>
                    <Link href={`/projects/${project.id}`} className="btn-ghost py-2 px-3 text-xs">
                      Open <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="space-y-2 text-sm text-[#8BA3BE]">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#4A6580]" />
                      <span>{project.location}</span>
                    </div>
                    <div>Budget: <span className="text-white font-semibold">{formatNaira(project.budget, true)}</span></div>
                    <div>Contractor: <span className="text-white">{project.contractorName || "Awaiting assignment"}</span></div>
                    <div>Due Date: <span className="text-white">{formatDate(project.endDate)}</span></div>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-[#8BA3BE]">Progress</span>
                      <span className="text-white font-bold">{project.completionPercentage}%</span>
                    </div>
                    <div className="progress-bar-track">
                      <div className="progress-bar-fill" style={{ width: `${project.completionPercentage}%` }} />
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}