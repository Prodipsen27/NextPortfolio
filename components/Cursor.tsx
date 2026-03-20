// components/Cursor.tsx
"use client";

import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  // Ring follows with lag; dot follows instantly
  const ringPos  = useRef({ x: 0, y: 0 });
  const targetPos = useRef({ x: 0, y: 0 });
  const rafRef   = useRef<number>(0);

  const [ringStyle, setRingStyle]   = useState({ x: 0, y: 0 });
  const [dotStyle, setDotStyle]     = useState({ x: 0, y: 0 });
  const [hovered, setHovered]       = useState(false);
  const [clicked, setClicked]       = useState(false);

  // ── Particle trail canvas ──────────────────────────
  const canvasRef = useRef<HTMLCanvasElement>(null);
// components/Cursor.tsx — add this right after the imports
// Skip cursor on touch/mobile devices (they don't have a mouse)
const [isTouch, setIsTouch] = useState(false);
useEffect(() => {
  setIsTouch(window.matchMedia("(pointer: coarse)").matches);
}, []);


if (isTouch) return null;
  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx    = canvas.getContext("2d")!;
    let W = window.innerWidth;
    let H = window.innerHeight;

    canvas.width  = W;
    canvas.height = H;

    const onResize = () => {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    // Each particle has position, velocity, life, size, colour
    type Particle = {
      x: number; y: number;
      vx: number; vy: number;
      life: number; size: number;
      hue: string;
    };
    const particles: Particle[] = [];

    const onMouseMove = (e: MouseEvent) => {
      for (let i = 0; i < 4; i++) {
        particles.push({
          x:    e.clientX,
          y:    e.clientY,
          vx:   (Math.random() - 0.5) * 2.5,
          vy:   (Math.random() - 0.5) * 2.5 - Math.random() * 1.5,
          life: 1,
          size: Math.random() * 3 + 1,
          hue:  Math.random() < 0.5 ? "0,212,255" : "123,47,255",
        });
      }
    };
    window.addEventListener("mousemove", onMouseMove);

    let animId: number;
    function loop() {
      animId = requestAnimationFrame(loop);
      ctx.clearRect(0, 0, W, H);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x    += p.vx;
        p.y    += p.vy;
        p.life -= 0.028;
        p.vx   *= 0.97;
        p.vy   *= 0.97;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue},${p.life * 0.65})`;
        ctx.fill();
      }
    }
    loop();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // ── Ring lerp loop ─────────────────────────────────
  useEffect(() => {
    function loop() {
      rafRef.current = requestAnimationFrame(loop);
      ringPos.current.x += (targetPos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (targetPos.current.y - ringPos.current.y) * 0.12;
      setRingStyle({ x: ringPos.current.x, y: ringPos.current.y });
    }
    loop();

    const onMove = (e: MouseEvent) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      setDotStyle({ x: e.clientX, y: e.clientY });
    };
    const onDown = () => setClicked(true);
    const onUp   = () => setClicked(false);

    // Hover detection — any interactive element
    const addHover = () => {
      document.querySelectorAll("a, button, [data-cursor-hover]").forEach((el) => {
        el.addEventListener("mouseenter", () => setHovered(true));
        el.addEventListener("mouseleave", () => setHovered(false));
      });
    };
    addHover();

    window.addEventListener("mousemove",  onMove);
    window.addEventListener("mousedown",  onDown);
    window.addEventListener("mouseup",    onUp);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove",  onMove);
      window.removeEventListener("mousedown",  onDown);
      window.removeEventListener("mouseup",    onUp);
    };
  }, []);

  const ringSize = hovered ? 56 : 36;

  return (
    <>
      {/* Particle trail canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed", inset: 0,
          pointerEvents: "none", zIndex: 9998,
        }}
      />

      {/* Lagging ring */}
      <div
        style={{
          position:    "fixed",
          left:        ringStyle.x,
          top:         ringStyle.y,
          width:       ringSize,
          height:      ringSize,
          border:      `2px solid ${hovered ? "var(--gold)" : "var(--accent)"}`,
          borderRadius: "50%",
          transform:   `translate(-50%, -50%) ${clicked ? "scale(0.7)" : "scale(1)"}`,
          pointerEvents: "none",
          zIndex:      9999,
          transition:  "width .2s, height .2s, border-color .2s, transform .1s",
          mixBlendMode: "screen" as const,
          background:  hovered ? "rgba(255,200,87,0.06)" : "transparent",
        }}
      />

      {/* Instant dot */}
      <div
        style={{
          position:    "fixed",
          left:        dotStyle.x,
          top:         dotStyle.y,
          width:       6,
          height:      6,
          background:  "var(--accent)",
          borderRadius: "50%",
          transform:   "translate(-50%, -50%)",
          pointerEvents: "none",
          zIndex:      9999,
        }}
      />
    </>
  );
}