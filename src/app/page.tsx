import Link from "next/link";
import Hero from "@/components/Hero";
import { METRICS } from "@/data/constants";

const BIZ_CARDS = [
  {
    n: "BUSINESS 1",
    title: "Profile & Pathfinder",
    desc: "A living profile and weekly guidance in the inbox — the front door for every person.",
    href: "/pathfinder",
    color: "#2EC4B6",
  },
  {
    n: "BUSINESS 2",
    title: "Talent-Shaping System",
    desc: "Cohorts, challenges and mentor–mentee pairing: people who teach matched to people who want to learn.",
    href: "/talent",
    color: "#6A4C93",
  },
  {
    n: "BUSINESS 3",
    title: "Leadership Network",
    desc: "City leader pairs — finance, business and AI acumen together — who run the academy locally.",
    href: "/leadership",
    color: "#1F6E8C",
  },
  {
    n: "BUSINESS 4",
    title: "Outcome-Execution Engine",
    desc: "Banks with NPAs and companies post problems; leaders and profile-holders bid and solve them.",
    href: "/outcome",
    color: "#1B7A43",
  },
];

export default function Home() {
  return (
    <div
      style={{
        maxWidth: 1180,
        margin: "0 auto",
        padding: "24px 18px 60px",
      }}
    >
      <Hero />

      {/* Four business cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 14,
          marginTop: 22,
        }}
      >
        {BIZ_CARDS.map((b) => (
          <Link
            key={b.href}
            href={b.href}
            style={{
              background: "#fff",
              border: "1px solid #DDE7EB",
              borderRadius: 14,
              padding: 16,
              boxShadow: "0 6px 20px rgba(11,46,79,.10)",
              borderTop: `4px solid ${b.color}`,
              textDecoration: "none",
              display: "block",
              transition: "transform 0.12s",
            }}
            className="hover:-translate-y-1"
          >
            <div style={{ fontSize: 11, color: "#5B6B73", fontWeight: 700, marginBottom: 4 }}>
              {b.n}
            </div>
            <h3 style={{ margin: "0.2em 0 0.3em", color: "#0B2E4F", fontSize: 16 }}>
              {b.title}
            </h3>
            <p style={{ margin: 0, color: "#5B6B73", fontSize: 12.5 }}>{b.desc}</p>
          </Link>
        ))}
      </div>

      {/* Thread note */}
      <div
        style={{
          background: "#fff",
          borderLeft: "5px solid #2EC4B6",
          borderRadius: 10,
          padding: "14px 16px",
          boxShadow: "0 6px 20px rgba(11,46,79,.10)",
          marginTop: 18,
        }}
      >
        <b style={{ color: "#0B2E4F" }}>The thread that ties them.</b> A person grows a
        Profile, Pathfinder builds their mindset and skills, the Talent system shapes and
        pairs them, the Leadership network deploys them locally, and the Outcome engine
        turns proven capability into paid problem-solving. Employers see all of it as
        qualitative 6C, 3I and Dreyfus insight — not just a resume.
      </div>

      {/* Metrics strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 12,
          marginTop: 18,
        }}
      >
        {METRICS.map(([v, l]) => (
          <div
            key={l}
            style={{
              background: "#fff",
              border: "1px solid #DDE7EB",
              borderRadius: 12,
              padding: 14,
              boxShadow: "0 6px 20px rgba(11,46,79,.10)",
            }}
          >
            <div
              style={{ fontSize: 24, fontWeight: 800, color: "#0B2E4F" }}
            >
              {v}
            </div>
            <div style={{ fontSize: 12, color: "#5B6B73" }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
