import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    "process.env": {
      API_URL:
        process.env.NODE_ENV === "production"
          ? `https://social-media-backend-neon-rho.vercel.app`
          : "http://localhost:8001",
    },
  },
});
