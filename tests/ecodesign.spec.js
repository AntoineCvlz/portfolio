// @ts-check
import fs from 'node:fs';

import { expect, test } from '@playwright/test';

import { ecoIndex } from './ecoindex.js';
import { PAGES } from './pages.js';

/**
 * Écoconception : chaque page doit obtenir la note EcoIndex A et rester sous des budgets
 * de poids et de requêtes. Mesure faite comme l'EcoIndex officiel : écran 1920 × 1080,
 * cache vide, page parcourue jusqu'en bas pour charger les images différées.
 * Le serveur local ne compresse pas : le poids mesuré est plus élevé qu'en production
 * (Vercel compresse en gzip / brotli), ce qui rend le test plus exigeant.
 */
const BUDGET = {
  grade: 'A',
  /** Poids transféré maximal par page, en Ko (non compressé). */
  sizeKb: 200,
  requests: 15,
  dom: 400,
};

test.use({ viewport: { width: 1920, height: 1080 } });

for (const { path } of PAGES) {
  test(`EcoIndex — ${path}`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'Mesure unique, sur écran 1920 × 1080');

    await page.goto(path, { waitUntil: 'networkidle' });
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForLoadState('networkidle');

    const metrics = await page.evaluate(() => {
      const navigation = /** @type {PerformanceNavigationTiming} */ (performance.getEntriesByType('navigation')[0]);
      const resources = /** @type {PerformanceResourceTiming[]} */ (performance.getEntriesByType('resource'));
      const bytes = [navigation, ...resources].reduce((total, entry) => total + (entry.transferSize || entry.encodedBodySize), 0);
      return {
        // Les éléments internes aux SVG ne comptent pas (méthode EcoIndex).
        dom: document.querySelectorAll('*').length - document.querySelectorAll('svg *').length,
        requests: resources.length + 1,
        sizeKb: Math.round((bytes / 1024) * 10) / 10,
      };
    });
    const result = ecoIndex(metrics);

    const summary = `${result.grade} (${result.score}/100) — ${metrics.dom} éléments, ${metrics.requests} requêtes, ${metrics.sizeKb} Ko — ${result.ghg} gCO2e, ${result.water} cl d'eau`;
    testInfo.annotations.push({ type: 'EcoIndex', description: summary });
    // Sur GitHub Actions, le résultat s'affiche dans le résumé du run.
    if (process.env.GITHUB_STEP_SUMMARY) {
      fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `- EcoIndex \`${path}\` : ${summary}\n`);
    }

    expect(result.grade, `EcoIndex ${result.score}/100`).toBe(BUDGET.grade);
    expect(metrics.sizeKb, 'poids transféré (Ko)').toBeLessThanOrEqual(BUDGET.sizeKb);
    expect(metrics.requests, 'nombre de requêtes').toBeLessThanOrEqual(BUDGET.requests);
    expect(metrics.dom, "nombre d'éléments HTML").toBeLessThanOrEqual(BUDGET.dom);
  });
}
