# AutoLeads — AI lead automation demo

[![Next.js](https://img.shields.io/badge/next.js-16-000000?logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/typescript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/tailwind-4-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Groq](https://img.shields.io/badge/groq-gpt--oss%20120B-f55036)](https://groq.com)
[![License: MIT](https://img.shields.io/badge/license-MIT-brightgreen.svg)](./LICENSE)

Public demo of an AI pipeline that reads, scores and drafts replies for the inquiries reaching a fictional Buenos Aires real estate agency ("Inmobiliaria Palermo"). For each inquiry the AI pulls out the operation, property type, budget, area and rooms, scores it from 0 to 100, and drafts a reply in the client's language. The score sets the priority: 70 and up is high, 40 to 69 medium, under 40 low.

The page is in Spanish at `/es` and in English at `/en`; `/` sends each visitor to their browser's language.

**Live:** [autoleads-six.vercel.app](https://autoleads-six.vercel.app)

**Stack**: Next.js 16 · Groq (GPT-OSS 120B with fallback models, JSON mode) · Zod v4 · Tailwind CSS v4 · Vitest · Vercel Analytics

## Quick start

```bash
pnpm install
echo "GROQ_API_KEY=gsk_..." > .env.local   # free key at https://console.groq.com/keys
pnpm dev
# Open http://localhost:3000
```

Without `GROQ_API_KEY`, the API returns a `[DEMO MODE]` answer instead of calling Groq.

Try it:

1. The inbox opens with six sample inquiries the AI already processed, highest score first, the top one open with its suggested reply.
2. Write an inquiry as if you were a client, or pick one of the examples under the message, and press **Procesar consulta** (**Process inquiry** in English).
3. The four steps light up, and the result opens at the top of the inbox: the details the AI found, the score and why, and the reply, ready to copy.

## How the AI part works

- One call per inquiry to `/api/process`. The model returns JSON that Zod checks; a reply with placeholders like "X" or "[nombre]" is rejected and the next model in the chain tries.
- The model only gives the score. The code turns it into the priority (`src/lib/priority.ts`), so the two can never disagree.
- The code guesses the inquiry's language (`src/lib/detectLang.ts`) and tells the model which language to reply in. Left to notice it alone, the model answered English inquiries in Spanish.
- The sample inquiries are real answers of the same prompt, stored in `src/data/sample-results.json`. After changing the prompt or the samples, run them again with the dev server up:

  ```bash
  node scripts/build-samples.mjs                       # all 12
  node scripts/build-samples.mjs http://localhost:3000 es en:sample-4   # only some
  ```

  The tests check those answers: every sample has one, all three priorities show up, each reply is in the client's language, uses "vos" in Spanish, and has no placeholders.

## Retargeting it for your business

- `src/lib/leadPrompt.ts`: the system prompt, with the business, the fields to extract and the scoring rules.
- `src/lib/leadSchema.ts` and `src/types/lead.ts`: the fields, if they change.
- `src/i18n/dictionaries.ts`: every text on the page, in Spanish and English.
- `src/data/sampleLeads.ts`: the sample inquiries. Then run `scripts/build-samples.mjs` again.

The rest (rate limit, origin check, model chain, the page) doesn't need to change.

## How it connects in production

In the demo, inquiries are typed by hand. In production the flow is:

```
Lead arrives via WhatsApp / web form / MercadoLibre / Instagram
  → Webhook POST to your server with the provider's payload
  → Your server verifies signature/origin
  → Calls the same /api/process endpoint with the message
  → Receives JSON with extracted data + priority + suggested reply
  → Writes a row to Google Sheets / Airtable / your CRM
  → Sends the reply through the original channel (WhatsApp Business API,
    reply to the form's email, Instagram DM, etc.)
  → Notifies the sales team if priority is "high"
```

That's what the paid service delivers: the integrations with the inbound channels, the CRM writes, the team notifications, and the deployment. The demo proves that the AI part (extraction + classification + drafting) works on real data.

## Project layout

```
scripts/
  build-samples.mjs        — runs the sample inquiries through the AI, saves the answers
src/
  proxy.ts                 — sends / to /es or /en by the browser's language
  app/
    [lang]/layout.tsx      — root layout per language: metadata, link previews, fonts
    [lang]/page.tsx        — renders <Dashboard />
    api/process/route.ts   — validation, rate limit, Groq call (JSON mode)
    globals.css            — Tailwind v4 theme (dark dashboard)
    icon.svg               — tab icon
  components/
    Dashboard.tsx          — state: the visitor's results, the steps, the log
    InquiryForm.tsx        — name, channel, message, examples, submit
    Pipeline.tsx           — the four steps, lit up while an inquiry is processed
    Inbox.tsx              — the visitor's results, then the samples by score
    ResultCard.tsx         — one inquiry: details, score, reason, reply with copy
    ScoreRing.tsx          — score ring, colored by priority
    Badge.tsx              — priority and channel pills
    ActivityLog.tsx        — terminal-style log (desktop)
    Header.tsx, Footer.tsx
  data/
    sampleLeads.ts         — the six sample inquiries per language
    sample-results.json    — what the AI answered for them
    sampleResults.ts       — joins both, highest score first
  i18n/
    langs.ts               — es/en, and the browser-language choice
    dictionaries.ts        — every text on the page
  lib/
    leadPrompt.ts          — system prompt + buildMessages()
    leadSchema.ts          — Zod schemas (request + AI output)
    priority.ts            — priority from the score
    detectLang.ts          — the inquiry's language
    llm.ts                 — model chain with fallbacks
    rateLimit.ts           — in-memory rate limiter (15 req/h/IP)
    cors.ts                — origin/host check
  types/
    lead.ts                — shared types
```

## About the author / Sobre el autor

**EN** — Built by **Federico Cione**, a backend engineer from Argentina. I build typed, tested, AI-integrated backends and process automation for product teams. Available for **AI process automation** engagements. [Book a discovery call →](https://fedecione-portfolio.vercel.app/#contact)

**ES** — Hecho por **Federico Cione**, desarrollador backend argentino. Construyo backends tipados, testeados y con IA integrada, y automatización de procesos para equipos de producto. Disponible para paquetes de **automatización de procesos con IA**. [Agendá una llamada →](https://fedecione-portfolio.vercel.app/#contact)

- Portfolio: [fedecione-portfolio.vercel.app](https://fedecione-portfolio.vercel.app)
- GitHub: [github.com/FedeCione](https://github.com/FedeCione)

## License

[MIT](./LICENSE) © Federico Cione
