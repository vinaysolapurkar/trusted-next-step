import { DREY } from "@/data/constants";

export default function ApproachPage() {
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
        OUR APPROACH
      </span>
      <h1
        style={{ fontSize: "clamp(20px,3vw,26px)", color: "#0B2E4F", margin: "0.1em 0 0.15em" }}
      >
        Mindset first. Tools second.
      </h1>
      <p style={{ color: "#5B6B73", margin: "0 0 24px", maxWidth: 820 }}>
        We are not an AI training company. Teaching a homemaker Python helps no one. We
        instil the mindset of a deep generalist who tinkers fearlessly and moves toward the
        nearest real opportunity — then we point to the right free training for the skill
        they actually need. Two frameworks guide us, and one scale tracks progress.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 16,
          marginBottom: 24,
        }}
      >
        {/* 6C Framework */}
        <div
          style={{
            background: "#fff",
            border: "1px solid #DDE7EB",
            borderRadius: 14,
            padding: 18,
            boxShadow: "0 6px 20px rgba(11,46,79,.10)",
          }}
        >
          <h3 style={{ margin: "0 0 6px", color: "#0B2E4F", fontSize: 18 }}>
            The 6 C&apos;s — future-proofing capabilities
          </h3>
          <p style={{ color: "#5B6B73", fontSize: 13.5, margin: "0 0 12px", lineHeight: 1.5 }}>
            Rishad Tobaccowala&apos;s six skills that complement machines. Three are about
            your own mind; three are about how you connect with people and AI.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 8,
              marginTop: 8,
            }}
          >
            {[
              ["Cognition", "Upgrade your mental OS — unlearn and learn."],
              ["Creativity", "Connect unrelated dots in new ways."],
              ["Curiosity", "Keep asking and tinkering, fearlessly."],
              ["Collaboration", "Work well with people — and with AI agents."],
              ["Communication", "Make yourself understood, simply."],
              ["Convincing", "Move people to act — customers, employers."],
            ].map(([title, desc]) => (
              <div
                key={title}
                style={{ background: "#F2F7F9", borderRadius: 8, padding: 9 }}
              >
                <h6 style={{ margin: "0 0 2px", color: "#157A8C", fontSize: 12.5, fontWeight: 700 }}>
                  {title}
                </h6>
                <p style={{ margin: 0, fontSize: 11.5, color: "#5B6B73", lineHeight: 1.4 }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 3I Framework + Dreyfus */}
        <div
          style={{
            background: "#fff",
            border: "1px solid #DDE7EB",
            borderRadius: 14,
            padding: 18,
            boxShadow: "0 6px 20px rgba(11,46,79,.10)",
          }}
        >
          <h3 style={{ margin: "0 0 6px", color: "#0B2E4F", fontSize: 18 }}>
            The 3 I&apos;s — what makes someone worth backing
          </h3>
          <p style={{ color: "#5B6B73", fontSize: 13.5, margin: "0 0 8px", lineHeight: 1.5 }}>
            How we judge experienced talent for mentoring, leadership and bids.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 10,
              marginTop: 8,
            }}
          >
            {[
              ["Integration", "Fits and lifts the people and culture around them."],
              ["Integrity", "Trustworthy when no one is watching."],
              ["Impact", "Gets real, measurable things done."],
            ].map(([title, desc]) => (
              <div
                key={title}
                style={{ background: "#F2F7F9", borderRadius: 10, padding: 10 }}
              >
                <h6 style={{ margin: "0 0 3px", color: "#157A8C", fontSize: 12, fontWeight: 700 }}>
                  {title}
                </h6>
                <p style={{ margin: 0, fontSize: 12, color: "#5B6B73", lineHeight: 1.4 }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>

          <h3 style={{ margin: "18px 0 6px", color: "#0B2E4F", fontSize: 18 }}>
            The Dreyfus scale — how we track skill
          </h3>
          <p style={{ color: "#5B6B73", fontSize: 13.5, margin: "0 0 8px", lineHeight: 1.5 }}>
            We assess each skill and nudge people one stage up at a time.
          </p>
          <div className="flex gap-1.5 flex-wrap mt-2">
            {DREY.map((stage, i) => (
              <div
                key={stage}
                style={{
                  flex: 1,
                  minWidth: 90,
                  background: "#F2F7F9",
                  borderRadius: 8,
                  padding: 8,
                  fontSize: 11.5,
                  textAlign: "center",
                  borderBottom: `3px solid #2EC4B6`,
                  opacity: 0.6 + i * 0.1,
                }}
              >
                {stage}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How it shows up */}
      <div
        style={{
          background: "#fff",
          borderLeft: "5px solid #2EC4B6",
          borderRadius: 10,
          padding: "14px 16px",
          boxShadow: "0 6px 20px rgba(11,46,79,.10)",
        }}
      >
        <b style={{ color: "#0B2E4F" }}>How it shows up.</b> Every Pathfinder week is
        tagged with the C it builds and the Dreyfus stage it targets. Profiles show
        before/after on all of these. Employers and mentors read people through these
        scales — the common language across all four businesses.
      </div>

      {/* Journey phases */}
      <div style={{ marginTop: 32 }}>
        <h2 style={{ color: "#0B2E4F", marginBottom: 12, fontSize: 20 }}>
          The 30-week journey arc
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: 10,
          }}
        >
          {[
            ["Weeks 1–3", "Mindset & setup", "#1F6E8C"],
            ["Weeks 4–7", "Explore & tinker", "#157A8C"],
            ["Week 8", "Checkpoint", "#C9821B"],
            ["Weeks 9–14", "Build something real", "#1B7A43"],
            ["Week 15", "Milestone", "#C9821B"],
            ["Weeks 16–21", "Sharpen & specialise", "#157A8C"],
            ["Week 22", "Milestone", "#C9821B"],
            ["Weeks 23–27", "Go to market / apply", "#1F6E8C"],
            ["Weeks 28–29", "Decision", "#6A4C93"],
            ["Week 30", "Next chapter", "#0B2E4F"],
          ].map(([range, title, clr]) => (
            <div
              key={title}
              style={{
                background: "#fff",
                border: "1px solid #DDE7EB",
                borderRadius: 10,
                padding: "10px 12px",
                borderLeft: `4px solid ${clr}`,
                boxShadow: "0 2px 8px rgba(11,46,79,.06)",
              }}
            >
              <div style={{ fontSize: 11, color: "#5B6B73", fontWeight: 700 }}>{range}</div>
              <div style={{ fontSize: 13, color: "#0B2E4F", fontWeight: 700, marginTop: 2 }}>
                {title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
