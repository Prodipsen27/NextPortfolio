"use client";

import { useEffect, useRef, useState } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
  hue: string;
};

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Tracking values (useRef prevents stale closures in the RAF loop)
  const mousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const particles = useRef<Particle[]>([]);
  const isClicked = useRef(false); // Replaced useState for accurate loop reading
  
  // State for CSS transitions
  const [hovered, setHovered] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // 1. Touch Detection
    const media = window.matchMedia("(pointer: coarse)");

requestAnimationFrame(() => {
  setIsTouch(media.matches);
});
    if (media.matches) return;

    // 2. Canvas Setup
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    // 3. Event Handlers
    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      
      // Spawn particles
      for (let i = 0; i < 3; i++) {
        particles.current.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2 - 1,
          life: 1,
          size: Math.random() * 3 + 1,
          hue: Math.random() < 0.5 ? "0,212,255" : "123,47,255",
        });
      }
    };

    const onMouseDown = () => { isClicked.current = true; };
    const onMouseUp = () => { isClicked.current = false; };
    
    // Global hover detection (Event Delegation)
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Using .closest() ensures we catch children of links/buttons too
      if (target.closest("a, button, [data-cursor-hover]")) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    const onResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };

    // 4. The Animation Loop (The "Engine")
    let animId: number;
    const render = () => {
      // Move Ring with easing
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.15;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.15;

      // Update DOM directly for performance. 
      // isClicked.current is used here to ensure the loop sees the real-time value.
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%) ${isClicked.current ? "scale(0.8)" : "scale(1)"}`;
      }

      // Draw Particles
      ctx.clearRect(0, 0, W, H);
      for (let i = particles.current.length - 1; i >= 0; i--) {
        const p = particles.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.025;
        
        if (p.life <= 0) {
          particles.current.splice(i, 1);
          continue;
        }
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue},${p.life * 0.7})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mouseover", onMouseOver);
    window.addEventListener("resize", onResize);
    
    // Kick off loop
    render();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  if (isTouch) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 9998,
        }}
      />

      {/* Ring */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: hovered ? 56 : 36,
          height: hovered ? 56 : 36,
          border: `2px solid ${hovered ? "var(--gold, #ffd700)" : "var(--accent, #00d4ff)"}`,
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9999,
          mixBlendMode: "screen",
          background: hovered ? "rgba(255,200,87,0.1)" : "transparent",
          transition: "width 0.25s ease-out, height 0.25s ease-out, border-color 0.2s, background 0.2s",
          willChange: "transform",
        }}
      />

      {/* Dot */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: 6,
          height: 6,
          background: "var(--accent, #00d4ff)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 10000,
          willChange: "transform",
        }}
      />
    </>
  );
}