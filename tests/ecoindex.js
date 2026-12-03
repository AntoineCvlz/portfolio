// @ts-check

/**
 * Calcul de l'EcoIndex (https://www.ecoindex.fr), méthode du collectif
 * Conception Numérique Responsable : note de A à G selon la complexité de la page
 * (éléments HTML), le nombre de requêtes et le poids transféré.
 * Quantiles et formule repris de l'implémentation de référence (ecoindex_python).
 */

const QUANTILES = {
  dom: [0, 47, 75, 159, 233, 298, 358, 417, 476, 537, 603, 674, 753, 843, 949, 1076, 1237, 1459, 1801, 2479, 594601],
  requests: [0, 2, 15, 25, 34, 42, 49, 56, 63, 70, 78, 86, 95, 105, 117, 130, 147, 170, 205, 281, 3920],
  sizeKb: [
    0, 1.37, 144.7, 319.53, 479.46, 631.97, 783.38, 937.91, 1098.62, 1265.47, 1448.32, 1648.27, 1876.08, 2142.06,
    2465.37, 2866.31, 3401.59, 4155.73, 5400.08, 8037.54, 223212.26,
  ],
};

/** Note la plus haute dont le seuil est dépassé. */
const GRADES = /** @type {const} */ ([
  ['A', 80],
  ['B', 70],
  ['C', 55],
  ['D', 40],
  ['E', 25],
  ['F', 10],
  ['G', 0],
]);

/** Position d'une valeur dans la table des quantiles (interpolation linéaire). */
function quantile(/** @type {number[]} */ quantiles, /** @type {number} */ value) {
  for (let i = 1; i < quantiles.length; i++) {
    if (value < quantiles[i]) return i - 1 + (value - quantiles[i - 1]) / (quantiles[i] - quantiles[i - 1]);
  }
  return quantiles.length - 1;
}

/**
 * @param {{ dom: number, requests: number, sizeKb: number }} metrics
 * @returns {{ score: number, grade: string, ghg: number, water: number }}
 *   score sur 100, note, émissions (gCO2e) et eau (cl) estimées par visite
 */
export function ecoIndex({ dom, requests, sizeKb }) {
  const score =
    100 -
    (5 * (3 * quantile(QUANTILES.dom, dom) + 2 * quantile(QUANTILES.requests, requests) + quantile(QUANTILES.sizeKb, sizeKb))) /
      6;
  const grade = GRADES.find(([, limit]) => score > limit)?.[0] ?? 'G';
  return {
    score: Math.round(score),
    grade,
    ghg: Math.round((2 + (2 * (50 - score)) / 100) * 100) / 100,
    water: Math.round((3 + (3 * (50 - score)) / 100) * 100) / 100,
  };
}
