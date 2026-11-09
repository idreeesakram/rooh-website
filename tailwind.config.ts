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
        stone: {
          warm: "#EAE7DF",
        },
        chalk: {
          DEFAULT: "#F7F6F2",
        },
        ink: {
          DEFAULT: "#171918",
          muted: "#353835",
        },
        charcoal: {
          DEFAULT: "#62645F",
          light: "#82857E",
        },
        olive: {
          muted: "#737A62",
          deep: "#4D533F",
          light: "#989E88",
        },
        bronze: {
          antique: "#A18C68",
          deep: "#7D6B4E",
          light: "#C5B393",
        },
        slate: {
          cool: "#65798A",
          deep: "#43525E",
          light: "#8CA0B2",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        editorial: ["var(--font-instrument)", "var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        brand: ["var(--font-montserrat)", "var(--font-dm-sans)", "-apple-system", "sans-serif"],
      },
      letterSpacing: {
        widest: ".15em",
        tightest: "-.03em",
      },
      maxWidth: {
        "8xl": "88rem",
      },
    },
  },
  plugins: [],
};

export default config;
