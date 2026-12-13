'use client';

import { useState } from 'react';
import type { Dictionary, Example } from '@/i18n/dictionaries';
import { LEAD_SOURCES, type Lead, type LeadSource } from '@/types/lead';

const SOURCE_TAG: Record<LeadSource, string> = {
  WhatsApp: 'WA',
  'Formulario web': 'WEB',
  MercadoLibre: 'ML',
  Instagram: 'IG',
};

const SOURCE_COLOR: Record<LeadSource, string> = {
  WhatsApp: 'text-success',
  'Formulario web': 'text-accent',
  MercadoLibre: 'text-warning',
  Instagram: 'text-danger',
};

const field =
  'w-full rounded border border-border bg-surface-elevated px-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none disabled:opacity-50';

export function InquiryForm({
  t,
  busy,
  error,
  onSubmit,
}: {
  t: Dictionary;
  busy: boolean;
  error: string | null;
  onSubmit: (lead: Omit<Lead, 'id'>) => Promise<boolean>;
}) {
  const [nombre, setNombre] = useState('');
  const [fuente, setFuente] = useState<LeadSource>('WhatsApp');
  const [mensaje, setMensaje] = useState('');
  const ready = mensaje.trim().length >= 3 && !busy;

  function pickExample(example: Example) {
    setNombre(example.nombre);
    setFuente(example.fuente);
    setMensaje(example.mensaje);
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!ready) return;
    const ok = await onSubmit({
      nombre: nombre.trim(),
      fuente,
      mensaje: mensaje.trim(),
    });
    if (ok) {
      setNombre('');
      setMensaje('');
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby="inquiry-title"
      className="space-y-4 p-4 sm:p-6"
    >
      <h2
        id="inquiry-title"
        className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted"
      >
        {t.form.title}
      </h2>

      <label className="block">
        <span className="mb-1 block text-xs text-muted">{t.form.name}</span>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder={t.form.namePlaceholder}
          maxLength={100}
          autoComplete="off"
          disabled={busy}
          className={field}
        />
      </label>

      <fieldset disabled={busy}>
        <legend className="mb-1 text-xs text-muted">{t.form.channel}</legend>
        <div className="grid grid-cols-2 gap-1.5">
          {LEAD_SOURCES.map((source) => (
            <label
              key={source}
              className={`flex cursor-pointer items-center gap-2 rounded border px-2.5 py-1.5 text-xs transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent ${
                fuente === source
                  ? 'border-accent/60 bg-accent/10 text-foreground'
                  : 'border-border bg-surface-elevated text-foreground/70 hover:border-muted'
              }`}
            >
              <input
                type="radio"
                name="fuente"
                value={source}
                checked={fuente === source}
                onChange={() => setFuente(source)}
                className="sr-only"
              />
              <span
                className={`font-mono text-[10px] font-bold ${SOURCE_COLOR[source]}`}
              >
                {SOURCE_TAG[source]}
              </span>
              {t.sources[source]}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="mb-1 block text-xs text-muted">{t.form.message}</span>
        <textarea
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          placeholder={t.form.messagePlaceholder}
          maxLength={1000}
          rows={3}
          required
          disabled={busy}
          className={`${field} resize-y`}
        />
      </label>

      <div>
        <p className="text-xs text-muted">{t.form.examples}</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {t.examples.map((example) => (
            <button
              key={example.label}
              type="button"
              onClick={() => pickExample(example)}
              disabled={busy}
              className="rounded-full border border-dashed border-border px-2.5 py-1 text-xs text-foreground/70 transition-colors hover:border-accent hover:text-accent disabled:opacity-50"
            >
              {example.label}
            </button>
          ))}
        </div>
      </div>

      {/* On short laptop screens the column scrolls; the button stays in view. */}
      <div className="space-y-2 lg:sticky lg:bottom-0 lg:-mx-6 lg:border-t lg:border-border lg:bg-background lg:px-6 lg:py-3">
        <button
          type="submit"
          disabled={!ready}
          className="w-full rounded bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-dim disabled:opacity-50"
        >
          {busy ? t.form.submitting : t.form.submit}
        </button>

        {error && (
          <p
            role="alert"
            className="rounded border border-danger/30 bg-danger/[0.06] px-3 py-2 text-xs text-danger"
          >
            {error}
          </p>
        )}
      </div>

      <p className="text-[11px] leading-relaxed text-muted">{t.form.note}</p>
    </form>
  );
}
