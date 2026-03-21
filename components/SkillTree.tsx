"use client";

import { useState } from "react";
import {
  Brain,
  Atom,
  Code2,
  Server,
  Bot,
  Database,
  Wind,
  Box,
  BookOpen,
  Cpu,
} from "lucide-react";

// ── Skill Data ─────────────────────────
const SKILLS = [
  { id: "core", label: "GenAI Engineer", icon: Brain, x: 50, y: 46, core: true, desc: "LLM-powered systems", level: 95 },
  { id: "react", label: "React", icon: Atom, x: 50, y: 14, desc: "UI systems", level: 94 },
  { id: "js", label: "JavaScript", icon: Code2, x: 74, y: 22, desc: "Logic & async", level: 92 },
  { id: "node", label: "Node.js", icon: Server, x: 26, y: 22, desc: "Backend APIs", level: 93 },
  { id: "ai", label: "OpenAI", icon: Bot, x: 14, y: 46, desc: "LLM APIs", level: 88 },
  { id: "db", label: "MongoDB", icon: Database, x: 26, y: 70, desc: "Data modeling", level: 85 },
  { id: "css", label: "Tailwind", icon: Wind, x: 86, y: 46, desc: "Design systems", level: 90 },
  { id: "docker", label: "Docker", icon: Box, x: 50, y: 80, desc: "Containers", level: 75 },
  { id: "rag", label: "RAG", icon: BookOpen, x: 10, y: 70, desc: "Retrieval pipelines", level: 70 },
  { id: "vector", label: "Vector DB", icon: Cpu, x: 90, y: 30, desc: "Embeddings", level: 72 },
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
        top: state.y - 60,
      }}
      className="
        z-[999] w-[220px] text-xs
        bg-[#0a0f1c] border border-cyan-400/40
        p-3 rounded-md backdrop-blur-md
        shadow-[0_0_25px_rgba(0,240,255,0.3)]
      "
    >
      <div className="text-cyan-400 mb-1 font-semibold">
        {state.skill.label}
      </div>

      <div className="text-gray-400 mb-3">
        {state.skill.desc}
      </div>

      <div className="h-1 bg-black rounded">
        <div
          className="h-full bg-cyan-400 rounded"
          style={{ width: `${state.skill.level}%` }}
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
  onEnter: (s: Skill, e: any) => void;
  onMove: (e: any) => void;
  onLeave: () => void;
}) {
  const [hover, setHover] = useState(false);
  const Icon = skill.icon;

  return (
    <div
      className="group absolute text-center"
      style={{
        left: `${skill.x}%`,
        top: `${skill.y}%`,
        transform: "translate(-50%, -50%)",
      }}
      onMouseEnter={(e) => {
        setHover(true);
        onEnter(skill, e);
      }}
      onMouseMove={onMove}
      onMouseLeave={() => {
        setHover(false);
        onLeave();
      }}
      onTouchStart={(e) => {
        const touch = e.touches[0];
        onEnter(skill, {
          clientX: touch.clientX,
          clientY: touch.clientY,
        });
      }}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        onMove({
          clientX: touch.clientX,
          clientY: touch.clientY,
        });
      }}
      onTouchEnd={onLeave}
    >
      {/* ICON CIRCLE */}
      <div
        className={`
          flex items-center justify-center rounded-full
          bg-[#0a0f1c] border border-white/10
          transition-all duration-300

          ${skill.core ? "w-20 h-20 scale-110" : "w-14 h-14"}
          ${hover ? "scale-125 border-cyan-400 shadow-[0_0_30px_rgba(0,240,255,0.8)]" : "shadow-[0_0_10px_rgba(0,240,255,0.3)]"}
        `}
      >
        <Icon
          size={skill.core ? 36 : 22}
          className="
            text-cyan-300
            transition-all duration-300
            group-hover:text-white
            group-hover:drop-shadow-[0_0_12px_rgba(0,240,255,1)]
          "
        />
      </div>

      {/* LABEL */}
      <div className="text-[10px] mt-1 text-gray-400">
        {skill.label}
      </div>
    </div>
  );
}

// ── Main ──────────────────────────────
export default function SkillTree() {
  const [tooltip, setTooltip] = useState<TooltipState>({
    skill: SKILLS[0],
    x: 0,
    y: 0,
    visible: false,
  });

  return (
    <div className="relative w-full max-w-[900px] h-[500px] mx-auto">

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