# 🇨🇮 Sauces CI — votre coach des sauces ivoiriennes

Application web : le guide des **33 sauces ivoiriennes** guidées pas à pas,
du marché à l'assiette — enrichi des **créations de la maison**.

**En ligne :** <https://omoui2887.github.io/sauces-ivoirienne/>

## Ce que fait l'application

- Choix de la sauce (33 recettes du guide + créations maison) puis liste de
  marché générée
- Assistant de cuisson **pas à pas** : une étape à la fois, minuteurs, astuces
  et secrets de marmite
- Progression, favoris, notes personnelles, badges, plan 7 jours, glossaire
- Fonctionne **hors ligne** (données locales + copie locale des fiches du
  serveur)
- **Installable comme application** (PWA) : Android, iPhone/iPad, tablette
  et ordinateur — plein écran, icône dédiée, fonctionne hors ligne
- **Espace administrateur** (`#/admin`) : édition complète de chaque sauce
  (description, temps, **ingrédients**, **étapes** réordonnables, photo),
  **création de nouvelles sauces** (numéro 34 et +, famille « Créations
  maison »), statistiques de visites anonymes (opt-in, sans cookie)

## Technique

- Un fichier unique `index.html` (CSS et JS inclus) — aucune étape de build
- Backend : [Supabase](https://supabase.com) via API REST — tables
  `sauce_recipes` (recettes dynamiques : surcharges du guide + créations,
  ingrédients et étapes en JSONB) et `sauce_photos`, bucket public
  `sauce-photos`, RPC `record_visit` ; lecture anonyme, écriture réservée à
  l'administrateur (RLS)
- PWA : `manifest.webmanifest` (installation, raccourcis d'application) +
  service worker `sw.js` (cache hors ligne, rafraîchissement en arrière-plan)
- Animations GSAP 3.12 avec respect de `prefers-reduced-motion`
- Hébergement : GitHub Pages (branche `main`)

## Publier une mise à jour

Remplacer `index.html`, puis `git push` sur `main` — GitHub Pages se
reconstruit automatiquement en moins d'une minute.
