import type { Lang } from '@/i18n/langs';
import { priorityFromScore } from '@/lib/priority';
import type { Lead, ProcessedLead } from '@/types/lead';
import { SAMPLE_LEADS } from './sampleLeads';
import outputs from './sample-results.json';

type Output = Omit<ProcessedLead, keyof Lead | 'prioridad' | 'fromVisitor'>;

/**
 * The sample inquiries with what the AI answered for them, written by
 * `scripts/build-samples.mjs` from real runs of this same prompt. The inbox
 * opens with them, highest score first, so it is never empty.
 */
export function sampleResults(lang: Lang): ProcessedLead[] {
  const byId = outputs[lang] as Record<string, Output>;
  return SAMPLE_LEADS[lang]
    .filter((lead) => byId[lead.id])
    .map((lead) => {
      const output = byId[lead.id];
      return { ...lead, ...output, prioridad: priorityFromScore(output.score) };
    })
    .sort((a, b) => b.score - a.score);
}
