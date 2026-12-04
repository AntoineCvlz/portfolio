# Portfolio — Antoine Cuvilliez

[![Tests](https://github.com/AntoineCvlz/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/AntoineCvlz/portfolio/actions/workflows/ci.yml)

Site personnel de développeur web, en français et en anglais : [antoine-cuvilliez.fr](https://antoine-cuvilliez.fr).

Site statique classique en **HTML, CSS et JavaScript**, sans framework ni étape de build : le dossier `site/` est publié tel quel.

## Structure

```
site/                        le site publié
├── index.html               accueil (FR)
├── projets/ parcours/ a-propos/
├── en/                      version anglaise (projects/, background/, about/)
├── assets/
│   ├── css/style.css        feuille de styles unique
│   ├── js/theme.js          thème clair / sombre (seul script)
│   ├── fonts/               police Inter (sous-ensemble latin)
│   ├── icons/tech.svg       logos des technologies (sprite SVG)
│   └── images/              logos/, projets/ (captures), partage/ (Open Graph)
├── 404.html  favicon.svg
└── robots.txt  sitemap.xml  llms.txt  resume.json
tests/                       tests Playwright + axe et serveur local
```

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm install` | installer les outils de test (Playwright, axe-core) |
| `npm start` | prévisualiser le site sur http://localhost:3001 |
| `npm run test:e2e` | tester toutes les pages : accessibilité WCAG 2.2 AA, clavier, affichage à 320 px, SEO, langues, liens internes, console sans erreur, écoconception |

Node.js 22 ou plus. En local, les tests utilisent Microsoft Edge déjà installé.

## Intégration continue

À chaque push et pull request sur `main`, GitHub Actions (`.github/workflows/ci.yml`) lance tous les tests sur Chromium, dont l'**EcoIndex** de chaque page (note A exigée, au plus 200 Ko, 15 requêtes et 400 éléments HTML) ; le tableau des notes s'affiche dans le résumé du run.

Dependabot (`.github/dependabot.yml`) propose chaque mois les mises à jour des actions et des outils de test.

Un fichier prévu mais pas encore ajouté (ex. le CV en PDF) se déclare dans `PENDING` (`tests/links.spec.js`) : il est signalé sans faire échouer les tests. À retirer dès l'ajout du fichier.

## Rapports

Chaque run produit deux rapports, téléchargeables depuis la page du run (artefact « rapports ») et générés en local dans `playwright-report/` après `npm run test:e2e` :

- `index.html` : rapport Playwright, détail de chaque test (`npm run test:e2e:report` pour l'ouvrir en local) ;
- `ecoindex.html` : note EcoIndex de chaque page, avec poids, requêtes, éléments, CO₂ et eau par visite.

## Modifier le contenu

Le contenu est écrit directement dans les pages HTML, en français (`site/`) et en anglais (`site/en/`).

- **Une information présente sur plusieurs pages** (compétences, projets mis en avant, expériences de l'accueil) se met à jour partout, dans les deux langues.
- **Ajouter un projet** : dupliquer un dossier de `site/projets/` et de `site/en/projects/`, l'ajouter aux listes de projets (accueil et page Projets), puis à `sitemap.xml`, `llms.txt` et `resume.json`.
- **Images** : en WebP, au plus deux fois leur taille d'affichage.
- **Pages « À propos du site » et « Mentions légales »** (`site/a-propos-du-site/`, `site/mentions-legales/` et leurs versions anglaises) : mettre à jour le tableau EcoIndex et la date après une modification importante, et l'hébergeur s'il change.

## Déploiement

Vercel publie le dossier `site/` (voir `vercel.json`) : aucune installation ni build.

`vercel.json` définit aussi les en-têtes de sécurité (politique de sécurité du contenu, HSTS…) et le cache de la police et des images. Le serveur local (`tests/serve.js`) applique les mêmes en-têtes de sécurité, pour que les tests les vérifient : un script ou un style externe ajouté au site doit y être autorisé.
