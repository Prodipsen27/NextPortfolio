"use client";

import dynamic from "next/dynamic";
import Typewriter from "./TypeWriter";
import { useEffect, useRef } from "react";
 import Image from "next/image";
const ThreeScene = dynamic(() => import("./ThreeScene"), {
  ssr: false,
});

const STATS = [
  { value: "1+", label: "Years XP" },
  { value: "20+", label: "Projects" },
  // { value: "12", label: "Clients" },
  { value: "99%", label: "Uptime" },
];

export default function HeroSection() {
  const charRef = useRef<HTMLImageElement>(null);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

 useEffect(() => {
  if (!charRef.current) return;

  const isTouch = window.matchMedia("(pointer: coarse)").matches;

  let currentX = 0;
  let currentY = 0;

  const applyTransform = (x: number, y: number, scale = 1) => {
    if (!charRef.current) return;

    charRef.current.style.transform = `
      translate(${x}px, ${y}px)
      scale(${scale})
    `;
  };

  // 🖱 Desktop (mouse)
  const handleMouseMove = (e: MouseEvent) => {
    if (isTouch) return;

    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 15;

    currentX = x;
    currentY = y;

    applyTransform(x, y);
  };

  // 📱 Touch move (drag)
  const handleTouchMove = (e: TouchEvent) => {
    if (!isTouch) return;

    const touch = e.touches[0];

    const x = (touch.clientX / window.innerWidth - 0.5) * 25;
    const y = (touch.clientY / window.innerHeight - 0.5) * 20;

    currentX = x;
    currentY = y;

    applyTransform(x, y);
  };

  // 👆 Tap effect
  const handleTouchStart = () => {
    applyTransform(currentX, currentY, 1.08);
  };

  const handleTouchEnd = () => {
    applyTransform(currentX, currentY, 1);
  };

  window.addEventListener("mousemove", handleMouseMove);
  window.addEventListener("touchmove", handleTouchMove);
  window.addEventListener("touchstart", handleTouchStart);
  window.addEventListener("touchend", handleTouchEnd);

  return () => {
    window.removeEventListener("mousemove", handleMouseMove);
    window.removeEventListener("touchmove", handleTouchMove);
    window.removeEventListener("touchstart", handleTouchStart);
    window.removeEventListener("touchend", handleTouchEnd);
  };
}, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center px-[8vw] overflow-hidden bg-[#020617]"
    >
      {/* 🌌 3D Background */}
      <ThreeScene />

      {/* 🔥 Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020617]/70 to-[#020617]" />

      {/* 💡 Content */}
      <div className="relative z-10 max-w-3xl">

       <div className="text-[clamp(14px,1.2vw,18px)] tracking-[0.4em] text-neonBlue mb-6 opacity-90 font-medium">
  GENAI & FULL-STACK ENGINEER
</div>

<h1 className="text-[clamp(40px,7vw,90px)] font-extrabold leading-[1] tracking-tight">
  <span className="block  bg-gradient-to-r from-neonBlue via-neonPurple to-neonBlue
    bg-[length:200%]
    animate-gradientMove
    bg-clip-text text-white
    drop-shadow-[0_0_12px_rgba(0,240,255,0.6)]">PRODIP</span>
  <span
  className="
    block
    bg-gradient-to-r from-neonBlue via-neonPurple to-neonBlue
    bg-[length:200%]
    animate-gradientMove
    bg-clip-text text-white
    drop-shadow-[0_0_12px_rgba(0,240,255,0.6)]
  
  "
>
  SENGUPTA
</span>
</h1>

<p className="text-[clamp(16px,2vw,20px)] text-gray-400 mt-6 leading-relaxed max-w-xl">
  I build{" "}
  <span className="text-neonBlue font-semibold">
    <Typewriter />
  </span>
  <br />
  intelligent, scalable, and AI-powered web applications.
</p>
        {/* Stats */}
        <div className="flex flex-wrap gap-4 mt-10">
          {STATS.map(({ value, label }) => (
            <div
              key={label}
              className="px-5 py-3 rounded-lg bg-white/5 backdrop-blur-md border border-white/10 hover:border-neonBlue transition-all duration-300 hover:scale-105"
            >
              <div className="text-xl font-bold text-neonBlue">{value}</div>
              <div className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex gap-5 mt-12">
         <a
  href="#projects"
  onClick={(e) => handleClick(e, "#projects")}
  className="px-8 py-3 rounded-md bg-gradient-to-r from-neonPurple to-neonBlue text-white font-semibold shadow-[0_0_20px_rgba(123,47,255,0.5)] hover:shadow-[0_0_40px_rgba(0,240,255,0.8)] hover:scale-105 transition-all duration-300"
>
  See My Work
</a>

          <a
            href="#contact"
            onClick={(e) => handleClick(e, "#contact")}
            className="px-8 py-3 border border-gray-600 text-gray-300 rounded-md hover:border-neonBlue hover:text-neonBlue transition-all"
          >
            Let’s Talk
          </a>
        </div>
      </div>

      {/* 🧍 Character */}
     

<div className="hidden md:block">
  {/* Desktop version (your current big image) */}
  <Image
  src="/c1.png"
  alt="character"
  width={500}
  height={500}
  className="
    absolute right-[5%] bottom-0
    w-[clamp(620px,30vw,420px)]
    h-auto
    object-contain
    pointer-events-none
    select-none
hero-character
    drop-shadow-[0_0_10px_rgba(0,240,255,0.35)]

    animate-float
  "
/>
</div>

{/* ✅ Mobile circle avatar */}
<div className="md:hidden absolute top-[240px] right-[40px] z-20">
  <div className="relative w-[100px] h-[140px] rounded-full overflow-hidden 
    border border-neonBlue/40 
    shadow-[0_0_20px_rgba(0,240,255,0.4)]
    animate-pulseGlow
  ">
    <Image
      src="/c2.png"
      alt="character"
      fill
      className="object-cover scale-110"
    />
  </div>
</div>
    </section>
  );
}