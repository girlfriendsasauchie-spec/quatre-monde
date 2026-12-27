# Les Quatre Mondes — chroniques interactives

Un site statique (aucune dépendance, aucun build) avec quatre univers d'animé :

| Univers | Chronique (histoire guidée) | Carrière (sans fin) |
|---|---|---|
| Demon Slayer | `kimetsu/chronique.html` — 3 arcs, horloge de nuit, esquive + souffle chronométré | `kimetsu/carriere.html` |
| Bleach | `bleach/chronique.html` — carte de sagas libre, affinités, bras de fer de reiatsu | `bleach/carriere.html` |
| Black Clover | `blackclover/chronique.html` — monde ouvert, 12 jours, duels de sorts | `blackclover/carriere.html` |
| Blue Lock | `bluelock/chronique.html` — tournoi en 4 manches, ego / équipe | `bluelock/carriere.html` |

## Structure
- `index.html` : portail (hero animé, cartes, comparatif, galerie de 24 décors, 20 visages)
- `shared/art.js` : décors SVG et portraits générés en code, effets canvas
- `shared/engine.js` : moteur de dialogues, choix, sauvegarde locale
- `shared/combat.js` : les 4 systèmes de combat
- `<univers>/data.js` : personnages, scènes, combats de l'univers
- `<univers>/chronique.html` : thème visuel propre à l'univers

## Mise en ligne
Réglages du dépôt > Pages > Branch `main`, dossier `/ (root)`.

Projet de fan sans but lucratif : textes et personnages originaux inspirés des univers cités.

## Panthéon
`pantheon.html` réunit tous les personnages terminés des quatre carrières (statistiques, grade, titre honorifique). Chaque jeu de carrière a aussi son onglet Panthéon. Les sauvegardes sont dans le navigateur (localStorage).

## Images de personnages (Grok, etc.)
Déposer une image dans `assets/portraits/<monde>/<id>.png` (ou `.webp`, `.jpg`) : le site l'utilise automatiquement à la place du dessin. L'identifiant est celui du personnage dans `<monde>/data.js` (ex. `sayo`). La page `grok.html` génère un prompt différent pour chaque personnage.

## Styles de portrait
Par défaut : manga (traits d'encre, trames). Ajouter à l'adresse d'une page : `?style=pixel` (pixel art), `?style=bw` (manga noir et blanc), `?style=vector` (ancien dessin).

## Aventures aléatoires
Sur l'écran titre de chaque chronique, « 🎲 Aventure aléatoire » génère une aventure complète à partir d'une graine (`shared/procgen.js`) : quête, mentor, alliés, ennemis, lieux, 6 étapes à deux routes (rencontre, épreuve, embuscade, halte, révélation), boss et fin selon les choix. La même graine redonne la même aventure.

## Installer sur téléphone (PWA)
Ouvrir le site, puis : Android (Chrome) menu ⋮ → « Installer l'application » ; iPhone (Safari) Partager → « Sur l'écran d'accueil ». Le site fonctionne ensuite hors ligne (`sw.js`, `manifest.webmanifest`, `icons/`).
