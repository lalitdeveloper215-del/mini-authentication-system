import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17202a",
        panel: "#f7f9fc",
        line: "#d9e2ec",
        accent: "#0f766e"
      }
    }
  },
  plugins: []
};

export default config;
