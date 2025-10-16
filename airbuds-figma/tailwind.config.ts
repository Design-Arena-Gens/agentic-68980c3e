import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        accent: "var(--accent)",
        "accent-soft": "var(--accent-soft)",
        panel: "var(--panel)",
        "panel-border": "var(--panel-border)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "SFMono-Regular", "monospace"],
      },
      dropShadow: {
        glow: ["0 0 25px rgba(99,102,241,0.35)", "0 0 45px rgba(79,70,229,0.45)"],
      },
      boxShadow: {
        soft: "0 40px 90px -60px rgba(15, 23, 42, 0.9)",
      },
      backgroundImage: {
        "figma-sheen":
          "linear-gradient(135deg, rgba(99,102,241,0.25), rgba(14,165,233,0.18))",
      },
      animation: {
        "pulse-slow": "pulse 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
