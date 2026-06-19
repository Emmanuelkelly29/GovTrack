"use client";
import { useState } from "react";
import { ClipboardList, Search, MapPin, Calendar, CheckCircle, AlertTriangle, Clock } from "lucide-react";
import { mockProjects } from "@/lib/mockData";
import { cn, formatDate } from "@/lib/utils";

type InspectionRecord = {
  id: string; project: string; lga: string; date: string; inspector: string;
  status: "PASS" | "FAIL" | "CONDITIONAL"; findings: string; score: number;
};

const INSPECTIONS: InspectionRecord[] = [
  { id: "INS-001", project: "Ijebu-Ode Ring Road", lga: "Ijebu Ode", date: "2025-07-12", inspector: "Engr. Fatai Balogun", status: "PASS", findings: "Work meets specification. Drainage channels properly constructed.", score: 86 },
  { id: "INS-002", project: "Sagamu Market Complex", lga: "Sagamu", date: "2025-07-08", inspector: "Arc. Yetunde Adeyemo", status: "CONDITIONAL", findings: "Structural columns require additional reinforcement per engineer's recommendation.", score: 64 },
  { id: "INS-003", project: "Abeokuta Water Treatment", lga: "Abeokuta South", date: "2025-07-05", inspector: "Engr. Fatai Balogun", status: "FAIL", findings: "Pipes installed are substandard gauge. Work must be redone. Stop-work order issued.", score: 32 },
  { id: "INS-004", project: "Ilaro-Owode Road Dualisation", lga: "Yewa South", date: "2025-07-01", inspector: "Arc. Yetunde Adeyemo", status: "PASS", findings: "All layers properly compacted. Bituminous surface compliant.", score: 91 },
  { id: "INS-005", project: "Ifo Primary Healthcare", lga: "Ifo", date: "2025-06-25", inspector: "Dr. Shade Oluwole", status: "PASS", findings: "Building work satisfactory. Medical equipment procurement pending.", score: 78 },
  { id: "INS-006", project: "Obafemi Schools Programme", lga: "Obafemi Owode", date: "2025-06-20", inspector: "Dr. Shade Oluwole", status: "CONDITIONAL", findings: "Three of six classroom blocks complete. Remaining must meet Aug 30 milestone.", score: 55 },
];

export default function AuditorInspectionsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filtered = INSPECTIONS.filter((i) => {
    const matchSearch = i.project.toLowerCase().includes(search.toLowerCase()) || i.lga.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "ALL" || i.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const passCnt = INSPECTIONS.filter((i) => i.status === "PASS").length;
  const failCnt = INSPECTIONS.filter((i) => i.status === "FAIL").length;
  const condCnt = INSPECTIONS.filter((i) => i.status === "CONDITIONAL").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Site Inspections</h1>
        <p className="text-[#8BA3BE] text-sm mt-1">All inspection records and field audit findings</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4 text-center">
          <CheckCircle className="w-6 h-6 text-green-400 mx-auto mb-1" />
          <div className="text-2xl font-bold text-green-400">{passCnt}</div>
          <div className="text-xs text-[#8BA3BE]">Pass</div>
        </div>
        <div className="card p-4 text-center">
          <Clock className="w-6 h-6 text-yellow-400 mx-auto mb-1" />
          <div className="text-2xl font-bold text-yellow-400">{condCnt}</div>
          <div className="text-xs text-[#8BA3BE]">Conditional</div>
        </div>
        <div className="card p-4 text-center">
          <AlertTriangle className="w-6 h-6 text-red-400 mx-auto mb-1" />
          <div className="text-2xl font-bold text-red-400">{failCnt}</div>
          <div className="text-xs text-[#8BA3BE]">Failed</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4A6580]" size={16} />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search inspections..." className="input-field pl-9 w-full" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input-field w-44">
          <option value="ALL">All Results</option>
          <option value="PASS">Pass</option>
          <option value="CONDITIONAL">Conditional</option>
          <option value="FAIL">Failed</option>
        </select>
      </div>

      {/* Records */}
      <div className="space-y-3">
        {filtered.map((r) => (
          <div key={r.id} className={cn("card p-5 border-l-4",
            r.status === "PASS" ? "border-l-green-500" :
            r.status === "FAIL" ? "border-l-red-500" : "border-l-yellow-500")}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-[#4A6580] font-mono">{r.id}</span>
                  <span className={cn("badge",
                    r.status === "PASS" ? "badge-success" :
                    r.status === "FAIL" ? "badge-danger" : "badge-warning")}>
                    {r.status}
                  </span>
                </div>
                <h3 className="font-semibold text-white">{r.project}</h3>
                <div className="flex items-center gap-3 mt-1 text-xs text-[#8BA3BE]">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{r.lga}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{r.date}</span>
                </div>
                <p className="text-sm text-[#8BA3BE] mt-2 italic">"{r.findings}"</p>
                <p className="text-xs text-[#4A6580] mt-1">Inspector: {r.inspector}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <div className={cn("text-3xl font-black",
                  r.score >= 75 ? "text-green-400" : r.score >= 50 ? "text-yellow-400" : "text-red-400")}>
                  {r.score}
                </div>
                <div className="text-xs text-[#4A6580]">Score / 100</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
