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
  // Rapports : console, HTML Playwright (playwright-report/) et EcoIndex (playwright-report/ecoindex.html).
  reporter: [[process.env.CI ? 'github' : 'list'], ['html', { open: 'never' }], ['./tests/ecoindex-reporter.js']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel,
    // Les animations d'apparition sont coupées pour auditer l'état final de la page.
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Edge'], channel } },
    // L'EcoIndex se mesure une seule fois, sur écran d'ordinateur (méthode officielle).
    { name: 'mobile', use: { ...devices['Pixel 7'], channel }, testIgnore: /ecodesign\.spec\.js$/ },
  ],
  webServer: {
    command: `node tests/serve.js ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 10_000,
  },
});
