import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Mail, Phone, Shield, CalendarClock } from "lucide-react";
import { getUserDetailData } from "@/lib/server-data";
import { formatDateTime, getRoleLabel } from "@/lib/utils";

type UserDetailPageProps = {
  params: {
    id: string;
  };
};

export default async function AdminUserDetailPage({ params }: UserDetailPageProps) {
  const user = await getUserDetailData(params.id);

  if (!user) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/users" className="inline-flex items-center gap-2 text-sm text-[#8BA3BE] hover:text-white transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to users
        </Link>
        <h1 className="text-2xl font-bold text-white mt-3">{user.name}</h1>
        <p className="text-[#8BA3BE] text-sm mt-1">{getRoleLabel(user.role)}</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 card p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <div className="flex items-center gap-2 text-[#8BA3BE] mb-2"><Mail className="w-4 h-4" /> Email</div>
              <div className="text-white font-medium">{user.email}</div>
              <div className="text-[#4A6580] mt-1">Username: {user.username || "—"}</div>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <div className="flex items-center gap-2 text-[#8BA3BE] mb-2"><Phone className="w-4 h-4" /> Contact</div>
              <div className="text-white font-medium">{user.phone}</div>
              <div className="text-[#4A6580] mt-1">NIN: {user.nin ? `****${user.nin.slice(-4)}` : "—"}</div>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <div className="flex items-center gap-2 text-[#8BA3BE] mb-2"><Shield className="w-4 h-4" /> Assignment</div>
              <div className="text-white font-medium">{user.ministry || user.lga || "Unassigned"}</div>
              <div className="text-[#4A6580] mt-1">Role: {getRoleLabel(user.role)}</div>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <div className="flex items-center gap-2 text-[#8BA3BE] mb-2"><CalendarClock className="w-4 h-4" /> Lifecycle</div>
              <div className="text-white font-medium">Joined {formatDateTime(user.createdAt)}</div>
              <div className="text-[#4A6580] mt-1">Last login: {user.lastLogin ? formatDateTime(user.lastLogin) : "No login yet"}</div>
            </div>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-3">Recent User Activity</h2>
            <div className="space-y-3">
              {user.auditLogs.length === 0 ? (
                <div className="rounded-2xl border border-white/8 bg-white/3 p-4 text-sm text-[#8BA3BE]">No audit activity recorded yet.</div>
              ) : user.auditLogs.map((log) => (
                <div key={log.id} className="rounded-2xl border border-white/8 bg-white/3 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-white">{log.action}</span>
                    <span className="text-xs text-[#4A6580]">{formatDateTime(log.createdAt)}</span>
                  </div>
                  <p className="text-sm text-[#8BA3BE] mt-2">{log.details}</p>
                  <p className="text-xs text-[#4A6580] mt-2">{log.resourceType} · IP: {log.ipAddress}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card p-6 space-y-4">
          <h2 className="text-white font-semibold">Quick Actions</h2>
          <Link href="/admin/users" className="btn-ghost w-full justify-center py-3">Return to user list</Link>
          <Link href={`/admin/users?status=${user.isActive ? "active" : "suspended"}`} className="btn-ghost w-full justify-center py-3">Open similar users</Link>
          <Link href="/admin/audit" className="btn-primary w-full justify-center py-3">Open full audit trail</Link>
        </div>
      </div>
    </div>
  );
}