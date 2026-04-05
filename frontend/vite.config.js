import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: "0.0.0.0",
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) {
            return undefined;
          }

          if (
            id.includes("@react-three/drei") ||
            id.includes("three-stdlib") ||
            id.includes("camera-controls") ||
            id.includes("meshline") ||
            id.includes("troika-three-text") ||
            id.includes("maath")
          ) {
            return "drei-vendor";
          }

          if (id.includes("@react-three/fiber")) {
            return "fiber-vendor";
          }

          if (id.includes("/three/examples/")) {
            return "three-examples";
          }

          if (id.includes("/three/src/") || id.includes("node_modules/three/build")) {
            return "three-core";
          }

          if (id.includes("recharts")) {
            return "charts-vendor";
          }

          if (id.includes("framer-motion")) {
            return "motion-vendor";
          }

          if (id.includes("socket.io-client") || id.includes("@hello-pangea/dnd")) {
            return "interaction-vendor";
          }

          if (id.includes("react-hook-form") || id.includes("@hookform") || id.includes("zod")) {
            return "forms-vendor";
          }

          if (
            id.includes("axios") ||
            id.includes("lucide-react") ||
            id.includes("lenis") ||
            id.includes("react-hot-toast") ||
            id.includes("react-intersection-observer")
          ) {
            return "ui-vendor";
          }

          return "vendor";
        },
      },
    },
  },
});
