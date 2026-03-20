// components/SkillsSection.tsx
import SkillTree from "./SkillTree";

// Legend explaining node colours
const LEGEND = [
  { color: "var(--gold)",   label: "Core skill"     },
  { color: "#39d98a",       label: "Mastered"       },
  { color: "var(--accent)", label: "Proficient"     },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="section"
      style={{ background: "var(--bg)" }}
    >
      <div className="section-inner">
        <p className="section-tag">02 — Skill Tree</p>
        <h2 className="section-title">
          My <em>Arsenal</em>
        </h2>

        {/* Legend */}
        <div
          className="reveal"
          style={{
            display:        "flex",
            gap:            28,
            justifyContent: "center",
            marginBottom:   48,
            flexWrap:       "wrap",
          }}
        >
          {LEGEND.map(({ color, label }) => (
            <div
              key={label}
              style={{
                display:    "flex",
                alignItems: "center",
                gap:        8,
                fontSize:   12,
                color:      "var(--text-dim)",
                letterSpacing: "0.08em",
              }}
            >
              <div style={{
                width:        10,
                height:       10,
                borderRadius: "50%",
                background:   color,
                boxShadow:    `0 0 6px ${color}`,
              }} />
              {label}
            </div>
          ))}
        </div>

        {/* Hover hint */}
        <p
          className="reveal"
          style={{
            textAlign:     "center",
            fontSize:      13,
            color:         "var(--text-dim)",
            letterSpacing: "0.1em",
            marginBottom:  40,
            fontStyle:     "italic",
          }}
        >
          Hover any node to see mastery level
        </p>

        {/* The tree itself */}
        <div className="reveal">
          <SkillTree />
        </div>
      </div>
    </section>
  );
}