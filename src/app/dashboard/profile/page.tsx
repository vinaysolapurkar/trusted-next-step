"use client";

import { useEffect, useState } from "react";

interface Skill {
  name: string;
  level: number; // 1-5 Dreyfus
}

interface Profile {
  name: string;
  email: string;
  age: string;
  city: string;
  language: string;
  education: string;
  jobStatus: string;
  domain: string;
  goalPath: string;
  interests: string[];
  before: string;
  after: string;
  skills: Skill[];
  sixC: { Character: number; Communication: number; Curiosity: number; Collaboration: number; Creativity: number; "Critical Thinking": number };
  threeI: { Initiative: number; Impact: number; Independence: number };
  handle: string;
}

const DREYFUS_LABELS = ["", "Novice", "Advanced Beginner", "Competent", "Proficient", "Expert"];
const DREYFUS_COLORS = ["", "#C9821B", "#157A8C", "#2EC4B6", "#0B2E4F", "#1B7A43"];

const DEMO_PROFILE: Profile = {
  name: "Ravi Kumar",
  email: "ravi@example.com",
  age: "26",
  city: "Bengaluru",
  language: "English",
  education: "Graduate",
  jobStatus: "employed",
  domain: "Technology",
  goalPath: "Employment",
  interests: ["Technology", "Finance", "Business"],
  before: "I was a junior data entry clerk, unsure how to grow or what skills to build.",
  after: "I can now confidently use spreadsheets, pitch for projects, and understand basic finance.",
  skills: [
    { name: "Spreadsheets", level: 3 },
    { name: "Communication", level: 2 },
    { name: "Data Analysis", level: 2 },
    { name: "Project Management", level: 1 },
    { name: "Digital Marketing", level: 2 },
    { name: "Finance Basics", level: 3 },
  ],
  sixC: { Character: 4, Communication: 3, Curiosity: 4, Collaboration: 3, Creativity: 2, "Critical Thinking": 3 },
  threeI: { Initiative: 3, Impact: 2, Independence: 3 },
  handle: "ravi-kumar-tns",
};

function DreyfusBar({ level }: { level: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((l) => (
        <div
          key={l}
          className="h-2 flex-1 rounded-sm"
          style={{ background: l <= level ? DREYFUS_COLORS[level] : "#DDE7EB" }}
        />
      ))}
    </div>
  );
}

function RadarChart({ data }: { data: Record<string, number> }) {
  const keys = Object.keys(data);
  const n = keys.length;
  const cx = 140, cy = 140, r = 100;
  const maxVal = 5;

  const points = keys.map((_, i) => {
    const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
    const val = (data[keys[i]] / maxVal) * r;
    return { x: cx + val * Math.cos(angle), y: cy + val * Math.sin(angle) };
  });

  const polyPoints = points.map((p) => `${p.x},${p.y}`).join(" ");

  const labelPoints = keys.map((_, i) => {
    const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
    return { x: cx + (r + 20) * Math.cos(angle), y: cy + (r + 20) * Math.sin(angle) };
  });

  return (
    <svg width={280} height={280} viewBox="0 0 280 280">
      {/* Background rings */}
      {[0.2, 0.4, 0.6, 0.8, 1].map((scale) => {
        const pts = keys.map((_, i) => {
          const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
          return `${cx + r * scale * Math.cos(angle)},${cy + r * scale * Math.sin(angle)}`;
        });
        return <polygon key={scale} points={pts.join(" ")} fill="none" stroke="#DDE7EB" strokeWidth={1} />;
      })}
      {/* Axes */}
      {keys.map((_, i) => {
        const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
        return (
          <line key={i}
            x1={cx} y1={cy}
            x2={cx + r * Math.cos(angle)}
            y2={cy + r * Math.sin(angle)}
            stroke="#DDE7EB" strokeWidth={1}
          />
        );
      })}
      {/* Data polygon */}
      <polygon points={polyPoints} fill="rgba(46,196,182,0.2)" stroke="#2EC4B6" strokeWidth={2} />
      {/* Data points */}
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={4} fill="#2EC4B6" />
      ))}
      {/* Labels */}
      {keys.map((key, i) => (
        <text key={key}
          x={labelPoints[i].x} y={labelPoints[i].y}
          textAnchor="middle" dominantBaseline="middle"
          fontSize={10} fill="#5B6B73" fontWeight="600"
        >
          {key}
        </text>
      ))}
    </svg>
  );
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile>(DEMO_PROFILE);
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [editDraft, setEditDraft] = useState<Profile>(DEMO_PROFILE);

  useEffect(() => {
    fetch("/api/profile")
      .then((r) => r.json())
      .then((d) => { if (d && d.name) { setProfile(d); setEditDraft(d); } })
      .catch(() => {});
  }, []);

  function startEdit() {
    setEditDraft({ ...profile });
    setEditing(true);
  }

  async function saveEdit() {
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editDraft),
      });
      if (res.ok) {
        setProfile(editDraft);
        setEditing(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      }
    } catch {
      setProfile(editDraft);
      setEditing(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  }

  const shareUrl = `https://trustednextstep.in/p/${profile.handle}`;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="rounded-2xl p-6 mb-6 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg,#0B2E4F,#157A8C)" }}>
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white flex-shrink-0"
              style={{ background: "rgba(255,255,255,0.2)" }}>
              {profile.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">{profile.name}</h1>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                {profile.city} · {profile.domain} · {profile.goalPath}
              </p>
              <div className="flex gap-2 mt-2">
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: "rgba(46,196,182,0.25)", color: "#2EC4B6" }}>
                  {profile.language}
                </span>
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: "rgba(255,255,255,0.15)", color: "white" }}>
                  {profile.education}
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={startEdit}
              className="px-4 py-2 rounded-xl text-sm font-semibold"
              style={{ background: "rgba(255,255,255,0.15)", color: "white" }}
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => navigator.clipboard?.writeText(shareUrl)}
              className="px-4 py-2 rounded-xl text-sm font-semibold"
              style={{ background: "#2EC4B6", color: "white" }}
            >
              🔗 Share Profile
            </button>
          </div>
        </div>
        {saved && (
          <div className="absolute top-4 right-4 px-3 py-1.5 rounded-lg text-sm font-semibold"
            style={{ background: "#DCFCE7", color: "#1B7A43" }}>
            ✓ Saved!
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Editable Info + Before/After */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Edit Modal */}
          {editing && (
            <div className="rounded-2xl p-6" style={{ background: "white", boxShadow: "0 2px 16px rgba(11,46,79,0.1)", border: "2px solid #2EC4B6" }}>
              <h3 className="font-bold text-lg mb-4" style={{ color: "#0B2E4F" }}>Edit Profile</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { key: "name", label: "Full Name" },
                  { key: "email", label: "Email" },
                  { key: "age", label: "Age" },
                  { key: "city", label: "City" },
                  { key: "domain", label: "Domain" },
                  { key: "goalPath", label: "Goal Path" },
                ].map(({ key, label }) => (
                  <div key={key}>
                    <label className="block text-xs font-semibold mb-1" style={{ color: "#157A8C" }}>{label}</label>
                    <input
                      value={editDraft[key as keyof Profile] as string}
                      onChange={(e) => setEditDraft((d) => ({ ...d, [key]: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                      style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9" }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <label className="block text-xs font-semibold mb-1" style={{ color: "#157A8C" }}>Before (your starting point)</label>
                <textarea
                  value={editDraft.before}
                  onChange={(e) => setEditDraft((d) => ({ ...d, before: e.target.value }))}
                  rows={2}
                  className="w-full px-3 py-2 rounded-lg text-sm outline-none resize-none"
                  style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9" }}
                />
              </div>
              <div className="mt-4">
                <label className="block text-xs font-semibold mb-1" style={{ color: "#157A8C" }}>After (your progress so far)</label>
                <textarea
                  value={editDraft.after}
                  onChange={(e) => setEditDraft((d) => ({ ...d, after: e.target.value }))}
                  rows={2}
                  className="w-full px-3 py-2 rounded-lg text-sm outline-none resize-none"
                  style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9" }}
                />
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={() => setEditing(false)} className="px-5 py-2 rounded-xl text-sm border" style={{ borderColor: "#DDE7EB", color: "#5B6B73" }}>Cancel</button>
                <button onClick={saveEdit} className="px-5 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(90deg,#157A8C,#2EC4B6)" }}>Save Changes</button>
              </div>
            </div>
          )}

          {/* Before / After */}
          <div className="rounded-2xl p-6" style={{ background: "white", boxShadow: "0 2px 12px rgba(11,46,79,0.07)" }}>
            <h3 className="font-bold text-lg mb-4" style={{ color: "#0B2E4F" }}>My Story</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl" style={{ background: "#FFF7ED", border: "1.5px solid #F7D6A0" }}>
                <div className="text-xs font-bold mb-2" style={{ color: "#C9821B" }}>⏮ BEFORE</div>
                <p className="text-sm" style={{ color: "#1B2A33" }}>{profile.before}</p>
              </div>
              <div className="p-4 rounded-xl" style={{ background: "#DCFCE7", border: "1.5px solid #86EFAC" }}>
                <div className="text-xs font-bold mb-2" style={{ color: "#1B7A43" }}>⏭ AFTER</div>
                <p className="text-sm" style={{ color: "#1B2A33" }}>{profile.after}</p>
              </div>
            </div>
          </div>

          {/* Skills with Dreyfus */}
          <div className="rounded-2xl p-6" style={{ background: "white", boxShadow: "0 2px 12px rgba(11,46,79,0.07)" }}>
            <h3 className="font-bold text-lg mb-4" style={{ color: "#0B2E4F" }}>Skills — Dreyfus Scale</h3>
            <div className="flex flex-col gap-4">
              {profile.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-semibold" style={{ color: "#1B2A33" }}>{skill.name}</span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: `${DREYFUS_COLORS[skill.level]}20`, color: DREYFUS_COLORS[skill.level] }}>
                      {DREYFUS_LABELS[skill.level]}
                    </span>
                  </div>
                  <DreyfusBar level={skill.level} />
                </div>
              ))}
            </div>
          </div>

          {/* 3I Self-Assessment */}
          <div className="rounded-2xl p-6" style={{ background: "white", boxShadow: "0 2px 12px rgba(11,46,79,0.07)" }}>
            <h3 className="font-bold text-lg mb-4" style={{ color: "#0B2E4F" }}>3I Self-Assessment</h3>
            <div className="grid grid-cols-3 gap-4">
              {(Object.entries(profile.threeI) as [string, number][]).map(([key, val]) => (
                <div key={key} className="p-4 rounded-xl text-center" style={{ background: "#EEF4F6" }}>
                  <div className="text-2xl font-bold mb-1" style={{ color: "#157A8C" }}>{val}/5</div>
                  <div className="text-xs font-semibold" style={{ color: "#0B2E4F" }}>{key}</div>
                  <div className="mt-2 h-1.5 rounded-full" style={{ background: "#DDE7EB" }}>
                    <div className="h-1.5 rounded-full" style={{ width: `${(val / 5) * 100}%`, background: "#2EC4B6" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: 6C Chart + Share */}
        <div className="flex flex-col gap-6">
          {/* 6C Radar */}
          <div className="rounded-2xl p-5" style={{ background: "white", boxShadow: "0 2px 12px rgba(11,46,79,0.07)" }}>
            <h3 className="font-bold mb-3 text-center" style={{ color: "#0B2E4F" }}>6C Capabilities</h3>
            <div className="flex justify-center">
              <RadarChart data={profile.sixC} />
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {(Object.entries(profile.sixC) as [string, number][]).map(([key, val]) => (
                <div key={key} className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "#5B6B73" }}>{key}</span>
                  <span className="text-xs font-bold" style={{ color: "#2EC4B6" }}>{val}/5</span>
                </div>
              ))}
            </div>
          </div>

          {/* Shareable Link */}
          <div className="rounded-2xl p-5" style={{ background: "linear-gradient(135deg,#0B2E4F,#157A8C)" }}>
            <h3 className="font-bold mb-2 text-white">Share Your Profile</h3>
            <p className="text-xs mb-3" style={{ color: "rgba(255,255,255,0.7)" }}>
              Share this link with mentors, employers, or communities.
            </p>
            <div className="flex items-center gap-2 p-2 rounded-lg mb-3" style={{ background: "rgba(255,255,255,0.1)" }}>
              <span className="text-xs flex-1 truncate text-white">{shareUrl}</span>
            </div>
            <button
              onClick={() => navigator.clipboard?.writeText(shareUrl)}
              className="w-full py-2 rounded-xl text-sm font-semibold"
              style={{ background: "#2EC4B6", color: "white" }}
            >
              📋 Copy Link
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
