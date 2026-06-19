"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: "🏠" },
  { href: "/dashboard/pathfinder", label: "Pathfinder", icon: "🗺️" },
  { href: "/dashboard/profile", label: "Profile", icon: "👤" },
  { href: "/dashboard/cohorts", label: "Cohorts", icon: "👥" },
  { href: "/dashboard/marketplace", label: "Marketplace", icon: "💡" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div className="px-6 py-5 border-b" style={{ borderColor: "rgba(255,255,255,0.12)" }}>
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-sm"
            style={{ background: "#2EC4B6" }}>T</div>
          <span className="font-bold text-white text-sm leading-tight">Trusted<br/>NextStep</span>
        </Link>
      </div>

      {/* User Info */}
      <div className="px-4 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.12)" }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm"
            style={{ background: "linear-gradient(135deg,#2EC4B6,#157A8C)" }}>
            R
          </div>
          <div>
            <div className="text-white text-sm font-semibold">Ravi Kumar</div>
            <span className="px-2 py-0.5 rounded-full text-xs font-semibold"
              style={{ background: "rgba(46,196,182,0.2)", color: "#2EC4B6" }}>
              Starter Plan
            </span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3">
        {NAV_ITEMS.map(({ href, label, icon }) => {
          const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-sm font-medium transition-all duration-150"
              style={{
                background: active ? "rgba(46,196,182,0.15)" : "transparent",
                color: active ? "#2EC4B6" : "rgba(255,255,255,0.7)",
                borderLeft: active ? "3px solid #2EC4B6" : "3px solid transparent",
              }}
            >
              <span>{icon}</span>
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom links */}
      <div className="px-3 py-4 border-t" style={{ borderColor: "rgba(255,255,255,0.12)" }}>
        <Link
          href="/dashboard/profile"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all"
          style={{ color: "rgba(255,255,255,0.5)" }}
        >
          <span>⚙️</span> Settings
        </Link>
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all"
          style={{ color: "rgba(255,255,255,0.5)" }}
        >
          <span>↩️</span> Back to Home
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen" style={{ background: "#EEF4F6" }}>
      {/* Desktop Sidebar */}
      <aside
        className="hidden md:flex flex-col w-60 fixed inset-y-0 left-0 z-40"
        style={{ background: "#0B2E4F" }}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <aside
            className="w-60 h-full"
            style={{ background: "#0B2E4F" }}
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-30 flex items-center gap-3 px-4 py-3 shadow"
        style={{ background: "#0B2E4F" }}>
        <button onClick={() => setSidebarOpen(true)} className="text-white text-xl">☰</button>
        <span className="text-white font-bold text-sm">TrustedNextStep</span>
      </div>

      {/* Main Content */}
      <main className="flex-1 md:ml-60 min-h-screen">
        <div className="pt-14 md:pt-0">
          {children}
        </div>
      </main>
    </div>
  );
}
