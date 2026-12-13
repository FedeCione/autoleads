import { describe, expect, it } from 'vitest';
import { detectLang } from './detectLang';

describe('detectLang', () => {
  it.each([
    ['Hola, ¿tienen algo para alquilar?', 'es'],
    ['Busco depto en Palermo', 'es'],
    ['Quiero vender mi casa en Martínez. ¿Me la pueden tasar?', 'es'],
    ['Hi, do you have anything for rent?', 'en'],
    ['I own a house in Martínez and I want to sell it. Could you value it?', 'en'],
    ['We’d like to buy a 3-room apartment in Belgrano.', 'en'],
  ] as const)('reads %j as %s', (message, lang) => {
    expect(detectLang(message, 'es')).toBe(lang);
    expect(detectLang(message, 'en')).toBe(lang);
  });

  it('falls back to the page’s language when it can’t tell', () => {
    expect(detectLang('Palermo 2 amb', 'es')).toBe('es');
    expect(detectLang('Palermo 2 amb', 'en')).toBe('en');
    expect(detectLang('info?', 'en')).toBe('en');
  });
});
