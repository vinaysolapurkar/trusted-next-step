import { MENTORS, COHORTS } from "@/data/mentors";

export default function TalentPage() {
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
        BUSINESS 2 · TALENT-SHAPING SYSTEM
      </span>
      <h1
        style={{ fontSize: "clamp(20px,3vw,26px)", color: "#0B2E4F", margin: "0.1em 0 0.15em" }}
      >
        Shaping talent, and pairing those who teach with those who learn
      </h1>
      <p style={{ color: "#5B6B73", margin: "0 0 24px", maxWidth: 820 }}>
        Beyond the individual journey: short cohorts and real-world challenges that build
        deep generalists, and a mentor–mentee board that pairs people who have crossed a
        skill stage with people just starting.
      </p>

      {/* Mentor pairs */}
      <h3 style={{ color: "#0B2E4F", marginBottom: 12 }}>Mentor ↔ Mentee pairing</h3>
      <div className="flex flex-col gap-3 mb-6">
        {MENTORS.map((m, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "stretch",
              gap: 0,
              background: "#fff",
              border: "1px solid #DDE7EB",
              borderRadius: 14,
              boxShadow: "0 6px 20px rgba(11,46,79,.10)",
              overflow: "hidden",
            }}
          >
            {/* Mentor side */}
            <div style={{ flex: 1, padding: 14 }}>
              <div
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  color: "#5B6B73",
                  marginBottom: 4,
                }}
              >
                Mentor · teaches
              </div>
              <div style={{ fontWeight: 700, color: "#0B2E4F", marginBottom: 3 }}>
                {m.mentor}
              </div>
              <div style={{ fontSize: 12.5, color: "#5B6B73" }}>{m.teaches}</div>
            </div>

            {/* Arrow */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#F2F7F9",
                padding: "0 14px",
                color: "#2EC4B6",
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              ➜
            </div>

            {/* Mentee side */}
            <div style={{ flex: 1, padding: 14 }}>
              <div
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  color: "#5B6B73",
                  marginBottom: 4,
                }}
              >
                Mentee · wants
              </div>
              <div style={{ fontWeight: 700, color: "#0B2E4F", marginBottom: 3 }}>
                {m.mentee}
              </div>
              <div style={{ fontSize: 12.5, color: "#5B6B73" }}>{m.wants}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "right", marginBottom: 32 }}>
        <button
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
          Auto-match more pairs
        </button>
      </div>

      {/* Cohorts */}
      <h3 style={{ color: "#0B2E4F", marginBottom: 12, marginTop: 0 }}>
        Cohorts &amp; challenges
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: 16,
        }}
      >
        {COHORTS.map((c, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              border: "1px solid #DDE7EB",
              borderRadius: 14,
              padding: 16,
              boxShadow: "0 6px 20px rgba(11,46,79,.10)",
              borderTop: "4px solid #6A4C93",
            }}
          >
            <div style={{ fontSize: 11, color: "#5B6B73", fontWeight: 700, marginBottom: 4 }}>
              {c.when}
            </div>
            <h3 style={{ margin: "0.2em 0 0.3em", color: "#0B2E4F", fontSize: 16 }}>
              {c.title}
            </h3>
            <p style={{ margin: 0, color: "#5B6B73", fontSize: 12.5, lineHeight: 1.5 }}>
              {c.desc}
            </p>
            <div style={{ marginTop: 8 }}>
              <span
                style={{
                  background: "#F2F7F9",
                  color: "#157A8C",
                  borderRadius: 6,
                  padding: "3px 8px",
                  fontSize: 11.5,
                  fontWeight: 600,
                }}
              >
                {c.seats}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
