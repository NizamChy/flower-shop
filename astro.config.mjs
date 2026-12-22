// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Deployed to GitHub Pages as a project site: https://nizamchy.github.io/flower-shop/
export default defineConfig({
  site: "https://nizamchy.github.io",
  base: "/flower-shop",
  trailingSlash: "ignore",
  build: {
    inlineStylesheets: "auto",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
