// components/Typewriter.tsx
"use client";

import { useEffect, useState } from "react";

const WORDS = [
  "fast web apps.",
  "scalable APIs.",
  "great user experiences.",
  "clean architecture.",
  "things that matter.",
];

export default function Typewriter() {
  const [displayed, setDisplayed] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting]   = useState(false);
  const [waiting, setWaiting]     = useState(false);

  useEffect(() => {
    if (waiting) return;

    const currentWord = WORDS[wordIndex];

    const timeout = setTimeout(
      () => {
        if (!deleting) {
          // Typing forward
          const next = currentWord.slice(0, charIndex + 1);
          setDisplayed(next);
          setCharIndex((c) => c + 1);

          // Finished typing — pause then delete
          if (charIndex + 1 === currentWord.length) {
            setWaiting(true);
            setTimeout(() => {
              setDeleting(true);
              setWaiting(false);
            }, 1600);
          }
        } else {
          // Deleting
          const next = currentWord.slice(0, charIndex - 1);
          setDisplayed(next);
          setCharIndex((c) => c - 1);

          // Finished deleting — move to next word
          if (charIndex - 1 === 0) {
            setDeleting(false);
            setWordIndex((w) => (w + 1) % WORDS.length);
          }
        }
      },
      deleting ? 50 : 95
    );

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex, waiting]);

  return (
    <span>
      <span style={{ color: "var(--accent)", fontWeight: 700 }}>
        {displayed}
      </span>
      {/* Blinking cursor */}
      <span
        style={{
          display: "inline-block",
          width: 2,
          height: "1em",
          background: "var(--accent)",
          marginLeft: 3,
          verticalAlign: "middle",
          animation: "blink 0.7s step-end infinite",
        }}
      />
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
      `}</style>
    </span>
  );
}