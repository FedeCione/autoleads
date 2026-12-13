'use client';

import { useEffect, useMemo, useState } from 'react';
import { track } from '@vercel/analytics';
import { sampleResults } from '@/data/sampleResults';
import { DICTIONARIES, fill } from '@/i18n/dictionaries';
import type { Lang } from '@/i18n/langs';
import type { Lead, LogEntry, ProcessedLead } from '@/types/lead';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { InquiryForm } from '@/components/InquiryForm';
import { Pipeline } from '@/components/Pipeline';
import { Inbox } from '@/components/Inbox';
import { ActivityLog } from '@/components/ActivityLog';

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// The server tries up to three models, 20 s each.
const REQUEST_TIMEOUT_MS = 65_000;

/** An error whose message is already written for the visitor. */
class ShownError extends Error {}

let nextId = 0;

export function Dashboard({ lang }: { lang: Lang }) {
  const t = DICTIONARIES[lang];
  const examples = useMemo(() => sampleResults(lang), [lang]);
  const [mine, setMine] = useState<ProcessedLead[]>([]);
  const [openId, setOpenId] = useState<string | null>(examples[0]?.id ?? null);
  const [step, setStep] = useState<number | null>(null);
  const [working, setWorking] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);

  function addLog(message: string, type: LogEntry['type'] = 'info') {
    setLogs((prev) => [
      ...prev,
      { id: `log-${nextId++}`, timestamp: new Date(), message, type },
    ]);
  }

  // Timestamps come from the visitor's clock, so the first entry is added
  // after hydration, once.
  useEffect(() => {
    const entry: LogEntry = {
      id: 'log-start',
      timestamp: new Date(),
      message: fill(t.log.started, { n: examples.length }),
      type: 'info',
    };
    setLogs((prev) => (prev.length > 0 ? prev : [entry]));
  }, [t, examples.length]);

  // Bring a new result into view; on phones it lands below the form.
  useEffect(() => {
    if (openId?.startsWith('mine-')) {
      document
        .getElementById(openId)
        ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [openId]);

  async function processInquiry(lead: Omit<Lead, 'id'>): Promise<boolean> {
    const id = `mine-${nextId++}`;
    const who = lead.nombre || t.inbox.noName;
    setError(null);
    setWorking(who);
    setStep(0);
    addLog(fill(t.log.received, { name: who, source: t.sources[lead.fuente] }));
    await delay(400);

    setStep(1);
    addLog(t.log.reading, 'processing');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const res = await fetch('/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, lead }),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const minutes = Math.max(1, Math.ceil((data.resetIn ?? 0) / 60_000));
        throw new ShownError(
          data.error === 'rate_limited'
            ? fill(t.errors.rateLimited, { minutes })
            : t.errors.failed,
        );
      }
      const result = data.result as Omit<ProcessedLead, keyof Lead>;

      setStep(2);
      addLog(
        fill(t.log.classified, {
          operation: t.values.operacion[result.operacion] ?? result.operacion,
          property:
            t.values.tipo_propiedad[result.tipo_propiedad] ??
            result.tipo_propiedad,
          priority: t.result.priority[result.prioridad],
          score: result.score,
        }),
      );
      await delay(600);

      setStep(3);
      addLog(t.log.replied, 'processing');
      await delay(400);

      setMine((prev) => [{ ...lead, ...result, id, fromVisitor: true }, ...prev]);
      setOpenId(id);
      addLog(fill(t.log.done, { name: who }), 'success');
      track('lead_processed', {
        prioridad: result.prioridad,
        score: result.score,
        lang,
      });
      return true;
    } catch (err) {
      const message =
        err instanceof ShownError
          ? err.message
          : err instanceof DOMException && err.name === 'AbortError'
            ? t.errors.timeout
            : t.errors.network;
      setError(message);
      addLog(`${fill(t.log.failed, { name: who })}: ${message}`, 'error');
      return false;
    } finally {
      clearTimeout(timer);
      setStep(null);
      setWorking(null);
    }
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background lg:h-dvh">
      <Header t={t} />

      <main className="grid flex-1 grid-cols-1 lg:min-h-0 lg:grid-cols-[minmax(360px,420px)_1fr]">
        <section className="log-scroll border-b border-border lg:min-h-0 lg:overflow-y-auto lg:border-b-0 lg:border-r">
          <div className="px-4 pt-5 sm:px-6">
            <h1 className="text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
              {t.intro.title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-foreground/70">
              {t.intro.body}
            </p>
          </div>
          <InquiryForm
            t={t}
            busy={step !== null}
            error={error}
            onSubmit={processInquiry}
          />
        </section>

        <section className="flex flex-col lg:min-h-0">
          <Pipeline t={t} step={step} working={working} />
          <Inbox
            t={t}
            mine={mine}
            examples={examples}
            openId={openId}
            onToggle={(id) => setOpenId((current) => (current === id ? null : id))}
          />
        </section>
      </main>

      <div className="hidden h-24 shrink-0 border-t border-border bg-surface/80 lg:block">
        <ActivityLog t={t} logs={logs} onClear={() => setLogs([])} />
      </div>

      <Footer t={t} />
    </div>
  );
}
