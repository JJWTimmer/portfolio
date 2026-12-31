import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.ts",
  ],
  theme: {
    // Tailwind's default widths in rem, so layouts also adapt to a larger browser font size.
    screens: { sm: "40rem", md: "48rem", lg: "64rem", xl: "80rem", "2xl": "96rem" },
    container: {
      center: true,
      screens: {
        xl: "73.75rem",
      },
    },
    extend: {},
  },
  plugins: [],
};
export default config;
