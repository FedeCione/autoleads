import { describe, expect, it } from 'vitest';
import { isLang, preferredLang } from './langs';

describe('preferredLang', () => {
  it.each([
    [null, 'es'],
    ['', 'es'],
    ['es-AR,es;q=0.9,en;q=0.8', 'es'],
    ['en-US,en;q=0.9', 'en'],
    ['en-US,en;q=0.9,es;q=0.8', 'en'],
    ['de-DE,de;q=0.9,en;q=0.5', 'en'],
    ['fr-FR,fr;q=0.9', 'es'],
    ['es;q=0.4,en;q=0.7', 'en'],
  ])('reads %j as %s', (header, lang) => {
    expect(preferredLang(header)).toBe(lang);
  });
});

describe('isLang', () => {
  it('accepts only the two languages', () => {
    expect(isLang('es')).toBe(true);
    expect(isLang('en')).toBe(true);
    expect(isLang('pt')).toBe(false);
  });
});
