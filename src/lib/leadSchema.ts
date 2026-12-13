import { z } from 'zod/v4';
import { LANGS } from '@/i18n/langs';
import { priorityFromScore, type Priority } from '@/lib/priority';
import { LEAD_SOURCES } from '@/types/lead';

export const leadRequestSchema = z.object({
  lead: z.object({
    // The visitor may leave the name out; the reply then greets without one.
    nombre: z.string().trim().max(100).default(''),
    fuente: z.enum(LEAD_SOURCES),
    mensaje: z.string().trim().min(3).max(1000),
  }),
  lang: z.enum(LANGS).default('es'),
});

// Models write these instead of leaving a field empty.
const NOT_GIVEN = /^(no especificad[oa]|sin (dato|especificar)|not specified|unknown|n\/a|-+)$/i;

// Models fill details they don't know with "X", "[nombre]" or "{name}".
const PLACEHOLDER = /\bX\b|\[[^\]]*\]|\{[^}]*\}/;

const freeText = z
  .string()
  .transform((v) => (NOT_GIVEN.test(v.trim()) ? '' : v.trim()));

export const aiOutputSchema = z.object({
  operacion: z.string(),
  tipo_propiedad: z.string(),
  presupuesto: freeText,
  zona: freeText,
  ambientes: freeText,
  intencion: z.string(),
  score: z.coerce
    .number()
    .min(0)
    .max(100)
    .transform((v) => Math.round(v)),
  razon_score: z.string(),
  respuesta_sugerida: z
    .string()
    .refine((reply) => !PLACEHOLDER.test(reply), 'reply has a placeholder'),
});

export type AiOutput = z.infer<typeof aiOutputSchema> & { prioridad: Priority };

/** Validates the model's JSON output. Returns `null` when it is unusable. */
export function parseAiOutput(raw: string): AiOutput | null {
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return null;
  }
  const parsed = aiOutputSchema.safeParse(json);
  if (!parsed.success) return null;
  return { ...parsed.data, prioridad: priorityFromScore(parsed.data.score) };
}
