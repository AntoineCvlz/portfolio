// @ts-check
import { defineConfig, devices } from '@playwright/test';

const PORT = 3200;

/**
 * Tests de bout en bout : accessibilité (axe-core, WCAG 2.2 AA), clavier,
 * responsive, langues et SEO, sur le dossier site/.
 * En local : Microsoft Edge déjà installé (aucun navigateur à télécharger).
 * En CI (GitHub Actions) : Chromium, le même moteur, installé par Playwright.
 */
const channel = process.env.CI ? undefined : 'msedge';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel,
    // Les animations d'apparition sont coupées pour auditer l'état final de la page.
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Edge'], channel } },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel } },
  ],
  webServer: {
    command: `node tests/serve.js ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 10_000,
  },
});
