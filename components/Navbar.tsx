"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const ids = ["hero", "about", "skills", "projects", "contact"];
      let cur = "hero";
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 200) cur = id;
      });
      setActive(cur);
    };

    window.addEventListener("scroll", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }, menuOpen ? 300 : 0);
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 500,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: isMobile ? "16px 24px" : "20px 48px",
          background: scrolled
            ? "rgba(4,8,15,0.97)"
            : "linear-gradient(180deg,rgba(4,8,15,0.95) 0%,transparent 100%)",
          borderBottom: scrolled
            ? "1px solid rgba(0,212,255,0.1)"
            : "none",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleClick(e, "#hero")}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 18,
            fontWeight: 700,
            color: "var(--accent)",
            letterSpacing: "0.15em",
            textShadow: "0 0 20px rgba(0,212,255,0.4)",
          }}
        >
          AM
        </a>

        {/* Desktop links */}
        {!isMobile && (
          <div style={{ display: "flex", gap: 36 }}>
            {LINKS.map(({ label, href }) => {
              const active = activeSection === href.replace("#", "");
              return (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => handleClick(e, href)}
                  style={{
                    fontSize: 12,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: active
                      ? "var(--accent)"
                      : "var(--text-dim)",
                    textShadow: active
                      ? "0 0 20px rgba(0,212,255,0.4)"
                      : "none",
                    transition: "color 0.2s",
                    position: "relative",
                  }}
                >
                  {label}
                  <span
                    style={{
                      position: "absolute",
                      bottom: -4,
                      left: 0,
                      right: 0,
                      height: 1,
                      background: "var(--accent)",
                      transform: active
                        ? "scaleX(1)"
                        : "scaleX(0)",
                      transformOrigin: "left",
                      transition: "transform 0.25s ease",
                    }}
                  />
                </a>
              );
            })}
          </div>
        )}

        {/* CTA / Hamburger */}
        {!isMobile ? (
          <a
            href="#contact"
            onClick={(e) => handleClick(e, "#contact")}
            className="btn btn-outline"
            style={{ padding: "10px 24px", fontSize: 11 }}
          >
            Hire Me
          </a>
        ) : (
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            style={{
              background: "none",
              border: "1px solid rgba(0,212,255,0.3)",
              color: "var(--accent)",
              width: 38,
              height: 38,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 5,
              cursor: "pointer",
              padding: 8,
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  width: 18,
                  height: 2,
                  background: "var(--accent)",
                  transition: "all 0.25s",
                  transform: menuOpen
                    ? i === 0
                      ? "translateY(7px) rotate(45deg)"
                      : i === 2
                      ? "translateY(-7px) rotate(-45deg)"
                      : "scaleX(0)"
                    : "none",
                }}
              />
            ))}
          </button>
        )}
      </nav>

      {/* Mobile drawer */}
      {isMobile && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 499,
            pointerEvents: menuOpen ? "all" : "none",
          }}
        >
          <div
            onClick={() => setMenuOpen(false)}
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(4,8,15,0.7)",
              opacity: menuOpen ? 1 : 0,
              transition: "0.3s",
            }}
          />

          <div
            style={{
              position: "absolute",
              right: 0,
              width: "75vw",
              maxWidth: 300,
              background: "#0a0a1a",
              padding: "80px 32px",
              transform: menuOpen
                ? "translateX(0)"
                : "translateX(100%)",
              transition: "0.3s",
            }}
          >
            {LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => handleClick(e, href)}
                className="block py-4 text-xl"
              >
                {label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={(e) => handleClick(e, "#contact")}
              className="block mt-6 text-center"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </>
  );
}