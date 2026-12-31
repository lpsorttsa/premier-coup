# Outils pour vérifier les films

Une fois, dans un dossier temporaire : `npm i puppeteer-core`, puis `export OUTILS=<ce dossier>/node_modules`. Chrome est piloté sans fenêtre. Le serveur `dev` (port 5188) doit rouler.

- `FILM=london Q=0 node outils/films/planche.mjs sortie.jpg 960 540 4 1.5 4 7…` : une planche d'images aux instants voulus (Q = qualité, 0 à 4). Le plus utile pour régler un film.
- `node outils/films/jouer.mjs 1440 900 2 1 0 - [adresse]` : joue le film au complet et mesure la fluidité (largeur, hauteur, densité, ralentissement du processeur, mouvement réduit 0/1, préfixe des captures ou `-`). `FILM=caro-kann` devant pour un autre film, `T="1 9.5 14"` pour choisir les instants des captures. Une mesure qui compte se fait seule.
- `cas.mjs`, `cas-son.mjs`, `cale.mjs` : cas difficiles et écart son/image, contre une version bâtie (`npx vite build --outDir <dossier>`, puis `node outils/films/servir.mjs <dossier>`, port 5199). Écart normal : environ -17 ms, une image. Ils ouvrent le London ; changer l'adresse pour un autre film.
- `chercher.py` : cherche de vraies parties courtes qui finissent en mat et montrent l'idée (voir en tête du fichier). Une minute par essai.
- Musique : `PYTHON=<un Python avec numpy et scipy> outils/musique/faire.sh <id>` ; les instruments sont dans `outils/musique/orchestre.py`.
- `FILM=london LARG=480 node outils/films/ecran.mjs sortie.jpg 1440 900 4 6.5 14 26…` : comme `planche.mjs`, mais le vrai écran (textes, petit échiquier, « Passer »), à la taille voulue. `LARG` : largeur de chaque image.
