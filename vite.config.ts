import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  // This ensures all scripts and styles load from /wikisandboxreact/
  base: '/wikisandboxreact/', 
  plugins: [react()],
});
