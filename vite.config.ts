import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // "./" makes the build work under any GitHub Pages repo path (user.github.io/<repo>/)
  base: "./",
  server: {
    port: 5173,
  },
});
