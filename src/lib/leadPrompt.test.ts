import { describe, expect, it } from 'vitest';
import { buildMessages } from './leadPrompt';

const lead = {
  nombre: 'Laura',
  fuente: 'WhatsApp',
  mensaje: 'Busco un 2 ambientes en Palermo',
};

describe('buildMessages', () => {
  it('asks for the analysis in the language of the page', () => {
    const es = buildMessages(lead, 'es')[0].content;
    const en = buildMessages(lead, 'en')[0].content;
    expect(es).toContain('"presupuesto" and "zona" in Spanish.');
    expect(es).toContain('"intencion" starts with "Quiere"');
    expect(en).toContain('"presupuesto" and "zona" in English.');
    expect(en).toContain('"intencion" starts with "Wants"');
  });

  it('asks for the reply in the language the client wrote in', () => {
    const english = { ...lead, mensaje: 'Hi, do you have anything for rent?' };
    const toEnglish = buildMessages(english, 'es')[0].content;
    expect(toEnglish).toContain('Write "respuesta_sugerida" in English');
    expect(toEnglish).not.toContain('"vos"');

    const toSpanish = buildMessages(lead, 'en')[0].content;
    expect(toSpanish).toContain('Write "respuesta_sugerida" in Spanish');
    expect(toSpanish).toContain('the Spanish of Buenos Aires, with "vos"');
  });

  it('forbids replies that make up listings or details', () => {
    const [system] = buildMessages(lead, 'es');
    expect(system.content).toContain("You don't know the agency's listings.");
    expect(system.content).toContain('never uses placeholders like "X"');
  });

  it('passes the inquiry as data, fenced off from the instructions', () => {
    const [, user] = buildMessages(lead, 'es');
    expect(user.role).toBe('user');
    expect(user.content).toContain('Laura');
    expect(user.content).toContain('WhatsApp');
    expect(user.content).toContain('"""\nBusco un 2 ambientes en Palermo\n"""');
  });

  it('says so when the client gave no name', () => {
    const [, user] = buildMessages({ ...lead, nombre: '' }, 'es');
    expect(user.content).toContain('Client: (no name given)');
  });
});
