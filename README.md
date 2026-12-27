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
