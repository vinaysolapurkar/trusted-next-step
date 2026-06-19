"use client";

import { useState } from "react";
import { PEOPLE } from "@/data/people";
import { getAvatar, SIXC_KEYS, SIXC_FULL, DREY } from "@/data/constants";
import type { SixCKey } from "@/data/constants";
import Modal from "@/components/Modal";
import type { Person } from "@/data/people";
import DreyfusScale from "@/components/DreyfusScale";
import SixCChart from "@/components/SixCChart";

const CAPS: [string, string][] = [
  ["all", "All capabilities"],
  ["Cur", "High Curiosity"],
  ["Con", "High Convincing"],
  ["Col", "High Collaboration"],
  ["Cog", "High Cognition"],
];

export default function EmployerPage() {
  const [eFilter, setEFilter] = useState("all");
  const [selected, setSelected] = useState<Person | null>(null);

  const list = PEOPLE.filter((p) =>
    eFilter === "all" ? true : p.sixC[eFilter as SixCKey] >= 4
  );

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
        CROSS-CUTTING · EMPLOYER / CUSTOMER VIEW
      </span>
      <h1
        style={{ fontSize: "clamp(20px,3vw,26px)", color: "#0B2E4F", margin: "0.1em 0 0.15em" }}
      >
        Talent seen as capability, not keywords
      </h1>
      <p style={{ color: "#5B6B73", margin: "0 0 14px", maxWidth: 820 }}>
        How an employer, customer or mentor browses the platform: each person is summarised
        by their 6C and 3I capabilities and Dreyfus levels, with highlights from their
        Pathfinder journey — a far better signal than a resume. Filter by the capability
        you need.
      </p>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap mb-4">
        {CAPS.map(([val, label]) => (
          <button
            key={val}
            onClick={() => setEFilter(val)}
            style={{
              background: eFilter === val ? "#0B2E4F" : "#fff",
              color: eFilter === val ? "#fff" : "#5B6B73",
              border: `1px solid ${eFilter === val ? "#0B2E4F" : "#DDE7EB"}`,
              borderRadius: 30,
              padding: "7px 13px",
              fontSize: 13,
              cursor: "pointer",
              fontWeight: eFilter === val ? 700 : 400,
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
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: 16,
        }}
      >
        {list.map((p) => {
          const { color, initials } = getAvatar(p.name);
          const top = (Object.entries(p.sixC) as [SixCKey, number][])
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([k, v]) => `${SIXC_FULL[k]} ${v}/5`);
          const topSkill = [...p.skills].sort((a, b) => b.a - a.a)[0];

          return (
            <div
              key={p.id}
              style={{
                background: "#fff",
                border: "1px solid #DDE7EB",
                borderRadius: 14,
                padding: 16,
                boxShadow: "0 6px 20px rgba(11,46,79,.10)",
              }}
            >
              <div className="flex gap-3 items-center">
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 18,
                    flexShrink: 0,
                  }}
                >
                  {initials}
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: "#0B2E4F", fontSize: 16 }}>
                    {p.name}
                  </div>
                  <div style={{ color: "#5B6B73", fontSize: 12.5 }}>
                    {p.sector} · {p.city.split(",")[0]} · {p.goalType}
                  </div>
                </div>
              </div>

              <div
                style={{
                  fontSize: 12.5,
                  color: "#1B2A33",
                  margin: "8px 0",
                  lineHeight: 1.5,
                }}
              >
                <b>Pathfinder signal:</b> {p.empInsight}
              </div>

              <div className="flex flex-wrap gap-1.5 mt-2">
                {top.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: 11,
                      borderRadius: 6,
                      padding: "3px 7px",
                      background: "#eef4f6",
                      color: "#157A8C",
                      fontWeight: 600,
                    }}
                  >
                    {t}
                  </span>
                ))}
                <span
                  style={{
                    fontSize: 11,
                    borderRadius: 6,
                    padding: "3px 7px",
                    background: "#eef8f1",
                    color: "#1b7a43",
                    fontWeight: 600,
                  }}
                >
                  {topSkill.s}: {DREY[topSkill.a]}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-2">
                <span
                  style={{
                    fontSize: 11,
                    borderRadius: 6,
                    padding: "3px 7px",
                    background: "#f3eefb",
                    color: "#6a4c93",
                    fontWeight: 600,
                    maxWidth: "100%",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  Impact: {p.threeI.Impact.slice(0, 60)}…
                </span>
              </div>

              <div className="flex gap-2 mt-3 justify-end">
                <button
                  onClick={() => setSelected(p)}
                  style={{
                    background: "#2EC4B6",
                    color: "#0B2E4F",
                    border: "none",
                    padding: "7px 12px",
                    borderRadius: 9,
                    fontWeight: 700,
                    cursor: "pointer",
                    fontSize: 13,
                  }}
                >
                  Full profile
                </button>
                <a
                  href={`/pathfinder?person=${p.id}`}
                  style={{
                    background: "#fff",
                    color: "#157A8C",
                    border: "1px solid #157A8C",
                    padding: "7px 12px",
                    borderRadius: 9,
                    fontWeight: 700,
                    cursor: "pointer",
                    fontSize: 13,
                    textDecoration: "none",
                  }}
                >
                  Journey
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Profile Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <EmployerProfileModal person={selected} onClose={() => setSelected(null)} />
        )}
      </Modal>
    </div>
  );
}

function EmployerProfileModal({
  person: p,
  onClose,
}: {
  person: Person;
  onClose: () => void;
}) {
  const { color, initials } = getAvatar(p.name);

  return (
    <>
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
          <div style={{ fontWeight: 700, fontSize: 21 }}>{p.name}</div>
          <div style={{ color: "#cfe6ea", fontSize: 13 }}>
            {p.sector} · {p.city} · {p.goalType}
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
      <div style={{ padding: "20px 24px", maxHeight: "72vh", overflowY: "auto" }}>
        <div style={{ marginBottom: 16 }}>
          <h4
            style={{
              margin: "0 0 6px",
              color: "#157A8C",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            Pathfinder signal
          </h4>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6 }}>{p.empInsight}</p>
        </div>
        <div style={{ marginBottom: 16 }}>
          <h4
            style={{
              margin: "0 0 8px",
              color: "#157A8C",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            6C capabilities
          </h4>
          <SixCChart sixC={p.sixC} sixCb={p.sixCb} />
        </div>
        <div style={{ marginBottom: 16 }}>
          <h4
            style={{
              margin: "0 0 8px",
              color: "#157A8C",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            Skills (Dreyfus)
          </h4>
          <DreyfusScale skills={p.skills} />
        </div>
        <div style={{ marginBottom: 16 }}>
          <h4
            style={{
              margin: "0 0 8px",
              color: "#157A8C",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            3I — Judgement
          </h4>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 10,
            }}
          >
            {(["Integration", "Integrity", "Impact"] as const).map((k) => (
              <div
                key={k}
                style={{ background: "#F2F7F9", borderRadius: 10, padding: 10 }}
              >
                <h6
                  style={{ margin: "0 0 3px", color: "#157A8C", fontSize: 12 }}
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
      </div>
    </>
  );
}
