import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative paths support GitHub Pages project sites and custom domains.
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: { assetsInlineLimit: 0 },
});
