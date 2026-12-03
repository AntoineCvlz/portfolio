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

### Technologies principales

- Next.js (App Router) : framework React, routing, SEO, rendu optimisé.
- TypeScript : typage strict et maintenabilité.
- Tailwind CSS : design system, styles et responsive design.
- Animations en CSS (Tailwind) ; Motion (anciennement Framer Motion) uniquement si une interaction le justifie (non installé actuellement).
- shadcn/ui : composants UI personnalisables.
- Lucide React : bibliothèque d'icônes.
- Markdown / MDX : contenu éditorial.
- Vercel : hébergement et déploiement.

### Principes techniques

Générer les pages en statique autant que possible.

Privilégier les Server Components ; réserver `'use client'` aux composants interactifs ou animés.

Utiliser les composants interactifs uniquement lorsque cela apporte une réelle valeur.

Privilégier les fonctionnalités natives de Next.js avant d'ajouter des bibliothèques externes.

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

Les informations personnelles doivent être séparées du code de présentation.

Privilégier :
- Des fichiers de configuration TypeScript.
- Des fichiers Markdown ou MDX pour les contenus longs.
- Des composants réutilisables.
- Des fichiers MDX dans `content/` lus au build lorsque pertinent.

L'ajout d'un projet, d'une expérience ou d'une compétence doit être simple et ne pas nécessiter de modifier plusieurs composants.

Ne jamais inventer d'informations personnelles.

Utiliser des placeholders clairement identifiés lorsque des données manquent.

### Langues (français / anglais)

- Le français est servi à la racine (/), l'anglais sous /en, avec des URL traduites (src/i18n/config.ts).
- Textes de l'interface : src/i18n/dictionary.ts.
- Données (src/data) : un texte traduisible s'écrit { fr: '…', en: '…' } ; dates au format AAAA-MM.
- Contenus MDX : version anglaise facultative dans content/projects/en/ et content/pages/en/ (même nom de fichier ; titre, description, cadre, rôle et texte uniquement).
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
- Le HTML généré statiquement par Next.js.
- Le minimum de JavaScript côté client.
- Les images optimisées.
- Le chargement différé des ressources pertinentes.
- Une seule police (Inter variable, auto-hébergée via next/font, sous-ensemble latin).
- Les animations légères.
- Une bonne stabilité visuelle.

Éviter les dépendances inutiles.

### Écoconception

- Garder uniquement les dépendances nécessaires (un petit script ou quelques lignes de code plutôt qu'un paquet).
- Images pré-optimisées dans `public/` (WebP, au plus 2× la taille d'affichage).
- Pas de traceurs, de vidéos ni de services tiers sans réelle utilité.
- Mesurer le poids des pages après chaque ajout significatif.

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
- Utiliser TypeScript proprement.
- Privilégier les Server Components et les composants shadcn/ui.
- Éviter la duplication de code.
- Ne pas multiplier les dépendances.
- Ne pas ajouter de fonctionnalités inutiles.
- Conserver une architecture simple.
- Ne pas casser les fonctionnalités existantes.
- Vérifier les builds après les modifications.
- Lancer les tests de bout en bout (`npm run test:e2e`, Playwright + axe-core) : accessibilité WCAG 2.2 AA en thèmes clair et sombre, clavier, affichage à 320 px, SEO et langues, sur toutes les pages. Ils doivent tous passer.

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