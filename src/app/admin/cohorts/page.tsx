"use client";

import { useEffect, useState } from "react";

interface Cohort {
  id: string;
  name: string;
  mentor: string;
  capacity: number;
  members: number;
  language: string;
  city: string;
  category: string;
  status: "active" | "upcoming" | "completed";
  startDate: string;
}

const DEMO_COHORTS: Cohort[] = [
  { id: "c1", name: "Tech Basics — Bengaluru Batch 3", mentor: "Priya Menon", capacity: 25, members: 18, language: "English", city: "Bengaluru", category: "Technology", status: "active", startDate: "2026-05-01" },
  { id: "c2", name: "Freelance Kickstart — Online", mentor: "Arjun Shah", capacity: 30, members: 24, language: "Hindi", city: "Online", category: "Business", status: "active", startDate: "2026-05-15" },
  { id: "c3", name: "Data for Everyone — Pune Batch 1", mentor: "Meera Joshi", capacity: 20, members: 12, language: "Marathi", city: "Pune", category: "Technology", status: "upcoming", startDate: "2026-07-01" },
  { id: "c4", name: "Retail to Digital — Kannada", mentor: "Suresh Gowda", capacity: 15, members: 8, language: "Kannada", city: "Mysuru", category: "Business", status: "upcoming", startDate: "2026-06-25" },
  { id: "c5", name: "Communication Masters", mentor: "Anita Rajan", capacity: 25, members: 25, language: "English", city: "Online", category: "Education", status: "completed", startDate: "2026-03-01" },
];

const STATUS_COLORS = {
  active: { bg: "#DCFCE7", text: "#1B7A43" },
  upcoming: { bg: "#DBEAFE", text: "#1E40AF" },
  completed: { bg: "#EEF4F6", text: "#5B6B73" },
};

const BLANK_FORM = { name: "", mentor: "", capacity: "20", language: "English", city: "", category: "Technology", startDate: "" };

export default function AdminCohortsPage() {
  const [cohorts, setCohorts] = useState<Cohort[]>(DEMO_COHORTS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(BLANK_FORM);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    fetch("/api/admin/cohorts")
      .then((r) => r.json())
      .then((d) => { if (Array.isArray(d)) setCohorts(d); })
      .catch(() => {});
  }, []);

  async function createCohort(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const newCohort: Cohort = {
      id: `c${Date.now()}`,
      name: form.name,
      mentor: form.mentor,
      capacity: parseInt(form.capacity) || 20,
      members: 0,
      language: form.language,
      city: form.city,
      category: form.category,
      status: "upcoming",
      startDate: form.startDate,
    };
    try {
      await fetch("/api/admin/cohorts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCohort),
      });
    } catch {}
    setCohorts((prev) => [...prev, newCohort]);
    setForm(BLANK_FORM);
    setShowForm(false);
    setToast(`Cohort "${newCohort.name}" created!`);
    setTimeout(() => setToast(""), 2500);
    setSaving(false);
  }

  function deleteCohort(id: string) {
    if (!confirm("Delete this cohort?")) return;
    setCohorts((prev) => prev.filter((c) => c.id !== id));
  }

  const stats = {
    active: cohorts.filter((c) => c.status === "active").length,
    upcoming: cohorts.filter((c) => c.status === "upcoming").length,
    completed: cohorts.filter((c) => c.status === "completed").length,
    totalMembers: cohorts.reduce((acc, c) => acc + c.members, 0),
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {toast && (
        <div className="fixed top-6 right-6 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-semibold" style={{ background: "#0B2E4F", color: "white" }}>
          {toast}
        </div>
      )}

      <div className="rounded-2xl p-6 mb-6" style={{ background: "linear-gradient(135deg,#0B2E4F,#157A8C)" }}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">Cohort Management</h1>
            <p style={{ color: "rgba(255,255,255,0.7)" }} className="text-sm">Create, assign, and monitor all cohorts</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-5 py-2.5 rounded-xl font-semibold text-white text-sm"
            style={{ background: "#2EC4B6" }}
          >
            {showForm ? "Cancel" : "+ New Cohort"}
          </button>
        </div>
        <div className="flex gap-6 mt-4">
          {Object.entries(stats).map(([k, v]) => (
            <div key={k} className="text-center">
              <div className="text-2xl font-bold text-white">{v}</div>
              <div className="text-xs capitalize" style={{ color: "rgba(255,255,255,0.6)" }}>{k.replace(/([A-Z])/g, " $1")}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Form */}
      {showForm && (
        <form onSubmit={createCohort} className="rounded-2xl p-6 mb-6" style={{ background: "white", boxShadow: "0 2px 16px rgba(11,46,79,0.1)", border: "2px solid #2EC4B6" }}>
          <h3 className="font-bold text-lg mb-4" style={{ color: "#0B2E4F" }}>Create New Cohort</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { key: "name", label: "Cohort Name", placeholder: "e.g. Tech Basics — Bengaluru Batch 4" },
              { key: "mentor", label: "Mentor Name", placeholder: "e.g. Priya Menon" },
              { key: "city", label: "City / Location", placeholder: "Bengaluru or Online" },
              { key: "capacity", label: "Capacity", placeholder: "20", type: "number" },
              { key: "startDate", label: "Start Date", type: "date" },
            ].map(({ key, label, placeholder, type }) => (
              <div key={key}>
                <label className="block text-xs font-semibold mb-1" style={{ color: "#157A8C" }}>{label}</label>
                <input
                  type={type || "text"}
                  placeholder={placeholder}
                  required
                  value={form[key as keyof typeof form]}
                  onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                  style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9" }}
                />
              </div>
            ))}
            <div>
              <label className="block text-xs font-semibold mb-1" style={{ color: "#157A8C" }}>Language</label>
              <select value={form.language} onChange={(e) => setForm((f) => ({ ...f, language: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9" }}>
                {["English", "Hindi", "Marathi", "Kannada"].map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1" style={{ color: "#157A8C" }}>Category</label>
              <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9" }}>
                {["Technology", "Business", "Finance", "Education", "Healthcare", "Agriculture"].map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <button
            type="submit" disabled={saving}
            className="mt-5 px-6 py-2.5 rounded-xl font-semibold text-sm text-white"
            style={{ background: "linear-gradient(90deg,#157A8C,#2EC4B6)" }}
          >
            {saving ? "Creating…" : "Create Cohort"}
          </button>
        </form>
      )}

      {/* Cohorts List */}
      <div className="flex flex-col gap-4">
        {cohorts.map((cohort) => {
          const sc = STATUS_COLORS[cohort.status];
          const fillPct = Math.round((cohort.members / cohort.capacity) * 100);
          return (
            <div key={cohort.id} className="rounded-2xl p-5" style={{ background: "white", boxShadow: "0 2px 12px rgba(11,46,79,0.07)" }}>
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h4 className="font-bold" style={{ color: "#0B2E4F" }}>{cohort.name}</h4>
                    <span className="px-2 py-0.5 rounded-full text-xs font-semibold capitalize" style={{ background: sc.bg, color: sc.text }}>
                      {cohort.status}
                    </span>
                  </div>
                  <p className="text-sm mb-2" style={{ color: "#5B6B73" }}>
                    Mentor: {cohort.mentor} · {cohort.city} · {cohort.language} · {cohort.category}
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="text-xs" style={{ color: "#5B6B73" }}>{cohort.members}/{cohort.capacity} members</span>
                    <div className="flex-1 max-w-32 h-1.5 rounded-full" style={{ background: "#EEF4F6" }}>
                      <div className="h-1.5 rounded-full" style={{ width: `${fillPct}%`, background: fillPct > 80 ? "#C9821B" : "#2EC4B6" }} />
                    </div>
                    <span className="text-xs" style={{ color: "#5B6B73" }}>{fillPct}% full</span>
                  </div>
                  <p className="text-xs mt-1" style={{ color: "#5B6B73" }}>
                    Starts: {new Date(cohort.startDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                    style={{ background: "#EEF4F6", color: "#157A8C" }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteCohort(cohort.id)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                    style={{ background: "#FEE2E2", color: "#B91C1C" }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
