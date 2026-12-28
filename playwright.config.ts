import { defineConfig } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3100);

/** Memakai Google Chrome yang sudah terpasang. Jalankan `npm run build` lebih dulu. */
export default defineConfig({
  testDir: "tests",
  outputDir: "test-results",
  fullyParallel: true,
  workers: 4,
  timeout: 60_000,
  reporter: [["list"]],
  use: { baseURL: process.env.BASE_URL ?? `http://localhost:${PORT}`, channel: "chrome", locale: "id-ID", timezoneId: "Asia/Jakarta" },
  projects: [
    { name: "ponsel-390", use: { viewport: { width: 390, height: 844 }, hasTouch: true } },
    { name: "laptop-1440", use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: `npm run start -- -p ${PORT}`, port: PORT, reuseExistingServer: true, env: { AI_PROVIDER: "", AI_API_KEY: "" } },
});
