"use client";

import { useState } from "react";
import { PEOPLE } from "@/data/people";
import ProfileCard from "@/components/ProfileCard";
import Modal from "@/components/Modal";
import { getAvatar, PLAN_LABELS, DREY, SIXC_KEYS, SIXC_FULL } from "@/data/constants";
import type { Person } from "@/data/people";
import DreyfusScale from "@/components/DreyfusScale";
import SixCChart from "@/components/SixCChart";

const FILTERS = [
  ["all", "Everyone"],
  ["Kannada", "Kannada"],
  ["Marathi", "Marathi"],
  ["Hindi", "Hindi"],
  ["English", "English"],
  ["Self-employment", "Self-employment"],
  ["Entrepreneurship", "Entrepreneurship"],
  ["Employment", "Employment"],
];

function pMatch(p: Person, filter: string) {
  if (filter === "all") return true;
  if (["Kannada", "Marathi", "Hindi", "English"].includes(filter))
    return p.lang.includes(filter);
  return (p.goalType || "").includes(filter);
}

const PLAN_PILL: Record<string, [string, string]> = {
  free: ["#eef2f4", "#5b6b73"],
  plus: ["#e1f3f6", "#157a8c"],
  pro: ["#dff3e7", "#1b7a43"],
  spon: ["#fdeede", "#c9821b"],
};

export default function ProfilesPage() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Person | null>(null);
  const [mode, setMode] = useState<"en" | "loc">("en");

  const filtered = PEOPLE.filter((p) => pMatch(p, filter));

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "24px 18px 60px" }}>
      <span
        style={{
          color: "#157A8C",
          fontWeight: 700,
          letterSpacing: 2,
          fontSize: 12,
          textTransform: "uppercase",
        }}
      >
        BUSINESS 1 · PROFILER
      </span>
      <h1
        style={{ fontSize: "clamp(20px,3vw,26px)", color: "#0B2E4F", margin: "0.1em 0 0.15em" }}
      >
        Profiles across society — before and after Pathfinder
      </h1>
      <p style={{ color: "#5B6B73", margin: "0 0 18px", maxWidth: 820 }}>
        A cross-section of real-world people TrustedNextStep is built for. Each profile
        shows where they started, what changed, their skill levels on the Dreyfus scale,
        and their growth on the 6C and 3I capabilities. Click any card.
      </p>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap mb-4">
        {FILTERS.map(([val, label]) => (
          <button
            key={val}
            onClick={() => setFilter(val)}
            style={{
              background: filter === val ? "#0B2E4F" : "#fff",
              color: filter === val ? "#fff" : "#5B6B73",
              border: `1px solid ${filter === val ? "#0B2E4F" : "#DDE7EB"}`,
              borderRadius: 30,
              padding: "7px 13px",
              fontSize: 13,
              cursor: "pointer",
              fontWeight: filter === val ? 700 : 400,
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 16,
        }}
      >
        {filtered.map((p) => (
          <ProfileCard
            key={p.id}
            person={p}
            onClick={() => {
              setSelected(p);
              setMode("en");
            }}
          />
        ))}
      </div>

      {/* Profile Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <ProfileDetail
            person={selected}
            mode={mode}
            setMode={setMode}
            onClose={() => setSelected(null)}
          />
        )}
      </Modal>
    </div>
  );
}

function ProfileDetail({
  person: p,
  mode,
  setMode,
  onClose,
}: {
  person: Person;
  mode: "en" | "loc";
  setMode: (m: "en" | "loc") => void;
  onClose: () => void;
}) {
  const { color, initials } = getAvatar(p.name);
  const plan = PLAN_LABELS[p.plan];
  const PLAN_COLORS: Record<string, [string, string]> = {
    free: ["#eef2f4", "#5b6b73"],
    plus: ["#e1f3f6", "#157a8c"],
    pro: ["#dff3e7", "#1b7a43"],
    spon: ["#fdeede", "#c9821b"],
  };
  const [bg, tc] = PLAN_COLORS[p.plan];

  const loc = mode === "loc";

  return (
    <>
      {/* Header */}
      <div
        style={{
          background: "#0B2E4F",
          color: "#fff",
          padding: "20px 24px",
          display: "flex",
          gap: 16,
          alignItems: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            width: 62,
            height: 62,
            borderRadius: "50%",
            background: color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontWeight: 700,
            fontSize: 23,
            flexShrink: 0,
          }}
        >
          {initials}
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 21 }}>{loc ? p.nameLoc : p.name}</div>
          <div style={{ color: "#cfe6ea", fontSize: 13 }}>
            {p.sector} · {p.city} · Age {p.age}
          </div>
        </div>
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            right: 14,
            top: 12,
            background: "rgba(255,255,255,.15)",
            border: "none",
            color: "#fff",
            width: 32,
            height: 32,
            borderRadius: 8,
            cursor: "pointer",
            fontSize: 16,
          }}
        >
          ✕
        </button>
      </div>

      {/* Body */}
      <div
        style={{
          padding: "20px 24px",
          maxHeight: "72vh",
          overflowY: "auto",
        }}
      >
        {/* Language toggle */}
        <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
          <div
            style={{
              display: "inline-flex",
              gap: 3,
              background: "#F2F7F9",
              borderRadius: 8,
              padding: 3,
            }}
          >
            <button
              onClick={() => setMode("en")}
              style={{
                border: "none",
                background: mode === "en" ? "#0B2E4F" : "transparent",
                color: mode === "en" ? "#fff" : "#5B6B73",
                padding: "6px 11px",
                borderRadius: 6,
                cursor: "pointer",
                fontSize: 12.5,
                fontWeight: 600,
              }}
            >
              English
            </button>
            <button
              onClick={() => setMode("loc")}
              style={{
                border: "none",
                background: mode === "loc" ? "#0B2E4F" : "transparent",
                color: mode === "loc" ? "#fff" : "#5B6B73",
                padding: "6px 11px",
                borderRadius: 6,
                cursor: "pointer",
                fontSize: 12.5,
                fontWeight: 600,
              }}
            >
              {p.lang.split(" / ")[0]}
            </button>
          </div>
          <div className="flex gap-2">
            <span
              style={{
                background: bg,
                color: tc,
                borderRadius: 20,
                padding: "2px 9px",
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {plan[0]}
            </span>
            <span
              style={{
                background: "#eaf4f6",
                color: "#157A8C",
                borderRadius: 6,
                padding: "2px 8px",
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {p.goalType}
            </span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ marginBottom: 15 }}>
          <h4
            style={{
              margin: "0 0 6px",
              color: "#157A8C",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            Headline
          </h4>
          <p style={{ margin: 0, fontSize: 14 }}>{loc ? p.headLoc : p.head}</p>
        </div>

        {/* About */}
        <div style={{ marginBottom: 15 }}>
          <h4
            style={{
              margin: "0 0 6px",
              color: "#157A8C",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            About
          </h4>
          <p style={{ margin: 0, fontSize: 14 }}>{loc ? p.sumLoc : p.sum}</p>
        </div>

        {/* Before / After */}
        <div style={{ marginBottom: 15 }}>
          <h4
            style={{
              margin: "0 0 6px",
              color: "#157A8C",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            The change
          </h4>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
            }}
          >
            <div
              style={{
                border: "1px solid #f0d9c8",
                borderRadius: 10,
                padding: 12,
                background: "#fbf3ee",
              }}
            >
              <h5
                style={{
                  margin: "0 0 6px",
                  fontSize: 12,
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  color: "#a0633b",
                }}
              >
                Before TrustedNextStep
              </h5>
              <p style={{ fontSize: 13, margin: 0 }}>{p.before}</p>
            </div>
            <div
              style={{
                border: "1px solid #bfe6cd",
                borderRadius: 10,
                padding: 12,
                background: "#eef8f1",
              }}
            >
              <h5
                style={{
                  margin: "0 0 6px",
                  fontSize: 12,
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  color: "#1b7a43",
                }}
              >
                After Pathfinder
              </h5>
              <p style={{ fontSize: 13, margin: 0 }}>{p.after}</p>
            </div>
          </div>
        </div>

        {/* Goal */}
        <div style={{ marginBottom: 15 }}>
          <h4
            style={{
              margin: "0 0 6px",
              color: "#157A8C",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            Goal
          </h4>
          <p style={{ margin: 0, fontSize: 14 }}>{p.goal}</p>
        </div>

        {/* Dreyfus */}
        <div style={{ marginBottom: 15 }}>
          <h4
            style={{
              margin: "0 0 8px",
              color: "#157A8C",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            Skills on the Dreyfus scale (before → after)
          </h4>
          <DreyfusScale skills={p.skills} />
        </div>

        {/* 6C */}
        <div style={{ marginBottom: 15 }}>
          <h4
            style={{
              margin: "0 0 8px",
              color: "#157A8C",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            6C capabilities (bar = now, marker = start)
          </h4>
          <SixCChart sixC={p.sixC} sixCb={p.sixCb} />
        </div>

        {/* 3I */}
        <div style={{ marginBottom: 15 }}>
          <h4
            style={{
              margin: "0 0 8px",
              color: "#157A8C",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            3I — judgement
          </h4>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 10,
            }}
          >
            {(["Integration", "Integrity", "Impact"] as const).map((k) => (
              <div
                key={k}
                style={{ background: "#F2F7F9", borderRadius: 10, padding: 10 }}
              >
                <h6
                  style={{
                    margin: "0 0 3px",
                    color: "#157A8C",
                    fontSize: 12,
                  }}
                >
                  {k}
                </h6>
                <p style={{ margin: 0, fontSize: 12, color: "#5B6B73" }}>
                  {p.threeI[k]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Trainings */}
        <div style={{ marginBottom: 15 }}>
          <h4
            style={{
              margin: "0 0 8px",
              color: "#157A8C",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            Trainings Pathfinder pointed to
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {p.trainings.map((t) => (
              <a
                key={t.u}
                href={t.u}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  background: "#eef9fb",
                  border: "1px solid #cfe9ee",
                  color: "#157A8C",
                  borderRadius: 8,
                  padding: "6px 10px",
                  fontSize: 12.5,
                  textDecoration: "none",
                }}
              >
                ↗ {t.l}
              </a>
            ))}
          </div>
        </div>

        {/* Activity log */}
        <div style={{ marginBottom: 15 }}>
          <h4
            style={{
              margin: "0 0 8px",
              color: "#157A8C",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            Recent activity
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {p.log.map(([date, text]) => (
              <li
                key={date + text}
                style={{
                  padding: "7px 0 7px 18px",
                  borderLeft: "2px solid #DDE7EB",
                  position: "relative",
                  fontSize: 13,
                  marginBottom: 2,
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: -6,
                    top: 12,
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: "#2EC4B6",
                    display: "block",
                  }}
                />
                <span style={{ color: "#5B6B73", fontSize: 11 }}>{date}</span>
                <br />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
