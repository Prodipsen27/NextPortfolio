"use client";

import { useRef, useState } from "react";
import Image from "next/image";
// ── Data ───────────────────────────────
const STATS = [
  { label: "Problem Solving", pct: 96, color: "#00f0ff" },
  { label: "Creativity", pct: 91, color: "#9d00ff" },
  { label: "Communication", pct: 88, color: "#facc15" },
];

const PILLS = [
  "React",
  "Next.js",
  "JavaScript",
  "Node.js",
"MongoDB",
  "OpenAI",
  "Gemini",
  "Docker",
];

// ── 3D Tilt Card ───────────────────────
function HoloCard() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({ x, y });

    setGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const onMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setGlow({ x: 50, y: 50 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative p-10 border border-white/10 rounded-xl bg-white/5 backdrop-blur-md"
      style={{
        transform: `perspective(700px) rotateY(${tilt.x * 14}deg) rotateX(${-tilt.y * 10}deg)`,
        transition: tilt.x === 0 ? "0.6s ease" : "0.08s ease",
      }}
    >
      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, rgba(0,240,255,0.15), transparent 60%)`,
        }}
      />

      

{/* Avatar */}
<div className="
  relative w-20 h-20 rounded-full overflow-hidden
  flex items-center justify-center mb-4
  bg-gradient-to-r from-cyan-400 to-purple-500
  shadow-[0_0_40px_#00f0ff]
  animate-bounce
">
  <Image
    src="/c5.png"
    alt="avatar"
    fill
    className="object-cover"
  />
</div>

      <h3 className="text-xl font-bold">Prodip Sengupta</h3>
      <p className="text-sm text-cyan-400 mb-4">Full-Stack Gen AI Developer</p>

      {/* Info */}
      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-gray-400">
          <span>Location</span>
          <span className="text-white">India</span>
        </div>
        <div className="flex justify-between text-gray-400">
          <span>Status</span>
          <span className="text-green-400">● Available</span>
        </div>
        <div className="flex justify-between text-gray-400">
          <span>Stack</span>
          <span className="text-white">GenAI-MERN</span>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-6 space-y-3">
        {STATS.map(({ label, pct, color }) => (
          <div key={label}>
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>{label}</span>
              <span>{pct}%</span>
            </div>
            <div className="h-1 bg-gray-800 rounded">
              <div
                className="h-1 rounded"
                style={{
                  width: `${pct}%`,
                  background: color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Bio Column ─────────────────────────
function BioColumn() {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-2xl font-bold">The Story So Far</h3>

      <p className="text-gray-400 leading-relaxed">
        <span className="text-5xl font-bold text-cyan-400 float-left mr-2">
          B
        </span>
        orn in code and shaped by curiosity. I build fast, scalable,
        and visually engaging applications that users actually enjoy.
      </p>

      <div className="border-l-2 border-cyan-400 pl-4 italic text-gray-400">
        &quot;I don’t just build apps — I build systems that think.&quot;
      </div>

      <p className="text-gray-400 leading-relaxed">
        I focus on full-stack systems — from UI to backend to deployment to AI agents —
        with attention to performance and user experience.
      </p>

      {/* Tech Pills */}
      <div className="flex flex-wrap gap-2 mt-2">
        {PILLS.map((pill) => (
          <span
            key={pill}
            className="text-xs px-3 py-1 border border-cyan-400 text-cyan-400 rounded hover:bg-cyan-400 hover:text-black transition"
          >
            {pill}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Main Section ───────────────────────
export default function AboutSection() {
  return (
    <section id="about" className="min-h-screen px-10 py-20 bg-[#050510] text-white">
      <div className="max-w-6xl mx-auto">

        <p className="text-xs tracking-widest text-cyan-400 mb-2">
          01 — Origin Story
        </p>

        <h2 className="text-4xl font-bold mb-12">
          Who Am <span className="text-cyan-400">I?</span>
        </h2>

        {/* Add className="about-grid" so the CSS media query collapses it */}
<div
  className="about-grid"
  style={{
    display:             "grid",
    gridTemplateColumns: "1fr 1.3fr",
    gap:                 72,
    alignItems:          "start",
  }}
>
          <HoloCard />
          <BioColumn />
        </div>
      </div>
    </section>
  );
}