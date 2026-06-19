"use client";

import { KeyRound, ShieldCheck, Smartphone } from "lucide-react";

export default function SecuritySettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Security Settings</h1>
        <p className="text-[#8BA3BE] text-sm mt-1">Authentication and account-protection status for the MVP environment</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card p-5">
          <KeyRound className="w-5 h-5 text-green-400 mb-3" />
          <h2 className="text-white font-semibold">Password</h2>
          <p className="text-sm text-[#8BA3BE] mt-2">Credentials login is active. Password change flow should be connected after database persistence is enabled.</p>
        </div>
        <div className="card p-5">
          <Smartphone className="w-5 h-5 text-cyan-400 mb-3" />
          <h2 className="text-white font-semibold">Two-Factor Auth</h2>
          <p className="text-sm text-[#8BA3BE] mt-2">Not yet enabled. Add an OTP provider before enforcing MFA in production.</p>
        </div>
        <div className="card p-5">
          <ShieldCheck className="w-5 h-5 text-[#F5A623] mb-3" />
          <h2 className="text-white font-semibold">Session Policy</h2>
          <p className="text-sm text-[#8BA3BE] mt-2">JWT sessions expire after 8 hours in the current configuration.</p>
        </div>
      </div>
    </div>
  );
}