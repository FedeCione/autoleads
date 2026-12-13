import type { Lang } from '@/i18n/langs';
import type { Priority } from '@/lib/priority';
import type { LeadSource } from '@/types/lead';

/** Puts values into a `{name}` template. */
export function fill(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

export interface Example {
  label: string;
  nombre: string;
  fuente: LeadSource;
  mensaje: string;
}

const es = {
  meta: {
    title: 'AutoLeads: consultas inmobiliarias leídas por IA',
    description:
      'Demo: la IA lee cada consulta de una inmobiliaria, saca los datos, le pone un puntaje y deja lista la respuesta. Probala con tu propia consulta.',
  },
  header: {
    tagline: 'Consultas de una inmobiliaria, leídas por IA',
    demo: 'Demo',
    switchLabel: 'English',
    switchHref: '/en',
  },
  intro: {
    title: 'Cada consulta llega leída, con puntaje y con la respuesta escrita.',
    body: 'La IA saca los datos de la consulta, le pone un puntaje de 0 a 100 y deja un borrador de respuesta. En la bandeja hay ejemplos ya procesados; escribí la tuya como si fueras un cliente.',
  },
  form: {
    title: 'Tu consulta',
    name: 'Nombre',
    namePlaceholder: 'Opcional',
    channel: 'Llega por',
    message: 'Mensaje',
    messagePlaceholder:
      'Ej.: Hola, busco un 3 ambientes para alquilar en Belgrano, hasta $600.000 por mes.',
    examples: 'O probá con',
    submit: 'Procesar consulta',
    submitting: 'Procesando…',
    note: 'Inmobiliaria Palermo es ficticia. Acá la consulta se escribe a mano; conectar WhatsApp, la web o MercadoLibre es parte de cada proyecto.',
  },
  examples: [
    {
      label: 'Compra con presupuesto',
      nombre: 'Laura',
      fuente: 'WhatsApp',
      mensaje:
        '¡Hola! Queremos comprar un 3 ambientes con cochera en Villa Urquiza o Coghlan. Tenemos USD 150.000 y necesitamos mudarnos antes de marzo.',
    },
    {
      label: 'Alquiler sin detalles',
      nombre: 'Martín',
      fuente: 'Instagram',
      mensaje: 'Hola, ¿tienen algo para alquilar?',
    },
    {
      label: 'Nada que ver',
      nombre: 'Sofía',
      fuente: 'Formulario web',
      mensaje: 'Hola, ¿hacen fletes? Necesito llevar una heladera el sábado.',
    },
  ] as Example[],
  pipeline: {
    title: 'Qué hace la IA',
    steps: [
      { label: 'Recepción', description: 'Entra la consulta' },
      { label: 'Lectura', description: 'Saca operación, propiedad, presupuesto y zona' },
      { label: 'Puntaje', description: 'De 0 a 100; define la prioridad' },
      { label: 'Respuesta', description: 'Deja un borrador listo' },
    ],
    working: 'Procesando la consulta de {name}',
  },
  inbox: {
    title: 'Bandeja',
    sorted: 'ordenada por puntaje',
    yours: 'Tus consultas',
    samples: 'Ejemplos procesados por la IA',
    yourTag: 'Tu consulta',
    noName: 'Sin nombre',
  },
  result: {
    score: 'puntaje',
    priority: {
      alta: 'Prioridad alta',
      media: 'Prioridad media',
      baja: 'Prioridad baja',
    } satisfies Record<Priority, string>,
    fields: {
      operacion: 'Operación',
      tipo_propiedad: 'Propiedad',
      presupuesto: 'Presupuesto',
      zona: 'Zona',
      ambientes: 'Ambientes',
    },
    notGiven: 'Sin dato',
    reason: 'Por qué este puntaje',
    reply: 'Respuesta sugerida',
    copy: 'Copiar',
    copied: 'Copiada',
    more: 'Ver detalle',
    less: 'Ocultar detalle',
  },
  values: {
    operacion: {
      venta: 'Venta',
      alquiler: 'Alquiler',
      tasacion: 'Tasación',
      otro: 'Otra',
    } as Record<string, string>,
    tipo_propiedad: {
      departamento: 'Departamento',
      casa: 'Casa',
      terreno: 'Terreno',
      local: 'Local',
      oficina: 'Oficina',
      otro: 'Otra',
    } as Record<string, string>,
  },
  sources: {
    WhatsApp: 'WhatsApp',
    'Formulario web': 'Formulario web',
    MercadoLibre: 'MercadoLibre',
    Instagram: 'Instagram',
  } satisfies Record<LeadSource, string>,
  log: {
    title: 'Registro',
    clear: 'Limpiar',
    waiting: 'Esperando consultas…',
    started: 'Bandeja abierta con {n} consultas de ejemplo ya procesadas',
    received: 'Consulta recibida: {name} ({source})',
    reading: 'Leyendo la consulta con IA…',
    classified: 'Clasificada: {operation} · {property} · {priority} ({score}/100)',
    replied: 'Borrador de respuesta listo',
    done: 'Procesada: {name}',
    failed: 'No se pudo procesar: {name}',
  },
  errors: {
    rateLimited:
      'Llegaste al límite de la demo: 15 consultas por hora. Probá de nuevo en {minutes} min.',
    failed: 'La IA no respondió esta vez. Probá de nuevo en unos segundos.',
    timeout: 'La IA tardó demasiado. Probá de nuevo.',
    network: 'No hay conexión con el servidor. Probá de nuevo.',
  },
  footer: {
    cta: '¿Querés que las consultas de tu negocio lleguen así?',
    book: 'Reservar llamada',
    site: 'fedecione.dev',
  },
  time: 'es-AR',
};

export type Dictionary = typeof es;

const en: Dictionary = {
  meta: {
    title: 'AutoLeads: real estate inquiries read by AI',
    description:
      'Demo: AI reads every inquiry a real estate agency gets, pulls out the details, scores it and drafts the reply. Try it with your own inquiry.',
  },
  header: {
    tagline: 'A real estate agency’s inquiries, read by AI',
    demo: 'Demo',
    switchLabel: 'Español',
    switchHref: '/es',
  },
  intro: {
    title: 'Every inquiry arrives read, scored and with a reply written.',
    body: 'AI pulls the details out of the inquiry, scores it from 0 to 100 and drafts a reply. The inbox has examples already processed; write your own as if you were a client.',
  },
  form: {
    title: 'Your inquiry',
    name: 'Name',
    namePlaceholder: 'Optional',
    channel: 'Comes in through',
    message: 'Message',
    messagePlaceholder:
      'E.g. Hi, I’m looking to rent a 3-room apartment in Belgrano, up to USD 800 a month.',
    examples: 'Or try',
    submit: 'Process inquiry',
    submitting: 'Processing…',
    note: 'Inmobiliaria Palermo is made up. Here you type the inquiry by hand; connecting WhatsApp, the website or MercadoLibre is part of each project.',
  },
  examples: [
    {
      label: 'Buying, with a budget',
      nombre: 'Emily',
      fuente: 'WhatsApp',
      mensaje:
        'Hi! We want to buy a 3-room apartment with parking in Villa Urquiza or Coghlan. Our budget is USD 150,000 and we need to move before March.',
    },
    {
      label: 'Vague rental',
      nombre: 'Mark',
      fuente: 'Instagram',
      mensaje: 'Hi, do you have anything for rent?',
    },
    {
      label: 'Off topic',
      nombre: 'Sophie',
      fuente: 'Formulario web',
      mensaje: 'Hello, do you do moving services? I need to move a fridge on Saturday.',
    },
  ],
  pipeline: {
    title: 'What the AI does',
    steps: [
      { label: 'Received', description: 'The inquiry comes in' },
      { label: 'Reading', description: 'Pulls out operation, property, budget and area' },
      { label: 'Score', description: '0 to 100; it sets the priority' },
      { label: 'Reply', description: 'Leaves a draft ready' },
    ],
    working: 'Processing {name}’s inquiry',
  },
  inbox: {
    title: 'Inbox',
    sorted: 'sorted by score',
    yours: 'Your inquiries',
    samples: 'Examples processed by the AI',
    yourTag: 'Your inquiry',
    noName: 'No name',
  },
  result: {
    score: 'score',
    priority: {
      alta: 'High priority',
      media: 'Medium priority',
      baja: 'Low priority',
    },
    fields: {
      operacion: 'Operation',
      tipo_propiedad: 'Property',
      presupuesto: 'Budget',
      zona: 'Area',
      ambientes: 'Rooms',
    },
    notGiven: 'Not given',
    reason: 'Why this score',
    reply: 'Suggested reply',
    copy: 'Copy',
    copied: 'Copied',
    more: 'Show details',
    less: 'Hide details',
  },
  values: {
    operacion: {
      venta: 'Sale',
      alquiler: 'Rental',
      tasacion: 'Valuation',
      otro: 'Other',
    },
    tipo_propiedad: {
      departamento: 'Apartment',
      casa: 'House',
      terreno: 'Land',
      local: 'Shop',
      oficina: 'Office',
      otro: 'Other',
    },
  },
  sources: {
    WhatsApp: 'WhatsApp',
    'Formulario web': 'Web form',
    MercadoLibre: 'MercadoLibre',
    Instagram: 'Instagram',
  },
  log: {
    title: 'Activity',
    clear: 'Clear',
    waiting: 'Waiting for inquiries…',
    started: 'Inbox opened with {n} sample inquiries already processed',
    received: 'Inquiry received: {name} ({source})',
    reading: 'Reading the inquiry with AI…',
    classified: 'Classified: {operation} · {property} · {priority} ({score}/100)',
    replied: 'Reply draft ready',
    done: 'Processed: {name}',
    failed: 'Could not process: {name}',
  },
  errors: {
    rateLimited:
      'You reached the demo’s limit: 15 inquiries an hour. Try again in {minutes} min.',
    failed: 'The AI didn’t answer this time. Try again in a few seconds.',
    timeout: 'The AI took too long. Try again.',
    network: 'Can’t reach the server. Try again.',
  },
  footer: {
    cta: 'Want your business’s inquiries to arrive like this?',
    book: 'Book a call',
    site: 'fedecione.dev',
  },
  time: 'en-US',
};

export const DICTIONARIES: Record<Lang, Dictionary> = { es, en };
