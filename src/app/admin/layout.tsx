"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/users", label: "Users", icon: "👥" },
  { href: "/admin/cohorts", label: "Cohorts", icon: "🎓" },
  { href: "/admin/marketplace", label: "Marketplace", icon: "💡" },
  { href: "/admin/content", label: "Content", icon: "📝" },
  { href: "/admin/analytics", label: "Analytics", icon: "📈" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const sidebar = (
    <div className="flex flex-col h-full">
      <div className="px-6 py-5 border-b" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white"
            style={{ background: "#2EC4B6" }}>A</div>
          <span className="text-white font-bold text-sm">TNS Admin</span>
        </div>
        <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: "rgba(255,59,48,0.25)", color: "#FF453A" }}>
          Admin Panel
        </span>
      </div>

      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        {NAV_ITEMS.map(({ href, label, icon }) => {
          const active = pathname === href || (href !== "/admin" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-sm font-medium transition-all"
              style={{
                background: active ? "rgba(46,196,182,0.15)" : "transparent",
                color: active ? "#2EC4B6" : "rgba(255,255,255,0.7)",
                borderLeft: active ? "3px solid #2EC4B6" : "3px solid transparent",
              }}
            >
              <span>{icon}</span>{label}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-4 border-t" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
        <Link href="/" className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
          ↩ Back to Site
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen" style={{ background: "#EEF4F6" }}>
      <aside className="hidden md:flex flex-col w-56 fixed inset-y-0 left-0 z-40" style={{ background: "#0B2E4F" }}>
        {sidebar}
      </aside>

      {open && (
        <div className="fixed inset-0 z-40 md:hidden" onClick={() => setOpen(false)} style={{ background: "rgba(0,0,0,0.5)" }}>
          <aside className="w-56 h-full" style={{ background: "#0B2E4F" }} onClick={(e) => e.stopPropagation()}>
            {sidebar}
          </aside>
        </div>
      )}

      <div className="md:hidden fixed top-0 left-0 right-0 z-30 flex items-center gap-3 px-4 py-3 shadow" style={{ background: "#0B2E4F" }}>
        <button onClick={() => setOpen(true)} className="text-white text-xl">☰</button>
        <span className="text-white font-bold text-sm">TNS Admin</span>
      </div>

      <main className="flex-1 md:ml-56 min-h-screen">
        <div className="pt-14 md:pt-0">{children}</div>
      </main>
    </div>
  );
}
