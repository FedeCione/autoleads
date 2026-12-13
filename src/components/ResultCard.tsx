'use client';

import { useState } from 'react';
import type { Dictionary } from '@/i18n/dictionaries';
import type { ProcessedLead } from '@/types/lead';
import { Badge } from '@/components/Badge';
import { ScoreRing } from '@/components/ScoreRing';

const FIELDS = [
  'operacion',
  'tipo_propiedad',
  'presupuesto',
  'zona',
  'ambientes',
] as const;

export function ResultCard({
  t,
  result,
  open,
  onToggle,
}: {
  t: Dictionary;
  result: ProcessedLead;
  open: boolean;
  onToggle: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const name = result.nombre || t.inbox.noName;
  const detailId = `${result.id}-detail`;

  const label = (key: (typeof FIELDS)[number]) => {
    const raw = result[key];
    if (key === 'operacion') return t.values.operacion[raw] ?? raw;
    if (key === 'tipo_propiedad') return t.values.tipo_propiedad[raw] ?? raw;
    return raw;
  };

  async function copyReply() {
    try {
      await navigator.clipboard.writeText(result.respuesta_sugerida);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the text stays on screen to select by hand.
    }
  }

  return (
    <article
      id={result.id}
      className={`border-b border-border/60 last:border-b-0 ${
        result.fromVisitor ? 'bg-accent/[0.04]' : ''
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={detailId}
        className="flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-elevated/50 sm:px-6"
      >
        <ScoreRing score={result.score} label={t.result.score} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-sm font-medium">{name}</span>
            <Badge variant={result.prioridad}>
              {t.result.priority[result.prioridad]}
            </Badge>
            <Badge variant="neutral">{t.sources[result.fuente]}</Badge>
            {result.fromVisitor && (
              <span className="font-mono text-[10px] font-semibold text-accent">
                {t.inbox.yourTag}
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-foreground/85">{result.intencion}</p>
          {!open && (
            <p className="mt-0.5 line-clamp-1 text-xs text-muted">
              “{result.mensaje}”
            </p>
          )}
        </div>
        <span
          aria-hidden
          className={`mt-1 text-xs text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        >
          ▼
        </span>
      </button>

      {open && (
        <div
          id={detailId}
          className="space-y-3 px-4 pb-4 sm:px-6 sm:pl-[5.25rem]"
        >
          <blockquote className="border-l-2 border-border pl-3 text-sm leading-relaxed text-foreground/75">
            {result.mensaje}
          </blockquote>

          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:grid-cols-3">
            {FIELDS.map((key) => (
              <div key={key}>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  {t.result.fields[key]}
                </dt>
                <dd className="mt-0.5 text-foreground">
                  {label(key) || (
                    <span className="text-muted">{t.result.notGiven}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
              {t.result.reason}
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-foreground/80">
              {result.razon_score}
            </p>
          </div>

          <div className="rounded-lg border border-accent/20 bg-gradient-to-br from-accent/[0.05] to-transparent p-3">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                {t.result.reply}
              </p>
              <button
                type="button"
                onClick={copyReply}
                className="rounded border border-border px-2 py-0.5 font-mono text-[10px] text-foreground/70 transition-colors hover:border-muted hover:text-foreground"
              >
                {copied ? t.result.copied : t.result.copy}
              </button>
            </div>
            <p className="text-sm leading-relaxed text-foreground">
              {result.respuesta_sugerida}
            </p>
          </div>
        </div>
      )}
    </article>
  );
}
