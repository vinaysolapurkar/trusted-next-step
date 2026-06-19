"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface DashboardData {
  user: {
    name: string;
    goalPath: string;
    plan: string;
    weeksCompleted: number;
    city: string;
  };
  stats: {
    skillsImproved: number;
    cohortsJoined: number;
    opportunitiesApplied: number;
  };
  currentWeek: {
    weekNumber: number;
    title: string;
    preview: string;
    capabilityTag: string;
    dreyfusStage: string;
    completionPercent: number;
  };
  cohorts: Array<{ id: string; name: string; mentor: string; members: number; progress: number }>;
  activity: Array<{ id: string; type: string; text: string; time: string; icon: string }>;
}

const DEMO_DATA: DashboardData = {
  user: { name: "Ravi Kumar", goalPath: "Employment", plan: "Starter", weeksCompleted: 4, city: "Bengaluru" },
  stats: { skillsImproved: 7, cohortsJoined: 2, opportunitiesApplied: 3 },
  currentWeek: {
    weekNumber: 5,
    title: "Digital Communication & First Client Pitch",
    preview: "This week you'll practice writing a professional email and delivering a 60-second pitch about your skills.",
    capabilityTag: "Communication",
    dreyfusStage: "Advanced Beginner",
    completionPercent: 40,
  },
  cohorts: [
    { id: "c1", name: "Tech Basics — Bengaluru Batch 3", mentor: "Priya Menon", members: 18, progress: 55 },
    { id: "c2", name: "Freelance Kickstart — Online", mentor: "Arjun Shah", members: 24, progress: 30 },
  ],
  activity: [
    { id: "a1", type: "pathfinder", text: "Completed Week 4: Data Fundamentals", time: "2 days ago", icon: "✅" },
    { id: "a2", type: "cohort", text: "Joined Tech Basics Cohort", time: "4 days ago", icon: "👥" },
    { id: "a3", type: "opportunity", text: "Applied to Data Entry Gig at FinServ Co.", time: "5 days ago", icon: "💡" },
    { id: "a4", type: "pathfinder", text: "Completed Week 3: Communication Basics", time: "1 week ago", icon: "✅" },
    { id: "a5", type: "milestone", text: "Earned Communicator badge", time: "1 week ago", icon: "🏅" },
  ],
};

function ProgressRing({ percent, size = 120, stroke = 10 }: { percent: number; size?: number; stroke?: number }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (percent / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#DDE7EB" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke="#2EC4B6" strokeWidth={stroke}
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
        style={{ transition: "stroke-dasharray 0.8s ease" }}
      />
    </svg>
  );
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData>(DEMO_DATA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((r) => r.json())
      .then((d) => { if (d && d.user) setData(d); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const { user, stats, currentWeek, cohorts, activity } = data;
  const weekPercent = Math.round((user.weeksCompleted / 30) * 100);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-t-transparent animate-spin mx-auto mb-4"
            style={{ borderColor: "#2EC4B6", borderTopColor: "transparent" }} />
          <p style={{ color: "#5B6B73" }}>Loading your dashboard…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Welcome Banner */}
      <div
        className="rounded-2xl p-6 mb-6 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0B2E4F 0%, #157A8C 60%, #2EC4B6 100%)" }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 80% 50%, white 0%, transparent 60%)" }} />
        <div className="relative flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-sm mb-1" style={{ color: "rgba(255,255,255,0.7)" }}>Welcome back,</p>
            <h1 className="text-2xl font-bold text-white mb-1">{user.name} 👋</h1>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                style={{ background: "rgba(255,255,255,0.2)" }}>
                🎯 Goal: {user.goalPath}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                style={{ background: "rgba(255,255,255,0.2)" }}>
                📍 {user.city}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold"
                style={{ background: "#2EC4B6", color: "white" }}>
                ✨ {user.plan} Plan
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-white">Week {user.weeksCompleted}</div>
            <div className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>of 30 completed</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Skills Improved", value: stats.skillsImproved, icon: "🧠", color: "#157A8C" },
              { label: "Cohorts Joined", value: stats.cohortsJoined, icon: "👥", color: "#0B2E4F" },
              { label: "Opportunities Applied", value: stats.opportunitiesApplied, icon: "💡", color: "#2EC4B6" },
            ].map(({ label, value, icon, color }) => (
              <div key={label} className="rounded-xl p-4 text-center" style={{ background: "white", boxShadow: "0 2px 12px rgba(11,46,79,0.07)" }}>
                <div className="text-2xl mb-1">{icon}</div>
                <div className="text-2xl font-bold mb-0.5" style={{ color }}>{value}</div>
                <div className="text-xs" style={{ color: "#5B6B73" }}>{label}</div>
              </div>
            ))}
          </div>

          {/* This Week's Pathfinder */}
          <div className="rounded-2xl p-6" style={{ background: "white", boxShadow: "0 2px 16px rgba(11,46,79,0.08)" }}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-xs font-semibold mb-1" style={{ color: "#2EC4B6" }}>
                  WEEK {currentWeek.weekNumber} — THIS WEEK
                </div>
                <h3 className="text-lg font-bold" style={{ color: "#0B2E4F" }}>{currentWeek.title}</h3>
              </div>
              <div className="flex gap-2">
                <span className="px-2 py-1 rounded-full text-xs font-semibold" style={{ background: "#EEF4F6", color: "#157A8C" }}>
                  {currentWeek.capabilityTag}
                </span>
                <span className="px-2 py-1 rounded-full text-xs font-semibold" style={{ background: "#EEF4F6", color: "#0B2E4F" }}>
                  {currentWeek.dreyfusStage}
                </span>
              </div>
            </div>
            <p className="text-sm mb-4" style={{ color: "#5B6B73" }}>{currentWeek.preview}</p>
            <div className="mb-4">
              <div className="flex justify-between text-xs mb-1" style={{ color: "#5B6B73" }}>
                <span>Progress</span>
                <span>{currentWeek.completionPercent}%</span>
              </div>
              <div className="h-2 rounded-full" style={{ background: "#EEF4F6" }}>
                <div className="h-2 rounded-full transition-all duration-500"
                  style={{ width: `${currentWeek.completionPercent}%`, background: "linear-gradient(90deg,#157A8C,#2EC4B6)" }} />
              </div>
            </div>
            <Link href="/dashboard/pathfinder"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold text-white"
              style={{ background: "linear-gradient(90deg,#0B2E4F,#157A8C)" }}>
              Open Pathfinder →
            </Link>
          </div>

          {/* My Cohorts */}
          <div className="rounded-2xl p-6" style={{ background: "white", boxShadow: "0 2px 16px rgba(11,46,79,0.08)" }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg" style={{ color: "#0B2E4F" }}>My Cohorts</h3>
              <Link href="/dashboard/cohorts" className="text-sm font-semibold" style={{ color: "#2EC4B6" }}>Browse all →</Link>
            </div>
            {cohorts.length === 0 ? (
              <p className="text-sm" style={{ color: "#5B6B73" }}>You haven&apos;t joined any cohorts yet.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {cohorts.map((cohort) => (
                  <div key={cohort.id} className="flex items-center gap-4 p-4 rounded-xl" style={{ background: "#EEF4F6" }}>
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white text-sm flex-shrink-0"
                      style={{ background: "linear-gradient(135deg,#0B2E4F,#157A8C)" }}>
                      {cohort.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm truncate" style={{ color: "#0B2E4F" }}>{cohort.name}</div>
                      <div className="text-xs" style={{ color: "#5B6B73" }}>Mentor: {cohort.mentor} · {cohort.members} members</div>
                      <div className="mt-1.5 h-1.5 rounded-full" style={{ background: "#DDE7EB" }}>
                        <div className="h-1.5 rounded-full" style={{ width: `${cohort.progress}%`, background: "#2EC4B6" }} />
                      </div>
                    </div>
                    <span className="text-xs font-semibold" style={{ color: "#157A8C" }}>{cohort.progress}%</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-6">
          {/* Progress Ring Card */}
          <div className="rounded-2xl p-6 flex flex-col items-center text-center"
            style={{ background: "white", boxShadow: "0 2px 16px rgba(11,46,79,0.08)" }}>
            <h3 className="font-bold mb-4" style={{ color: "#0B2E4F" }}>30-Week Journey</h3>
            <div className="relative inline-block">
              <ProgressRing percent={weekPercent} size={130} stroke={12} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold" style={{ color: "#0B2E4F" }}>{user.weeksCompleted}</span>
                <span className="text-xs" style={{ color: "#5B6B73" }}>of 30</span>
              </div>
            </div>
            <p className="text-sm mt-4" style={{ color: "#5B6B73" }}>
              {weekPercent}% of your journey complete
            </p>
            <div className="mt-3 text-xs px-3 py-1.5 rounded-full font-semibold"
              style={{ background: "#EEF4F6", color: "#157A8C" }}>
              🔥 Keep going — {30 - user.weeksCompleted} weeks left
            </div>
          </div>

          {/* Subscription Badge */}
          <div className="rounded-2xl p-5" style={{ background: "linear-gradient(135deg,#0B2E4F,#157A8C)" }}>
            <div className="text-xs font-semibold mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>CURRENT PLAN</div>
            <div className="text-xl font-bold text-white mb-2">{user.plan} ✨</div>
            <p className="text-xs mb-4" style={{ color: "rgba(255,255,255,0.7)" }}>
              Upgrade for unlimited cohort access and priority matching.
            </p>
            <button className="w-full py-2 rounded-xl text-sm font-semibold transition-all"
              style={{ background: "#2EC4B6", color: "white" }}>
              Upgrade Plan →
            </button>
          </div>

          {/* Activity Timeline */}
          <div className="rounded-2xl p-6" style={{ background: "white", boxShadow: "0 2px 16px rgba(11,46,79,0.08)" }}>
            <h3 className="font-bold mb-4" style={{ color: "#0B2E4F" }}>Recent Activity</h3>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px" style={{ background: "#DDE7EB" }} />
              <div className="flex flex-col gap-4">
                {activity.map((item) => (
                  <div key={item.id} className="flex items-start gap-3 pl-2">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs z-10 flex-shrink-0"
                      style={{ background: "white", border: "2px solid #DDE7EB" }}>
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium" style={{ color: "#1B2A33" }}>{item.text}</p>
                      <p className="text-xs" style={{ color: "#5B6B73" }}>{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
