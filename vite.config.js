import { sveltekit } from "@sveltejs/kit/vite";
import adapter from "@sveltejs/adapter-vercel";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
  plugins: [
    sveltekit({
      adapter: adapter(),
      preprocess: [vitePreprocess()],
      compilerOptions: { runes: true },
    }),
  ],
  resolve: {
    alias: {
      "~": path.resolve("./src"),
    },
  },
});
