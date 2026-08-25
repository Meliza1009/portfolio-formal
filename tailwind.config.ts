import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        text: "var(--text)",
        heading: "var(--heading)",
        terra: "var(--terra)",
        sage: "var(--sage)",
        gold: "var(--gold)",
        border: "var(--border)",
        muted: "var(--muted)",
      },
    },
  },
  plugins: [],
};

export default config;
