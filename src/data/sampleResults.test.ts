import { describe, expect, it } from 'vitest';
import { LANGS } from '@/i18n/langs';
import { priorityFromScore } from '@/lib/priority';
import { SAMPLE_LEADS } from './sampleLeads';
import { sampleResults } from './sampleResults';

// Words that only show up when the reply is in the wrong language.
const OTHER_LANGUAGE = {
  es: /\b(hi|hello|thanks|thank you)\b/i,
  en: /\b(hola|gracias|querés|podés)\b/i,
};

describe.each(LANGS)('sampleResults(%s)', (lang) => {
  const results = sampleResults(lang);

  it('has what the AI answered for every sample inquiry', () => {
    expect(results.map((r) => r.id).sort()).toEqual(
      SAMPLE_LEADS[lang].map((l) => l.id).sort(),
    );
  });

  it('puts the highest score first', () => {
    const scores = results.map((r) => r.score);
    expect(scores).toEqual([...scores].sort((a, b) => b - a));
  });

  it('takes each priority from its score', () => {
    for (const r of results) {
      expect(r.prioridad).toBe(priorityFromScore(r.score));
    }
  });

  it('shows all three priorities', () => {
    expect(new Set(results.map((r) => r.prioridad))).toEqual(
      new Set(['alta', 'media', 'baja']),
    );
  });

  it('replies in the language the client wrote in', () => {
    for (const r of results) {
      expect(r.respuesta_sugerida, r.id).not.toMatch(OTHER_LANGUAGE[lang]);
    }
  });

  it('never fills a reply with placeholders', () => {
    for (const r of results) {
      expect(r.respuesta_sugerida, r.id).not.toMatch(/\bX\b|\[|\{/);
    }
  });
});

describe('sampleResults(es)', () => {
  it('speaks to the client with "vos", as people do in Buenos Aires', () => {
    for (const r of sampleResults('es')) {
      expect(r.respuesta_sugerida, r.id).not.toMatch(
        /\b(quieres|prefieres|puedes|tienes|necesitas|buscas|deseas)\b/i,
      );
    }
  });
});
