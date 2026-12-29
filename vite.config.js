import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// BASE lets the same build target a GitHub Pages project path (/<repo>/) or a root domain.
// `npm run build` uses "/" by default; `BASE=/fama-portfolio/ npm run build` targets Pages.
export default defineConfig({
  base: process.env.BASE || "/",
  plugins: [react(), tailwindcss()],
  build: { outDir: "dist", assetsInlineLimit: 2048 },
});
