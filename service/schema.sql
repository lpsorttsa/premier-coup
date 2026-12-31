CREATE TABLE IF NOT EXISTS noms (
  cle TEXT PRIMARY KEY, nom TEXT NOT NULL, etat TEXT NOT NULL,
  version INTEGER NOT NULL, epoque INTEGER NOT NULL, vu TEXT NOT NULL
) WITHOUT ROWID;
-- 'total', et un compte par jour : assez pour plafonner les noms neufs sans relire toute la table.
CREATE TABLE IF NOT EXISTS compteurs (quoi TEXT PRIMARY KEY, n INTEGER NOT NULL) WITHOUT ROWID;
