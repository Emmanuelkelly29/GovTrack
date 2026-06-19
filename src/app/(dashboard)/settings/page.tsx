"use client";

import { Settings, ShieldCheck, BellRing, Database } from "lucide-react";

const configCards = [
  {
    title: "Authentication",
    description: "NextAuth credentials login is active for demo users. Real password resets require a database and email service.",
    icon: ShieldCheck,
    tone: "text-green-400 bg-green-500/10 border-green-500/20",
  },
  {
    title: "Notifications",
    description: "Email and SMS alerts are currently mocked in the UI. Connect SendGrid and Termii to deliver live notifications.",
    icon: BellRing,
    tone: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  },
  {
    title: "Data Layer",
    description: "Projects, users, contractors, and audit records are running from mock data until PostgreSQL and Prisma migrations are applied.",
    icon: Database,
    tone: "text-[#F5A623] bg-[#F5A623]/10 border-[#F5A623]/20",
  },
];

export default function SharedSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Platform Settings</h1>
        <p className="text-[#8BA3BE] text-sm mt-1">Shared system configuration status for the current MVP environment</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {configCards.map((card) => (
          <div key={card.title} className="card p-5">
            <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${card.tone}`}>
              <card.icon className="w-5 h-5" />
            </div>
            <h2 className="text-white font-semibold mt-4">{card.title}</h2>
            <p className="text-sm text-[#8BA3BE] mt-2">{card.description}</p>
          </div>
        ))}
      </div>

      <div className="card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Settings className="w-5 h-5 text-[#F5A623]" />
          <h2 className="text-white font-semibold">Current Environment</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
            <div className="text-[#8BA3BE] mb-1">Runtime</div>
            <div className="text-white font-medium">Next.js 14 App Router with mock-backed dashboards</div>
          </div>
          <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
            <div className="text-[#8BA3BE] mb-1">Database</div>
            <div className="text-white font-medium">Pending PostgreSQL connection and Prisma push</div>
          </div>
          <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
            <div className="text-[#8BA3BE] mb-1">File Storage</div>
            <div className="text-white font-medium">Pending cloud storage for media uploads and inspection evidence</div>
          </div>
          <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
            <div className="text-[#8BA3BE] mb-1">Alert Delivery</div>
            <div className="text-white font-medium">Pending SMTP and SMS provider keys</div>
          </div>
        </div>
      </div>
    </div>
  );
}