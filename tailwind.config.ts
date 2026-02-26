import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/pages/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ila: {
          blue: "#00AEEF",
        },
      },
      screens: {
        xs: "365px",
        xs1: "440px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",

        xl1440: "1440px",
        screen1600: "1600px",

        "2xl": "1536px",
        "3xl": "1920px",
      },
      fontFamily: {
        ilaLogo: ["var(--font-ila-logo)", "sans-serif"],
        ilaSans: ["var(--font-ila-sans)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
