"use client";

import Link from "next/link";
import type { Person } from "@/data/people";
import { getAvatar, PLAN_LABELS } from "@/data/constants";

interface Props {
  person: Person;
  onClick?: () => void;
}

const TIER_COLORS: Record<number, string> = {
  1: "#1F6E8C",
  2: "#6A4C93",
  3: "#1B7A43",
};

export default function ProfileCard({ person, onClick }: Props) {
  const { color, initials } = getAvatar(person.name);
  const plan = PLAN_LABELS[person.plan];

  const PLAN_PILL_COLORS: Record<string, string> = {
    free: "#eef2f4",
    plus: "#e1f3f6",
    pro: "#dff3e7",
    spon: "#fdeede",
  };
  const PLAN_TEXT_COLORS: Record<string, string> = {
    free: "#5b6b73",
    plus: "#157a8c",
    pro: "#1b7a43",
    spon: "#c9821b",
  };

  return (
    <div
      onClick={onClick}
      style={{
        background: "#fff",
        border: "1px solid #DDE7EB",
        borderRadius: 14,
        padding: 16,
        boxShadow: "0 6px 20px rgba(11,46,79,.10)",
        cursor: "pointer",
        transition: "transform 0.12s, box-shadow 0.12s",
      }}
      className="hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Top row */}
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
        <div className="flex-1 min-w-0">
          <div style={{ fontWeight: 700, color: "#0B2E4F", fontSize: 16, lineHeight: 1.2 }}>
            {person.name}
          </div>
          <div style={{ color: "#5B6B73", fontSize: 12.5 }}>
            {person.sector} · {person.city.split(",")[0]}
          </div>
        </div>
        <span
          style={{
            fontSize: 11,
            color: "#5B6B73",
            background: "#eef",
            borderRadius: 5,
            padding: "2px 7px",
          }}
        >
          {person.lang}
        </span>
      </div>

      {/* Headline */}
      <div
        style={{ margin: "11px 0 8px", fontSize: 13.5, minHeight: 36, color: "#1B2A33" }}
      >
        {person.head}
      </div>

      {/* Tags */}
      <div className="flex gap-1.5 flex-wrap">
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
          {person.goalType}
        </span>
        {person.skills.slice(0, 2).map((s) => (
          <span
            key={s.s}
            style={{
              background: "#F2F7F9",
              color: "#157A8C",
              borderRadius: 6,
              padding: "3px 8px",
              fontSize: 11.5,
              fontWeight: 600,
            }}
          >
            {s.s}
          </span>
        ))}
      </div>

      {/* Meta */}
      <div
        className="flex gap-2 items-center flex-wrap"
        style={{
          marginTop: 12,
          fontSize: 12,
          color: "#5B6B73",
          borderTop: "1px dashed #DDE7EB",
          paddingTop: 10,
        }}
      >
        <span
          style={{
            background: PLAN_PILL_COLORS[person.plan],
            color: PLAN_TEXT_COLORS[person.plan],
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
            background: TIER_COLORS[person.tier],
            color: "#fff",
            borderRadius: 6,
            padding: "2px 8px",
            fontSize: 11,
            fontWeight: 700,
          }}
        >
          Tier {person.tier}
        </span>
        <span style={{ marginLeft: "auto" }}>Open →</span>
      </div>
    </div>
  );
}
