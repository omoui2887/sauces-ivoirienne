# 🇨🇮 Sauces CI — votre coach des sauces ivoiriennes

Application web statique : **33 sauces ivoiriennes** guidées pas à pas, du
marché à l'assiette.

**En ligne :** <https://omoui2887.github.io/sauces-ivoirienne/>

## Ce que fait l'application

- Choix de la sauce (33 recettes en 3 familles) puis liste de marché générée
- Assistant de cuisson **pas à pas** : une étape à la fois, minuteurs, astuces
  et secrets de marmite
- Progression, favoris, notes personnelles, badges, plan 7 jours, glossaire
- Fonctionne **hors ligne** (données locales, aucune dépendance serveur pour cuisiner)
- **Espace administrateur** (`#/admin`) : photos des sauces envoyées sur
  Supabase Storage, statistiques de visites anonymes (opt-in, sans cookie)

## Technique

- Un fichier unique `index.html` (CSS et JS inclus) — aucune étape de build
- Backend : [Supabase](https://supabase.com) via API REST — table
  `sauce_photos`, bucket public `sauce-photos`, RPC `record_visit` ;
  lecture anonyme, écriture réservée à l'administrateur (RLS)
- Animations GSAP 3.12 avec respect de `prefers-reduced-motion`
- Hébergement : GitHub Pages (branche `main`)

## Publier une mise à jour

Remplacer `index.html`, puis `git push` sur `main` — GitHub Pages se
reconstruit automatiquement en moins d'une minute.
