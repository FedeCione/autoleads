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
  it('normalizes priority casing and numeric scores', () => {
    expect(parseAiOutput(makeOutput())).toMatchObject({ prioridad: 'alta', score: 90 });
  });

  it.each([
    ['invalid JSON', 'no es json'],
    ['a missing field', makeOutput({ zona: undefined })],
    ['a score out of range', makeOutput({ score: 140 })],
  ])('rejects %s', (_name, raw) => {
    expect(parseAiOutput(raw)).toBeNull();
  });
});
