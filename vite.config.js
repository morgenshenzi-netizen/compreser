import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  preview: { port: 4173 },
  // the AVIF encoder ships its own .wasm file; let Vite serve it as it is
  optimizeDeps: {
    include: ["upng-js", "gifenc", "mediabunny", "@mediabunny/aac-encoder", "react", "react-dom", "react-router-dom"],
    exclude: ["@jsquash/avif", "@jsquash/webp", "@ffmpeg/ffmpeg", "@ffmpeg/util"],
  },
  worker: { format: "es" },
});
