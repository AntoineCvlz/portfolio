# CLAUDE.md — Portfolio personnel de développeur

## 1. Présentation du projet

Développer un portfolio personnel professionnel destiné à présenter mon profil de développeur, mes compétences techniques, mes expériences professionnelles, mes formations et mes projets.

Le site doit s'inspirer de l'esthétique et de l'approche du template AstroZen :

https://vercel.com/templates/astro/astrozen

L'objectif est de créer un portfolio minimaliste, élégant, moderne, accessible et responsive.

Le portfolio doit être une véritable vitrine professionnelle permettant aux recruteurs, entreprises et clients potentiels de comprendre rapidement :
- Qui je suis.
- Ce que je sais faire.
- Les technologies que je maîtrise.
- Les projets que j'ai réalisés.
- Mon parcours professionnel.
- La valeur que je peux apporter.

Ne pas reproduire aveuglément un template. S'inspirer de sa philosophie visuelle pour construire une identité personnelle.

## 2. Direction artistique

### Référence principale

AstroZen : https://vercel.com/templates/astro/astrozen

### Style recherché

- Minimaliste.
- Élégant.
- Sobre.
- Moderne.
- Professionnel.
- Éditorial.
- Épuré.

Le design doit privilégier la qualité de la typographie, les espacements, la hiérarchie visuelle et la lisibilité.

### Principes graphiques

- Layout simple et bien structuré.
- Contenu centré avec une largeur de lecture maîtrisée.
- Typographie moderne et élégante.
- Palette de couleurs limitée.
- Contrastes subtils mais accessibles.
- Bordures discrètes.
- Espaces généreux.
- Animations légères et naturelles.
- Icônes minimalistes.
- Transitions fluides.

Éviter :
- Les interfaces surchargées.
- Les dégradés omniprésents.
- Les effets néon.
- Les animations excessives.
- Les éléments 3D inutiles.
- Les grandes quantités de cartes.
- Les composants décoratifs sans utilité.

Prévoir un thème clair et un thème sombre si cela reste cohérent avec le design.

## 3. Stack technique

### Technologies

Site statique classique, sans framework ni étape de build, publié tel quel depuis le dossier `site/` :

- HTML : une page = un fichier `index.html` dans son dossier (ex. `site/projets/lest/index.html`).
- CSS : une seule feuille, `site/assets/css/style.css`, en classes sémantiques (`.timeline`, `.btn`…) et variables CSS pour le thème.
- JavaScript : uniquement `site/assets/js/theme.js` (thème clair par défaut, sombre au choix du visiteur, mémorisé). Aucun autre script.
- Icônes : SVG en ligne (tracés Lucide) et sprite des technos `site/assets/icons/tech.svg` (Simple Icons).
- Images : `site/assets/images/` (`logos/` des entreprises et écoles, `projets/` pour les captures, `partage/` pour les images Open Graph 1200 × 630).
- Animations : en CSS uniquement.
- Vercel : hébergement statique (`vercel.json` : dossier `site/`, aucune installation ni build).
- Tests : Playwright + axe-core (`package.json`, seules dépendances du projet, jamais publiées).

### Principes techniques

Garder un code classique, lisible et propre : HTML sémantique indenté, CSS organisé par sections.

N'ajouter du JavaScript que lorsqu'une interaction l'exige réellement ; le contenu doit rester visible sans JavaScript.

Ne pas réintroduire de framework, de préprocesseur ni d'outil de build.

## 4. Architecture du site

Le portfolio doit être organisé autour des pages et sections suivantes.

### Accueil

- Présentation personnelle.
- Nom et titre professionnel.
- Description courte et impactante.
- Spécialités techniques.
- Liens vers les réseaux professionnels.
- Accès rapide aux projets.
- Accès au CV.
- Moyen de contact.

### À propos

- Présentation personnelle.
- Parcours.
- Vision du développement.
- Valeurs professionnelles.
- Objectifs.

### Expériences

Présenter les expériences sous forme de timeline ou de liste chronologique.

Pour chaque expérience :
- Entreprise.
- Poste.
- Dates.
- Missions.
- Responsabilités.
- Technologies utilisées.
- Résultats concrets.

### Compétences

Organiser les compétences en catégories :
- Frontend.
- Backend.
- Bases de données.
- DevOps et infrastructure.
- Outils.
- Méthodologies.

Ne jamais présenter une technologie comme maîtrisée sans confirmation.

### Projets

Chaque projet doit pouvoir être présenté avec :
- Nom.
- Description.
- Contexte.
- Problématique.
- Solution développée.
- Fonctionnalités.
- Technologies.
- Contributions personnelles.
- Captures d'écran.
- Lien de démonstration.
- Dépôt GitHub.

Prévoir une page de détail pour les projets qui le nécessitent.

### Formation

- Diplômes.
- Établissements.
- Dates.
- Certifications.
- Formations complémentaires.

### Contact

- Adresse e-mail.
- LinkedIn.
- GitHub.
- Autres réseaux pertinents.
- Formulaire de contact si nécessaire.

## 5. Organisation du contenu

Le contenu est écrit directement dans les pages HTML ; la présentation reste séparée dans `site/assets/css/style.css`.

Pour garder le site cohérent :
- Réutiliser les blocs HTML existants (entrée de timeline, carte de projet, section) plutôt que d'en inventer de nouveaux.
- Une information présente sur plusieurs pages (en-tête, pied de page, compétences, projets mis en avant, expériences de l'accueil) doit être mise à jour partout, dans les deux langues.
- Penser aux fichiers pour les robots : `sitemap.xml`, `llms.txt`, `resume.json` et les données structurées (JSON-LD) des pages.

Ajouter un projet : dupliquer un dossier de `site/projets/` et de `site/en/projects/`, puis l'ajouter aux listes de projets, au sitemap, à `llms.txt` et à `resume.json`.

Ne jamais inventer d'informations personnelles.

Utiliser des placeholders clairement identifiés lorsque des données manquent.

### Langues (français / anglais)

- Le français est servi à la racine (`site/`), l'anglais sous `site/en/`, avec des URL traduites (`/projets` ↔ `/en/projects`, `/parcours` ↔ `/en/background`, `/a-propos` ↔ `/en/about`).
- Chaque page déclare sa traduction (`hreflang`) ; le lien FR / EN de l'en-tête mène à la page équivalente.
- Les intitulés officiels sans traduction officielle (titres RNCP, diplômes) restent en français, avec `lang="fr"` sur la version anglaise.
- Toute nouvelle information doit être ajoutée dans les deux langues.

## 6. SEO

Le référencement doit être intégré dès le début.

Prévoir :
- Des titres de pages pertinents.
- Des descriptions SEO.
- Des métadonnées Open Graph.
- Des URLs propres.
- Une structure HTML sémantique.
- Un sitemap.
- Un robots.txt.
- Des données structurées pertinentes.
- Des images optimisées.
- Une bonne indexabilité.

## 7. Performance

Privilégier :
- Des pages HTML statiques, servies telles quelles.
- Le minimum de JavaScript côté client.
- Les images optimisées.
- Le chargement différé des ressources pertinentes.
- Une seule police (Inter variable, auto-hébergée dans `site/assets/fonts/`, sous-ensemble latin préchargé).
- Les animations légères.
- Une bonne stabilité visuelle.

Éviter les dépendances inutiles.

### Écoconception

- Garder uniquement les dépendances nécessaires (un petit script ou quelques lignes de code plutôt qu'un paquet).
- Images pré-optimisées (WebP, au plus 2× la taille d'affichage).
- Pas de traceurs, de vidéos ni de services tiers sans réelle utilité.
- Mesurer le poids des pages après chaque ajout significatif.
- Chaque page doit garder la note EcoIndex A (test `tests/ecodesign.spec.js`, lancé en CI) : au plus 200 Ko, 15 requêtes et 400 éléments HTML.
- Les résultats publiés sur « À propos du site » (tableau EcoIndex, date de mesure) se mettent à jour après une modification importante ; les mentions légales si l'hébergeur change.

## 8. Accessibilité

Respecter les bonnes pratiques WCAG.

Vérifier :
- Les contrastes.
- La navigation au clavier.
- Les textes alternatifs.
- Les labels.
- Les états de focus.
- La structure sémantique.
- La lisibilité.
- La préférence de réduction des animations.

## 9. Responsive design

Adopter une approche mobile-first.

Le site doit être parfaitement utilisable sur :
- Smartphone.
- Tablette.
- Ordinateur portable.
- Grand écran.

Éviter les débordements horizontaux, les textes coupés et les éléments trop petits.

## 10. Règles de développement

- Toujours analyser le projet avant modification.
- Respecter les conventions existantes.
- Écrire un HTML sémantique, indenté et lisible ; réutiliser les classes CSS existantes.
- Garder une seule feuille de styles, organisée par sections, sans styles en ligne (sauf `--reveal-delay`).
- Ne pas multiplier les dépendances.
- Ne pas ajouter de fonctionnalités inutiles.
- Conserver une architecture simple.
- Ne pas casser les fonctionnalités existantes.
- Prévisualiser avec `npm start` (serveur local, http://localhost:3001) et lancer les tests de bout en bout (`npm run test:e2e`, Playwright + axe-core) : accessibilité WCAG 2.2 AA en thèmes clair et sombre, clavier, affichage à 320 px, SEO et langues, sur toutes les pages. Ils doivent tous passer.

## 11. Résultat attendu

Construire un portfolio personnel inspiré d'AstroZen, mais avec une identité propre.

Le résultat doit être :
- Minimaliste et professionnel.
- Rapide et performant.
- Accessible.
- Responsive.
- Optimisé SEO.
- Facile à maintenir.
- Facile à faire évoluer.

La priorité est de valoriser mon profil professionnel et mes réalisations, sans que le design prenne le dessus sur le contenu.