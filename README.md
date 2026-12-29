# Premier coup

Une petite app web, en français, pour apprendre les ouvertures aux échecs, une station à la fois. La première ligne est le London System : une intro 3D, des leçons courtes, 72 exercices et des révisions espacées.

**Jouer :** https://lpsorttsa.github.io/premier-coup/

L'app marche sans Internet après la première visite. Elle ne demande aucun compte, et la progression reste sur l'appareil.

## Pour la faire rouler

```bash
npm install
npm run dev
```

`npm test` lance les tests. `npm run verifier` rejuge les positions avec Stockfish (il faut Stockfish et un `.venv` Python avec `chess`).

## Crédits

Les licences des pièces, des polices et des bibliothèques sont dans [public/licences.txt](public/licences.txt).
