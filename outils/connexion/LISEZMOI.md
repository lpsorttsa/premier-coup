# Essayer la connexion avec deux vrais navigateurs

`TRAVAIL` est un dossier temporaire où l'on a fait `mkdir o && cd o && npm i puppeteer-core`. Bâtir l'app une fois par essai, puis lancer les deux ensemble (moins d'une minute) :

    VITE_SERVICE=http://127.0.0.1:5191 npx vite build --outDir $TRAVAIL/b1
    VITE_SERVICE=http://127.0.0.1:5192 npx vite build --outDir $TRAVAIL/b2
    node outils/connexion/deux.mjs & node outils/connexion/pannes.mjs & wait

- `deux.mjs` : deux appareils, fusion, remise à zéro, appareil prêté.
- `pannes.mjs` : service arrêté, réseau coupé, reprise, quitter aussitôt.
- Effacer `$TRAVAIL/base-*.db` avant de recommencer.
- `enligne.mjs [nom]` : le build `dist` contre le vrai service, sans rien publier (`npm run build` d'abord). Effacer ensuite le nom d'essai dans la console D1 de `premier-coup` (`DELETE FROM noms WHERE cle = …`, et baisser `compteurs`).
