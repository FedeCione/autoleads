export type Priority = 'alta' | 'media' | 'baja';

/**
 * The score decides the priority, so the label and the number can never
 * disagree (the model used to answer "media" with 5 points and with 80).
 */
export function priorityFromScore(score: number): Priority {
  if (score >= 70) return 'alta';
  if (score >= 40) return 'media';
  return 'baja';
}
