"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Clock, User } from "lucide-react";
import { formatDateTime, cn, getRoleLabel } from "@/lib/utils";

const actionColor: Record<string, string> = {
  CREATED: "text-green-400 bg-green-500/10",
  UPDATED: "text-cyan-400 bg-cyan-500/10",
  DELETED: "text-red-400 bg-red-500/10",
  LOGIN: "text-blue-400 bg-blue-500/10",
  APPROVED: "text-emerald-400 bg-emerald-500/10",
  FLAGGED: "text-yellow-400 bg-yellow-500/10",
  UPLOADED: "text-purple-400 bg-purple-500/10",
  REGISTERED: "text-amber-400 bg-amber-500/10",
};

type AuditLogRecord = {
  id: string;
  userId: string;
  userName: string;
  userRole: string;
  action: string;
  resourceType: string;
  resourceId: string | null;
  details: string;
  ipAddress: string;
  createdAt: Date;
};

export default function AdminAuditClient({ logs }: { logs: AuditLogRecord[] }) {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [actionFilter, setActionFilter] = useState(searchParams.get("action") ?? "ALL");

  const actions = ["ALL", ...Array.from(new Set(logs.map((log) => log.action)))];
  const filtered = logs.filter((log) => {
    const query = search.toLowerCase();
    const matchSearch =
      log.action.toLowerCase().includes(query) ||
      log.userName.toLowerCase().includes(query) ||
      log.details.toLowerCase().includes(query) ||
      log.resourceType.toLowerCase().includes(query);
    const matchAction = actionFilter === "ALL" || log.action === actionFilter;
    return matchSearch && matchAction;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Audit Trail</h1>
        <p className="text-[#8BA3BE] text-sm mt-1">Complete system activity log — every action is recorded and immutable</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4A6580]" size={16} />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search logs..."
            className="input-field pl-9 w-full"
          />
        </div>
        <select value={actionFilter} onChange={(event) => setActionFilter(event.target.value)} className="input-field w-44">
          {actions.map((action) => <option key={action} value={action}>{action === "ALL" ? "All Actions" : action}</option>)}
        </select>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table w-full">
            <thead><tr><th>Timestamp</th><th>User</th><th>Action</th><th>Detail</th><th>IP</th></tr></thead>
            <tbody>
              {filtered.map((log) => (
                <tr key={log.id}>
                  <td className="text-[#8BA3BE] text-xs whitespace-nowrap"><Clock className="inline w-3 h-3 mr-1" />{formatDateTime(log.createdAt)}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-green-400" />
                      <div>
                        <div className="text-sm text-white">{log.userName}</div>
                        <div className="text-xs text-[#4A6580]">{getRoleLabel(log.userRole as never)}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={cn("text-xs px-2 py-1 rounded-lg font-semibold", actionColor[log.action] || "text-white bg-white/10")}>{log.action}</span>
                  </td>
                  <td className="text-[#8BA3BE] text-sm max-w-xs truncate">{log.details}</td>
                  <td className="text-[#4A6580] text-xs">{log.ipAddress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-3 text-center text-xs text-[#4A6580] border-t border-white/5">
          Showing {filtered.length} of {logs.length} log entries
        </div>
      </div>
    </div>
  );
}