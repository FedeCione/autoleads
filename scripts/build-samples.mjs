// Runs the sample inquiries through a running AutoLeads and saves what the
// AI answered in src/data/sample-results.json, so the inbox opens with real
// results instead of empty.
//
//   GROQ_API_KEY=... pnpm dev      (in another terminal)
//   node scripts/build-samples.mjs [http://localhost:3000] [es | en:sample-2 ...]
//
// With filters, only those samples are run again and the rest are kept.
//
// 12 requests, 15 s apart (about 3 minutes). The app allows 15 an hour from
// one address, so restart the dev server before running it again.
import { readFileSync, writeFileSync } from 'node:fs';
import { SAMPLE_LEADS } from '../src/data/sampleLeads.ts';

const [BASE = 'http://localhost:3000', ...only] = process.argv.slice(2);
const OUT = new URL('../src/data/sample-results.json', import.meta.url);
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const wanted = (lang, id) =>
  only.length === 0 || only.includes(lang) || only.includes(`${lang}:${id}`);
const results = only.length
  ? JSON.parse(readFileSync(OUT, 'utf8'))
  : { es: {}, en: {} };

let first = true;
for (const lang of ['es', 'en']) {
  for (const { id, nombre, fuente, mensaje } of SAMPLE_LEADS[lang]) {
    if (!wanted(lang, id)) continue;
    // The free tier allows few tokens a minute per model.
    if (!first) await wait(15_000);
    first = false;
    const res = await fetch(`${BASE}/api/process`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang, lead: { nombre, fuente, mensaje } }),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(`${lang} ${id}: ${res.status} ${JSON.stringify(body)}`);
    if (body.result.respuesta_sugerida.startsWith('[DEMO MODE]')) {
      throw new Error('The server has no GROQ_API_KEY: these would be canned answers.');
    }
    // The app derives the priority from the score, so it isn't stored.
    const { prioridad, ...output } = body.result;
    results[lang][id] = output;
    console.log(`${lang} ${id}: ${output.score} (${prioridad})`);
  }
}
writeFileSync(OUT, `${JSON.stringify(results, null, 2)}\n`);
console.log('Saved src/data/sample-results.json');
