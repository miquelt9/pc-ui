import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const siteRoot = decodeURIComponent(new URL(".", import.meta.url).pathname).replace(/\/$/, "");
const repoRoot = siteRoot.replace(/\/site$/, "");

export default defineConfig({
  root: siteRoot,
  plugins: [react()],
  resolve: {
    alias: {
      "@miquelt9/pc-ui/pc-ui.css": `${repoRoot}/src/pc-ui.css`,
      "@miquelt9/pc-ui": `${repoRoot}/src/index.ts`,
    },
  },
  server: {
    port: 5173,
    fs: { allow: [repoRoot] },
  },
  preview: {
    port: 4173,
  },
  build: {
    outDir: `${siteRoot}/dist`,
    emptyOutDir: true,
  },
  base: "/",
});
