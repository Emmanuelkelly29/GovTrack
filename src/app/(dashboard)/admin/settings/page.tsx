"use client";
import { useState } from "react";
import { Settings, Save, Shield, Bell, Database, Globe, Key, Users } from "lucide-react";

export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    systemName: "GovTrack Nigeria — Ogun State",
    timezone: "Africa/Lagos",
    emailNotifications: true,
    smsNotifications: true,
    alertThresholdDays: 7,
    sessionTimeout: 8,
    maintenanceMode: false,
    twoFactorRequired: false,
    maxLoginAttempts: 5,
    allowPublicRegister: true,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const toggle = (key: string) => setForm((f) => ({ ...f, [key]: !(f as any)[key] }));

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">System Settings</h1>
          <p className="text-[#8BA3BE] text-sm mt-1">Configure global platform settings and security policies</p>
        </div>
        <button onClick={handleSave} className="btn-primary flex items-center gap-2 text-sm">
          <Save className="w-4 h-4" />{saved ? "Saved!" : "Save Changes"}
        </button>
      </div>

      {saved && (
        <div className="p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
          ✅ Settings saved successfully!
        </div>
      )}

      {/* General */}
      <div className="card p-6 space-y-4">
        <h2 className="font-semibold text-white flex items-center gap-2"><Globe className="w-4 h-4 text-green-400" />General Settings</h2>
        <div>
          <label className="block text-sm text-[#8BA3BE] mb-1">System Name</label>
          <input type="text" value={form.systemName} onChange={(e) => setForm((f) => ({ ...f, systemName: e.target.value }))} className="input-field w-full" />
        </div>
        <div>
          <label className="block text-sm text-[#8BA3BE] mb-1">Timezone</label>
          <select value={form.timezone} onChange={(e) => setForm((f) => ({ ...f, timezone: e.target.value }))} className="input-field w-full">
            <option value="Africa/Lagos">Africa/Lagos (WAT UTC+1)</option>
            <option value="UTC">UTC</option>
          </select>
        </div>
        <div>
          <label className="block text-sm text-[#8BA3BE] mb-1">Alert Threshold (days before deadline)</label>
          <input type="number" value={form.alertThresholdDays} onChange={(e) => setForm((f) => ({ ...f, alertThresholdDays: +e.target.value }))} className="input-field w-32" min={1} max={30} />
        </div>
      </div>

      {/* Security */}
      <div className="card p-6 space-y-4">
        <h2 className="font-semibold text-white flex items-center gap-2"><Shield className="w-4 h-4 text-cyan-400" />Security Policies</h2>
        {[
          { key: "twoFactorRequired", label: "Require 2FA for all admin accounts" },
          { key: "maintenanceMode", label: "Maintenance mode (locks out non-admins)" },
          { key: "allowPublicRegister", label: "Allow public registration requests" },
        ].map((s) => (
          <div key={s.key} className="flex items-center justify-between">
            <span className="text-sm text-[#8BA3BE]">{s.label}</span>
            <button onClick={() => toggle(s.key)} className={`w-12 h-6 rounded-full transition-all ${(form as any)[s.key] ? "bg-green-500" : "bg-white/20"} relative`}>
              <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${(form as any)[s.key] ? "left-7" : "left-1"}`} />
            </button>
          </div>
        ))}
        <div>
          <label className="block text-sm text-[#8BA3BE] mb-1">Session Timeout (hours)</label>
          <input type="number" value={form.sessionTimeout} onChange={(e) => setForm((f) => ({ ...f, sessionTimeout: +e.target.value }))} className="input-field w-24" min={1} max={24} />
        </div>
        <div>
          <label className="block text-sm text-[#8BA3BE] mb-1">Max Login Attempts</label>
          <input type="number" value={form.maxLoginAttempts} onChange={(e) => setForm((f) => ({ ...f, maxLoginAttempts: +e.target.value }))} className="input-field w-24" min={3} max={10} />
        </div>
      </div>

      {/* Notifications */}
      <div className="card p-6 space-y-4">
        <h2 className="font-semibold text-white flex items-center gap-2"><Bell className="w-4 h-4 text-amber-400" />Notification Channels</h2>
        {[
          { key: "emailNotifications", label: "Email Notifications (SendGrid)" },
          { key: "smsNotifications", label: "SMS Notifications (Termii)" },
        ].map((s) => (
          <div key={s.key} className="flex items-center justify-between">
            <span className="text-sm text-[#8BA3BE]">{s.label}</span>
            <button onClick={() => toggle(s.key)} className={`w-12 h-6 rounded-full transition-all ${(form as any)[s.key] ? "bg-green-500" : "bg-white/20"} relative`}>
              <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${(form as any)[s.key] ? "left-7" : "left-1"}`} />
            </button>
          </div>
        ))}
      </div>

      {/* Account info (Emmanuel) */}
      <div className="card p-6 space-y-3">
        <h2 className="font-semibold text-white flex items-center gap-2"><Key className="w-4 h-4 text-purple-400" />Senior Admin Account</h2>
        <div className="grid grid-cols-2 gap-3 text-sm">
          {[
            ["Name", "Emmanuel Kelikume"],
            ["Username", "emmanuelkelly"],
            ["Email", "emmanuelkelly29@gmail.com"],
            ["Phone", "08031114594"],
            ["BVN", "22394817654"],
            ["NIN", "39471826354"],
            ["Role", "Super Admin — All Access"],
            ["Status", "Active & Verified"],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="text-[#4A6580] text-xs">{k}</div>
              <div className="text-white font-medium">{v}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#4A6580] pt-2">Password can be changed at any time from the user profile dropdown.</p>
      </div>
    </div>
  );
}
