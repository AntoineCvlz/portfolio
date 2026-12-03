import { defineConfig, devices } from '@playwright/test';

const PORT = 3200;

/**
 * Tests de bout en bout : accessibilité (axe-core, WCAG 2.2 AA), clavier,
 * responsive, langues et SEO, sur le build de production.
 * Utilise Microsoft Edge déjà installé (aucun navigateur à télécharger).
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel: 'msedge',
    // Les animations d'apparition sont coupées pour auditer l'état final de la page.
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Edge'], channel: 'msedge' } },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: 'msedge' } },
  ],
  webServer: {
    command: `npx next build && npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 300_000,
  },
});
