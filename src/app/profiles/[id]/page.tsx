import { PEOPLE } from "@/data/people";
import { notFound } from "next/navigation";
import { getAvatar, PLAN_LABELS } from "@/data/constants";
import DreyfusScale from "@/components/DreyfusScale";
import SixCChart from "@/components/SixCChart";
import Link from "next/link";

export async function generateStaticParams() {
  return PEOPLE.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const person = PEOPLE.find((p) => p.id === id);
  if (!person) return {};
  return {
    title: `${person.name} — TrustedNextStep`,
    description: person.head,
  };
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const p = PEOPLE.find((x) => x.id === id);
  if (!p) notFound();

  const { color, initials } = getAvatar(p.name);
  const plan = PLAN_LABELS[p.plan];
  const PLAN_COLORS: Record<string, [string, string]> = {
    free: ["#eef2f4", "#5b6b73"],
    plus: ["#e1f3f6", "#157a8c"],
    pro: ["#dff3e7", "#1b7a43"],
    spon: ["#fdeede", "#c9821b"],
  };
  const [bg, tc] = PLAN_COLORS[p.plan];

  const TIER_COLORS: Record<number, string> = {
    1: "#1F6E8C",
    2: "#6A4C93",
    3: "#1B7A43",
  };

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "24px 18px 60px" }}>
      <Link
        href="/profiles"
        style={{
          color: "#157A8C",
          fontSize: 13,
          textDecoration: "none",
          marginBottom: 16,
          display: "inline-block",
        }}
      >
        ← All profiles
      </Link>

      {/* Hero card */}
      <div
        style={{
          background: "#0B2E4F",
          color: "#fff",
          borderRadius: "14px 14px 0 0",
          padding: "24px",
          display: "flex",
          gap: 20,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            width: 70,
            height: 70,
            borderRadius: "50%",
            background: color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontWeight: 700,
            fontSize: 26,
            flexShrink: 0,
          }}
        >
          {initials}
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>{p.name}</h1>
          <div style={{ color: "#cfe6ea", fontSize: 14, marginTop: 4 }}>
            {p.sector} · {p.city} · Age {p.age}
          </div>
          <div className="flex gap-2 mt-2 flex-wrap">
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
                background: TIER_COLORS[p.tier],
                color: "#fff",
                borderRadius: 6,
                padding: "2px 8px",
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              Tier {p.tier}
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
      </div>

      {/* Content */}
      <div
        style={{
          background: "#fff",
          borderRadius: "0 0 14px 14px",
          padding: "24px",
          boxShadow: "0 6px 20px rgba(11,46,79,.10)",
        }}
      >
        {/* Head / About */}
        <Section title="Headline">
          <p style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "#0B2E4F" }}>
            {p.head}
          </p>
        </Section>

        <Section title="About">
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7 }}>{p.sum}</p>
        </Section>

        {/* Before / After */}
        <Section title="The change">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 12,
            }}
          >
            <div
              style={{
                border: "1px solid #f0d9c8",
                borderRadius: 10,
                padding: 14,
                background: "#fbf3ee",
              }}
            >
              <h5
                style={{
                  margin: "0 0 8px",
                  fontSize: 12,
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  color: "#a0633b",
                }}
              >
                Before TrustedNextStep
              </h5>
              <p style={{ fontSize: 13.5, margin: 0, lineHeight: 1.6 }}>{p.before}</p>
            </div>
            <div
              style={{
                border: "1px solid #bfe6cd",
                borderRadius: 10,
                padding: 14,
                background: "#eef8f1",
              }}
            >
              <h5
                style={{
                  margin: "0 0 8px",
                  fontSize: 12,
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  color: "#1b7a43",
                }}
              >
                After Pathfinder
              </h5>
              <p style={{ fontSize: 13.5, margin: 0, lineHeight: 1.6 }}>{p.after}</p>
            </div>
          </div>
        </Section>

        <Section title="Goal">
          <p style={{ margin: 0, fontSize: 14 }}>{p.goal}</p>
        </Section>

        <Section title="Skills on the Dreyfus scale (before → after)">
          <DreyfusScale skills={p.skills} />
        </Section>

        <Section title="6C capabilities (bar = now, marker = start)">
          <SixCChart sixC={p.sixC} sixCb={p.sixCb} />
        </Section>

        <Section title="3I — Judgement">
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
                style={{ background: "#F2F7F9", borderRadius: 10, padding: 12 }}
              >
                <h6
                  style={{ margin: "0 0 4px", color: "#157A8C", fontSize: 13, fontWeight: 700 }}
                >
                  {k}
                </h6>
                <p style={{ margin: 0, fontSize: 13, color: "#5B6B73", lineHeight: 1.5 }}>
                  {p.threeI[k]}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Trainings Pathfinder pointed to">
          <div className="flex flex-wrap gap-2">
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
                  padding: "7px 12px",
                  fontSize: 13,
                  textDecoration: "none",
                  fontWeight: 600,
                }}
              >
                ↗ {t.l}
              </a>
            ))}
          </div>
        </Section>

        <Section title="Recent activity">
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {p.log.map(([date, text]) => (
              <li
                key={date + text}
                style={{
                  padding: "8px 0 8px 20px",
                  borderLeft: "2px solid #DDE7EB",
                  position: "relative",
                  fontSize: 13.5,
                  marginBottom: 4,
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: -6,
                    top: 13,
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
        </Section>

        <div style={{ textAlign: "right", marginTop: 16 }}>
          <Link
            href={`/pathfinder?person=${p.id}`}
            style={{
              background: "#2EC4B6",
              color: "#0B2E4F",
              border: "none",
              padding: "10px 16px",
              borderRadius: 9,
              fontWeight: 700,
              fontSize: 13,
              textDecoration: "none",
            }}
          >
            See their 30-week Pathfinder →
          </Link>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h4
        style={{
          margin: "0 0 8px",
          color: "#157A8C",
          fontSize: 12,
          textTransform: "uppercase",
          letterSpacing: 1,
          fontWeight: 700,
        }}
      >
        {title}
      </h4>
      {children}
    </div>
  );
}
