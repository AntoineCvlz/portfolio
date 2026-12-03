// @ts-check
import fs from 'node:fs';
import path from 'node:path';

/**
 * Rapport EcoIndex (reporter Playwright, sans dépendance) : rassemble les mesures
 * des tests d'écoconception et produit
 * - playwright-report/ecoindex.html : tableau visuel, notes aux couleurs officielles ;
 * - sur GitHub Actions, le même tableau dans le résumé du run.
 */

/** Couleurs officielles des notes EcoIndex. */
const COLORS = { A: '#349a47', B: '#51b84b', C: '#cadb2a', D: '#f6eb15', E: '#fecd06', F: '#f99839', G: '#ed2124' };

/**
 * @typedef {{ path: string, dom: number, requests: number, sizeKb: number,
 *   score: number, grade: keyof typeof COLORS, ghg: number, water: number }} Measure
 */

const escape = (/** @type {string} */ text) => text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

/** @implements {import('@playwright/test/reporter').Reporter} */
export default class EcoIndexReporter {
  /** Dernière mesure de chaque page (une nouvelle tentative remplace la précédente). @type {Map<string, Measure>} */
  measures = new Map();

  /**
   * @param {import('@playwright/test/reporter').TestCase} test
   * @param {import('@playwright/test/reporter').TestResult} result
   */
  onTestEnd(test, result) {
    const annotations = result.annotations?.length ? result.annotations : test.annotations;
    for (const annotation of annotations) {
      if (annotation.type !== 'ecoindex' || !annotation.description) continue;
      const measure = JSON.parse(annotation.description);
      this.measures.set(measure.path, measure);
    }
  }

  onEnd() {
    if (this.measures.size === 0) return;
    const measures = [...this.measures.values()].sort((a, b) => a.path.localeCompare(b.path));
    const average = Math.round(measures.reduce((sum, m) => sum + m.score, 0) / measures.length);
    const date = new Date().toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Paris' });

    fs.mkdirSync('playwright-report', { recursive: true });
    fs.writeFileSync(path.join('playwright-report', 'ecoindex.html'), this.html(measures, average, date));

    if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, this.markdown(measures, average));
    console.log(`\nEcoIndex : ${measures.length} pages, moyenne ${average}/100 — rapport : playwright-report/ecoindex.html`);
  }

  /** Tableau Markdown pour le résumé GitHub Actions. */
  markdown(/** @type {Measure[]} */ measures, /** @type {number} */ average) {
    const badge = (/** @type {Measure} */ m) =>
      `![${m.grade}](https://img.shields.io/badge/${m.grade}-${m.score}%2F100-${COLORS[m.grade].slice(1)})`;
    return [
      `## EcoIndex — moyenne ${average}/100`,
      '',
      '| Page | Note | Éléments | Requêtes | Poids | CO₂ / visite | Eau / visite |',
      '| --- | --- | ---: | ---: | ---: | ---: | ---: |',
      ...measures.map(
        (m) => `| \`${m.path}\` | ${badge(m)} | ${m.dom} | ${m.requests} | ${m.sizeKb} Ko | ${m.ghg} g | ${m.water} cl |`,
      ),
      '',
      '_Mesure EcoIndex (écran 1920 × 1080, cache vide), fichiers non compressés._',
      '',
    ].join('\n');
  }

  /** Page HTML autonome, lisible en clair comme en sombre. */
  html(/** @type {Measure[]} */ measures, /** @type {number} */ average, /** @type {string} */ date) {
    const rows = measures
      .map(
        (m) => `<tr>
  <td><code>${escape(m.path)}</code></td>
  <td><span class="grade" style="--grade:${COLORS[m.grade]}">${m.grade}</span> ${m.score}/100</td>
  <td><span class="bar"><span style="width:${m.score}%;background:${COLORS[m.grade]}"></span></span></td>
  <td>${m.dom}</td><td>${m.requests}</td><td>${m.sizeKb} Ko</td><td>${m.ghg} g</td><td>${m.water} cl</td>
</tr>`,
      )
      .join('\n');
    return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Rapport EcoIndex — portfolio</title>
<style>
  :root { color-scheme: light dark; font-family: system-ui, sans-serif; }
  body { max-width: 72rem; margin: 2rem auto; padding: 0 1rem; line-height: 1.5; }
  h1 { margin-bottom: 0.25rem; }
  p { color: GrayText; margin-top: 0; }
  table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
  th, td { padding: 0.5rem 0.75rem; border-bottom: 1px solid color-mix(in srgb, currentColor 15%, transparent); text-align: left; }
  td:nth-child(n + 4) { text-align: right; }
  .grade { display: inline-grid; place-items: center; width: 1.75rem; height: 1.75rem; margin-right: 0.25rem;
    border-radius: 0.375rem; background: var(--grade); color: #111; font-weight: 700; }
  .bar { display: block; width: 8rem; height: 0.5rem; border-radius: 1rem; background: color-mix(in srgb, currentColor 12%, transparent); }
  .bar span { display: block; height: 100%; border-radius: 1rem; }
</style>
</head>
<body>
<h1>Rapport EcoIndex</h1>
<p>${measures.length} pages · note moyenne ${average}/100 · ${escape(date)} · écran 1920 × 1080, cache vide, fichiers non compressés.</p>
<p><a href="index.html">Rapport complet des tests (Playwright)</a> · <a href="https://antoine-cuvilliez.fr/a-propos-du-site">À propos du site</a></p>
<table>
<thead><tr><th>Page</th><th>Note</th><th>Score</th><th>Éléments</th><th>Requêtes</th><th>Poids</th><th>CO₂ / visite</th><th>Eau / visite</th></tr></thead>
<tbody>
${rows}
</tbody>
</table>
</body>
</html>
`;
  }
}
