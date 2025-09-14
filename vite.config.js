import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  theme: {
    extend: {
      colors: {
        primary: "#1E40AF",
        secondary: "#4F9CF9",
      },

      // 📌 Spacing scale (affects p-*, m-*, gap-*, w-*, h-*, inset-*, etc.)
      spacing: {
        1: "1rem", // 10px
        2: "2rem", // 20px
        3: "3rem", // 30px
        4: "4rem", // 40px
        5: "5rem", // 50px
        6: "6rem", // 60px
        7: "7rem", // 70px
        8: "8rem", // 80px
        9: "9rem", // 90px
        10: "10rem", // 100px
      },

      // 📌 Font sizes (mapped cleanly to 10px multiples)
      fontSize: {
        xs: "1rem", // 10px
        sm: "1.2rem", // 12px
        base: "1.6rem", // 16px
        lg: "2rem", // 20px
        xl: "2.4rem", // 24px
        "2xl": "3.2rem", // 32px
        "3xl": "4rem", // 40px
        "4xl": "4.8rem", // 48px
        "5xl": "6rem", // 60px
      },

      // 📌 Widths & Heights (in rems)
      width: {
        auto: "auto",
        full: "100%",
        screen: "100vw",
        1: "1rem", // 10px
        2: "2rem", // 20px
        4: "4rem", // 40px
        5: "5.6rem",
        8: "8rem", // 80px
        16: "16rem", // 160px
        32: "32rem", // 320px
      },
      height: {
        auto: "auto",
        full: "100%",
        screen: "100vh",
        1: "1rem",
        // 2: "2rem",
        4: "4rem",
        5: "5.6rem",
        8: "8rem",
        16: "16rem",
        32: "32rem",
      },

      // 📌 Border radius, shadows, etc. (all in rems)
      borderRadius: {
        none: "0",
        sm: "0.4rem", // 4px
        DEFAULT: "0.8rem", // 8px
        lg: "1.6rem", // 16px
        full: "9999px",
      },

      // 📌 Max width (useful for containers)
      maxWidth: {
        none: "none",
        xs: "32rem", // 320px
        sm: "48rem", // 480px
        md: "76.8rem", // 768px
        lg: "102.4rem", // 1024px
        xl: "128rem", // 1280px
      },
    },
  },

  plugins: [react(), tailwindcss()],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
});

import tailwindcss from "@tailwindcss/vite";
