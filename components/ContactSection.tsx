"use client";

import { useState } from "react";

const FORMSPREE_ID = "mdawjoog";

type Status = "idle" | "sending" | "success" | "error";

// ── Field Component ─────────────────────
function Field({
  label,
  name,
  type = "text",
  multiline = false,
  required = true,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  multiline?: boolean;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <label className={`text-xs tracking-widest uppercase ${
        focused ? "text-cyan-400" : "text-gray-500"
      }`}>
        {label}
      </label>

      {multiline ? (
        <textarea
          name={name}
          rows={5}
          required={required}
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-black/30 border border-white/10 px-4 py-3 text-sm outline-none focus:border-cyan-400 focus:shadow-[0_0_15px_#00f0ff30]"
        />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-black/30 border border-white/10 px-4 py-3 text-sm outline-none focus:border-cyan-400 focus:shadow-[0_0_15px_#00f0ff30]"
        />
      )}
    </div>
  );
}

// ── Links ──────────────────────────────
const LINKS = [
  { icon: "✉️", label: "Email", sub: "prodipsengupta27@gmail.com", href: "mailto:prodipsengupta27@gmail.com" },
  { icon: "🐙", label: "GitHub", sub: "github.com/prodipsen27", href: "https://github.com/prodipsen27" },
  { icon: "💼", label: "LinkedIn", sub: "linkedin.com", href: "https://www.linkedin.com/in/prodipsen27" },
  { icon: "📄", label: "Resume", sub: "Download", href: "/resume.pdf" },
];

// ── Main Section ───────────────────────
export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="min-h-screen px-10 py-20 bg-[#050510] text-white">
      <div className="max-w-6xl mx-auto">

        <p className="text-xs tracking-widest text-cyan-400 mb-2">
          04 — Let’s Connect
        </p>

        <h2 className="text-4xl font-bold mb-12">
          Start a <span className="text-cyan-400">Quest</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-16">

          {/* ── FORM ── */}
          <div className="bg-gradient-to-br from-cyan-500/5 to-purple-500/5 border border-cyan-400/20 p-10 relative">

            <h3 className="text-xl mb-2">Send a message</h3>
            <p className="text-gray-400 mb-6 text-sm">
              I reply within 24 hours.
            </p>

            {status === "success" ? (
              <div className="text-center py-10">
                <div className="text-4xl mb-4">✅</div>
                <p className="text-green-400">Message sent!</p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 px-4 py-2 border border-cyan-400 text-cyan-400"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                <Field
                  label="Name"
                  name="name"
                  value={form.name}
                  onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                />

                <Field
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                />

                <Field
                  label="Message"
                  name="message"
                  multiline
                  value={form.message}
                  onChange={(v) => setForm((f) => ({ ...f, message: v }))}
                />

                {status === "error" && (
                  <p className="text-red-400 text-sm">
                    Something went wrong.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-2 px-6 py-3 bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition disabled:opacity-50"
                >
                  {status === "sending" ? "Sending..." : "Send Message →"}
                </button>
              </form>
            )}
          </div>

          {/* ── LINKS ── */}
          <div className="flex flex-col gap-4">

            <h3 className="text-xl">Or find me here</h3>
            <p className="text-gray-400 text-sm mb-4">
              Open for freelance, collaboration, or full-time roles.
            </p>

            {LINKS.map(({ icon, label, sub, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 px-5 py-4 border border-white/10 hover:border-cyan-400 hover:bg-cyan-400/10 transition"
              >
                <span className="text-xl">{icon}</span>
                <span className="flex-1 text-sm uppercase tracking-widest">
                  {label}
                </span>
                <span className="text-gray-500 text-sm">{sub}</span>
              </a>
            ))}

            {/* Availability */}
            <div className="mt-6 flex items-center gap-2 text-green-400 text-sm">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Available for new projects
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}