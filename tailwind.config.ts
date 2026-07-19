import type { Config } from "tailwindcss";

/**
 * Foundation Chiropractic & Wellness — Design Tokens
 * Brand: "Slower, Smarter, Stronger"
 * Palette derived directly from the FCW logo: charcoal "FCW" letters, a slate-blue
 * beaded spine, and green new-growth leaves — on clean, cool white.
 *   navy   -> slate-blue  (the spine; primary/structural + dark sections + text)
 *   copper -> kelly-green (the leaves; accent, CTAs, highlights)
 *   stone  -> cool neutrals (clinical off-whites, not warm cream)
 * Token KEY names are kept so existing components inherit the new palette unchanged.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1240px" },
    },
    extend: {
      colors: {
        // Slate-blue — the logo's beaded spine. Primary/structural color; also
        // drives dark sections, headings & body text. (Keeps the `navy` key.)
        navy: {
          50: "#EEF3F6",
          100: "#D9E3E9",
          200: "#B7C8D3",
          300: "#8BA7B6",
          400: "#5E8499", // slate-blue for icons/decoration on light
          500: "#487890", // exact brand slate-blue (the spine)
          600: "#3B6478", // slate text on light (AA)
          700: "#2E4E60", // body / strong text (AA)
          800: "#26404F", // dark surface
          900: "#1B2E3A", // deepest slate — dark sections, headings
          950: "#12212B",
        },
        // Cool neutrals — clinical off-whites & grays (fresh, not warm cream).
        stone: {
          50: "#FBFCFD",
          100: "#F3F6F8", // mist — alternating section surface
          200: "#E9EEF2", // light cards / rails
          300: "#D7DFE5", // hairlines / borders
          400: "#B4C0C9",
          500: "#8B9AA6",
          600: "#6A7A87",
          700: "#4F5E6A",
          800: "#39454F",
          900: "#232B32",
        },
        // Kelly-green — the logo's new-growth leaves. Signature accent & CTAs.
        // (Keeps the `copper` key as the accent slot.)
        copper: {
          50: "#E7F6EE",
          100: "#C6EAD5",
          200: "#93D8AF",
          300: "#57C084",
          400: "#1DA85B", // bright leaf — fills, icons on dark, glows
          500: "#0B9444", // exact brand green — highlights, bars, accents
          600: "#0A7D3A", // CTA buttons (white text, AA)
          700: "#086A31", // accent text on light (AA), button hover
          800: "#075626",
          900: "#06431E",
        },
        // Honey — warm gold for star ratings & small warm highlights.
        honey: {
          400: "#F2BC52",
          500: "#E6A52E",
          600: "#C9871B",
        },
        // Semantic aliases
        ink: "#232B32",
        cream: "#F3F6F8",
      },
      fontFamily: {
        display: ["var(--font-montserrat)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-nunito)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Fluid display scale (clamp) for confident, editorial headings.
        "display-2xl": ["clamp(3rem, 7vw, 6rem)", { lineHeight: "0.98", letterSpacing: "-0.025em" }],
        "display-xl": ["clamp(2.5rem, 5.5vw, 4.5rem)", { lineHeight: "1.0", letterSpacing: "-0.022em" }],
        "display-lg": ["clamp(2rem, 4vw, 3.25rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.65rem, 3vw, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.018em" }],
        "display-sm": ["clamp(1.35rem, 2.2vw, 1.85rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
      },
      letterSpacing: {
        label: "0.18em",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
        "4xl": "2.25rem",
      },
      boxShadow: {
        // Soft, cool slate-tinted shadows for a clean, clinical feel.
        soft: "0 1px 2px rgba(27, 46, 58, 0.05), 0 10px 28px -14px rgba(27, 46, 58, 0.16)",
        card: "0 2px 6px rgba(27, 46, 58, 0.06), 0 20px 44px -24px rgba(27, 46, 58, 0.20)",
        lift: "0 10px 20px rgba(27, 46, 58, 0.09), 0 34px 66px -28px rgba(27, 46, 58, 0.26)",
        glow: "0 12px 32px -10px rgba(11, 148, 68, 0.42)",
      },
      maxWidth: {
        prose: "68ch",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "marquee": "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
