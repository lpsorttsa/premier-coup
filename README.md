# Premier coup

Une petite app web, en français, pour apprendre les ouvertures aux échecs. Onze ouvertures ont leur film 3D d'environ une minute. Le London System a ses leçons au complet, avec des exercices et des révisions espacées.

**Jouer :** https://lpsorttsa.github.io/premier-coup/

L'app marche sans Internet après la première visite. La progression reste sur l'appareil. Si on veut, on peut entrer un nom, sans mot de passe, pour la retrouver sur un autre appareil : toute personne qui tape ce nom la voit et peut la changer, donc un surnom suffit.

## Pour la faire rouler

```bash
npm install
npm run dev
```

`npm test` lance les tests. `npm run verifier` rejuge les positions avec Stockfish (il faut Stockfish et un `.venv` Python avec `chess`). Le service de la connexion est dans `service/` ; `node service/local.ts` le lance sur l'ordinateur.

## Crédits

Les licences des pièces, des polices et des bibliothèques sont dans [public/licences.txt](public/licences.txt).
