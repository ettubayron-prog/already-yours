import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  // The same "@/..." paths as tsconfig.json, so tests can render components.
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
