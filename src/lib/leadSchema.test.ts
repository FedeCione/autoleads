import { describe, expect, it } from 'vitest';
import { parseAiOutput } from './leadSchema';

const makeOutput = (over: Record<string, unknown> = {}) =>
  JSON.stringify({
    operacion: 'venta',
    tipo_propiedad: 'departamento',
    presupuesto: 'USD 130.000',
    zona: 'Palermo',
    ambientes: '2',
    intencion: 'Comprar',
    prioridad: 'Alta',
    score: '90',
    razon_score: 'Datos completos',
    respuesta_sugerida: 'Hola Laura, ¿coordinamos?',
    ...over,
  });

describe('parseAiOutput', () => {
  it('turns a numeric string score into a number', () => {
    expect(parseAiOutput(makeOutput())).toMatchObject({ score: 90 });
  });

  // The model used to send "media" with 5 points and also with 80.
  it.each([
    [5, 'baja'],
    [55, 'media'],
    [80, 'alta'],
  ])('takes the priority from the score (%i points)', (score, priority) => {
    const parsed = parseAiOutput(makeOutput({ prioridad: 'media', score }));
    expect(parsed?.prioridad).toBe(priority);
  });

  it('works when the model sends no priority at all', () => {
    expect(parseAiOutput(makeOutput({ prioridad: undefined, score: 75 }))).toMatchObject({
      prioridad: 'alta',
    });
  });

  it('rounds the score', () => {
    expect(parseAiOutput(makeOutput({ score: 69.6 }))?.score).toBe(70);
  });

  it.each([
    ['invalid JSON', 'no es json'],
    ['a missing field', makeOutput({ zona: undefined })],
    ['a score out of range', makeOutput({ score: 140 })],
  ])('rejects %s', (_name, raw) => {
    expect(parseAiOutput(raw)).toBeNull();
  });
});
