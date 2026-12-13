import type { Priority } from '@/lib/priority';

export const LEAD_SOURCES = [
  'WhatsApp',
  'Formulario web',
  'MercadoLibre',
  'Instagram',
] as const;

export type LeadSource = (typeof LEAD_SOURCES)[number];

export interface Lead {
  id: string;
  nombre: string;
  fuente: LeadSource;
  mensaje: string;
}

export interface ProcessedLead extends Lead {
  operacion: string;
  tipo_propiedad: string;
  presupuesto: string;
  zona: string;
  ambientes: string;
  intencion: string;
  prioridad: Priority;
  score: number;
  razon_score: string;
  respuesta_sugerida: string;
  /** Written by the visitor, not one of the processed examples. */
  fromVisitor?: boolean;
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  message: string;
  type: 'info' | 'success' | 'error' | 'processing';
}

export type PipelineStatus = 'pending' | 'active' | 'completed' | 'error';
