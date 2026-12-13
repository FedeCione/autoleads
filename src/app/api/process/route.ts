import { NextResponse } from 'next/server';
import Groq from 'groq-sdk';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';
import { checkOrigin } from '@/lib/cors';
import { leadRequestSchema, parseAiOutput, type AiOutput } from '@/lib/leadSchema';
import { buildMessages } from '@/lib/leadPrompt';
import { completeJson } from '@/lib/llm';

const DEMO_REPLY: AiOutput = {
  operacion: 'venta',
  tipo_propiedad: 'departamento',
  presupuesto: 'USD 100.000 - 130.000',
  zona: 'Palermo',
  ambientes: '2',
  intencion: 'Demo mode: set GROQ_API_KEY to get real results',
  prioridad: 'alta',
  score: 85,
  razon_score: 'Demo mode: set GROQ_API_KEY to get real results',
  respuesta_sugerida:
    '[DEMO MODE] Set GROQ_API_KEY in the environment to turn on the AI.',
};

export async function POST(request: Request) {
  if (!checkOrigin(request)) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }

  const ip = getClientIp(request);
  const rate = checkRateLimit(ip);
  if (!rate.ok) {
    return NextResponse.json(
      { error: 'rate_limited', resetIn: rate.resetIn },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  const parsed = leadRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'invalid_payload' }, { status: 400 });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ result: DEMO_REPLY });
  }

  // The model chain is the retry strategy, so the SDK fails fast.
  const groq = new Groq({ apiKey, maxRetries: 0, timeout: 20_000 });
  const result = await completeJson({
    create: (body) => groq.chat.completions.create(body),
    messages: buildMessages(parsed.data.lead, parsed.data.lang),
    temperature: 0.2,
    parse: parseAiOutput,
  });
  if (!result) {
    return NextResponse.json({ error: 'processing_failed' }, { status: 503 });
  }

  return NextResponse.json({ result });
}
