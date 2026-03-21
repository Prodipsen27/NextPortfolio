"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

// ── Data ───────────────────────────────
const PROJECTS = [
  {
    id: 1,
    image: "/grocery.png",
    badge: "Full-Stack",
    badgeColor: "#00f0ff",
    title: "Grocery Delivery Platform",
    short: "MERN-based e-commerce with payments & admin dashboard.",
    desc: "Developed a full-stack grocery delivery platform with authentication, product filtering, cart system, Stripe payments, and admin dashboard for managing orders and inventory.",
    tags: ["React", "Node.js", "MongoDB", "Stripe", "JWT"],
    github: "https://github.com/Prodipsen27/grocery-app",
    live: "",
  },
  {
    id: 2,
    image: "/property.png",
    badge: "Frontend-Backend",
    badgeColor: "#7b2fff",
    title: "Property Listing Platform",
    short: "Listing platform with authentication & image uploads.",
    desc: "Built a property listing platform with Passport.js authentication, Cloudinary image uploads, and Joi validation for secure and structured data handling.",
    tags: ["Node.js", "Express", "MongoDB", "Cloudinary"],
    github: "https://github.com/Prodipsen27/property-listing",
    live: "",
  },
  {
    id: 3,
    image: "/artist.jpg",
    badge: "Frontend",
    badgeColor: "#00d4ff",
    title: "Artist Portfolio Website",
    short: "Creative portfolio with modern UI/UX.",
    desc: "Designed and developed a visually rich portfolio website for artists with smooth animations, responsive layouts, and aesthetic UI focused on storytelling.",
    tags: ["React", "Tailwind", "UI/UX", "Animations"],
    github: "https://github.com/Prodipsen27/artistly-testproject",
    live: "",
  },
  {
    id: 4,
    image: "/taraeffects.jpg",
    badge: "Creative Dev",
    badgeColor: "#ff4d6d",
    title: "TaraEffects Visual Experience",
    short: "Interactive visual effects and motion-based UI.",
    desc: "Created a visually immersive web experience with animated effects, smooth transitions, and creative UI interactions focused on aesthetics and engagement.",
    tags: ["JavaScript", "Animations", "Canvas", "UI"],
    github: "https://github.com/Prodipsen27/tara-effects",
    live: "",
  },
  {
    id: 5,
    image: "/game.jpg",
    badge: "Basic",
    badgeColor: "#ffc857",
    title: "Game Web Experience",
    short: "Interactive browser-based game interface.",
    desc: "Built an interactive web-based game experience with engaging UI, animations, and responsive controls to enhance user interaction.",
    tags: ["JavaScript", "Game UI", "Interaction", "Web"],
    github: "https://github.com/Prodipsen27",
    live: "",
  },
];

type Project = (typeof PROJECTS)[number];

// ── Badge ─────────────────────────────
function Badge({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="text-[10px] uppercase tracking-widest px-3 py-1 border rounded-full"
      style={{ borderColor: color, color }}
    >
      {label}
    </span>
  );
}

// ── Card ──────────────────────────────
function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (p: Project) => void;
}) {
  return (
    <div
      onClick={() => onOpen(project)}
      className="
        group rounded-xl overflow-hidden
        border border-cyan-400/20 bg-[#0a0a1a]
        hover:border-cyan-400 hover:shadow-[0_0_25px_#00f0ff20]
        hover:-translate-y-1 hover:scale-[1.02]
        transition duration-300 cursor-pointer flex flex-col
      "
    >
      {/* 🖼 Image */}
      <div className="relative h-[180px] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      </div>

      {/* 📦 Content */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          <Badge label={project.badge} color={project.badgeColor} />

          <h3 className="text-lg mt-3 font-bold">{project.title}</h3>

          <p className="text-sm text-gray-400 mt-2">
            {project.short}
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            {project.tags.map((t) => (
              <span
                key={t}
                className="text-[10px] px-2 py-1 border border-cyan-400/20 text-gray-400 rounded"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Modal ─────────────────────────────
function Modal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) =>
      e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/80 backdrop-blur flex items-center justify-center z-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0a0a1a] border border-cyan-400/30 
        p-6 sm:p-8 max-w-lg sm:max-w-xl w-[90%] sm:w-full 
        relative rounded-lg"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-cyan-400"
        >
          ✕
        </button>

        {/* 🖼 Modal Image */}
        <div className="relative w-full h-[200px] mb-4 rounded overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
        </div>

        <h2 className="text-xl sm:text-2xl font-bold mb-4">
          {project.title}
        </h2>

        <p className="text-gray-400 mb-6 text-sm sm:text-base">
          {project.desc}
        </p>

        <div className="flex gap-4 flex-wrap">
          <a
            href={project.github}
            target="_blank"
            className="px-4 py-2 text-sm sm:text-base border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
          >
            Code →
          </a>

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              className="px-4 py-2 text-sm sm:text-base bg-cyan-400 text-black hover:bg-cyan-300 transition"
            >
              Live →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Section ───────────────────────────
export default function ProjectsSection() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="min-h-screen px-[clamp(20px,6vw,80px)] py-[clamp(80px,10vh,120px)] bg-[#050510] text-white"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <p className="text-xs tracking-widest text-cyan-400 mb-3">
          03 — Projects
        </p>

        <h2 className="text-[clamp(28px,5vw,48px)] font-bold mb-12">
          Selected <span className="text-cyan-400">Work</span>
        </h2>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={setActive} />
          ))}
        </div>
      </div>

      <Modal project={active} onClose={() => setActive(null)} />
    </section>
  );
}