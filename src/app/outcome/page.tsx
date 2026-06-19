"use client";

import { useState } from "react";
import { PROBLEMS } from "@/data/problems";

export default function OutcomePage() {
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }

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
        BUSINESS 4 · OUTCOME-EXECUTION ENGINE
      </span>
      <h1
        style={{ fontSize: "clamp(20px,3vw,26px)", color: "#0B2E4F", margin: "0.1em 0 0.15em" }}
      >
        Problems in, solutions out
      </h1>
      <p style={{ color: "#5B6B73", margin: "0 0 14px", maxWidth: 820 }}>
        Banks carrying NPAs and companies needing solutions post problem statements. City
        leader pairs bid — alongside qualified individuals and teams whose profiles live on
        the platform. Capability is shown as 6C/3I/Dreyfus insight, so buyers pick on
        proven judgement, not just price.
      </p>

      <div
        style={{
          background: "#fff7e9",
          border: "1px solid #f0d9a8",
          color: "#7a5b1b",
          fontSize: 12.5,
          borderRadius: 8,
          padding: "7px 12px",
          marginBottom: 20,
        }}
      >
        Capability is shown as 6C/3I/Dreyfus insight, so buyers pick on proven judgement,
        not just price. &quot;Place a bid&quot; is a demo action.
      </div>

      <div className="flex flex-col gap-4">
        {PROBLEMS.map((p) => (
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
            {/* Header */}
            <div className="flex gap-2 items-center flex-wrap">
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  borderRadius: 6,
                  padding: "2px 8px",
                  background: p.kind === "npa" ? "#fdeaea" : "#eef4f6",
                  color: p.kind === "npa" ? "#b3261e" : "#157a8c",
                }}
              >
                {p.kind === "npa" ? "BANK · NPA" : "COMPANY"}
              </span>
              <strong style={{ color: "#5B6B73", fontSize: 12.5 }}>
                {p.org} · {p.city}
              </strong>
            </div>

            <h3 style={{ margin: "8px 0 4px", color: "#0B2E4F", fontSize: 17 }}>
              {p.title}
            </h3>
            <p style={{ fontSize: 13.5, color: "#1B2A33", marginBottom: 8, lineHeight: 1.6 }}>
              {p.desc}
            </p>

            {/* Meta */}
            <div
              className="flex gap-3 flex-wrap"
              style={{ fontSize: 12, color: "#5B6B73", marginBottom: 8 }}
            >
              <span>💰 {p.budget}</span>
              <span>🗓 {p.deadline}</span>
              <span>📂 {p.sector}</span>
              <span>📨 {p.bids.length} bids</span>
            </div>

            {/* Bids */}
            <div
              style={{ borderTop: "1px dashed #DDE7EB", paddingTop: 10 }}
            >
              {p.bids.map((b, i) => (
                <div
                  key={i}
                  className="flex gap-3 items-start"
                  style={{
                    padding: "8px 0",
                    borderBottom: i < p.bids.length - 1 ? "1px dotted #DDE7EB" : "none",
                    fontSize: 13,
                  }}
                >
                  <div style={{ minWidth: 160, fontWeight: 700, color: "#0B2E4F" }}>
                    {b.who}
                    <br />
                    <span style={{ fontWeight: 400, color: "#5B6B73", fontSize: 11 }}>
                      {b.kind}
                    </span>
                  </div>
                  <div style={{ flex: 1, color: "#5B6B73" }}>{b.ins}</div>
                  <div
                    style={{
                      fontWeight: 700,
                      color: "#1B7A43",
                      whiteSpace: "nowrap",
                      marginLeft: "auto",
                    }}
                  >
                    {b.amt}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: "right", marginTop: 10 }}>
              <button
                onClick={() =>
                  showToast(
                    "Demo: a leader pair or qualified profile-holder can place a bid here."
                  )
                }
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
                Place a bid
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Toast */}
      {toast && (
        <div
          style={{
            position: "fixed",
            left: "50%",
            bottom: 24,
            transform: "translateX(-50%)",
            background: "#0B2E4F",
            color: "#fff",
            padding: "12px 20px",
            borderRadius: 10,
            boxShadow: "0 12px 30px rgba(0,0,0,.3)",
            zIndex: 200,
            fontSize: 14,
            maxWidth: "90%",
            textAlign: "center",
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
