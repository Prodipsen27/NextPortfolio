"use client";

import { useEffect, useRef, useState } from "react";

// ── Skill Data ─────────────────────────
const SKILLS = [
  {
    id: "core",
    label: "Full Stack",
    icon: "⚡",
    x: 50,
    y: 46,
    core: true,
    mastered: false,
    desc: "5+ years building full applications",
    level: 96,
  },
  { id: "react", label: "React", icon: "⚛️", x: 50, y: 14, mastered: true, desc: "Hooks, performance", level: 95 },
  { id: "ts", label: "TypeScript", icon: "🔷", x: 74, y: 22, mastered: true, desc: "Advanced typing", level: 90 },
  { id: "css", label: "CSS/GSAP", icon: "🎨", x: 86, y: 46, mastered: true, desc: "Animations", level: 88 },
  { id: "node", label: "Node.js", icon: "🟢", x: 26, y: 22, mastered: true, desc: "Backend systems", level: 92 },
  { id: "gql", label: "GraphQL", icon: "💠", x: 14, y: 46, mastered: false, desc: "APIs", level: 80 },
  { id: "db", label: "Postgres", icon: "🐘", x: 26, y: 70, mastered: false, desc: "DB design", level: 82 },
  { id: "docker", label: "Docker", icon: "🐳", x: 50, y: 80, mastered: false, desc: "Containers", level: 78 },
  { id: "aws", label: "AWS", icon: "☁️", x: 74, y: 70, mastered: false, desc: "Cloud infra", level: 74 },
];

type Skill = (typeof SKILLS)[number];

interface TooltipState {
  skill: Skill;
  x: number;
  y: number;
  visible: boolean;
}

// ── Tooltip ───────────────────────────
function Tooltip({ state }: { state: TooltipState }) {
  if (!state.visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        left: state.x + 15,
        top: state.y - 50,
        zIndex: 999,
        background: "#0a0a1a",
        border: "1px solid #00f0ff",
        padding: "12px",
        width: 220,
        fontSize: 12,
        pointerEvents: "none",
      }}
    >
      <div style={{ color: "#00f0ff", marginBottom: 6 }}>
        {state.skill.label}
      </div>
      <div style={{ color: "#aaa" }}>{state.skill.desc}</div>

      <div style={{ height: 4, background: "#111", marginTop: 10 }}>
        <div
          style={{
            height: "100%",
            width: `${state.skill.level}%`,
            background: "#00f0ff",
          }}
        />
      </div>
    </div>
  );
}

// ── Lines ─────────────────────────────
function Lines() {
  const core = SKILLS.find((s) => s.id === "core")!;

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none">
      {SKILLS.filter((s) => s.id !== "core").map((s) => (
        <line
          key={s.id}
          x1={`${core.x}%`}
          y1={`${core.y}%`}
          x2={`${s.x}%`}
          y2={`${s.y}%`}
          stroke="rgba(0,240,255,0.2)"
          strokeDasharray="4 4"
        />
      ))}
    </svg>
  );
}

// ── Node ──────────────────────────────
function Node({
  skill,
  onEnter,
  onMove,
  onLeave,
}: {
  skill: Skill;
  onEnter: (s: Skill, e: React.MouseEvent) => void;
  onMove: (e: React.MouseEvent) => void;
  onLeave: () => void;
}) {
  const [hover, setHover] = useState(false);

  return (
    <div
      onMouseEnter={(e) => {
        setHover(true);
        onEnter(skill, e);
      }}
      onMouseMove={onMove}
      onMouseLeave={() => {
        setHover(false);
        onLeave();
      }}
      style={{
        position: "absolute",
        left: `${skill.x}%`,
        top: `${skill.y}%`,
        transform: `translate(-50%, -50%) scale(${hover ? 1.2 : 1})`,
        textAlign: "center",
        cursor: "pointer",
        transition: "0.2s",
      }}
    >
      <div
        style={{
          width: skill.core ? 90 : 60,
          height: skill.core ? 90 : 60,
          borderRadius: "50%",
          border: "2px solid #00f0ff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: skill.core ? 36 : 22,
          boxShadow: hover ? "0 0 30px #00f0ff" : "0 0 10px #00f0ff55",
        }}
      >
        {skill.icon}
      </div>

      <div className="text-[10px] mt-1 text-gray-400">
        {skill.label}
      </div>
    </div>
  );
}

// ── Main SkillTree ────────────────────
export default function SkillTree() {
  const [tooltip, setTooltip] = useState<TooltipState>({
    skill: SKILLS[0],
    x: 0,
    y: 0,
    visible: false,
  });

  return (
    <div className="relative w-full max-w-[900px] h-[550px] mx-auto">

      <Lines />

      {SKILLS.map((skill) => (
        <Node
          key={skill.id}
          skill={skill}
          onEnter={(s, e) =>
            setTooltip({
              skill: s,
              x: e.clientX,
              y: e.clientY,
              visible: true,
            })
          }
          onMove={(e) =>
            setTooltip((prev) => ({
              ...prev,
              x: e.clientX,
              y: e.clientY,
            }))
          }
          onLeave={() =>
            setTooltip((prev) => ({ ...prev, visible: false }))
          }
        />
      ))}

      <Tooltip state={tooltip} />
    </div>
  );
}