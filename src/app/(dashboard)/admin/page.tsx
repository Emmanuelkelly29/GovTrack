import Link from "next/link";
import {
  Users, UserCheck, UserX, Clock, ShieldCheck, FolderKanban,
  Activity, Eye, Plus, Search, AlertTriangle,
} from "lucide-react";
import Header from "@/components/layout/Header";
import { getAdminDashboardData } from "@/lib/server-data";
import { getRoleLabel, formatDateTime } from "@/lib/utils";
import type { UserRole } from "@/types";

const roleColors: Record<string, string> = {
  SUPER_ADMIN:     "text-purple-400 bg-purple-500/15 border-purple-500/25",
  GOVERNOR:        "text-green-400 bg-green-500/15 border-green-500/25",
  GOVERNOR_PA:     "text-emerald-400 bg-emerald-500/15 border-emerald-500/25",
  COMMISSIONER:    "text-cyan-400 bg-cyan-500/15 border-cyan-500/25",
  COMMISSIONER_PA: "text-sky-400 bg-sky-500/15 border-sky-500/25",
  CONTRACTOR:      "text-amber-400 bg-amber-500/15 border-amber-500/25",
  AUDITOR:         "text-blue-400 bg-blue-500/15 border-blue-500/25",
  LGA_OFFICER:     "text-teal-400 bg-teal-500/15 border-teal-500/25",
};

function StatCard({ icon: Icon, label, value, sub, color, href }: {
  icon: React.ElementType; label: string; value: string; sub?: string; color: string; href: string;
}) {
  return (
    <Link href={href} className="stat-card block transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-green-500/40">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="text-2xl font-black text-white">{value}</div>
      <div className="text-sm text-[#8BA3BE] font-medium mt-0.5">{label}</div>
      {sub && <div className="text-xs text-[#4A6580] mt-0.5">{sub}</div>}
    </Link>
  );
}

export default async function AdminDashboard() {
  const dashboard = await getAdminDashboardData();
  const pendingContractors = dashboard.stats.pendingContractors;

  return (
    <div className="min-h-screen bg-[#050D1B]">
      <Header
        title="Admin Dashboard"
        subtitle="System overview — User management & configuration"
        userName="System Administrator"
        userRole="Super Admin"
      />

      <div className="p-6 space-y-6 max-w-[1400px]">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard icon={Users}       label="Total Users"        value={dashboard.stats.totalUsers.toString()}  sub="Across all roles"    color="bg-green-500/10 text-green-400" href="/admin/users" />
          <StatCard icon={UserCheck}   label="Active Accounts"    value={dashboard.stats.activeUsers.toString()}  sub="Logged in this week" color="bg-cyan-500/10 text-cyan-400" href="/admin/users?status=active" />
          <StatCard icon={Clock}       label="Pending Approval"   value={dashboard.stats.pendingUsers.toString()} sub="Awaiting review"     color="bg-amber-500/10 text-amber-400" href="/admin/users?status=pending" />
          <StatCard icon={UserX}       label="Suspended"          value={dashboard.stats.suspendedUsers.toString()} sub="Access revoked"      color="bg-red-500/10 text-red-400" href="/admin/users?status=suspended" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard icon={FolderKanban} label="Total Projects"    value={dashboard.stats.totalProjects.toString()} sub="All statuses"        color="bg-blue-500/10 text-blue-400" href="/projects" />
          <StatCard icon={ShieldCheck}  label="Verified Contractors" value={`${dashboard.stats.verifiedContractors}`} sub="CAC verified" color="bg-green-500/10 text-green-400" href="/admin/contractors?status=approved" />
          <StatCard icon={AlertTriangle} label="Contractor Pending" value={pendingContractors.toString()} sub="Awaiting KYC" color="bg-amber-500/10 text-amber-400" href="/admin/contractors?status=pending" />
          <StatCard icon={Activity}     label="Audit Logs Today"  value={dashboard.stats.auditLogsToday.toString()}  sub="Actions logged"      color="bg-purple-500/10 text-purple-400" href="/admin/audit" />
        </div>

        {/* User Management Table */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-white font-bold text-base">User Management</h3>
              <p className="text-xs text-[#4A6580] mt-0.5">All registered system users</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4A6580]" />
                <input
                  className="input-field pl-9 py-2 text-sm w-48"
                  placeholder="Search users..."
                />
              </div>
              <Link href="/register" className="btn-primary text-sm py-2 px-4">
                <Plus className="w-4 h-4" />
                Add User
              </Link>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Ministry / LGA</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {dashboard.users.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-600/15 border border-green-500/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-green-400 text-xs font-bold">
                            {user.name.split(" ").slice(-2).map((n) => n[0]).join("")}
                          </span>
                        </div>
                        <div>
                          <Link href={`/admin/users/${user.id}`} className="text-sm text-white font-medium hover:text-green-300 transition-colors">{user.name}</Link>
                          <div className="text-xs text-[#4A6580]">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`badge border ${roleColors[user.role] || "text-gray-400 bg-gray-500/15"}`}>
                        {getRoleLabel(user.role)}
                      </span>
                    </td>
                    <td>
                      <span className="text-xs text-[#8BA3BE]">
                        {user.ministry || user.lga || "—"}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        <div className={`w-1.5 h-1.5 rounded-full ${user.isActive ? "bg-green-400" : "bg-red-400"}`} />
                        <span className={`text-xs font-medium ${user.isActive ? "text-green-400" : "text-red-400"}`}>
                          {user.isActive ? "Active" : "Suspended"}
                        </span>
                      </div>
                    </td>
                    <td>
                      <span className="text-xs text-[#8BA3BE]">
                        {new Date(user.createdAt).toLocaleDateString("en-NG")}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <Link href={`/admin/users/${user.id}`} className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors">Edit</Link>
                        <span className="text-[#4A6580]">·</span>
                        <Link href={`/admin/users/${user.id}`} className="text-xs text-red-400 hover:text-red-300 transition-colors">
                          {user.isActive ? "Suspend" : "Activate"}
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Contractor Verification */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-white font-bold text-base">Contractor Verification Queue</h3>
              <p className="text-xs text-[#4A6580] mt-0.5">KYC & CAC verification required</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>CAC Number</th>
                  <th>Director</th>
                  <th>Score</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {dashboard.contractors.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <Link href={`/admin/contractors/${c.id}`} className="text-sm text-white font-medium hover:text-green-300 transition-colors">{c.companyName}</Link>
                      <div className="text-xs text-[#4A6580]">{c.email}</div>
                    </td>
                    <td><span className="text-xs text-[#8BA3BE] font-mono">{c.cacNumber}</span></td>
                    <td><span className="text-sm text-[#8BA3BE]">{c.directorName}</span></td>
                    <td>
                      <span className={`text-sm font-bold ${
                        c.performanceScore >= 80 ? "text-green-400" :
                        c.performanceScore >= 50 ? "text-yellow-400" : "text-red-400"
                      }`}>
                        {c.performanceScore}/100
                      </span>
                    </td>
                    <td>
                      <span className={`badge border ${
                        c.verificationStatus === "APPROVED" ? "text-green-400 bg-green-500/15 border-green-500/25" :
                        c.verificationStatus === "PENDING"  ? "text-amber-400 bg-amber-500/15 border-amber-500/25" :
                        "text-red-400 bg-red-500/15 border-red-500/25"
                      }`}>
                        {c.verificationStatus}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <Link href={`/admin/contractors/${c.id}`} className="text-xs text-green-400 hover:text-green-300 transition-colors">Approve</Link>
                        <span className="text-[#4A6580]">·</span>
                        <Link href={`/admin/contractors/${c.id}`} className="text-xs text-red-400 hover:text-red-300 transition-colors">Reject</Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Audit Log */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-white font-bold text-base">Recent Audit Trail</h3>
              <p className="text-xs text-[#4A6580] mt-0.5">Every action is logged — nobody can deny</p>
            </div>
            <Link href="/admin/audit" className="btn-ghost text-xs py-1.5 px-3">
              <Eye className="w-3.5 h-3.5" />
              View Full Log
            </Link>
          </div>
          <div className="space-y-2">
                {dashboard.auditLogs.map((log) => (
              <Link key={log.id} href="/admin/audit" className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/3 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center flex-shrink-0">
                  <Activity className="w-3.5 h-3.5 text-[#8BA3BE]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm text-white font-semibold">{log.userName}</span>
                    <span className={`badge text-xs px-2 py-0.5 border ${roleColors[log.userRole] || "bg-gray-500/15 text-gray-400 border-gray-500/25"}`}>
                      {getRoleLabel(log.userRole)}
                    </span>
                    <span className="text-xs font-bold text-green-400 bg-green-500/10 px-2 py-0.5 rounded-md">
                      {log.action}
                    </span>
                    <span className="text-xs text-[#4A6580]">{log.resourceType}</span>
                  </div>
                  <p className="text-xs text-[#8BA3BE] mt-0.5">{log.details}</p>
                  <p className="text-xs text-[#4A6580] mt-0.5">
                    {formatDateTime(log.createdAt)} · IP: {log.ipAddress}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
