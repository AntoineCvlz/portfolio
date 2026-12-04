// @ts-check
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

import { PAGES } from './pages.js';

/** Règles WCAG 2.0 → 2.2, niveaux A et AA, plus les bonnes pratiques axe. */
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa', 'best-practice'];

/** @param {import('@playwright/test').Page} page */
async function audit(page) {
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  // Détail lisible en cas d'échec : règle, gravité, éléments concernés.
  const summary = results.violations.map((v) => ({
    rule: v.id,
    impact: v.impact,
    help: v.help,
    targets: v.nodes.map((n) => n.target.join(' ')).slice(0, 5),
  }));
  expect(summary, JSON.stringify(summary, null, 2)).toEqual([]);
}

for (const { path } of PAGES) {
  for (const scheme of /** @type {const} */ (['light', 'dark'])) {
    test(`axe WCAG 2.2 AA — ${path} (${scheme})`, async ({ page }) => {
      // Thème sombre : choix mémorisé du visiteur (le site s'affiche en clair par défaut).
      if (scheme === 'dark') await page.addInitScript(() => localStorage.setItem('theme', 'dark'));
      await page.goto(path);
      await expect(page.locator('html')).toHaveClass(scheme === 'dark' ? /dark/ : /^(?!.*dark)/);
      await audit(page);
    });
  }
}

test('axe — page 404 globale', async ({ page }) => {
  const response = await page.goto('/cette-page-n-existe-pas');
  expect(response?.status()).toBe(404);
  await audit(page);
});
