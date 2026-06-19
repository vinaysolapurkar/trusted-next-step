"use client";

import { useEffect, useState } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  plan: "Free" | "Starter" | "Pro";
  goalPath: string;
  city: string;
  language: string;
  joinedDate: string;
  lastActive: string;
  weekCompleted: number;
}

const DEMO_USERS: User[] = [
  { id: "u1", name: "Ravi Kumar", email: "ravi@example.com", plan: "Starter", goalPath: "Employment", city: "Bengaluru", language: "English", joinedDate: "2026-05-01", lastActive: "2026-06-17", weekCompleted: 4 },
  { id: "u2", name: "Priya Sharma", email: "priya@example.com", plan: "Pro", goalPath: "Entrepreneurship", city: "Pune", language: "Marathi", joinedDate: "2026-04-15", lastActive: "2026-06-18", weekCompleted: 12 },
  { id: "u3", name: "Arjun Nair", email: "arjun@example.com", plan: "Free", goalPath: "Self-Employment", city: "Online", language: "Hindi", joinedDate: "2026-06-01", lastActive: "2026-06-10", weekCompleted: 1 },
  { id: "u4", name: "Meena Patel", email: "meena@example.com", plan: "Starter", goalPath: "Employment", city: "Mysuru", language: "Kannada", joinedDate: "2026-05-20", lastActive: "2026-06-15", weekCompleted: 6 },
  { id: "u5", name: "Suresh Rao", email: "suresh@example.com", plan: "Pro", goalPath: "Employment", city: "Bengaluru", language: "English", joinedDate: "2026-03-10", lastActive: "2026-06-18", weekCompleted: 18 },
  { id: "u6", name: "Kavita Singh", email: "kavita@example.com", plan: "Free", goalPath: "Entrepreneurship", city: "Pune", language: "Hindi", joinedDate: "2026-06-10", lastActive: "2026-06-12", weekCompleted: 0 },
  { id: "u7", name: "Dinesh Babu", email: "dinesh@example.com", plan: "Starter", goalPath: "Self-Employment", city: "Bengaluru", language: "Kannada", joinedDate: "2026-05-05", lastActive: "2026-06-16", weekCompleted: 8 },
  { id: "u8", name: "Anita Bose", email: "anita@example.com", plan: "Pro", goalPath: "Employment", city: "Online", language: "English", joinedDate: "2026-02-20", lastActive: "2026-06-18", weekCompleted: 22 },
];

const PLAN_COLORS: Record<string, { bg: string; text: string }> = {
  Free: { bg: "#EEF4F6", text: "#5B6B73" },
  Starter: { bg: "#DBEAFE", text: "#1E40AF" },
  Pro: { bg: "#F3E8FF", text: "#6A4C93" },
};

const GOAL_ICONS: Record<string, string> = {
  Employment: "💼",
  "Self-Employment": "🛠️",
  Entrepreneurship: "🚀",
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>(DEMO_USERS);
  const [filters, setFilters] = useState({ plan: "All", goal: "All", language: "All" });
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<User | null>(null);

  useEffect(() => {
    fetch("/api/admin/users")
      .then((r) => r.json())
      .then((d) => { if (Array.isArray(d)) setUsers(d); })
      .catch(() => {});
  }, []);

  const filtered = users.filter((u) => {
    const matchSearch = search === "" || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    return (
      matchSearch &&
      (filters.plan === "All" || u.plan === filters.plan) &&
      (filters.goal === "All" || u.goalPath === filters.goal) &&
      (filters.language === "All" || u.language === filters.language)
    );
  });

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="rounded-2xl p-6 mb-6" style={{ background: "linear-gradient(135deg,#0B2E4F,#157A8C)" }}>
        <h1 className="text-2xl font-bold text-white mb-1">User Management</h1>
        <p style={{ color: "rgba(255,255,255,0.7)" }} className="text-sm">
          {users.length} total users · {users.filter((u) => u.plan !== "Free").length} paid
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4 items-center">
        <input
          type="text" placeholder="Search name or email…"
          value={search} onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-2 rounded-lg text-sm outline-none w-56"
          style={{ border: "1.5px solid #DDE7EB", background: "white" }}
        />
        {[
          { key: "plan", options: ["All", "Free", "Starter", "Pro"], label: "Plan" },
          { key: "goal", options: ["All", "Employment", "Self-Employment", "Entrepreneurship"], label: "Goal" },
          { key: "language", options: ["All", "English", "Hindi", "Marathi", "Kannada"], label: "Language" },
        ].map(({ key, options, label }) => (
          <div key={key} className="flex items-center gap-1.5">
            <span className="text-xs font-semibold" style={{ color: "#5B6B73" }}>{label}:</span>
            <select
              value={filters[key as keyof typeof filters]}
              onChange={(e) => setFilters((f) => ({ ...f, [key]: e.target.value }))}
              className="px-3 py-1.5 rounded-lg text-sm outline-none"
              style={{ border: "1.5px solid #DDE7EB", background: "white" }}
            >
              {options.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
        ))}
        <span className="text-xs ml-auto" style={{ color: "#5B6B73" }}>Showing {filtered.length} of {users.length}</span>
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "white", boxShadow: "0 2px 12px rgba(11,46,79,0.07)" }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "#EEF4F6", borderBottom: "1.5px solid #DDE7EB" }}>
                {["Name", "Plan", "Goal Path", "City", "Language", "Week", "Joined", "Last Active"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-bold" style={{ color: "#5B6B73" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((user, idx) => {
                const pc = PLAN_COLORS[user.plan];
                return (
                  <tr
                    key={user.id}
                    onClick={() => setSelected(user)}
                    className="border-b cursor-pointer transition-colors hover:bg-gray-50"
                    style={{ borderColor: "#EEF4F6", background: idx % 2 === 0 ? "white" : "#FAFBFC" }}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                          style={{ background: "linear-gradient(135deg,#157A8C,#2EC4B6)" }}>
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-xs" style={{ color: "#0B2E4F" }}>{user.name}</div>
                          <div className="text-xs" style={{ color: "#5B6B73" }}>{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: pc.bg, color: pc.text }}>
                        {user.plan}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {GOAL_ICONS[user.goalPath]} {user.goalPath}
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: "#5B6B73" }}>{user.city}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: "#5B6B73" }}>{user.language}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold" style={{ color: "#157A8C" }}>{user.weekCompleted}</span>
                        <div className="w-12 h-1.5 rounded-full" style={{ background: "#EEF4F6" }}>
                          <div className="h-1.5 rounded-full" style={{ width: `${(user.weekCompleted / 30) * 100}%`, background: "#2EC4B6" }} />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: "#5B6B73" }}>
                      {new Date(user.joinedDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: "#5B6B73" }}>
                      {new Date(user.lastActive).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(11,46,79,0.7)" }}
          onClick={() => setSelected(null)}>
          <div className="rounded-2xl p-6 w-full max-w-md"
            style={{ background: "white" }}
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold text-white"
                  style={{ background: "linear-gradient(135deg,#0B2E4F,#157A8C)" }}>
                  {selected.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold" style={{ color: "#0B2E4F" }}>{selected.name}</h3>
                  <p className="text-sm" style={{ color: "#5B6B73" }}>{selected.email}</p>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="text-xl" style={{ color: "#5B6B73" }}>×</button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Plan", value: selected.plan },
                { label: "Goal Path", value: selected.goalPath },
                { label: "City", value: selected.city },
                { label: "Language", value: selected.language },
                { label: "Week Completed", value: `${selected.weekCompleted} / 30` },
                { label: "Joined", value: new Date(selected.joinedDate).toLocaleDateString("en-IN") },
                { label: "Last Active", value: new Date(selected.lastActive).toLocaleDateString("en-IN") },
              ].map(({ label, value }) => (
                <div key={label} className="p-3 rounded-lg" style={{ background: "#EEF4F6" }}>
                  <div className="text-xs font-semibold mb-0.5" style={{ color: "#157A8C" }}>{label}</div>
                  <div className="text-sm font-medium" style={{ color: "#0B2E4F" }}>{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
