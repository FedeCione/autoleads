import { z } from 'zod/v4';
import { priorityFromScore, type Priority } from '@/lib/priority';

export const leadRequestSchema = z.object({
  lead: z.object({
    nombre: z.string().min(1).max(100),
    fuente: z.enum([
      'WhatsApp',
      'Formulario web',
      'MercadoLibre',
      'Instagram',
    ]),
    mensaje: z.string().min(3).max(1000),
  }),
});

export const aiOutputSchema = z.object({
  operacion: z.string(),
  tipo_propiedad: z.string(),
  presupuesto: z.string(),
  zona: z.string(),
  ambientes: z.string(),
  intencion: z.string(),
  score: z.coerce
    .number()
    .min(0)
    .max(100)
    .transform((v) => Math.round(v)),
  razon_score: z.string(),
  respuesta_sugerida: z.string(),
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
  // The model's own priority used to contradict its score, so the score decides.
  return { ...parsed.data, prioridad: priorityFromScore(parsed.data.score) };
}
