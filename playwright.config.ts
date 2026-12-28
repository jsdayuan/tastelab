import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:5185/";
export default defineConfig({
  testDir: "tests",
  workers: 2,
  use: { baseURL, viewport: { width: 1440, height: 960 }, locale: "en-US" },
  webServer: {
    command: "pnpm exec vite preview --host 127.0.0.1 --port 5185 --strictPort",
    url: baseURL,
  },
});
