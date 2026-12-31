import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import service, { type Env } from './index.ts';

/** Une vraie base SQLite qui parle comme D1 : le même code que le service en ligne tourne ici, sans compte. */
export function envLocal(fichier = ':memory:', origines = 'http://localhost:5188'): Env & { base: DatabaseSync } {
  const base = new DatabaseSync(fichier);
  base.exec(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'));
  const requete = (sql: string, v: unknown[] = []) => ({
    bind: (...w: unknown[]) => requete(sql, w),
    first: async () => (base.prepare(sql).get(...v as string[]) as Record<string, unknown> | undefined) ?? null,
    tout: () => base.prepare(sql).all(...v as string[]) as Record<string, unknown>[],
  });
  return {
    base, ORIGINES: origines,
    DB: {
      prepare: (sql) => requete(sql),
      batch: async (rs) => {
        base.exec('BEGIN');
        try { const r = rs.map((x) => ({ results: (x as ReturnType<typeof requete>).tout() })); base.exec('COMMIT'); return r; } catch (e) { base.exec('ROLLBACK'); throw e; }
      },
    },
  };
}

/** `node service/local.ts [port] [origines]` : le service sur ce Mac, pour essayer l'app. */
if (process.argv[1]?.endsWith('service/local.ts')) {
  const port = Number(process.argv[2] ?? 5190), env = envLocal(process.env.BASE ?? ':memory:', process.argv[3] ?? 'http://localhost:5188,http://127.0.0.1:5188');
  createServer(async (q, s) => {
    const morceaux: Buffer[] = [];
    for await (const m of q) morceaux.push(m as Buffer);
    const r = await service.fetch(new Request(`http://localhost${q.url}`, { method: q.method!, headers: q.headers as Record<string, string>, ...(morceaux.length && { body: Buffer.concat(morceaux) }) }), env);
    s.writeHead(r.status, Object.fromEntries(r.headers)).end(await r.text());
  }).listen(port, '127.0.0.1', () => console.log(`Service local : http://127.0.0.1:${port}`));
}
