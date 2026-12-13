import type { Lang } from '@/i18n/langs';
import type { Lead } from '@/types/lead';

/** The inquiries the inbox opens with, already processed by the AI. */
export const SAMPLE_LEADS: Record<Lang, Lead[]> = {
  es: [
    {
      id: 'sample-1',
      nombre: 'Juan Pérez',
      fuente: 'WhatsApp',
      mensaje:
        'Hola, quiero comprar un departamento de 2 ambientes en Palermo o Belgrano. Mi presupuesto es de USD 100.000 a 130.000. Necesito mudarme en los próximos 2 meses, es urgente.',
    },
    {
      id: 'sample-2',
      nombre: 'María García',
      fuente: 'Formulario web',
      mensaje:
        'Estoy buscando alquilar un 3 ambientes en Belgrano para mi familia. Presupuesto de $450.000 por mes. Tengo un nene de 5 años, así que necesito algo cerca de escuelas.',
    },
    {
      id: 'sample-3',
      nombre: 'Carlos Méndez',
      fuente: 'WhatsApp',
      mensaje:
        'Quiero vender mi casa en Martínez: tiene 4 ambientes, pileta y jardín, en un terreno de 300 m². ¿Me la pueden tasar?',
    },
    {
      id: 'sample-4',
      nombre: 'Ana López',
      fuente: 'MercadoLibre',
      mensaje:
        'Vi la publicación del local en Caballito. ¿Tiene habilitación comercial? ¿Cuántos metros tiene?',
    },
    {
      id: 'sample-5',
      nombre: 'Roberto Silva',
      fuente: 'Instagram',
      mensaje: 'Hola, ¿info de departamentos?',
    },
    {
      id: 'sample-6',
      nombre: 'Lucía Fernández',
      fuente: 'WhatsApp',
      mensaje: 'Buenas, ¿hacen mudanzas? Necesito mudarme el sábado.',
    },
  ],
  en: [
    {
      id: 'sample-1',
      nombre: 'Emily Clarke',
      fuente: 'WhatsApp',
      mensaje:
        'Hi, I’m relocating to Buenos Aires for work in March. I’m looking to rent a furnished 2-room apartment in Palermo or Recoleta, up to USD 1,200 a month. I need to sign within three weeks.',
    },
    {
      id: 'sample-2',
      nombre: 'David Becker',
      fuente: 'Formulario web',
      mensaje:
        'We’d like to buy a 3-room apartment in Belgrano, with a budget of around USD 180,000. We have two kids, so being close to schools matters.',
    },
    {
      id: 'sample-3',
      nombre: 'Laura Méndez',
      fuente: 'WhatsApp',
      mensaje:
        'I own a house in Martínez (4 rooms, pool and garden, on a 300 m² lot) and I’m thinking of selling it. Could you value it?',
    },
    {
      id: 'sample-4',
      nombre: 'Tom Fischer',
      fuente: 'MercadoLibre',
      mensaje:
        'I saw the listing for the shop in Caballito. Is it cleared for retail? How many square meters is it?',
    },
    {
      id: 'sample-5',
      nombre: 'Mike Ross',
      fuente: 'Instagram',
      mensaje: 'Hi, info on apartments?',
    },
    {
      id: 'sample-6',
      nombre: 'Anna Novak',
      fuente: 'WhatsApp',
      mensaje: 'Hello, do you do moves? I need to move on Saturday.',
    },
  ],
};
