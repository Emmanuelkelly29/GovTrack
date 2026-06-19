"use client";

import { Mail, Phone, Shield, UserCircle2 } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-white">My Profile</h1>
        <p className="text-[#8BA3BE] text-sm mt-1">Current account information for the signed-in user</p>
      </div>

      <div className="card p-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500/30 to-emerald-600/20 border border-green-500/25 flex items-center justify-center">
            <UserCircle2 className="w-8 h-8 text-green-400" />
          </div>
          <div>
            <h2 className="text-white font-semibold text-xl">Emmanuel Kelikume</h2>
            <p className="text-[#8BA3BE] text-sm">Senior Admin Account</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="badge badge-success">Verified</span>
              <span className="badge badge-info">All Access</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card p-5">
          <div className="flex items-center gap-2 text-[#8BA3BE] text-sm mb-2"><Mail className="w-4 h-4" /> Email</div>
          <div className="text-white font-medium">emmanuelkelly29@gmail.com</div>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-2 text-[#8BA3BE] text-sm mb-2"><Phone className="w-4 h-4" /> Phone</div>
          <div className="text-white font-medium">08031114594</div>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-2 text-[#8BA3BE] text-sm mb-2"><Shield className="w-4 h-4" /> Role</div>
          <div className="text-white font-medium">SUPER_ADMIN</div>
        </div>
        <div className="card p-5">
          <div className="text-[#8BA3BE] text-sm mb-2">Username</div>
          <div className="text-white font-medium">emmanuelkelly</div>
        </div>
      </div>
    </div>
  );
}