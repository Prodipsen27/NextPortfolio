// components/PageIntro.tsx
"use client";

import { useEffect, useState } from "react";

const MESSAGES = [
  "Initialising...",
  "Loading assets...",
  "Building world...",
  "Almost ready...",
];

export default function PageIntro() {
  const [progress, setProgress]   = useState(0);
  const [msgIdx,   setMsgIdx]     = useState(0);
  const [gone,     setGone]       = useState(false);
  const [hidden,   setHidden]     = useState(false);

  useEffect(() => {
    // If user already saw the intro this session, skip it instantly
    if (sessionStorage.getItem("intro-seen")) {
      setHidden(true);
      return;
    }

    let p = 0;
    const iv = setInterval(() => {
      // Random-speed increments feel more organic
      p += Math.random() * 18 + 4;
      if (p > 100) p = 100;
      setProgress(p);
      setMsgIdx(Math.min(MESSAGES.length - 1, Math.floor(p / 26)));

      if (p >= 100) {
        clearInterval(iv);
        setTimeout(() => {
          setGone(true);                          // fade + scale out
          sessionStorage.setItem("intro-seen", "1");
          setTimeout(() => setHidden(true), 900); // remove from DOM
        }, 300);
      }
    }, 80);

    return () => clearInterval(iv);
  }, []);

  if (hidden) return null;

  return (
    <div
      style={{
        position:   "fixed",
        inset:      0,
        zIndex:     9000,
        background: "var(--bg)",
        display:    "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap:        32,
        opacity:    gone ? 0 : 1,
        transform:  gone ? "scale(1.04)" : "scale(1)",
        transition: "opacity 0.8s ease, transform 0.8s ease",
        pointerEvents: gone ? "none" : "all",
      }}
    >
      {/* Animated logo mark */}
      <div
        style={{
          fontFamily:    "var(--font-display)",
          fontSize:      "clamp(32px, 8vw, 80px)",
          fontWeight:    900,
          letterSpacing: "0.12em",
          background:    "linear-gradient(135deg, var(--accent), var(--accent2))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor:  "transparent",
          backgroundClip:       "text",
          animation:     "introPulse 2s ease-in-out infinite",
        }}
      >
        AM
      </div>

      {/* Progress bar track */}
      <div style={{
        width:        280,
        height:       3,
        background:   "rgba(255,255,255,0.06)",
        borderRadius: 2,
        overflow:     "hidden",
      }}>
        <div style={{
          height:     "100%",
          width:      `${progress}%`,
          background: "linear-gradient(90deg, var(--accent), var(--accent2))",
          borderRadius: 2,
          transition: "width 0.06s linear",
        }} />
      </div>

      {/* Status message */}
      <div style={{
        fontSize:      12,
        letterSpacing: "0.3em",
        textTransform: "uppercase",
        color:         "var(--text-dim)",
      }}>
        {MESSAGES[msgIdx]}
      </div>

      <style>{`
        @keyframes introPulse {
          0%,100% { filter: drop-shadow(0 0 8px  rgba(0,212,255,0.4)); }
          50%      { filter: drop-shadow(0 0 28px rgba(0,212,255,0.9)); }
        }
      `}</style>
    </div>
  );
}