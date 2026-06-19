"use client";

import { useState } from "react";
import { LEADERS, LEADER_ORDER } from "@/data/leaders";
import type { Leader } from "@/data/leaders";
import { getAvatar } from "@/data/constants";
import Modal from "@/components/Modal";

const TIER_BG: Record<number, string> = {
  1: "#1F6E8C",
  2: "#6A4C93",
  3: "#1B7A43",
};

export default function LeadershipPage() {
  const [selected, setSelected] = useState<Leader | null>(null);

  const byPair: Record<string, Leader[]> = {};
  LEADERS.forEach((l) => {
    if (!byPair[l.pairId]) byPair[l.pairId] = [];
    byPair[l.pairId].push(l);
  });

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
        BUSINESS 3 · LEADERSHIP NETWORK
      </span>
      <h1
        style={{ fontSize: "clamp(20px,3vw,26px)", color: "#0B2E4F", margin: "0.1em 0 0.15em" }}
      >
        City leader pairs — finance, business and AI together
      </h1>
      <p style={{ color: "#5B6B73", margin: "0 0 24px", maxWidth: 820 }}>
        Each city is anchored by a pair of leaders who combine financial and business acumen
        with AI fluency. They run the academy locally, mentor members, and bid on real
        problems in the Outcome Engine.
      </p>

      {LEADER_ORDER.map(([pairId, tierLabel, tier]) => {
        const pair = byPair[pairId] || [];
        return (
          <div key={pairId} style={{ marginBottom: 28 }}>
            {/* Pair header */}
            <div className="flex items-center gap-2 mb-3">
              <span
                style={{
                  background: TIER_BG[tier],
                  color: "#fff",
                  borderRadius: 6,
                  padding: "2px 8px",
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                {tierLabel}
              </span>
              <strong style={{ color: "#0B2E4F" }}>
                {pair[0]?.city} leader pair
              </strong>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 16,
              }}
            >
              {pair.map((l) => {
                const { color, initials } = getAvatar(l.name);
                return (
                  <div
                    key={l.id}
                    onClick={() => setSelected(l)}
                    style={{
                      background: "#fff",
                      border: "1px solid #DDE7EB",
                      borderRadius: 14,
                      padding: 16,
                      boxShadow: "0 6px 20px rgba(11,46,79,.10)",
                      cursor: "pointer",
                      transition: "transform 0.12s",
                    }}
                    className="hover:-translate-y-1"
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
                          {l.name}
                        </div>
                        <div style={{ color: "#5B6B73", fontSize: 12.5 }}>{l.role}</div>
                      </div>
                    </div>
                    <div
                      style={{
                        margin: "10px 0 6px",
                        fontSize: 13.5,
                        color: "#1B2A33",
                        lineHeight: 1.4,
                      }}
                    >
                      {l.head}
                    </div>
                    <div className="flex gap-1.5 mt-2">
                      <span
                        style={{
                          fontSize: 11,
                          borderRadius: 6,
                          padding: "3px 8px",
                          fontWeight: 600,
                          background: "#eef9f2",
                          color: "#1b7a43",
                        }}
                      >
                        Finance
                      </span>
                      <span
                        style={{
                          fontSize: 11,
                          borderRadius: 6,
                          padding: "3px 8px",
                          fontWeight: 600,
                          background: "#f3eefb",
                          color: "#6a4c93",
                        }}
                      >
                        Business
                      </span>
                      <span
                        style={{
                          fontSize: 11,
                          borderRadius: 6,
                          padding: "3px 8px",
                          fontWeight: 600,
                          background: "#eaf4f6",
                          color: "#157a8c",
                        }}
                      >
                        AI
                      </span>
                    </div>
                    <div
                      className="flex items-center"
                      style={{
                        marginTop: 10,
                        fontSize: 12,
                        color: "#5B6B73",
                        borderTop: "1px dashed #DDE7EB",
                        paddingTop: 8,
                      }}
                    >
                      <span>{l.city}</span>
                      <span style={{ marginLeft: "auto" }}>Open profile →</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Leader Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <LeaderDetail leader={selected} onClose={() => setSelected(null)} />
        )}
      </Modal>
    </div>
  );
}

function LeaderDetail({
  leader: l,
  onClose,
}: {
  leader: Leader;
  onClose: () => void;
}) {
  const { color, initials } = getAvatar(l.name);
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
          <div style={{ fontWeight: 700, fontSize: 21 }}>{l.name}</div>
          <div style={{ color: "#cfe6ea", fontSize: 13 }}>
            {l.role} · {l.city}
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
        {[
          ["Who they are", l.bio],
          ["Financial & business acumen", l.fin],
          ["AI acumen", l.ai],
        ].map(([title, text]) => (
          <div key={title} style={{ marginBottom: 15 }}>
            <h4
              style={{
                margin: "0 0 6px",
                color: "#157A8C",
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: 1,
              }}
            >
              {title}
            </h4>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6 }}>{text}</p>
          </div>
        ))}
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
            Track record
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {l.wins.map((w) => (
              <li
                key={w}
                style={{
                  padding: "6px 0 6px 18px",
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
                    top: 11,
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: "#2EC4B6",
                    display: "block",
                  }}
                />
                {w}
              </li>
            ))}
          </ul>
        </div>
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
            What they run locally
          </h4>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6 }}>{l.runs}</p>
        </div>
      </div>
    </>
  );
}
