# Site 8 — Clinique / cabinet médical : Clinique Les Alizés (démo)

Outil : prompt maître. Entreprise fictive, Boulevard des Alizés, Riviera 3, Cocody, Abidjan, avec 2 autres centres (Zone 4 et Yopougon). Clinique pluridisciplinaire : médecine générale, pédiatrie, gynécologie et maternité, dentaire, laboratoire, échographie, cardiologie, urgences 24 h/24.
Palette « sobre et rassurante, bleu et blanc » : marine `#0b1a36` (cadre et textes), bleu pervenche `#87a8fa`, ciel `#d3e2ff`, glace `#f2f6ff`, blanc `#ffffff`, menthe `#62d49e` (urgences et « ouvert »), bleu vif `#2d5be3` (libellés), ardoise `#4c5a74` (texte secondaire).
Référence de style : la maquette de clinique fournie (cadre marine, panneaux très arrondis, titres condensés en capitales, cartes colorées avec un carré flèche). Rien d'une marque réelle n'est repris.
Action mise en avant : **la prise de rendez-vous**.

## Lancer en local

```
cd site
npm install
npm run dev        # http://localhost:4392
```

Ou depuis l'appli : aperçu `site-clinique` (.claude/launch.json).
Build statique (pour Vercel à la demande) : `npm run build` → `site/dist/`.

## Adapter à un client (1 à 2 h)

1. Modifier **`site/src/config.js`** uniquement : nom, mot-symbole, couleurs, numéros (accueil, urgences, WhatsApp), adresse, pôles, spécialités, examens, créneaux de rendez-vous, centres, avis, horaires, FAQ, texte du message WhatsApp.
2. Remplacer les photos dans `site/public/images/` (mêmes noms, ou changer les chemins dans config.js).

## Ce que contient la page

- **Hero, moment signature (0 → 2,4 s)** : un tracé d'électrocardiogramme se dessine en travers de l'écran, le panneau photo s'ouvre depuis cette ligne, « DES SOINS PROCHES DE VOUS » monte ligne par ligne, puis les 4 cartes colorées (Médecine générale, Pédiatrie, Gynécologie & maternité, Urgences) arrivent et la barre de navigation glisse en place.
- « 15 ans à vos côtés » : texte, engagements, 3 compteurs animés, photo en parallaxe.
- **Examens sur place** : grand panneau bleu (tracé ECG qui se dessine au passage) + 4 cartes (laboratoire, échographie, cardiologie, dentaire) qui pré-remplissent la spécialité du rendez-vous.
- Bande de photos qui défile en continu.
- **Prise de rendez-vous en 5 étapes** : spécialité → centre → jour (10 prochains jours) → créneau (matin / après-midi, créneaux « complets » barrés) → prénom et motif. Récapitulatif marine qui reste visible à côté, barre de progression, puis **un seul message WhatsApp** qui reprend tout. Toutes les cartes du site (pôles, examens, centres) envoient vers ce formulaire en pré-remplissant le bon champ.
- Nos 3 centres (défilement horizontal sur téléphone), avis patients avec onglets par service, infos pratiques (horaires avec le jour en cours et « Ouvert maintenant », carte urgences 24 h/24, plan dessiné des 3 centres), FAQ, gros bandeau « Votre santé n'attend pas », pied de page avec le mot-symbole sur toute la largeur.
- Badge « Site de démonstration » : barre de navigation (ordinateur), menu mobile, barre du bas sur téléphone, pied de page. Barre « Appeler » + « Prendre rendez-vous » en bas sur téléphone.

Contrôles faits : 360, 390, 768 et 1440 px sans défilement horizontal, aucune erreur console, aucun prix chiffré (« tarifs sur demande »), badge démo visible, aucun visage reconnaissable, aucun vrai nom de rue, parcours de rendez-vous testé jusqu'au lien WhatsApp, prefers-reduced-motion respecté (MotionConfig « user », défilement de la bande et pulsations coupés).

## Captures

`node outils/capture.mjs http://localhost:4392 "clinique/captures/brut" outils/vues-clinique.json` (serveur lancé avant, depuis le dossier `10 SITES INTERNET`).
Les 7 captures du programme + 7 extras sont dans `captures/brut/`.

TikTok (carrousel, pas de vidéo pour ce site) : 6 images 1080×1920 dans `captures/tiktok/`, textes dans `textes/description-tiktok-ordi.md`.
Refaire : `CARROUSEL=1 node outils/laptop-video.mjs clinique/textes/video-tiktok.json`.

Crédits photos : `site/CREDITS.md`.
# clinic
