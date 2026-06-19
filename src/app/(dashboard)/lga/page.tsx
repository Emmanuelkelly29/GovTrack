"use client";

import { useState } from "react";
import {
  MapPin, Filter, Eye, CheckCircle2, Clock, AlertTriangle,
  ChevronDown, Building2,
} from "lucide-react";
import Header from "@/components/layout/Header";
import { OGUN_LGAS, mockLGAPerformance, mockProjects } from "@/lib/mockData";
import { formatNaira, getStatusConfig, getScoreColor } from "@/lib/utils";

export default function LGADashboard() {
  const [selectedLGA, setLGA] = useState<string | null>(null);

  const lgaProjects = selectedLGA
    ? mockProjects.filter((p) => p.lga === selectedLGA)
    : [];

  const lgaStats = selectedLGA
    ? mockLGAPerformance.find((l) => l.lga === selectedLGA)
    : null;

  return (
    <div className="min-h-screen bg-[#050D1B]">
      <Header
        title="LGA Project Dashboard"
        subtitle="Monitor projects within each Local Government Area"
        userName="H.E. Gov. Dapo Abiodun"
        userRole="Governor"
      />

      <div className="p-6 space-y-6 max-w-[1400px]">
        {/* LGA Selector */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-green-500/15 border border-green-500/25 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <h3 className="text-white font-bold text-base">Select Local Government Area</h3>
              <p className="text-xs text-[#4A6580]">View all projects within any of the 20 Ogun State LGAs</p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {OGUN_LGAS.map((lga) => {
              const perf = mockLGAPerformance.find((l) => l.lga === lga);
              return (
                <button
                  key={lga}
                  onClick={() => setLGA(lga === selectedLGA ? null : lga)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    selectedLGA === lga
                      ? "bg-green-500/15 border-green-500/35 shadow-[0_0_15px_rgba(0,200,100,0.12)]"
                      : "bg-white/3 border-white/8 hover:bg-white/6 hover:border-white/15"
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <MapPin className="w-3 h-3 text-[#4A6580]" />
                    <span className="text-xs font-semibold text-white">{lga}</span>
                  </div>
                  {perf ? (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#4A6580]">{perf.totalProjects} proj.</span>
                      <span className={`text-xs font-bold ${getScoreColor(perf.performanceScore)}`}>
                        {perf.performanceScore}%
                      </span>
                    </div>
                  ) : (
                    <span className="text-xs text-[#4A6580]">No data</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* LGA Stats */}
        {selectedLGA && lgaStats && (
          <>
            <div className="flex items-center gap-2 px-4 py-2 bg-green-500/8 border border-green-500/20 rounded-xl w-fit">
              <MapPin className="w-4 h-4 text-green-400" />
              <span className="text-green-400 font-bold">{selectedLGA}</span>
              <span className="text-[#8BA3BE] text-sm">— {lgaStats.totalProjects} projects</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Total Projects",    value: lgaStats.totalProjects,     color: "text-white",          bg: "bg-white/5 border-white/8" },
                { label: "Completed",         value: lgaStats.completedProjects,  color: "text-green-400",      bg: "bg-green-500/8 border-green-500/15" },
                { label: "Ongoing",           value: lgaStats.ongoingProjects,    color: "text-cyan-400",       bg: "bg-cyan-500/8 border-cyan-500/15" },
                { label: "Delayed",           value: lgaStats.delayedProjects,    color: "text-orange-400",     bg: "bg-orange-500/8 border-orange-500/15" },
              ].map(({ label, value, color, bg }) => (
                <div key={label} className={`p-4 rounded-xl border ${bg}`}>
                  <div className={`text-3xl font-black ${color}`}>{value}</div>
                  <div className="text-sm text-[#8BA3BE] mt-0.5">{label}</div>
                </div>
              ))}
            </div>

            {/* LGA Projects */}
            {lgaProjects.length > 0 ? (
              <div className="card p-6">
                <h3 className="text-white font-bold text-base mb-5">
                  Projects in {selectedLGA}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {lgaProjects.map((project) => {
                    const sc = getStatusConfig(project.status);
                    return (
                      <div key={project.id} className="p-4 bg-white/3 border border-white/8 hover:border-green-500/20 rounded-xl transition-all">
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <h4 className="text-white font-semibold text-sm">{project.title}</h4>
                          <span className={`badge border text-xs flex-shrink-0 ${sc.color} ${sc.bg} ${sc.border}`}>
                            {sc.label}
                          </span>
                        </div>
                        <div className="text-xs text-[#8BA3BE] mb-2">
                          {project.ministry.replace("Ministry of ", "")} · Budget: <strong className="text-white">{formatNaira(project.budget, true)}</strong>
                        </div>
                        <div className="mb-2">
                          <div className="flex justify-between mb-1 text-xs">
                            <span className="text-[#8BA3BE]">Progress</span>
                            <span className="text-white font-bold">{project.completionPercentage}%</span>
                          </div>
                          <div className="progress-bar-track">
                            <div className="progress-bar-fill" style={{ width: `${project.completionPercentage}%` }} />
                          </div>
                        </div>
                        {project.contractorName && (
                          <div className="text-xs text-[#4A6580]">
                            Contractor: <span className="text-[#8BA3BE]">{project.contractorName}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="card p-12 text-center">
                <Building2 className="w-10 h-10 text-[#4A6580] mx-auto mb-3" />
                <p className="text-[#8BA3BE] text-sm">No projects found in {selectedLGA} matching current data.</p>
                <p className="text-xs text-[#4A6580] mt-1">This LGA may have projects pending data entry.</p>
              </div>
            )}
          </>
        )}

        {/* All LGA Performance table */}
        {!selectedLGA && (
          <div className="card p-6">
            <h3 className="text-white font-bold text-base mb-5">All LGA Performance Ranking</h3>
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>LGA</th>
                    <th>Total</th>
                    <th>Completed</th>
                    <th>Ongoing</th>
                    <th>Delayed</th>
                    <th>Score</th>
                    <th>Performance</th>
                  </tr>
                </thead>
                <tbody>
                  {mockLGAPerformance.map((lga, i) => (
                    <tr
                      key={lga.lga}
                      className="cursor-pointer"
                      onClick={() => setLGA(lga.lga)}
                    >
                      <td>
                        <span className="text-xs text-[#4A6580] font-mono">{i + 1}</span>
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-[#4A6580]" />
                          <span className="text-sm text-white font-medium hover:text-green-400 transition-colors">
                            {lga.lga}
                          </span>
                        </div>
                      </td>
                      <td><span className="text-sm text-white">{lga.totalProjects}</span></td>
                      <td><span className="text-sm text-green-400">{lga.completedProjects}</span></td>
                      <td><span className="text-sm text-cyan-400">{lga.ongoingProjects}</span></td>
                      <td><span className="text-sm text-orange-400">{lga.delayedProjects}</span></td>
                      <td>
                        <span className={`text-base font-black ${getScoreColor(lga.performanceScore)}`}>
                          {lga.performanceScore}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center gap-2 min-w-[100px]">
                          <div className="flex-1 progress-bar-track">
                            <div
                              className="progress-bar-fill"
                              style={{ width: `${lga.performanceScore}%` }}
                            />
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
