"use client";

import Link from "next/link";
import {
  ShieldCheck, BarChart3, MapPin, Bell, Users, FileText,
  ArrowRight, CheckCircle2, Eye, Lock, Zap, Globe,
  Building2, TrendingUp, AlertTriangle, ChevronRight,
} from "lucide-react";

// ─── Feature Cards Data ───────────────────────────────────────
const features = [
  {
    icon: BarChart3,
    title: "Executive Dashboard",
    desc: "Governor-level analytics with real-time stats on all state projects, budget utilization, and ministry performance rankings.",
    color: "from-green-500/20 to-emerald-600/10",
    iconColor: "text-green-400",
    border: "border-green-500/20",
  },
  {
    icon: MapPin,
    title: "GIS Map Tracking",
    desc: "Interactive map of Ogun State showing every project. Green = Completed, Yellow = Ongoing, Red = Delayed.",
    color: "from-cyan-500/20 to-blue-600/10",
    iconColor: "text-cyan-400",
    border: "border-cyan-500/20",
  },
  {
    icon: Bell,
    title: "Smart Alert System",
    desc: "Automated Yellow, Red, and Flashing Red alerts via in-app notifications, SMS, and email when projects go overdue.",
    color: "from-amber-500/20 to-orange-600/10",
    iconColor: "text-amber-400",
    border: "border-amber-500/20",
  },
  {
    icon: Zap,
    title: "AI Progress Analysis",
    desc: "AI reviews contractor-uploaded images and videos to estimate real completion percentage and detect abandoned projects.",
    color: "from-purple-500/20 to-violet-600/10",
    iconColor: "text-purple-400",
    border: "border-purple-500/20",
  },
  {
    icon: ShieldCheck,
    title: "Audit Trail",
    desc: "Every action logged — who approved, who edited, who uploaded, with timestamp and IP. Nobody can deny actions later.",
    color: "from-rose-500/20 to-red-600/10",
    iconColor: "text-rose-400",
    border: "border-rose-500/20",
  },
  {
    icon: Globe,
    title: "Public Transparency Portal",
    desc: "Citizens can view approved projects, budgets, locations, and completion status to build public trust.",
    color: "from-teal-500/20 to-green-600/10",
    iconColor: "text-teal-400",
    border: "border-teal-500/20",
  },
];

// ─── Stats ────────────────────────────────────────────────────
const stats = [
  { value: "148", label: "Active Projects", suffix: "" },
  { value: "₦38.2B", label: "Budget Tracked", suffix: "" },
  { value: "20", label: "LGAs Covered", suffix: "" },
  { value: "8", label: "Ministries", suffix: "" },
];

// ─── How it Works Steps ───────────────────────────────────────
const steps = [
  {
    step: "01",
    title: "Create Project Proposal",
    desc: "Commissioner or Governor's PA submits a project proposal with all details — budget, location, LGA, contractor, and timeline.",
  },
  {
    step: "02",
    title: "Governor Approval",
    desc: "The Governor reviews and approves or rejects the proposal directly from the executive dashboard with one click.",
  },
  {
    step: "03",
    title: "Contractor Execution",
    desc: "Approved contractors upload progress reports, geo-tagged images, and videos weekly. AI verifies completion percentage.",
  },
  {
    step: "04",
    title: "Inspection & Completion",
    desc: "Auditors inspect projects, flag issues, and approve completion. Reports auto-generate for the Governor monthly.",
  },
];

// ─── Roles ────────────────────────────────────────────────────
const roles = [
  { icon: "🏛️", role: "Governor", desc: "Full executive dashboard, approve projects, receive alerts" },
  { icon: "⚡", role: "Super Admin", desc: "System-wide access, user management, audit logs" },
  { icon: "📋", role: "Commissioner", desc: "Ministry projects, assign contractors, flag poor work" },
  { icon: "🔨", role: "Contractor", desc: "Upload progress, images, request extensions" },
  { icon: "🔍", role: "Auditor", desc: "Inspect projects, verify quality, upload reports" },
  { icon: "📍", role: "LGA Officer", desc: "View local projects, submit community observations" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#050D1B] overflow-x-hidden">
      {/* ─── Navigation ──────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-[0_0_15px_rgba(0,200,100,0.4)]">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-white text-lg tracking-tight">GovTrack</span>
              <span className="text-green-400 font-bold text-lg tracking-tight"> Nigeria</span>
            </div>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {["Features", "How It Works", "Roles", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-[#8BA3BE] hover:text-white text-sm font-medium transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <Link href="/login" className="btn-ghost text-sm py-2 px-4">
              Sign In
            </Link>
            <Link href="/register" className="btn-primary text-sm py-2 px-4">
              Request Access
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* ─── Hero Section ────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(0,200,100,0.5) 1px, transparent 1px), 
                               linear-gradient(90deg, rgba(0,200,100,0.5) 1px, transparent 1px)`,
              backgroundSize: "60px 60px",
            }}
          />
          {/* Glow orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/8 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-cyan-500/6 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/2 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
          {/* Decorative dots */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="hero-dot"
              style={{
                width: `${Math.random() * 6 + 3}px`,
                height: `${Math.random() * 6 + 3}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">
          {/* State Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-8">
            <span className="pulse-dot green" style={{ width: 8, height: 8 }} />
            Ogun State Government · Official System
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-[1.05]">
            Transforming{" "}
            <span className="gradient-text">Ogun State</span>
            <br />
            Governance
          </h1>

          <p className="text-xl md:text-2xl text-[#8BA3BE] max-w-3xl mx-auto mb-4 leading-relaxed">
            The complete <strong className="text-white">Government Project Monitoring & Accountability System</strong> — track every naira, every project, every contractor in real-time.
          </p>

          <p className="text-[#4A6580] text-base mb-12 max-w-2xl mx-auto">
            From project proposal to completion — full transparency, AI analysis, geo-location verification, and automated alerts for the Governor&apos;s desk.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="/login"
              className="btn-primary text-base px-8 py-4 rounded-xl font-semibold"
            >
              Access Dashboard
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/register"
              className="btn-ghost text-base px-8 py-4 rounded-xl font-semibold"
            >
              Request Access
            </Link>
          </div>

          {/* Live Stats Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/3 border border-white/5 rounded-xl p-4 backdrop-blur-sm"
              >
                <div className="text-2xl font-black gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-[#8BA3BE] font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Alert Banner ─────────────────────────────────────── */}
      <div className="bg-gradient-to-r from-red-900/30 via-red-800/20 to-red-900/30 border-y border-red-500/20 py-3 overflow-hidden">
        <div className="flex gap-12 animate-[shimmer_8s_linear_infinite] whitespace-nowrap px-6">
          {[
            "🔴 CRITICAL: Ifo-Sagamu Expressway — 45 days overdue",
            "🔴 CRITICAL: Sagamu Water Treatment — 30 days overdue",
            "🟡 WARNING: Abeokuta Bridge — Due in 3 days",
            "🟡 WARNING: Odeda School — Due in 7 days",
            "✅ COMPLETED: Sagamu Ring Road Phase II — Passed Inspection",
          ].map((alert, i) => (
            <span key={i} className="text-sm text-red-300 font-medium shrink-0 mr-12">
              {alert}
            </span>
          ))}
        </div>
      </div>

      {/* ─── Features ────────────────────────────────────────── */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-4 uppercase tracking-widest">
            Platform Features
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Everything Government{" "}
            <span className="gradient-text">Accountability</span> Needs
          </h2>
          <p className="text-[#8BA3BE] text-lg max-w-2xl mx-auto">
            Built specifically for Nigerian state governments — from the Governor&apos;s executive dashboard to the contractor&apos;s upload portal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`card p-6 group cursor-default border ${feature.border}`}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} border ${feature.border} flex items-center justify-center mb-4`}
                >
                  <Icon className={`w-6 h-6 ${feature.iconColor}`} />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-[#8BA3BE] text-sm leading-relaxed">{feature.desc}</p>
                <div className={`mt-4 flex items-center gap-1 text-xs font-medium ${feature.iconColor} opacity-0 group-hover:opacity-100 transition-opacity`}>
                  Learn more <ChevronRight className="w-3 h-3" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── How It Works ────────────────────────────────────── */}
      <section id="how-it-works" className="py-24 px-6 bg-[#0A1628]/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-4 uppercase tracking-widest">
              Project Lifecycle
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              From <span className="gradient-text-gold">Proposal</span> to{" "}
              <span className="gradient-text">Completion</span>
            </h2>
            <p className="text-[#8BA3BE] text-lg max-w-2xl mx-auto">
              A 5-stage lifecycle that ensures every project is properly proposed, approved, executed, inspected, and archived.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={step.step} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-green-500/30 to-transparent z-10" />
                )}
                <div className="card p-6 h-full">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-600/10 border border-green-500/20 flex items-center justify-center mb-4">
                    <span className="gradient-text text-xl font-black">{step.step}</span>
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-[#8BA3BE] text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── User Roles ───────────────────────────────────────── */}
      <section id="roles" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold mb-4 uppercase tracking-widest">
            Access Control
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Role-Based{" "}
            <span className="gradient-text">Access Control</span>
          </h2>
          <p className="text-[#8BA3BE] text-lg max-w-2xl mx-auto">
            8 distinct user roles — from Governor to LGA Officer — each with precisely controlled permissions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {roles.map((role) => (
            <div key={role.role} className="card p-5 flex items-start gap-4">
              <span className="text-3xl">{role.icon}</span>
              <div>
                <h3 className="text-white font-bold mb-1">{role.role}</h3>
                <p className="text-[#8BA3BE] text-sm">{role.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── AI Features Banner ───────────────────────────────── */}
      <section className="py-16 px-6 bg-gradient-to-br from-green-900/15 via-cyan-900/10 to-blue-900/15 border-y border-white/5">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold mb-6 uppercase tracking-widest">
            ⚡ AI-Powered Intelligence
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Artificial Intelligence That Fights{" "}
            <span className="gradient-text">Corruption</span>
          </h2>
          <p className="text-[#8BA3BE] mb-10 text-lg max-w-3xl mx-auto">
            Our AI reviews uploaded images, videos, and reports to estimate real completion percentages, detect fake uploads, flag abandoned projects, and identify duplicate submissions.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            {[
              { title: "AI Progress Analysis", desc: "Estimates actual % completion from photos & videos", icon: "🤖" },
              { title: "Geo-Location Verification", desc: "Every upload captures GPS, date, and time automatically", icon: "📡" },
              { title: "Duplicate Detection", desc: "Blocks duplicate evidence submissions using computer vision", icon: "🔍" },
            ].map((ai) => (
              <div key={ai.title} className="glass-green rounded-xl p-5">
                <div className="text-3xl mb-3">{ai.icon}</div>
                <h4 className="text-white font-bold mb-2">{ai.title}</h4>
                <p className="text-[#8BA3BE] text-sm">{ai.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Section ─────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="card-elevated rounded-3xl p-12 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-green-500/15 blur-3xl" />
            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                Ready to Transform{" "}
                <span className="gradient-text">Ogun State</span>{" "}
                Governance?
              </h2>
              <p className="text-[#8BA3BE] text-lg mb-8 max-w-2xl mx-auto">
                Join the movement for transparent, accountable, and efficient government project management.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/login" className="btn-primary text-base px-8 py-4 rounded-xl">
                  Access the System
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/register" className="btn-ghost text-base px-8 py-4 rounded-xl">
                  Request Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer ──────────────────────────────────────────── */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="font-bold text-white">GovTrack Nigeria</span>
                <div className="text-xs text-[#4A6580]">Ogun State Government · Official Platform</div>
              </div>
            </div>
            <div className="flex gap-6 text-sm text-[#8BA3BE]">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
              <a href="#" className="hover:text-white transition-colors">Whistleblower</a>
            </div>
            <div className="text-xs text-[#4A6580]">
              © {new Date().getFullYear()} GovTrack Nigeria. All rights reserved.
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-white/3 text-center text-xs text-[#4A6580]">
            🔒 Secured with 256-bit encryption · Two-Factor Authentication · Role-Based Access Control
          </div>
        </div>
      </footer>
    </div>
  );
}
