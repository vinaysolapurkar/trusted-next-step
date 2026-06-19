"use client";

import { useEffect, useState } from "react";

interface Cohort {
  id: string;
  name: string;
  mentor: string;
  members: number;
  capacity: number;
  progress: number;
  language: string;
  city: string;
  level: string;
  category: string;
  joined: boolean;
  startDate: string;
  description: string;
}

const DEMO_COHORTS: Cohort[] = [
  {
    id: "c1", name: "Tech Basics — Bengaluru Batch 3", mentor: "Priya Menon",
    members: 18, capacity: 25, progress: 55, language: "English", city: "Bengaluru",
    level: "Beginner", category: "Technology", joined: true,
    startDate: "2026-05-01", description: "Hands-on digital literacy and basic tech skills for early-career professionals.",
  },
  {
    id: "c2", name: "Freelance Kickstart — Online", mentor: "Arjun Shah",
    members: 24, capacity: 30, progress: 30, language: "Hindi", city: "Online",
    level: "Beginner", category: "Business", joined: true,
    startDate: "2026-05-15", description: "Learn how to find your first freelance client and price your services.",
  },
  {
    id: "c3", name: "Data for Everyone — Pune Batch 1", mentor: "Meera Joshi",
    members: 12, capacity: 20, progress: 0, language: "Marathi", city: "Pune",
    level: "Intermediate", category: "Technology", joined: false,
    startDate: "2026-07-01", description: "Spreadsheets, basic SQL, and storytelling with data.",
  },
  {
    id: "c4", name: "Retail to Digital — Kannada", mentor: "Suresh Gowda",
    members: 8, capacity: 15, progress: 10, language: "Kannada", city: "Mysuru",
    level: "Beginner", category: "Business", joined: false,
    startDate: "2026-06-10", description: "Take your local shop online with WhatsApp Business, Instagram, and UPI.",
  },
  {
    id: "c5", name: "Communication Masters — Online", mentor: "Anita Rajan",
    members: 20, capacity: 25, progress: 0, language: "English", city: "Online",
    level: "All Levels", category: "Education", joined: false,
    startDate: "2026-07-10", description: "Public speaking, professional writing, and negotiation skills.",
  },
  {
    id: "c6", name: "Finance for Freelancers", mentor: "Rahul Desai",
    members: 14, capacity: 20, progress: 0, language: "Hindi", city: "Online",
    level: "Intermediate", category: "Finance", joined: false,
    startDate: "2026-07-20", description: "GST, invoicing, savings, and insurance basics for self-employed people.",
  },
];

const LANGUAGES = ["All", "English", "Hindi", "Marathi", "Kannada"];
const CITIES = ["All", "Bengaluru", "Pune", "Mysuru", "Online"];
const LEVELS = ["All", "Beginner", "Intermediate", "All Levels"];
const CATEGORIES = ["All", "Technology", "Business", "Finance", "Education", "Healthcare"];

export default function CohortsPage() {
  const [cohorts, setCohorts] = useState<Cohort[]>(DEMO_COHORTS);
  const [filters, setFilters] = useState({ language: "All", city: "All", level: "All", category: "All" });
  const [joining, setJoining] = useState<string | null>(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    fetch("/api/cohorts")
      .then((r) => r.json())
      .then((d) => { if (Array.isArray(d)) setCohorts(d); })
      .catch(() => {});
  }, []);

  const filtered = cohorts.filter((c) => {
    return (
      (filters.language === "All" || c.language === filters.language) &&
      (filters.city === "All" || c.city === filters.city) &&
      (filters.level === "All" || c.level === filters.level) &&
      (filters.category === "All" || c.category === filters.category)
    );
  });

  const joined = filtered.filter((c) => c.joined);
  const available = filtered.filter((c) => !c.joined);

  async function toggleJoin(id: string) {
    setJoining(id);
    try {
      await fetch("/api/cohorts/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cohortId: id }),
      });
    } catch {}
    setCohorts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, joined: !c.joined, members: c.joined ? c.members - 1 : c.members + 1 } : c))
    );
    const cohort = cohorts.find((c) => c.id === id);
    setToast(cohort?.joined ? `Left ${cohort.name}` : `Joined ${cohort?.name}!`);
    setTimeout(() => setToast(""), 2500);
    setJoining(null);
  }

  const FilterBar = () => (
    <div className="flex flex-wrap gap-3 mb-6">
      {[
        { key: "language", options: LANGUAGES, label: "Language" },
        { key: "city", options: CITIES, label: "City" },
        { key: "level", options: LEVELS, label: "Level" },
        { key: "category", options: CATEGORIES, label: "Category" },
      ].map(({ key, options, label }) => (
        <div key={key} className="flex items-center gap-2">
          <span className="text-xs font-semibold" style={{ color: "#5B6B73" }}>{label}:</span>
          <select
            value={filters[key as keyof typeof filters]}
            onChange={(e) => setFilters((f) => ({ ...f, [key]: e.target.value }))}
            className="px-3 py-1.5 rounded-lg text-sm outline-none"
            style={{ border: "1.5px solid #DDE7EB", background: "white", color: "#1B2A33" }}
          >
            {options.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
      ))}
    </div>
  );

  function CohortCard({ cohort }: { cohort: Cohort }) {
    const fillPct = Math.round((cohort.members / cohort.capacity) * 100);
    return (
      <div className="rounded-2xl p-5 transition-all hover:shadow-lg"
        style={{ background: "white", boxShadow: "0 2px 12px rgba(11,46,79,0.07)" }}>
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-sm mb-1 leading-snug" style={{ color: "#0B2E4F" }}>{cohort.name}</h4>
            <p className="text-xs" style={{ color: "#5B6B73" }}>with {cohort.mentor}</p>
          </div>
          {cohort.joined && (
            <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-semibold flex-shrink-0" style={{ background: "#DCFCE7", color: "#1B7A43" }}>✓ Joined</span>
          )}
        </div>
        <p className="text-xs mb-3" style={{ color: "#5B6B73" }}>{cohort.description}</p>
        <div className="flex flex-wrap gap-2 mb-3">
          {[cohort.language, cohort.city, cohort.level, cohort.category].map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-full text-xs" style={{ background: "#EEF4F6", color: "#157A8C" }}>{tag}</span>
          ))}
        </div>
        <div className="mb-3">
          <div className="flex justify-between text-xs mb-1" style={{ color: "#5B6B73" }}>
            <span>{cohort.members}/{cohort.capacity} members</span>
            <span>{fillPct}% full</span>
          </div>
          <div className="h-1.5 rounded-full" style={{ background: "#EEF4F6" }}>
            <div className="h-1.5 rounded-full" style={{ width: `${fillPct}%`, background: fillPct > 80 ? "#C9821B" : "#2EC4B6" }} />
          </div>
        </div>
        {cohort.joined && cohort.progress > 0 && (
          <div className="mb-3">
            <div className="flex justify-between text-xs mb-1" style={{ color: "#5B6B73" }}>
              <span>Progress</span>
              <span>{cohort.progress}%</span>
            </div>
            <div className="h-1.5 rounded-full" style={{ background: "#EEF4F6" }}>
              <div className="h-1.5 rounded-full" style={{ width: `${cohort.progress}%`, background: "#157A8C" }} />
            </div>
          </div>
        )}
        <div className="flex items-center justify-between">
          <span className="text-xs" style={{ color: "#5B6B73" }}>Starts {new Date(cohort.startDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
          <button
            onClick={() => toggleJoin(cohort.id)}
            disabled={joining === cohort.id}
            className="px-4 py-1.5 rounded-lg text-xs font-semibold transition-all"
            style={{
              background: cohort.joined ? "white" : "linear-gradient(90deg,#157A8C,#2EC4B6)",
              color: cohort.joined ? "#157A8C" : "white",
              border: cohort.joined ? "1.5px solid #2EC4B6" : "none",
            }}
          >
            {joining === cohort.id ? "…" : cohort.joined ? "Leave" : "Join Cohort"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-semibold"
          style={{ background: "#0B2E4F", color: "white" }}>
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="rounded-2xl p-6 mb-6" style={{ background: "linear-gradient(135deg,#0B2E4F,#157A8C)" }}>
        <h1 className="text-2xl font-bold text-white mb-1">Cohorts</h1>
        <p style={{ color: "rgba(255,255,255,0.7)" }} className="text-sm">
          Learn in community with peers and expert mentors near you.
        </p>
        <div className="flex gap-4 mt-4">
          {[
            { label: "Joined", value: cohorts.filter((c) => c.joined).length },
            { label: "Available", value: cohorts.filter((c) => !c.joined).length },
            { label: "Cities", value: new Set(cohorts.map((c) => c.city)).size },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <div className="text-2xl font-bold text-white">{value}</div>
              <div className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      <FilterBar />

      {/* Joined Cohorts */}
      {joined.length > 0 && (
        <div className="mb-8">
          <h2 className="font-bold text-lg mb-4" style={{ color: "#0B2E4F" }}>My Cohorts ({joined.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {joined.map((c) => <CohortCard key={c.id} cohort={c} />)}
          </div>
        </div>
      )}

      {/* Available Cohorts */}
      <div>
        <h2 className="font-bold text-lg mb-4" style={{ color: "#0B2E4F" }}>Available Cohorts ({available.length})</h2>
        {available.length === 0 ? (
          <div className="rounded-2xl p-8 text-center" style={{ background: "white" }}>
            <div className="text-4xl mb-3">🔍</div>
            <p style={{ color: "#5B6B73" }}>No cohorts match your filters. Try adjusting the filters above.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {available.map((c) => <CohortCard key={c.id} cohort={c} />)}
          </div>
        )}
      </div>
    </div>
  );
}
