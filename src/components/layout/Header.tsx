"use client";

import Link from "next/link";
import { useState } from "react";
import { Bell, Search, ChevronDown, Settings, LogOut, User, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { mockAlerts } from "@/lib/mockData";

interface HeaderProps {
  title: string;
  subtitle?: string;
  userName?: string;
  userRole?: string;
}

export default function Header({
  title,
  subtitle,
  userName = "H.E. Gov. Dapo Abiodun",
  userRole = "Governor",
}: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const unreadAlerts = mockAlerts.filter((a) => !a.isRead).length;

  return (
    <header className="sticky top-0 z-40 bg-[#050D1B]/90 backdrop-blur-md border-b border-white/5 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left — Page title */}
        <div>
          <h1 className="text-lg font-bold text-white leading-tight">{title}</h1>
          {subtitle && <p className="text-xs text-[#8BA3BE] mt-0.5">{subtitle}</p>}
        </div>

        {/* Right — Search + Notifications + User */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="hidden md:flex items-center gap-2 bg-white/5 border border-white/8 rounded-xl px-3 py-2 w-56 hover:border-green-500/20 transition-colors">
            <Search className="w-4 h-4 text-[#4A6580]" />
            <input
              type="text"
              placeholder="Search projects..."
              className="bg-transparent text-sm text-white placeholder:text-[#4A6580] outline-none flex-1"
            />
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => { setShowNotifications(!showNotifications); setShowUserMenu(false); }}
              className={cn(
                "relative w-9 h-9 rounded-xl flex items-center justify-center border transition-all",
                showNotifications
                  ? "bg-green-500/15 border-green-500/30"
                  : "bg-white/5 border-white/8 hover:bg-white/8 hover:border-white/15"
              )}
            >
              <Bell className="w-4.5 h-4.5 text-[#8BA3BE]" size={18} />
              {unreadAlerts > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] font-bold flex items-center justify-center animate-pulse">
                  {unreadAlerts}
                </span>
              )}
            </button>

            {/* Notifications dropdown */}
            {showNotifications && (
              <div className="absolute right-0 top-12 w-80 bg-[#0A1628] border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden z-50">
                <div className="p-4 border-b border-white/5 flex items-center justify-between">
                  <h3 className="font-semibold text-white text-sm">Alerts & Notifications</h3>
                  <span className="text-xs text-[#4A6580]">{unreadAlerts} unread</span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {mockAlerts.slice(0, 5).map((alert) => (
                    <Link
                      key={alert.id}
                      href={`/projects/${alert.projectId}`}
                      className={cn(
                        "px-4 py-3 border-b border-white/3 hover:bg-white/3 transition-colors cursor-pointer",
                        !alert.isRead && "bg-white/2"
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={cn(
                            "w-2 h-2 rounded-full mt-1.5 flex-shrink-0",
                            alert.level === "FLASHING_RED" ? "bg-red-400 animate-pulse" :
                            alert.level === "RED" ? "bg-red-400" :
                            alert.level === "YELLOW" ? "bg-yellow-400" : "bg-green-400"
                          )}
                        />
                        <div>
                          <p className="text-sm text-white font-medium leading-tight">{alert.projectTitle}</p>
                          <p className="text-xs text-[#8BA3BE] mt-0.5 leading-relaxed">{alert.message}</p>
                          <p className="text-xs text-[#4A6580] mt-1">
                            {new Date(alert.createdAt).toLocaleDateString("en-NG", { day: "numeric", month: "short" })}
                          </p>
                        </div>
                        {!alert.isRead && (
                          <span className="w-1.5 h-1.5 bg-green-400 rounded-full flex-shrink-0 mt-2" />
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="p-3 border-t border-white/5">
                  <Link href="/notifications" className="block w-full text-xs text-green-400 hover:text-green-300 text-center font-medium transition-colors">
                    View all notifications →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* User menu */}
          <div className="relative">
            <button
              onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifications(false); }}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2 rounded-xl border transition-all",
                showUserMenu
                  ? "bg-green-500/10 border-green-500/20"
                  : "bg-white/5 border-white/8 hover:bg-white/8 hover:border-white/15"
              )}
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-green-500/30 to-emerald-600/20 border border-green-500/25 flex items-center justify-center">
                <span className="text-green-400 font-bold text-xs">
                  {userName.split(" ").slice(-2).map((n) => n[0]).join("").toUpperCase()}
                </span>
              </div>
              <div className="hidden md:block text-left">
                <div className="text-xs font-semibold text-white leading-tight max-w-[120px] truncate">{userName}</div>
                <div className="text-xs text-[#4A6580]">{userRole}</div>
              </div>
              <ChevronDown className={cn("w-3.5 h-3.5 text-[#4A6580] transition-transform", showUserMenu && "rotate-180")} />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 top-12 w-52 bg-[#0A1628] border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden z-50">
                <div className="p-4 border-b border-white/5">
                  <div className="text-sm font-semibold text-white">{userName}</div>
                  <div className="text-xs text-[#4A6580] mt-0.5">{userRole}</div>
                </div>
                {[
                  { icon: User,    label: "My Profile",  href: "/profile" },
                  { icon: Shield,  label: "Security",    href: "/settings/security" },
                  { icon: Settings, label: "Settings",   href: "/settings" },
                ].map(({ icon: Icon, label, href }) => (
                  <Link
                    key={label}
                    href={href}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-[#8BA3BE] hover:text-white hover:bg-white/4 transition-all"
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </Link>
                ))}
                <div className="border-t border-white/5">
                  <button
                    onClick={() => (window.location.href = "/login")}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-all w-full"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Click-away overlay */}
      {(showNotifications || showUserMenu) && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => { setShowNotifications(false); setShowUserMenu(false); }}
        />
      )}
    </header>
  );
}
