const FICHIERS = import.meta.glob<string>('../photos/*.webp', { eager: true, query: '?url', import: 'default' });
/** Photo de studio d'un opening (carrée, fond transparent). */
export const photo = (id: string): string => FICHIERS[`../photos/${id}.webp`]!;
export const SCENE = photo('scene');
