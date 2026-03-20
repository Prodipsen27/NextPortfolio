// app/page.tsx
"use client";

import { useEffect } from "react";
import Navbar           from "@/components/Navbar";
import Cursor           from "@/components/Cursor";
import HeroSection      from "@/components/HeroSection";
import AboutSection     from "@/components/AboutSection";
import SkillsSection    from "@/components/SkillsSection";
import ProjectsSection  from "@/components/ProjectsSection";
import ContactSection   from "@/components/ContactSection";
import Footer           from "@/components/Footer";

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right"
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(
              () => entry.target.classList.add("visible"),
              i * 80
            );
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function Home() {
  useScrollReveal();

  return (
    <main>
      {/* ── Global UI ── */}
      <Cursor />
      <Navbar />

      {/* ── Sections ── */}
      <HeroSection />

      <div className="section-divider" />
      <AboutSection />

      <div className="section-divider" />
      <SkillsSection />

      <div className="section-divider" />
      <ProjectsSection />

      <div className="section-divider" />
      <ContactSection />

      <Footer />
    </main>
  );
}