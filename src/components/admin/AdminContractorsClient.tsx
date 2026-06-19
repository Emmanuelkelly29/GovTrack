"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, CheckCircle, Clock, Building2 } from "lucide-react";
import { getScoreColor, cn } from "@/lib/utils";

type ContractorRecord = {
  id: string;
  companyName: string;
  cacNumber: string;
  directorName: string;
  ongoingProjects: number;
  completedProjects: number;
  performanceScore: number;
  verificationStatus: "PENDING" | "APPROVED" | "REJECTED";
};

export default function AdminContractorsClient({ contractors }: { contractors: ContractorRecord[] }) {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [tab, setTab] = useState<"all" | "pending" | "blacklisted">(() => {
    const status = searchParams.get("status");
    if (status === "pending") return "pending";
    if (status === "rejected") return "blacklisted";
    return "all";
  });

  const pending = contractors.filter((contractor) => contractor.verificationStatus === "PENDING");
  const blacklisted = contractors.filter((contractor) => contractor.performanceScore < 40);
  const display = tab === "pending" ? pending : tab === "blacklisted" ? blacklisted : contractors;
  const filtered = display.filter(
    (contractor) =>
      contractor.companyName.toLowerCase().includes(search.toLowerCase()) ||
      contractor.directorName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Contractor Management</h1>
        <p className="text-[#8BA3BE] text-sm mt-1">Verify, score, and manage all registered contractors</p>
      </div>

      <div className="flex gap-2">
        {[
          ["all", "All Contractors", contractors.length],
          ["pending", "Pending Verification", pending.length],
          ["blacklisted", "Flagged", blacklisted.length],
        ].map(([key, label, count]) => (
          <button
            key={key}
            onClick={() => setTab(key as "all" | "pending" | "blacklisted")}
            className={cn(
              "px-4 py-2 text-sm rounded-xl border transition-colors",
              tab === key
                ? "bg-green-500/20 border-green-500/40 text-green-400"
                : "bg-white/5 border-white/10 text-[#8BA3BE] hover:bg-white/10"
            )}
          >
            {label} <span className="ml-1 opacity-70">({count})</span>
          </button>
        ))}
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4A6580]" size={16} />
        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search contractors..."
          className="input-field pl-9 w-full max-w-sm"
        />
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table w-full">
            <thead><tr><th>Company</th><th>Specialization</th><th>Active</th><th>Completed</th><th>Score</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map((contractor) => (
                <tr key={contractor.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <Building2 className="w-8 h-8 text-green-400" />
                      <div>
                        <Link href={`/admin/contractors/${contractor.id}`} className="text-sm font-medium text-white hover:text-green-300 transition-colors">{contractor.companyName}</Link>
                        <p className="text-xs text-[#4A6580]">CAC: {contractor.cacNumber}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-[#8BA3BE]">{contractor.directorName}</td>
                  <td className="text-white">{contractor.ongoingProjects}</td>
                  <td className="text-white">{contractor.completedProjects}</td>
                  <td><span className={cn("font-bold text-sm", getScoreColor(contractor.performanceScore))}>{contractor.performanceScore}</span></td>
                  <td>
                    {contractor.verificationStatus === "APPROVED"
                      ? <span className="badge badge-success flex items-center gap-1"><CheckCircle size={11} />Verified</span>
                      : <span className="badge badge-warning flex items-center gap-1"><Clock size={11} />Pending</span>}
                  </td>
                  <td>
                    <div className="flex gap-2">
                      {contractor.verificationStatus !== "APPROVED" && <Link href={`/admin/contractors/${contractor.id}`} className="text-xs px-2 py-1 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-colors">Verify</Link>}
                      <Link href={`/admin/contractors/${contractor.id}`} className="text-xs px-2 py-1 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors">Flag</Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}