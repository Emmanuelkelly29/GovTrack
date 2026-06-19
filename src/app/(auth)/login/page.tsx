"use client";

import { getSession, signIn } from "next-auth/react";
import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Lock, Mail, ShieldCheck, ArrowRight, Loader2 } from "lucide-react";

export default function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const result = await signIn("credentials", {
      email: identifier.trim().toLowerCase(),
      password,
      redirect: false,
    });

    if (result?.error || !result?.ok) {
      setError("Invalid credentials. Check your username / email and password.");
      setIsLoading(false);
      return;
    }

    const session = await getSession();
    const role = (session?.user as any)?.role;

    if (role === "GOVERNOR" || role === "GOVERNOR_PA") {
      window.location.href = "/governor";
      return;
    }

    if (role === "SUPER_ADMIN") {
      window.location.href = "/admin";
      return;
    }

    if (role === "COMMISSIONER" || role === "COMMISSIONER_PA") {
      window.location.href = "/commissioner";
      return;
    }

    if (role === "CONTRACTOR") {
      window.location.href = "/contractor";
      return;
    }

    if (role === "AUDITOR") {
      window.location.href = "/auditor";
      return;
    }

    if (role === "LGA_OFFICER") {
      window.location.href = "/lga";
      return;
    }

    window.location.href = "/admin";
  };

  const demoAccounts = [
    { label: "Governor",     email: "governor@ogunstate.gov.ng",    color: "text-green-400"  },
    { label: "Admin",        email: "admin@ogunstate.gov.ng",        color: "text-cyan-400"   },
    { label: "Commissioner", email: "commissioner@ogunstate.gov.ng", color: "text-amber-400"  },
    { label: "Contractor",   email: "contractor@company.ng",         color: "text-purple-400" },
  ];

  return (
    <div className="w-full max-w-md">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-6 lg:hidden">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white">GovTrack Nigeria</span>
        </div>
        <h1 className="text-3xl font-black text-white mb-2">Welcome back</h1>
        <p className="text-[#8BA3BE]">Sign in with your username or email to continue.</p>
      </div>

      <div className="mb-6">
        <p className="text-xs text-[#4A6580] mb-2">Demo quick-fill:</p>
        <div className="flex flex-wrap gap-2">
          {demoAccounts.map((a) => (
            <button key={a.email} type="button"
              onClick={() => { setIdentifier(a.email); setPassword("demo123"); }}
              className={`text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors ${a.color}`}>
              {a.label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Username or Email</label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4A6580]" size={18} />
            <input type="text" value={identifier} onChange={(e) => setIdentifier(e.target.value)}
              placeholder="emmanuelkelly or email@domain.com" required autoComplete="username"
              className="input-field pl-11" />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-[#8BA3BE]">Password</label>
            <a href="#" className="text-xs text-green-400 hover:text-green-300 transition-colors">Forgot password?</a>
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4A6580]" size={18} />
            <input type={showPassword ? "text" : "password"} value={password}
              onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password"
              required autoComplete="current-password" className="input-field pl-11 pr-11" />
            <button type="button" onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#4A6580] hover:text-[#8BA3BE] transition-colors">
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 bg-cyan-500/5 border border-cyan-500/15 rounded-xl">
          <ShieldCheck className="w-4 h-4 text-cyan-400 flex-shrink-0" />
          <p className="text-xs text-[#8BA3BE]">Two-factor authentication may be required for high-privilege accounts.</p>
        </div>

        <button type="submit" disabled={isLoading}
          className="btn-primary w-full justify-center py-3.5 text-base rounded-xl disabled:opacity-60 disabled:cursor-not-allowed">
          {isLoading ? (
            <><Loader2 className="w-5 h-5 animate-spin" />Authenticating...</>
          ) : (
            <>Sign In to Dashboard<ArrowRight className="w-5 h-5" /></>
          )}
        </button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/6" /></div>
        <div className="relative flex justify-center"><span className="bg-[#050D1B] px-3 text-xs text-[#4A6580]">or</span></div>
      </div>

      <p className="text-center text-sm text-[#8BA3BE]">
        Need access?{" "}
        <Link href="/register" className="text-green-400 hover:text-green-300 font-medium transition-colors">Request an account →</Link>
      </p>
      <p className="text-center text-xs text-[#4A6580] mt-6">🔒 256-bit SSL encryption · Access is monitored and logged</p>
    </div>
  );
}
