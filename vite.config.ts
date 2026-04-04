import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  // This ensures all scripts and styles load from /scienchu_okinawa/
  base: '/scienchu_okinawa/', 
  plugins: [react()],
  define: {
    // This tells Vite: "Whenever you see these variables, use these strings"
    'import.meta.env.VITE_TEAM_NAME': JSON.stringify('Scienchu Okinawa'),
    'import.meta.env.VITE_TEAM_YEAR': JSON.stringify('2026'),
  }
});
