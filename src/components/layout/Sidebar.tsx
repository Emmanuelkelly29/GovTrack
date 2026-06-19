"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, FolderKanban, Users, Bell, BarChart3,
  MapPin, FileText, ShieldCheck, Settings, LogOut,
  ChevronLeft, Building2, Wrench, AlertTriangle, Eye,
  MessageSquare, ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Navigation config per role ──────────────────────────────
const navItems = {
  GOVERNOR: [
    { href: "/governor",              icon: LayoutDashboard, label: "Executive Dashboard" },
    { href: "/projects",              icon: FolderKanban,    label: "All Projects" },
    { href: "/governor/alerts",       icon: AlertTriangle,   label: "Alerts",         badge: "3" },
    { href: "/governor/reports",      icon: BarChart3,       label: "Reports" },
    { href: "/governor/contractors",  icon: Wrench,          label: "Contractors" },
    { href: "/projects/map",          icon: MapPin,          label: "Live Map" },
  ],
  SUPER_ADMIN: [
    { href: "/admin",                 icon: LayoutDashboard, label: "Admin Dashboard" },
    { href: "/admin/users",           icon: Users,           label: "User Management" },
    { href: "/projects",              icon: FolderKanban,    label: "All Projects" },
    { href: "/projects/map",          icon: MapPin,          label: "Live Map" },
    { href: "/admin/contractors",     icon: Wrench,          label: "Contractors" },
    { href: "/admin/audit",           icon: Eye,             label: "Audit Logs" },
    { href: "/admin/reports",         icon: BarChart3,       label: "Reports" },
    { href: "/admin/settings",        icon: Settings,        label: "System Settings" },
  ],
  COMMISSIONER: [
    { href: "/commissioner",          icon: LayoutDashboard, label: "My Dashboard" },
    { href: "/commissioner/projects", icon: FolderKanban,    label: "Ministry Projects" },
    { href: "/projects/map",          icon: MapPin,          label: "Live Map" },
    { href: "/commissioner/flag",     icon: AlertTriangle,   label: "Flag Projects" },
    { href: "/commissioner/contractors", icon: Wrench,       label: "Contractors" },
    { href: "/commissioner/reports",  icon: BarChart3,       label: "Reports" },
  ],
  CONTRACTOR: [
    { href: "/contractor",            icon: LayoutDashboard, label: "My Projects" },
    { href: "/projects/map",          icon: MapPin,          label: "Live Map" },
    { href: "/contractor/reports",    icon: FileText,        label: "Submit Reports" },
    { href: "/contractor/uploads",    icon: FileText,        label: "Media Uploads" },
    { href: "/contractor/messages",   icon: MessageSquare,   label: "Messages" },
  ],
  AUDITOR: [
    { href: "/auditor",               icon: LayoutDashboard, label: "Dashboard" },
    { href: "/auditor/inspections",   icon: Eye,             label: "Inspections" },
    { href: "/auditor/reports",       icon: FileText,        label: "My Reports" },
    { href: "/projects",              icon: FolderKanban,    label: "All Projects" },
    { href: "/projects/map",          icon: MapPin,          label: "Live Map" },
  ],
  LGA_OFFICER: [
    { href: "/lga",                   icon: LayoutDashboard, label: "LGA Dashboard" },
    { href: "/lga/projects",          icon: FolderKanban,    label: "Local Projects" },
    { href: "/projects/map",          icon: MapPin,          label: "Live Map" },
    { href: "/lga/observations",      icon: MessageSquare,   label: "Observations" },
  ],
};

interface SidebarProps {
  role?: keyof typeof navItems;
  userName?: string;
  userEmail?: string;
  ministryOrLGA?: string;
}

export default function Sidebar({
  role = "GOVERNOR",
  userName = "H.E. Gov. Dapo Abiodun",
  userEmail = "governor@ogunstate.gov.ng",
  ministryOrLGA,
}: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const items = navItems[role] || navItems.GOVERNOR;

  return (
    <aside
      className={cn(
        "sidebar flex flex-col transition-all duration-300",
        collapsed ? "w-[72px]" : "w-64"
      )}
    >
      {/* Logo */}
      <div className={cn("flex items-center gap-3 p-4 border-b border-white/5", collapsed && "justify-center p-3")}>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center flex-shrink-0 shadow-[0_0_12px_rgba(0,200,100,0.4)]">
          <ShieldCheck className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <div>
            <div className="flex items-baseline gap-0.5">
              <span className="font-bold text-white text-sm">GovTrack</span>
              <span className="text-green-400 font-bold text-sm"> NG</span>
            </div>
            <div className="text-xs text-[#4A6580]">Ogun State</div>
          </div>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-4 overflow-y-auto overflow-x-hidden">
        {!collapsed && (
          <p className="text-xs text-[#4A6580] font-semibold uppercase tracking-widest px-4 mb-2">
            Navigation
          </p>
        )}
        <ul className="space-y-0.5">
          {items.map(({ href, icon: Icon, label, badge }) => {
            const isActive = pathname === href || pathname.startsWith(href + "/");
            return (
              <li key={href}>
                <Link
                  href={href}
                  title={collapsed ? label : undefined}
                  className={cn("sidebar-item", isActive && "active", collapsed && "justify-center px-0 mx-2")}
                >
                  <div className="relative flex-shrink-0">
                    <Icon className="w-5 h-5 sidebar-icon flex-shrink-0" />
                    {badge && collapsed && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] font-bold flex items-center justify-center">
                        {badge}
                      </span>
                    )}
                  </div>
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-sm font-medium">{label}</span>
                      {badge && (
                        <span className="ml-auto text-xs bg-red-500/20 text-red-400 border border-red-500/30 px-1.5 py-0.5 rounded-full font-semibold">
                          {badge}
                        </span>
                      )}
                    </>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Divider */}
        {!collapsed && (
          <div className="mx-4 my-4 border-t border-white/5" />
        )}

        {/* Shared links */}
        <ul className="space-y-0.5">
          {[
            { href: "/notifications", icon: Bell, label: "Notifications", badge: "11" },
            { href: "/settings",      icon: Settings, label: "Settings" },
          ].map(({ href, icon: Icon, label, badge }) => (
            <li key={href}>
              <Link
                href={href}
                title={collapsed ? label : undefined}
                className={cn("sidebar-item", collapsed && "justify-center px-0 mx-2")}
              >
                <Icon className="w-5 h-5 sidebar-icon flex-shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-sm font-medium">{label}</span>
                    {badge && (
                      <span className="ml-auto text-xs bg-white/10 text-[#8BA3BE] px-1.5 py-0.5 rounded-full font-semibold">
                        {badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* User profile + collapse */}
      <div className="border-t border-white/5">
        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            "flex items-center gap-2 w-full px-4 py-3 text-[#4A6580] hover:text-[#8BA3BE] transition-colors text-xs font-medium",
            collapsed && "justify-center px-0"
          )}
        >
          <ChevronLeft
            className={cn("w-4 h-4 transition-transform flex-shrink-0", collapsed && "rotate-180")}
          />
          {!collapsed && "Collapse sidebar"}
        </button>

        {/* User info */}
        <div
          className={cn(
            "flex items-center gap-3 p-4 pt-0",
            collapsed && "justify-center p-3 pt-0"
          )}
        >
          {/* Avatar */}
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500/30 to-emerald-600/20 border border-green-500/30 flex items-center justify-center flex-shrink-0">
            <span className="text-green-400 font-bold text-sm">
              {userName.split(" ").slice(-2).map((n) => n[0]).join("").toUpperCase()}
            </span>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <div className="text-white text-sm font-semibold truncate">{userName}</div>
              <div className="text-[#4A6580] text-xs truncate">{ministryOrLGA || userEmail}</div>
            </div>
          )}
          {!collapsed && (
            <button
              title="Sign out"
              onClick={() => (window.location.href = "/login")}
              className="text-[#4A6580] hover:text-red-400 transition-colors flex-shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
