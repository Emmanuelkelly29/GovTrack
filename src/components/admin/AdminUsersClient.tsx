"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Users, Search, UserPlus, Shield, Edit2, Trash2, CheckCircle, XCircle } from "lucide-react";
import { getRoleLabel, cn } from "@/lib/utils";

type AdminUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  isVerified: boolean;
  isActive: boolean;
  createdAt: Date;
};

const roleBadge: Record<string, string> = {
  GOVERNOR: "bg-purple-500/20 text-purple-400",
  SUPER_ADMIN: "bg-green-500/20 text-green-400",
  COMMISSIONER: "bg-cyan-500/20 text-cyan-400",
  CONTRACTOR: "bg-amber-500/20 text-amber-400",
  AUDITOR: "bg-blue-500/20 text-blue-400",
  LGA_OFFICER: "bg-pink-500/20 text-pink-400",
  GOVERNOR_PA: "bg-indigo-500/20 text-indigo-400",
  COMMISSIONER_PA: "bg-sky-500/20 text-sky-400",
};

export default function AdminUsersClient({ users }: { users: AdminUser[] }) {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [roleFilter, setRoleFilter] = useState(searchParams.get("role") ?? "ALL");
  const statusFilter = searchParams.get("status") ?? "ALL";

  const filtered = users.filter((user) => {
    const matchSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "ALL" || user.role === roleFilter;
    const matchStatus =
      statusFilter === "ALL" ||
      (statusFilter === "active" && user.isActive) ||
      (statusFilter === "pending" && !user.isVerified) ||
      (statusFilter === "suspended" && !user.isActive);
    return matchSearch && matchRole && matchStatus;
  });

  const roles = [
    "ALL",
    "GOVERNOR",
    "SUPER_ADMIN",
    "COMMISSIONER",
    "CONTRACTOR",
    "AUDITOR",
    "LGA_OFFICER",
    "GOVERNOR_PA",
    "COMMISSIONER_PA",
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">User Management</h1>
          <p className="text-[#8BA3BE] text-sm mt-1">{users.length} system users · Manage access and permissions</p>
        </div>
        <Link href="/register" className="btn-primary flex items-center gap-2 text-sm">
          <UserPlus className="w-4 h-4" /> Add User
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Users", value: users.length, icon: Users },
          { label: "Active", value: users.filter((user) => user.isActive).length, icon: CheckCircle },
          { label: "Verified", value: users.filter((user) => user.isVerified).length, icon: Shield },
          { label: "Pending", value: users.filter((user) => !user.isVerified).length, icon: XCircle },
        ].map((stat) => (
          <div key={stat.label} className="card p-4">
            <stat.icon className="w-5 h-5 text-green-400 mb-2" />
            <div className="text-xl font-bold text-white">{stat.value}</div>
            <div className="text-xs text-[#8BA3BE]">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4A6580]" size={16} />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search users..."
            className="input-field pl-9 w-full"
          />
        </div>
        <select value={roleFilter} onChange={(event) => setRoleFilter(event.target.value)} className="input-field w-44">
          {roles.map((role) => (
            <option key={role} value={role}>
              {role === "ALL" ? "All Roles" : getRoleLabel(role as never)}
            </option>
          ))}
        </select>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table w-full">
            <thead>
              <tr><th>User</th><th>Role</th><th>Phone</th><th>Status</th><th>Joined</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-white text-xs font-bold">
                        {user.name.split(" ").map((name) => name[0]).join("").slice(0, 2)}
                      </div>
                      <div>
                        <Link href={`/admin/users/${user.id}`} className="text-sm font-medium text-white hover:text-green-300 transition-colors">{user.name}</Link>
                        <p className="text-xs text-[#4A6580]">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td><span className={cn("badge text-xs", roleBadge[user.role] || "bg-white/10 text-white")}>{getRoleLabel(user.role as never)}</span></td>
                  <td className="text-[#8BA3BE]">{user.phone || "—"}</td>
                  <td>
                    <div className="flex gap-1">
                      {user.isActive && <span className="badge badge-success">Active</span>}
                      {user.isVerified && <span className="badge badge-info">Verified</span>}
                      {!user.isVerified && <span className="badge badge-warning">Pending</span>}
                    </div>
                  </td>
                  <td className="text-[#8BA3BE] text-xs">{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="flex gap-2">
                      <Link href={`/admin/users/${user.id}`} className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#8BA3BE] transition-colors"><Edit2 size={14} /></Link>
                      <Link href={`/admin/users/${user.id}`} className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"><Trash2 size={14} /></Link>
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