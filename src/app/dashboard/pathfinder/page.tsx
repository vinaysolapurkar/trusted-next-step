"use client";

import { useEffect, useState } from "react";

interface WeekStep {
  type: "learning" | "practice" | "reflection" | "opportunity";
  title: string;
  content: string;
  done: boolean;
}

interface WeekData {
  weekNumber: number;
  title: string;
  capabilityTag: string;
  dreyfusStage: string;
  steps: WeekStep[];
  feedback?: "helpful" | "hard" | "off-topic" | null;
}

const STEP_ICONS: Record<string, string> = {
  learning: "📖",
  practice: "🛠️",
  reflection: "🪞",
  opportunity: "💡",
};

const STEP_COLORS: Record<string, string> = {
  learning: "#157A8C",
  practice: "#0B2E4F",
  reflection: "#6A4C93",
  opportunity: "#1B7A43",
};

function generateDemoWeeks(): WeekData[] {
  const titles = [
    "Foundations: Who are you & what do you know?",
    "Digital Basics: Email, Docs, and the Web",
    "Communication: Speaking & Writing Clearly",
    "Data Fundamentals: Reading Numbers with Confidence",
    "Digital Communication & First Client Pitch",
    "Problem-Solving Frameworks",
    "Money Basics: Budgets, Invoices, Receipts",
    "Networking & Building Connections",
    "Personal Branding Online",
    "Finding and Evaluating Opportunities",
  ];
  const caps = ["Character", "Communication", "Curiosity", "Collaboration", "Creativity", "Critical Thinking"];
  const stages = ["Novice", "Advanced Beginner", "Competent", "Proficient", "Expert"];

  return Array.from({ length: 30 }, (_, i) => ({
    weekNumber: i + 1,
    title: titles[i % titles.length],
    capabilityTag: caps[i % caps.length],
    dreyfusStage: stages[Math.min(Math.floor(i / 6), 4)],
    steps: [
      {
        type: "learning",
        title: "Learning Step",
        content: `Read the short guide on "${titles[i % titles.length]}" — focus on 2-3 key takeaways you can apply this week.`,
        done: i < 4,
      },
      {
        type: "practice",
        title: "Practice Step",
        content: `Try the hands-on exercise: spend 20 minutes applying what you learned in a real or simulated scenario.`,
        done: i < 3,
      },
      {
        type: "reflection",
        title: "Reflection Question",
        content: `What was one thing that surprised you this week? How does it connect to your goal of ${i % 3 === 0 ? "employment" : i % 3 === 1 ? "self-employment" : "entrepreneurship"}?`,
        done: i < 3,
      },
      {
        type: "opportunity",
        title: "Opportunity Step",
        content: `Browse the Marketplace for a relevant gig or role tagged "${caps[i % caps.length]}" and save at least one that interests you.`,
        done: i < 2,
      },
    ] as WeekStep[],
    feedback: i < 4 ? "helpful" : null,
  }));
}

export default function PathfinderPage() {
  const [weeks, setWeeks] = useState<WeekData[]>(generateDemoWeeks());
  const [selectedWeek, setSelectedWeek] = useState(5);
  const [generating, setGenerating] = useState(false);
  const [sidebarSearch, setSidebarSearch] = useState("");

  useEffect(() => {
    fetch("/api/pathfinder")
      .then((r) => r.json())
      .then((d) => { if (d && Array.isArray(d.weeks)) setWeeks(d.weeks); })
      .catch(() => {});
  }, []);

  const week = weeks.find((w) => w.weekNumber === selectedWeek) ?? weeks[0];
  const completedSteps = week ? week.steps.filter((s) => s.done).length : 0;
  const totalSteps = week ? week.steps.length : 0;
  const completionPct = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

  function toggleStep(stepIdx: number) {
    setWeeks((prev) =>
      prev.map((w) =>
        w.weekNumber === selectedWeek
          ? { ...w, steps: w.steps.map((s, i) => (i === stepIdx ? { ...s, done: !s.done } : s)) }
          : w
      )
    );
  }

  function setFeedback(fb: "helpful" | "hard" | "off-topic") {
    setWeeks((prev) =>
      prev.map((w) => (w.weekNumber === selectedWeek ? { ...w, feedback: fb } : w))
    );
  }

  async function generateNextWeek() {
    setGenerating(true);
    try {
      const res = await fetch("/api/pathfinder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentWeek: selectedWeek }),
      });
      const d = await res.json();
      if (d && d.week) {
        setWeeks((prev) => {
          const exists = prev.find((w) => w.weekNumber === d.week.weekNumber);
          if (exists) return prev.map((w) => (w.weekNumber === d.week.weekNumber ? d.week : w));
          return [...prev, d.week];
        });
        setSelectedWeek(d.week.weekNumber);
      }
    } catch {
      alert("API not ready — week generation will work once the API route is connected.");
    } finally {
      setGenerating(false);
    }
  }

  const filteredWeeks = weeks.filter((w) =>
    sidebarSearch === "" ||
    w.title.toLowerCase().includes(sidebarSearch.toLowerCase()) ||
    `week ${w.weekNumber}`.includes(sidebarSearch.toLowerCase())
  );

  return (
    <div className="flex min-h-screen" style={{ background: "#EEF4F6" }}>
      {/* Sidebar — Week List */}
      <aside className="w-72 flex flex-col border-r" style={{ background: "white", borderColor: "#DDE7EB" }}>
        <div className="p-4 border-b" style={{ borderColor: "#DDE7EB" }}>
          <h2 className="font-bold text-lg mb-3" style={{ color: "#0B2E4F" }}>30-Week Journey</h2>
          <input
            type="text"
            placeholder="Search weeks…"
            value={sidebarSearch}
            onChange={(e) => setSidebarSearch(e.target.value)}
            className="w-full px-3 py-2 rounded-lg text-sm outline-none"
            style={{ background: "#EEF4F6", border: "1.5px solid #DDE7EB", color: "#1B2A33" }}
          />
        </div>
        <div className="flex-1 overflow-y-auto">
          {filteredWeeks.map((w) => {
            const wComp = w.steps.filter((s) => s.done).length;
            const wTotal = w.steps.length;
            const isActive = w.weekNumber === selectedWeek;
            const isDone = wComp === wTotal;
            return (
              <button
                key={w.weekNumber}
                onClick={() => setSelectedWeek(w.weekNumber)}
                className="w-full text-left px-4 py-3 border-b transition-all"
                style={{
                  borderColor: "#EEF4F6",
                  background: isActive ? "linear-gradient(90deg, #EEF4F6, #EEF4F6)" : "white",
                  borderLeft: isActive ? "3px solid #2EC4B6" : "3px solid transparent",
                }}
              >
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-xs font-bold" style={{ color: isActive ? "#2EC4B6" : "#5B6B73" }}>
                    Week {w.weekNumber}
                  </span>
                  {isDone ? (
                    <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold" style={{ background: "#DCFCE7", color: "#1B7A43" }}>✓ Done</span>
                  ) : isActive ? (
                    <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold" style={{ background: "#EEF4F6", color: "#157A8C" }}>Current</span>
                  ) : null}
                </div>
                <div className="text-xs font-medium truncate" style={{ color: isActive ? "#0B2E4F" : "#1B2A33" }}>
                  {w.title}
                </div>
                <div className="mt-1.5 h-1 rounded-full" style={{ background: "#EEF4F6" }}>
                  <div className="h-1 rounded-full" style={{ width: `${(wComp / wTotal) * 100}%`, background: isDone ? "#1B7A43" : "#2EC4B6" }} />
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        {week && (
          <>
            {/* Header */}
            <div className="rounded-2xl p-6 mb-6" style={{ background: "linear-gradient(135deg,#0B2E4F,#157A8C)" }}>
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <div className="text-xs font-semibold mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                    WEEK {week.weekNumber} OF 30
                  </div>
                  <h1 className="text-xl font-bold text-white mb-3">{week.title}</h1>
                  <div className="flex gap-2 flex-wrap">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "rgba(46,196,182,0.25)", color: "#2EC4B6" }}>
                      6C: {week.capabilityTag}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.9)" }}>
                      Dreyfus: {week.dreyfusStage}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-white">{completionPct}%</div>
                  <div className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>complete</div>
                  <div className="mt-2 w-24 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }}>
                    <div className="h-2 rounded-full" style={{ width: `${completionPct}%`, background: "#2EC4B6" }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Steps */}
            <div className="flex flex-col gap-4 mb-6">
              {week.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl p-5 transition-all"
                  style={{
                    background: "white",
                    boxShadow: "0 2px 12px rgba(11,46,79,0.07)",
                    opacity: step.done ? 0.75 : 1,
                    borderLeft: `4px solid ${STEP_COLORS[step.type]}`,
                  }}
                >
                  <div className="flex items-start gap-4">
                    <button
                      onClick={() => toggleStep(idx)}
                      className="mt-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all"
                      style={{
                        borderColor: step.done ? "#2EC4B6" : "#DDE7EB",
                        background: step.done ? "#2EC4B6" : "white",
                        color: "white",
                      }}
                    >
                      {step.done && <span className="text-xs">✓</span>}
                    </button>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xl">{STEP_ICONS[step.type]}</span>
                        <span className="text-xs font-bold uppercase tracking-wider" style={{ color: STEP_COLORS[step.type] }}>
                          {step.type}
                        </span>
                      </div>
                      <h4 className="font-bold mb-1" style={{ color: "#0B2E4F", textDecoration: step.done ? "line-through" : "none" }}>
                        {step.title}
                      </h4>
                      <p className="text-sm" style={{ color: "#5B6B73" }}>{step.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Feedback */}
            <div className="rounded-2xl p-5 mb-6" style={{ background: "white", boxShadow: "0 2px 12px rgba(11,46,79,0.07)" }}>
              <h4 className="font-semibold mb-3" style={{ color: "#0B2E4F" }}>How was this week?</h4>
              <div className="flex gap-3 flex-wrap">
                {(["helpful", "hard", "off-topic"] as const).map((fb) => (
                  <button
                    key={fb}
                    onClick={() => setFeedback(fb)}
                    className="px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all"
                    style={{
                      border: week.feedback === fb ? "2px solid #2EC4B6" : "2px solid #DDE7EB",
                      background: week.feedback === fb ? "#2EC4B6" : "white",
                      color: week.feedback === fb ? "white" : "#5B6B73",
                    }}
                  >
                    {fb === "helpful" ? "👍 Helpful" : fb === "hard" ? "💪 Hard" : "🤷 Off-topic"}
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Next Week */}
            {selectedWeek < 30 && (
              <button
                onClick={generateNextWeek}
                disabled={generating || completionPct < 75}
                className="w-full py-4 rounded-2xl font-bold text-white transition-all text-sm"
                style={{
                  background: completionPct >= 75 ? "linear-gradient(90deg,#0B2E4F,#157A8C,#2EC4B6)" : "#DDE7EB",
                  cursor: completionPct >= 75 ? "pointer" : "not-allowed",
                  color: completionPct >= 75 ? "white" : "#5B6B73",
                }}
              >
                {generating
                  ? "✨ Generating your next week…"
                  : completionPct >= 75
                  ? `🚀 Generate Week ${selectedWeek + 1}`
                  : `Complete ${75 - completionPct}% more to unlock Week ${selectedWeek + 1}`}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
