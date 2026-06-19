import Link from "next/link";

export default function Hero() {
  return (
    <div
      style={{
        background: "linear-gradient(120deg,#0B2E4F,#0e3a5c)",
        color: "#fff",
        borderRadius: 16,
        padding: "32px",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 6px 20px rgba(11,46,79,.10)",
      }}
    >
      {/* Decorative rings */}
      <div
        style={{
          position: "absolute",
          width: 230,
          height: 230,
          right: -50,
          top: -70,
          border: "1px solid rgba(46,196,182,.4)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 160,
          height: 160,
          right: 90,
          bottom: -70,
          border: "1px solid rgba(46,196,182,.4)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <span
        style={{
          color: "#2EC4B6",
          fontWeight: 700,
          letterSpacing: 2,
          fontSize: 12,
          textTransform: "uppercase",
        }}
      >
        ONE PLATFORM · FOUR BUSINESSES · LIVE DEMO
      </span>

      <h2
        style={{
          fontSize: "clamp(20px, 4vw, 28px)",
          margin: ".1em 0 .3em",
          maxWidth: 760,
          lineHeight: 1.3,
        }}
      >
        We don&apos;t teach tools. We build the mindset to use AI fearlessly — then
        point each person to the right next step.
      </h2>

      <p style={{ color: "#cfe6ea", maxWidth: 720, fontSize: 15, lineHeight: 1.6 }}>
        TrustedNextStep helps people become deep generalists who tinker, adapt, and move
        toward the lowest-hanging opportunity near them — in a job, in self-employment, or
        in a venture. This is a working walk-through of all four businesses, with real
        personas across India in their own languages.
      </p>

      <div className="flex gap-3 flex-wrap mt-4">
        <Link
          href="/profiles"
          style={{
            background: "#2EC4B6",
            color: "#0B2E4F",
            border: "none",
            padding: "10px 16px",
            borderRadius: 9,
            fontWeight: 700,
            cursor: "pointer",
            fontSize: 14,
            textDecoration: "none",
          }}
        >
          Meet the people
        </Link>
        <Link
          href="/approach"
          style={{
            background: "transparent",
            color: "#fff",
            border: "1px solid rgba(255,255,255,.4)",
            padding: "10px 16px",
            borderRadius: 9,
            fontWeight: 700,
            cursor: "pointer",
            fontSize: 14,
            textDecoration: "none",
          }}
        >
          Our approach (6C · 3I · Dreyfus)
        </Link>
      </div>
    </div>
  );
}
