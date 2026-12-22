import type { Config } from "tailwindcss";

const v = (name: string) => `var(--${name})`;

const config: Config = {
  content: ["./src/app/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
        sans: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      colors: {
        ground: { DEFAULT: v("ground"), 2: v("ground-2") },
        surface: { DEFAULT: v("surface"), 2: v("surface-2") },
        ink: { DEFAULT: v("ink"), 2: v("ink-2"), 3: v("ink-3") },
        line: { DEFAULT: v("line"), 2: v("line-2") },
        accent: { DEFAULT: v("accent"), 2: v("accent-2"), deep: v("accent-deep"), soft: v("accent-soft") },
        "on-accent": v("on-accent"),
        warm: { DEFAULT: v("warm"), soft: v("warm-soft") },
        good: v("good"),
        bad: v("bad"),
      },
      boxShadow: { sm: v("shadow-sm"), DEFAULT: v("shadow"), lg: v("shadow-lg") },
      maxWidth: { container: "1180px" },
    },
  },
  plugins: [],
};

export default config;
