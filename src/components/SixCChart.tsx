import type { SixCKey } from "@/data/constants";
import { SIXC_KEYS, SIXC_FULL } from "@/data/constants";

interface Props {
  sixC: Record<SixCKey, number>;
  sixCb: Record<SixCKey, number>;
}

export default function SixCChart({ sixC, sixCb }: Props) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "6px 16px",
      }}
    >
      {SIXC_KEYS.map((k) => {
        const after = sixC[k];
        const before = sixCb[k];
        return (
          <div key={k} className="flex items-center gap-2" style={{ fontSize: 12.5 }}>
            <span style={{ width: 96, color: "#1B2A33", flexShrink: 0 }}>
              {SIXC_FULL[k]}
            </span>
            <div
              style={{
                flex: 1,
                height: 8,
                background: "#e6eef1",
                borderRadius: 20,
                position: "relative",
              }}
            >
              {/* after bar */}
              <i
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  height: "100%",
                  width: `${after * 20}%`,
                  borderRadius: 20,
                  background: "linear-gradient(90deg,#2EC4B6,#157A8C)",
                  display: "block",
                }}
              />
              {/* before marker */}
              <b
                style={{
                  position: "absolute",
                  top: -3,
                  left: `${before * 20}%`,
                  width: 2,
                  height: 14,
                  background: "#a0633b",
                  opacity: 0.7,
                  display: "block",
                }}
              />
            </div>
            <span style={{ fontSize: 11, color: "#5B6B73", width: 28, flexShrink: 0 }}>
              {after}/5
            </span>
          </div>
        );
      })}
    </div>
  );
}
