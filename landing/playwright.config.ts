import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  timeout: 120_000,
  workers: 1,
  // CI runs each project on its own runner; examples.spec.ts is about half of
  // the suite's time. Locally every project still runs in one worker. Each
  // group runs in the family's three engines: projects are <group>-<browser>.
  projects: (['chromium', 'firefox', 'webkit'] as const).flatMap(browserName => [
    { name: `examples-${browserName}`, testMatch: 'examples.spec.ts', use: { browserName } },
    { name: `site-${browserName}`, testIgnore: 'examples.spec.ts', use: { browserName } },
  ]),
  use: { baseURL: 'http://127.0.0.1:4324/ticker/' },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4324 --ignore-lock',
    url: 'http://127.0.0.1:4324/ticker/',
    reuseExistingServer: !process.env.CI,
  },
})
