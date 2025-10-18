import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Custom TaksilaSys colors
        "royal-indigo": {
          DEFAULT: "#2E2A5A",
          50: "#F4F3F8",
          100: "#E9E7F1",
          200: "#D3CFE3",
          300: "#BDB7D5",
          400: "#A79FC7",
          500: "#9187B9",
          600: "#7B6FAB",
          700: "#65579D",
          800: "#4F3F8F",
          900: "#2E2A5A",
        },
        "ashoka-blue": {
          DEFAULT: "#0B5FA5",
          50: "#E6F2FF",
          100: "#CCE5FF",
          200: "#99CBFF",
          300: "#66B1FF",
          400: "#3397FF",
          500: "#007DFF",
          600: "#0B5FA5",
          700: "#094B84",
          800: "#073763",
          900: "#052342",
        },
        sandstone: {
          DEFAULT: "#D7C6A3",
          50: "#F9F7F2",
          100: "#F3EFE5",
          200: "#E7DFCB",
          300: "#DBCFB1",
          400: "#CFB797",
          500: "#D7C6A3",
          600: "#C4A882",
          700: "#B18A61",
          800: "#9E6C40",
          900: "#8B4E1F",
        },
        "leaf-gold": {
          DEFAULT: "#C79A2B",
          50: "#FDF8E8",
          100: "#FBF1D1",
          200: "#F7E3A3",
          300: "#F3D575",
          400: "#EFC747",
          500: "#EBB919",
          600: "#C79A2B",
          700: "#A37B22",
          800: "#7F5C19",
          900: "#5B3D10",
        },
        ivory: {
          DEFAULT: "#FAF7F1",
          50: "#FFFFFF",
          100: "#FAF7F1",
          200: "#F5F0E3",
          300: "#F0E9D5",
          400: "#EBE2C7",
          500: "#E6DBB9",
          600: "#E1D4AB",
          700: "#DCCD9D",
          800: "#D7C68F",
          900: "#D2BF81",
        },
        charcoal: {
          DEFAULT: "#1E1E1E",
          50: "#F5F5F5",
          100: "#EBEBEB",
          200: "#D7D7D7",
          300: "#C3C3C3",
          400: "#AFAFAF",
          500: "#9B9B9B",
          600: "#878787",
          700: "#737373",
          800: "#5F5F5F",
          900: "#1E1E1E",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
        "slide-in": "slide-in 0.3s ease-out",
      },
      fontFamily: {
        "plus-jakarta": ["var(--font-plus-jakarta)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
