import { DREY } from "@/data/constants";
import type { Skill } from "@/data/people";

interface Props {
  skills: Skill[];
}

export default function DreyfusScale({ skills }: Props) {
  return (
    <div className="flex flex-col gap-3">
      {skills.map((s) => (
        <div key={s.s}>
          <div className="flex justify-between" style={{ fontSize: 13, marginBottom: 3 }}>
            <span style={{ color: "#1B2A33" }}>{s.s}</span>
            <span style={{ fontSize: 11, color: "#5B6B73" }}>
              {DREY[s.b]} →{" "}
              <b style={{ color: "#1B7A43" }}>{DREY[s.a]}</b>
            </span>
          </div>
          <div
            style={{
              height: 9,
              background: "#e6eef1",
              borderRadius: 20,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <span
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                height: "100%",
                width: `${(s.b + 1) * 20}%`,
                background: "#cfe0e6",
                borderRadius: 20,
                display: "block",
              }}
            />
            <span
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                height: "100%",
                width: `${(s.a + 1) * 20}%`,
                background: "linear-gradient(90deg,#2EC4B6,#1B7A43)",
                borderRadius: 20,
                display: "block",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
