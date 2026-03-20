// app/layout.tsx
import type { Metadata } from "next";
import { Cinzel, Raleway } from "next/font/google";
import "./globals.css";

// ── Fonts ──────────────────────────────────────────
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-cinzel",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
  variable: "--font-raleway",
  display: "swap",
});

// ── Metadata (shows in browser tab + Google) ───────
export const metadata: Metadata = {
  title: "Prodip Sengupta - Gen AI Engineer",
  description:
    "Full-stack engineer building fast, beautiful web experiences. Available for freelance and full-time roles.",
  keywords: ["developer", "full-stack", "Next.js", "React", "portfolio"],
  authors: [{ name: "Prodip Sengupta" }],
  openGraph: {
    title: "Prodip Sengupta — Full-Stack Engineer",
    description: "Full-stack engineer. React · Node · Gen AI.",
    type: "website",
  },
};

// ── Root Layout ────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${raleway.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}