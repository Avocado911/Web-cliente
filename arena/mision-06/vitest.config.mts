import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // el mismo alias @/ que tsconfig.json
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    // por defecto node (logica y API); los de componentes piden jsdom en su cabecera
    environment: "node",
    setupFiles: ["./vitest.setup.ts"],
  },
});
