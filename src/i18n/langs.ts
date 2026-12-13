export const LANGS = ['es', 'en'] as const;

export type Lang = (typeof LANGS)[number];

export const isLang = (value: string): value is Lang =>
  (LANGS as readonly string[]).includes(value);

/** Spanish unless the browser prefers English over it. */
export function preferredLang(header: string | null): Lang {
  const ranked = (header ?? '')
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=');
      return { lang: tag.slice(0, 2).toLowerCase(), q: q ? Number(q) : 1 };
    })
    .filter((entry): entry is { lang: Lang; q: number } => isLang(entry.lang))
    .sort((a, b) => b.q - a.q);
  return ranked[0]?.lang ?? 'es';
}
