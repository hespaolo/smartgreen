import { defineConfig, devices } from "@playwright/test";

/* End to end tests against the real static export in out/, served the way
   Render serves it (scripts/serve-out.mjs). Run by the pre-commit hook after
   `next build`; see tests/README.md. One desktop and one phone viewport,
   because the header, the menu and the 3D page all change between the two. */
const PORT = Number(process.env.TEST_PORT ?? 4173);

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  /* The 3D page is heavy: more workers only make every test slower. */
  workers: 4,
  forbidOnly: true,
  retries: 0,
  reporter: [["list"]],
  timeout: 45_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
    /* On a Mac, headless Chromium can use the real GPU through Metal;
       otherwise it falls back to SwiftShader, which draws the 3D page on the
       CPU slowly enough to time out. */
    launchOptions: process.platform === "darwin" ? { args: ["--use-angle=metal"] } : {},
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `PORT=${PORT} node scripts/serve-out.mjs`,
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: false,
    timeout: 30_000,
  },
});
