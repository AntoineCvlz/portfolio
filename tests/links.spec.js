// @ts-check
import { expect, test } from '@playwright/test';

import { PAGES } from './pages.js';

/**
 * Liens internes : chaque lien du site mène à une page ou un fichier existant,
 * et chaque ancre (#…) à un élément de la page visée.
 */

/** Fichiers prévus mais pas encore ajoutés : signalés sans faire échouer les tests. À vider dès leur ajout. */
const PENDING = ['/cv-antoine-cuvilliez.pdf'];

for (const { path } of PAGES) {
  test(`liens internes — ${path}`, async ({ page, request }) => {
    await page.goto(path);
    const hrefs = await page.locator('a[href]').evaluateAll((links) =>
      links.map((link) => /** @type {HTMLAnchorElement} */ (link).href).filter((href) => href.startsWith(location.origin)),
    );

    for (const href of new Set(hrefs)) {
      const url = new URL(href);
      if (PENDING.includes(url.pathname)) {
        test.info().annotations.push({ type: 'à ajouter', description: url.pathname });
        continue;
      }

      const response = await request.get(url.pathname);
      expect(response.status(), `${href}`).toBe(200);

      if (url.hash) {
        const html = await response.text();
        const id = decodeURIComponent(url.hash.slice(1));
        expect(html, `ancre ${href}`).toContain(`id="${id}"`);
      }
    }
  });
}
