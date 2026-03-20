// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Now you can use font-display and font-body in Tailwind too
        display: ["var(--font-cinzel)", "Georgia", "serif"],
        body:    ["var(--font-raleway)", "system-ui", "sans-serif"],
      },
      colors: {
        accent:  "#00d4ff",
        accent2: "#7b2fff",
        gold:    "#ffc857",
        bg:      "#04080f",
      },
    },
  },
  plugins: [],
};

export default config;