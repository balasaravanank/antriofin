import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#08251b",
        muted: "#667066",
        brand: "#225b3f",
        brandDeep: "#1d4a34",
        brandLift: "#7cc79b",
        tint: "#e6f1e9",
        surface: "#f7f8f5",
        surface2: "#eef2ed",
        hairline: "#e3e7e2",
        inkdeep: "#0d1f17",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["DM Sans", "Inter", "sans-serif"],
      },
      boxShadow: {
        tile: "-0.196px 0.784px 0.808px 0px rgba(0,0,0,0.02), -0.78px 3.12px 3.23px 0px rgba(0,0,0,0.03), -1.76px 7.02px 7.27px 0px rgba(0,0,0,0.04)",
        soft: "0px 0.602px 1.566px -1.5px rgba(0,0,0,0.12), 0px 2px 6px -2px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
