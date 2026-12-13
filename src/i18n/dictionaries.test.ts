import { describe, expect, it } from 'vitest';
import { DICTIONARIES, fill } from './dictionaries';

/** Every path to a string, like "form.title" or "examples.0.label". */
function paths(value: unknown, prefix = ''): string[] {
  if (value === null || typeof value !== 'object') return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    paths(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe('fill', () => {
  it('puts the values into the template', () => {
    expect(fill('{name} ({source})', { name: 'Ana', source: 'WhatsApp' })).toBe(
      'Ana (WhatsApp)',
    );
    expect(fill('{n} consultas', { n: 6 })).toBe('6 consultas');
  });

  it('leaves a placeholder without a value as it is', () => {
    expect(fill('Hola {name}', {})).toBe('Hola {name}');
  });
});

describe('DICTIONARIES', () => {
  it('has the same texts in Spanish and in English', () => {
    expect(paths(DICTIONARIES.en).sort()).toEqual(
      paths(DICTIONARIES.es).sort(),
    );
  });

  it('uses the same placeholders in both languages', () => {
    const placeholders = (text: string) =>
      (text.match(/\{\w+\}/g) ?? []).sort().join(',');
    const at = (dict: unknown, path: string) =>
      path
        .split('.')
        .reduce<unknown>((node, key) => (node as Record<string, unknown>)[key], dict);
    for (const path of paths(DICTIONARIES.es)) {
      const es = at(DICTIONARIES.es, path);
      if (typeof es !== 'string') continue;
      expect(placeholders(String(at(DICTIONARIES.en, path))), path).toBe(
        placeholders(es),
      );
    }
  });
});
