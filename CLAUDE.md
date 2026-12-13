# AutoLeads

Demo of an AI pipeline for the inquiries reaching a fictional Buenos Aires real estate agency ("Inmobiliaria Palermo"): it reads each inquiry, scores it and drafts the reply. Proves Package 2 ("Automatización de procesos con IA") of the freelance offer at fedecione.dev. Live at autoleads-six.vercel.app; Vercel deploys on every push to master.

It does not connect to WhatsApp, web forms, MercadoLibre or Instagram, and it writes to no CRM: the channel is only a label. Don't describe it as doing more.

## Stack

- Next.js 16 App Router + TypeScript + Tailwind v4
- Groq SDK + GPT-OSS 120B (free tier, JSON mode), with fallback models in `src/lib/llm.ts`
- Zod v4 for the request and the AI output
- Vitest, Vercel Analytics, pnpm

## Commands

```bash
pnpm dev      # Dev server (port 3000)
pnpm build    # Production build
pnpm lint     # ESLint
pnpm test     # Vitest
node scripts/build-samples.mjs [base] [es | en:sample-2 ...]   # re-run the samples (dev server up, with GROQ_API_KEY)
```

## Architecture

One page per language, no database, no auth.

- `src/proxy.ts` sends paths without a language to `/es` or `/en` (Spanish unless the browser ranks English higher). `src/app/[lang]/layout.tsx` is the root layout; both pages are static.
- `Dashboard` (client) owns the state: the visitor's results, the step being shown, the log. `InquiryForm` posts one inquiry to `/api/process`; `Inbox` lists the visitor's results first, then the samples by score.
- `/api/process`: origin check, rate limit (15/h/IP, in memory), Zod, then `completeJson` tries each model in `MODEL_CHAIN` until one returns output that `parseAiOutput` accepts.
- All page text lives in `src/i18n/dictionaries.ts` (ES/EN, same keys; a test checks it).

## Key patterns

- **The score sets the priority, in code** (`src/lib/priority.ts`: 70+ alta, 40-69 media, under 40 baja). The model doesn't send a priority; it used to contradict the score.
- **The code names the reply language** (`src/lib/detectLang.ts`). Asked to "reply in the client's language", the model answered English inquiries in Spanish. Spanish replies use "vos".
- **Replies with placeholders are rejected** ("X", "[nombre]", "{name}"), so the next model tries.
- **Sample results are real model output**, stored in `src/data/sample-results.json` by `scripts/build-samples.mjs`. `sampleResults.test.ts` checks them (one per sample, all three priorities, reply language, "vos", no placeholders). Re-run the script after changing the prompt or the samples; restart the dev server first, since the rate limit allows 15 requests an hour.
- **Single API call per inquiry, simulated steps**: only the reading step calls Groq; the other steps are short delays so the visitor sees the pipeline.

## Environment

```
GROQ_API_KEY=gsk_...   # Required for real answers. Free key at console.groq.com
```

Without it, the API returns a static `[DEMO MODE]` answer.
