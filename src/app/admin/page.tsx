"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface AdminStats {
  totalUsers: number;
  activePathfinders: number;
  cohortsRunning: number;
  opportunitiesPosted: number;
  weeklyResponseRate: number;
  fourWeekRetention: number;
  completionRate: number;
  userGrowth: number[];
}

const DEMO_STATS: AdminStats = {
  totalUsers: 1247,
  activePathfinders: 834,
  cohortsRunning: 18,
  opportunitiesPosted: 63,
  weeklyResponseRate: 74,
  fourWeekRetention: 61,
  completionRate: 48,
  userGrowth: [120, 180, 240, 310, 410, 530, 680, 820, 970, 1050, 1150, 1247],
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function AdminDashboardPage() {
  const [authed, setAuthed] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [stats, setStats] = useState<AdminStats>(DEMO_STATS);

  useEffect(() => {
    if (authed) {
      fetch("/api/admin/stats")
        .then((r) => r.json())
        .then((d) => { if (d && d.totalUsers) setStats(d); })
        .catch(() => {});
    }
  }, [authed]);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (username === "admin" && password === "admin123") {
      setAuthed(true);
      setAuthError("");
    } else {
      setAuthError("Invalid credentials. Try admin / admin123.");
    }
  }

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "linear-gradient(135deg,#0B2E4F,#157A8C)" }}>
        <div className="rounded-2xl p-8 w-full max-w-sm" style={{ background: "white", boxShadow: "0 8px 40px rgba(11,46,79,0.2)" }}>
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center text-xl font-bold text-white"
              style={{ background: "linear-gradient(135deg,#0B2E4F,#157A8C)" }}>A</div>
            <h2 className="text-xl font-bold" style={{ color: "#0B2E4F" }}>Admin Access</h2>
            <p className="text-sm" style={{ color: "#5B6B73" }}>TrustedNextStep Admin Panel</p>
          </div>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <input
              type="text" placeholder="Username"
              value={username} onChange={(e) => setUsername(e.target.value)}
              className="px-4 py-3 rounded-lg outline-none"
              style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9" }}
            />
            <input
              type="password" placeholder="Password"
              value={password} onChange={(e) => setPassword(e.target.value)}
              className="px-4 py-3 rounded-lg outline-none"
              style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9" }}
            />
            {authError && <p className="text-xs text-red-600">{authError}</p>}
            <button type="submit" className="py-3 rounded-xl font-semibold text-white"
              style={{ background: "linear-gradient(90deg,#0B2E4F,#157A8C)" }}>
              Sign In
            </button>
          </form>
          <p className="text-xs text-center mt-4" style={{ color: "#5B6B73" }}>Demo: admin / admin123</p>
        </div>
      </div>
    );
  }

  const maxGrowth = Math.max(...stats.userGrowth);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="rounded-2xl p-6 mb-6" style={{ background: "linear-gradient(135deg,#0B2E4F,#157A8C)" }}>
        <h1 className="text-2xl font-bold text-white mb-1">Admin Dashboard</h1>
        <p style={{ color: "rgba(255,255,255,0.7)" }} className="text-sm">Platform overview and key metrics</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Users", value: stats.totalUsers.toLocaleString(), icon: "👥", color: "#0B2E4F", trend: "+12%" },
          { label: "Active Pathfinders", value: stats.activePathfinders.toLocaleString(), icon: "🗺️", color: "#157A8C", trend: "+8%" },
          { label: "Cohorts Running", value: stats.cohortsRunning, icon: "🎓", color: "#2EC4B6", trend: "+3" },
          { label: "Opportunities Posted", value: stats.opportunitiesPosted, icon: "💡", color: "#1B7A43", trend: "+7" },
        ].map(({ label, value, icon, color, trend }) => (
          <div key={label} className="rounded-2xl p-5" style={{ background: "white", boxShadow: "0 2px 12px rgba(11,46,79,0.07)" }}>
            <div className="flex items-start justify-between mb-3">
              <span className="text-2xl">{icon}</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "#DCFCE7", color: "#1B7A43" }}>{trend}</span>
            </div>
            <div className="text-2xl font-bold mb-1" style={{ color }}>{value}</div>
            <div className="text-xs" style={{ color: "#5B6B73" }}>{label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* User Growth Chart */}
        <div className="lg:col-span-2 rounded-2xl p-6" style={{ background: "white", boxShadow: "0 2px 12px rgba(11,46,79,0.07)" }}>
          <h3 className="font-bold mb-4" style={{ color: "#0B2E4F" }}>User Growth (2026)</h3>
          <div className="flex items-end gap-2 h-36">
            {stats.userGrowth.map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-t-lg transition-all duration-500 relative group"
                  style={{
                    height: `${(val / maxGrowth) * 128}px`,
                    background: i === stats.userGrowth.length - 1
                      ? "linear-gradient(180deg,#2EC4B6,#157A8C)"
                      : "linear-gradient(180deg,#a7e8e4,#DDE7EB)",
                    minHeight: "4px",
                  }}
                >
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold hidden group-hover:block whitespace-nowrap"
                    style={{ color: "#0B2E4F" }}>{val.toLocaleString()}</div>
                </div>
                <span className="text-xs" style={{ color: "#5B6B73" }}>{MONTHS[i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Engagement Metrics */}
        <div className="rounded-2xl p-6" style={{ background: "white", boxShadow: "0 2px 12px rgba(11,46,79,0.07)" }}>
          <h3 className="font-bold mb-4" style={{ color: "#0B2E4F" }}>Engagement</h3>
          {[
            { label: "Weekly Response Rate", value: stats.weeklyResponseRate, color: "#2EC4B6" },
            { label: "4-Week Retention", value: stats.fourWeekRetention, color: "#157A8C" },
            { label: "Completion Rate", value: stats.completionRate, color: "#0B2E4F" },
          ].map(({ label, value, color }) => (
            <div key={label} className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span style={{ color: "#5B6B73" }}>{label}</span>
                <span className="font-bold" style={{ color }}>{value}%</span>
              </div>
              <div className="h-2 rounded-full" style={{ background: "#EEF4F6" }}>
                <div className="h-2 rounded-full transition-all duration-700"
                  style={{ width: `${value}%`, background: color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { href: "/admin/users", label: "Manage Users", icon: "👥", desc: "View & filter all users" },
          { href: "/admin/cohorts", label: "Manage Cohorts", icon: "🎓", desc: "Create & assign cohorts" },
          { href: "/admin/marketplace", label: "Marketplace", icon: "💡", desc: "Review opportunities & bids" },
          { href: "/admin/analytics", label: "Analytics", icon: "📈", desc: "Deep engagement data" },
        ].map(({ href, label, icon, desc }) => (
          <Link
            key={href} href={href}
            className="rounded-2xl p-4 transition-all hover:shadow-md"
            style={{ background: "white", boxShadow: "0 2px 8px rgba(11,46,79,0.07)" }}
          >
            <div className="text-2xl mb-2">{icon}</div>
            <div className="font-bold text-sm mb-1" style={{ color: "#0B2E4F" }}>{label}</div>
            <div className="text-xs" style={{ color: "#5B6B73" }}>{desc}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
