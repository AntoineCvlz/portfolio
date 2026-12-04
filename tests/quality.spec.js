// @ts-check
import { expect, test } from '@playwright/test';

import { PAGES, TRANSLATIONS } from './pages.js';

/* ------------------------------------------------------------------ */
/* Structure, SEO et responsive, page par page                         */
/* ------------------------------------------------------------------ */

for (const { path, lang } of PAGES) {
  test(`structure et SEO — ${path}`, async ({ page }) => {
    // Aucune erreur dans la console (dont les blocages de la politique de sécurité du contenu).
    /** @type {string[]} */
    const errors = [];
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    page.on('pageerror', (error) => errors.push(error.message));

    const response = await page.goto(path, { waitUntil: 'networkidle' });
    expect(response?.status()).toBe(200);
    expect(response?.headers()['content-security-policy']).toBeTruthy();

    // Langue, titre, description, canonical et traduction déclarés.
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    expect((await page.title()).length).toBeGreaterThan(10);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description?.length ?? 0).toBeGreaterThan(50);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="alternate"][hreflang="fr"]')).toHaveCount(1);
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);

    // Un seul titre principal et des repères de navigation.
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('header nav')).toHaveCount(1);
    await expect(page.locator('main')).toHaveCount(1);
    await expect(page.locator('footer')).toHaveCount(1);

    // Les liens externes ouverts dans un nouvel onglet sont sécurisés et annoncés.
    for (const link of await page.locator('a[target="_blank"]').all()) {
      await expect(link).toHaveAttribute('rel', /noopener/);
      await expect(link.locator('.sr-only')).toHaveCount(1);
    }

    // Toutes les images ont un texte alternatif (éventuellement vide si décoratives).
    for (const img of await page.locator('img').all()) {
      expect(await img.getAttribute('alt')).not.toBeNull();
    }

    // Données structurées valides (JSON-LD parsable).
    for (const script of await page.locator('script[type="application/ld+json"]').all()) {
      const json = (await script.textContent()) ?? '';
      expect(() => JSON.parse(json)).not.toThrow();
    }

    expect(errors, 'erreurs dans la console').toEqual([]);
  });

  test(`pas de défilement horizontal à 320 px — ${path}`, async ({ page }) => {
    // 320 px : largeur minimale du critère WCAG 1.4.10 (Reflow).
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

/* ------------------------------------------------------------------ */
/* Clavier, focus, thème, langues, mouvement                           */
/* ------------------------------------------------------------------ */

test('le lien d’évitement est le premier élément focusable et mène au contenu', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Navigation clavier testée sur Chromium/Edge');
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.locator('a[href="#contenu"]');
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#contenu$/);
});

test('le focus clavier est toujours visible', async ({ page }) => {
  await page.goto('/');
  // Parcourt les premiers éléments focusables et vérifie qu'un contour est dessiné.
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    const outline = await page.evaluate(() => {
      const el = /** @type {HTMLElement | null} */ (document.activeElement);
      if (!el || el === document.body) return 'none';
      const style = getComputedStyle(el);
      const outlined = style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0;
      return outlined || style.boxShadow !== 'none' ? 'visible' : `invisible: ${el.outerHTML.slice(0, 120)}`;
    });
    expect(outline).toBe('visible');
  }
});

test('le thème clair est affiché par défaut, le bouton bascule et mémorise le choix', async ({ page }) => {
  // Même si le système est en mode sombre, le site s'ouvre en clair.
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: /thème/i });
  await expect(page.locator('html')).not.toHaveClass(/dark/);
  await toggle.click();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
});

for (const [fr, en] of TRANSLATIONS) {
  test(`sélecteur de langue — ${fr} ↔ ${en}`, async ({ page }) => {
    await page.goto(fr);
    await page.locator('a[hreflang="en"]').first().click();
    await expect(page).toHaveURL(new RegExp(`${en}$`));
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.locator('a[hreflang="fr"]').first().click();
    await expect(page).toHaveURL(new RegExp(`${fr === '/' ? '/$' : `${fr}$`}`));
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  });
}

test('les animations sont désactivées si l’utilisateur réduit les animations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const animation = await page.locator('.reveal').first().evaluate((el) => getComputedStyle(el).animationName);
  expect(animation).toBe('none');
});

test('le contenu reste visible sans JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('main')).toContainText('COMLINK');
  await context.close();
});

test('fichiers pour les robots : sitemap, robots.txt, llms.txt, resume.json', async ({ request }) => {
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain('hreflang="en"');
  expect((await request.get('/robots.txt')).ok()).toBeTruthy();
  expect((await request.get('/llms.txt')).ok()).toBeTruthy();
  const resume = await request.get('/resume.json');
  expect(resume.ok()).toBeTruthy();
  expect((await resume.json()).basics.name).toBe('Antoine Cuvilliez');
});
