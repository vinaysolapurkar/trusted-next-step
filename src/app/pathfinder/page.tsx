"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { PEOPLE } from "@/data/people";
import { JOURNEY, LOC } from "@/data/journey";
import { DREY, LOC_LABELS, phaseOf } from "@/data/constants";
import { Suspense } from "react";

function dDate(w: number): string {
  const s = new Date(2026, 0, 12);
  s.setDate(s.getDate() + (w - 1) * 7);
  return s.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function isMile(j: { 0: string }): boolean {
  return /^Milestone|^Checkpoint/.test(j[0] || "");
}

function phaseLabel(title: string, w: number): string {
  if (/^Milestone/.test(title)) return "Milestone";
  if (/^Checkpoint/.test(title)) return "Checkpoint";
  if (/^Decision/.test(title)) return "Decision";
  return phaseOf(w);
}

function PathfinderInner() {
  const searchParams = useSearchParams();
  const defaultPerson = searchParams.get("person") || PEOPLE[0].id;

  const [curPerson, setCurPerson] = useState(defaultPerson);
  const [curWeek, setCurWeek] = useState(1);
  const [stepState, setStepState] = useState<Record<string, boolean[]>>({});
  const [ratings, setRatings] = useState<Record<string, string>>({});

  const person = PEOPLE.find((p) => p.id === curPerson) || PEOPLE[0];
  const weeks = JOURNEY[curPerson] || [];
  const locWeeks = LOC[curPerson] || [];
  const lc = person.langCode || "en";
  const L = LOC_LABELS[lc] || LOC_LABELS.en;

  const keyOf = (w: number) => `${curPerson}|${w}`;

  const openedCount = weeks.filter((_, i) => stepState[keyOf(i + 1)] !== undefined).length;

  const currentWeekData = weeks[curWeek - 1];
  const currentLocData = locWeeks[curWeek - 1];
  const useLoc = !!currentLocData;

  const getTitle = () => (useLoc ? currentLocData[0] : currentWeekData?.[0] || "");
  const getDoText = () => (useLoc ? currentLocData[1] : currentWeekData?.[1] || "");
  const getSteps = () => (useLoc ? currentLocData[2] : currentWeekData?.[2] || []);
  const getNudge = () => (useLoc ? currentLocData[3] : currentWeekData?.[7] || "");

  useEffect(() => {
    if (!stepState[keyOf(curWeek)] && weeks[curWeek - 1]) {
      const steps = weeks[curWeek - 1][2] || [];
      setStepState((prev) => ({
        ...prev,
        [keyOf(curWeek)]: steps.map(() => false),
      }));
    }
  }, [curWeek, curPerson]);

  const toggleStep = (idx: number) => {
    const k = keyOf(curWeek);
    setStepState((prev) => {
      const arr = [...(prev[k] || [])];
      arr[idx] = !arr[idx];
      return { ...prev, [k]: arr };
    });
  };

  const doneCount = () => (stepState[keyOf(curWeek)] || []).filter(Boolean).length;
  const totalSteps = () => (currentWeekData?.[2] || []).length;
  const pct = () => {
    const total = totalSteps();
    return total ? Math.round((doneCount() / total) * 100) : 0;
  };

  if (!weeks.length) return <p>No journey data for this person.</p>;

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
        BUSINESS 1 · PATHFINDER
      </span>
      <h1
        style={{ fontSize: "clamp(20px,3vw,26px)", color: "#0B2E4F", margin: "0.1em 0 0.15em" }}
      >
        30 weeks of guidance, in their own language
      </h1>
      <p style={{ color: "#5B6B73", margin: "0 0 14px", maxWidth: 820 }}>
        The weekly emails a person actually receives — in simple words, with real videos and
        links, a job or business idea, and the capability it builds. Pick a person and open
        any week.
      </p>

      <div
        style={{
          background: "#fff7e9",
          border: "1px solid #f0d9a8",
          color: "#7a5b1b",
          fontSize: 12.5,
          borderRadius: 8,
          padding: "7px 12px",
          marginBottom: 14,
        }}
      >
        Not a course. Each week builds the habit of tinkering and points to a free resource.
        Ticking steps and rating a week feeds the loop.
      </div>

      {/* Person selector */}
      <div className="flex gap-3 items-center flex-wrap mb-4">
        <strong style={{ color: "#0B2E4F" }}>Person:</strong>
        <select
          value={curPerson}
          onChange={(e) => {
            setCurPerson(e.target.value);
            setCurWeek(1);
          }}
          style={{
            padding: "9px 12px",
            borderRadius: 9,
            border: "1px solid #DDE7EB",
            fontSize: 14,
            fontWeight: 600,
            color: "#0B2E4F",
            background: "#fff",
          }}
        >
          {PEOPLE.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} — {p.goalType} ({p.lang.split(" / ")[0]})
            </option>
          ))}
        </select>
        <span style={{ marginLeft: "auto", fontSize: 13, color: "#5B6B73" }}>
          {openedCount}/30 weeks opened
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "320px 1fr",
          gap: 18,
        }}
        className="pathfinder-grid"
      >
        {/* Inbox / mail list */}
        <div
          style={{
            background: "#fff",
            border: "1px solid #DDE7EB",
            borderRadius: 14,
            boxShadow: "0 6px 20px rgba(11,46,79,.10)",
            overflow: "hidden",
            maxHeight: 720,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              background: "#0B2E4F",
              color: "#fff",
              padding: "12px 14px",
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            📧 Pathfinder · weekly digest
          </div>
          <div style={{ overflowY: "auto", flex: 1 }}>
            {weeks.map((j, i) => {
              const w = i + 1;
              const k = keyOf(w);
              const isRead = stepState[k] !== undefined;
              const isActive = w === curWeek;
              const opt = j[4];
              const badge = isMile(j)
                ? "MILE"
                : opt?.[0] === "job"
                ? "JOB"
                : opt?.[0] === "biz"
                ? "BIZ"
                : null;

              return (
                <div
                  key={w}
                  onClick={() => setCurWeek(w)}
                  style={{
                    padding: "10px 13px",
                    borderBottom: "1px solid #DDE7EB",
                    cursor: "pointer",
                    display: "flex",
                    gap: 9,
                    alignItems: "flex-start",
                    background: isActive ? "#e7f5f7" : "transparent",
                    borderLeft: isActive ? "3px solid #2EC4B6" : "3px solid transparent",
                  }}
                >
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: isRead ? "#cfd9dd" : "#2EC4B6",
                      marginTop: 5,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      flexShrink: 0,
                      fontWeight: 700,
                      color: "#157A8C",
                      fontSize: 12,
                      width: 28,
                    }}
                  >
                    W{w}
                  </span>
                  <div>
                    <div
                      style={{
                        fontSize: 12.5,
                        color: "#0B2E4F",
                        fontWeight: 600,
                        lineHeight: 1.25,
                      }}
                    >
                      {j[0]}
                      {badge && (
                        <span
                          style={{
                            fontSize: 9,
                            borderRadius: 5,
                            padding: "1px 5px",
                            fontWeight: 700,
                            marginLeft: 4,
                            color: "#fff",
                            background:
                              badge === "MILE"
                                ? "#C9821B"
                                : badge === "JOB"
                                ? "#157A8C"
                                : "#6A4C93",
                          }}
                        >
                          {badge}
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: 11, color: "#5B6B73", marginTop: 2 }}>
                      {dDate(w)} · {j[1].slice(0, 46)}…
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Email reader */}
        {currentWeekData && (
          <div
            style={{
              background: "#fff",
              border: "1px solid #DDE7EB",
              borderRadius: 14,
              boxShadow: "0 6px 20px rgba(11,46,79,.10)",
              padding: 22,
            }}
          >
            {/* From line */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                borderBottom: "1px solid #DDE7EB",
                paddingBottom: 12,
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "#2EC4B6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 18,
                  flexShrink: 0,
                }}
              >
                🧭
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 18, color: "#0B2E4F" }}>
                  {getTitle()}
                </div>
                <div style={{ fontSize: 12, color: "#5B6B73" }}>
                  Pathfinder &lt;hello@trustednextstep.in&gt; · to {person.name} ·{" "}
                  {dDate(curWeek)}
                </div>
              </div>
            </div>

            {/* Chips */}
            <div className="flex gap-1.5 flex-wrap mb-3">
              <span
                style={{
                  fontSize: 11,
                  borderRadius: 20,
                  padding: "3px 10px",
                  fontWeight: 600,
                  background: "#eaf4f6",
                  color: "#157a8c",
                }}
              >
                {phaseLabel(currentWeekData[0], curWeek)}
              </span>
              <span
                style={{
                  fontSize: 11,
                  borderRadius: 20,
                  padding: "3px 10px",
                  fontWeight: 600,
                  background: "#eef0fb",
                  color: "#4a4a8c",
                }}
              >
                {L.builds}: {currentWeekData[6]}
              </span>
              <span
                style={{
                  fontSize: 11,
                  borderRadius: 20,
                  padding: "3px 10px",
                  fontWeight: 600,
                  background: "#eaf6ee",
                  color: "#1b7a43",
                }}
              >
                {L.skill}: {DREY[currentWeekData[5]]}
              </span>
            </div>

            {/* Greeting */}
            <p style={{ fontSize: 15 }}>
              {L.greet(person.name.split(" ")[0], curWeek)}
            </p>

            {/* Do box */}
            <div
              style={{
                background: "#F2F7F9",
                borderRadius: 10,
                padding: "12px 14px",
                fontSize: 14.5,
                marginBottom: 10,
              }}
            >
              <b>{L.can}:</b> {getDoText()}
            </div>

            {/* Steps */}
            <ul style={{ listStyle: "none", padding: 0, margin: "8px 0" }}>
              {getSteps().map((step: string, i: number) => {
                const done = (stepState[keyOf(curWeek)] || [])[i] || false;
                return (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      gap: 10,
                      alignItems: "flex-start",
                      padding: "9px 12px",
                      border: "1px solid #DDE7EB",
                      borderRadius: 9,
                      marginBottom: 8,
                      background: done ? "#e7f7ee" : "#fff",
                      borderColor: done ? "#b6e2c8" : "#DDE7EB",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => toggleStep(i)}
                      style={{
                        marginTop: 3,
                        width: 17,
                        height: 17,
                        accentColor: "#2EC4B6",
                        cursor: "pointer",
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{
                        textDecoration: done ? "line-through" : "none",
                        color: done ? "#5B6B73" : "#1B2A33",
                      }}
                    >
                      {step}
                    </span>
                  </li>
                );
              })}
            </ul>

            {/* Resource link */}
            {currentWeekData[3] && (
              <div style={{ margin: "12px 0" }}>
                <a
                  href={currentWeekData[3].u}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    background: "#fff",
                    border: "1px solid #157A8C",
                    color: "#157A8C",
                    borderRadius: 8,
                    padding: "8px 12px",
                    fontSize: 13,
                    textDecoration: "none",
                    fontWeight: 600,
                  }}
                >
                  ▶ {L.res}: {currentWeekData[3].l}
                </a>
              </div>
            )}

            {/* Option box */}
            {currentWeekData[4] && (
              <div
                style={{
                  borderRadius: 10,
                  padding: "11px 13px",
                  margin: "11px 0",
                  fontSize: 13.5,
                  background:
                    currentWeekData[4][0] === "biz"
                      ? "#f3eefb"
                      : currentWeekData[4][0] === "local"
                      ? "#eef9fb"
                      : "#eef9f2",
                  borderLeft: `4px solid ${
                    currentWeekData[4][0] === "biz"
                      ? "#6A4C93"
                      : currentWeekData[4][0] === "local"
                      ? "#157A8C"
                      : "#1B7A43"
                  }`,
                }}
              >
                <div
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                    opacity: 0.8,
                    marginBottom: 4,
                  }}
                >
                  {currentWeekData[4][0] === "biz"
                    ? L.biz
                    : currentWeekData[4][0] === "local"
                    ? L.local
                    : L.job}
                </div>
                {currentWeekData[4][1]}
              </div>
            )}

            {/* Nudge */}
            <div
              style={{
                background: "#fff7e9",
                borderLeft: "4px solid #C9821B",
                borderRadius: 8,
                padding: "10px 12px",
                fontSize: 13.5,
                margin: "12px 0",
              }}
            >
              💡 <b>{L.mind}:</b> {getNudge()}
            </div>

            {/* Progress */}
            <div
              style={{
                height: 9,
                background: "#e6eef1",
                borderRadius: 20,
                overflow: "hidden",
                margin: "6px 0 2px",
              }}
            >
              <div
                style={{
                  height: "100%",
                  background: "linear-gradient(90deg,#2EC4B6,#1B7A43)",
                  width: `${pct()}%`,
                  transition: "width 0.4s",
                }}
              />
            </div>
            <div style={{ fontSize: 12, color: "#5B6B73" }}>
              {doneCount()} / {totalSteps()} steps done
            </div>

            {/* Feedback */}
            <div style={{ marginTop: 16, borderTop: "1px dashed #DDE7EB", paddingTop: 14 }}>
              <div style={{ fontWeight: 600, color: "#0B2E4F", marginBottom: 8 }}>
                {L.help}
              </div>
              <div className="flex gap-2 flex-wrap">
                {[
                  { r: "helpful", label: "👍 Helpful" },
                  { r: "hard", label: "😅 Too hard" },
                  { r: "off", label: "🤔 Not relevant" },
                ].map(({ r, label }) => (
                  <button
                    key={r}
                    onClick={() =>
                      setRatings((prev) => ({
                        ...prev,
                        [keyOf(curWeek)]: r,
                      }))
                    }
                    style={{
                      border: "1px solid #DDE7EB",
                      background:
                        ratings[keyOf(curWeek)] === r ? "#0B2E4F" : "#fff",
                      color: ratings[keyOf(curWeek)] === r ? "#fff" : "#1B2A33",
                      borderRadius: 20,
                      padding: "8px 13px",
                      cursor: "pointer",
                      fontSize: 13,
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-4">
              <button
                onClick={() => setCurWeek((w) => Math.max(1, w - 1))}
                disabled={curWeek <= 1}
                style={{
                  background: "#F2F7F9",
                  border: "1px solid #DDE7EB",
                  borderRadius: 9,
                  padding: "8px 14px",
                  cursor: curWeek <= 1 ? "not-allowed" : "pointer",
                  color: curWeek <= 1 ? "#5B6B73" : "#0B2E4F",
                  fontWeight: 600,
                  fontSize: 13,
                }}
              >
                ← Previous
              </button>
              <button
                onClick={() => setCurWeek((w) => Math.min(30, w + 1))}
                disabled={curWeek >= weeks.length}
                style={{
                  background: "#2EC4B6",
                  border: "none",
                  borderRadius: 9,
                  padding: "8px 14px",
                  cursor: curWeek >= weeks.length ? "not-allowed" : "pointer",
                  color: "#0B2E4F",
                  fontWeight: 700,
                  fontSize: 13,
                }}
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .pathfinder-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

export default function PathfinderPage() {
  return (
    <Suspense
      fallback={
        <div style={{ padding: "40px", textAlign: "center", color: "#5B6B73" }}>
          Loading Pathfinder...
        </div>
      }
    >
      <PathfinderInner />
    </Suspense>
  );
}
