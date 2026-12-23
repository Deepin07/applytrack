import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // A fixed port matters here: localStorage belongs to one address *and port*,
  // so a changing port would make saved applications seem to disappear.
  server: { port: 5175, strictPort: true },
});
