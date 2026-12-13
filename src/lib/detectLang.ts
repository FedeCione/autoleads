import type { Lang } from '@/i18n/langs';

// Common words that belong to only one of the two languages. Accents don't
// count: place names like "Martínez" show up in English inquiries too.
const WORDS: Record<Lang, ReadonlySet<string>> = {
  es: new Set(
    'hola buenas de del la el los las que y en un una unos por con para mi mis es son está estoy tengo tienen tenemos busco buscamos quiero queremos necesito podés pueden puede gracias hacen cuánto cuántos cuántas dónde cómo qué sí'.split(
      ' ',
    ),
  ),
  en: new Set(
    'hi hello the and to of for with my is are am we i i’m i\'m you your do does have has looking want would like need thanks thank how what where can could it on in at an this our any anything'.split(
      ' ',
    ),
  ),
};

/**
 * Guesses whether an inquiry is in Spanish or English, so the model is told
 * which language to reply in instead of having to notice it. When there is
 * nothing to go on, like "Palermo 2 amb", it keeps the page's language.
 */
export function detectLang(message: string, fallback: Lang): Lang {
  const words = message.toLowerCase().split(/[^\p{L}’']+/u);
  let es = /[¿¡]/.test(message) ? 2 : 0;
  let en = 0;
  for (const word of words) {
    if (WORDS.es.has(word)) es++;
    if (WORDS.en.has(word)) en++;
  }
  if (es === en) return fallback;
  return es > en ? 'es' : 'en';
}
