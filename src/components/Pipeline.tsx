import { fill, type Dictionary } from '@/i18n/dictionaries';
import type { PipelineStatus } from '@/types/lead';

const card: Record<PipelineStatus, string> = {
  pending: 'border-border bg-surface',
  active:
    'border-accent/40 bg-gradient-to-r from-accent/[0.08] to-accent/[0.03] animate-glow',
  completed:
    'border-success/30 bg-gradient-to-r from-success/[0.06] to-transparent',
  error: 'border-danger/30 bg-danger/[0.06]',
};

const dot: Record<PipelineStatus, string> = {
  pending: 'border-muted/60 bg-transparent',
  active: 'border-accent bg-accent shadow-[0_0_8px_var(--accent-glow)]',
  completed: 'border-success bg-success',
  error: 'border-danger bg-danger',
};

function statusOf(index: number, step: number | null): PipelineStatus {
  if (step === null) return 'pending';
  if (index < step) return 'completed';
  return index === step ? 'active' : 'pending';
}

/** The four things that happen to an inquiry, lit up while one is processed. */
export function Pipeline({
  t,
  step,
  working,
}: {
  t: Dictionary;
  step: number | null;
  working: string | null;
}) {
  return (
    <div className="border-b border-border px-4 py-3 sm:px-6">
      <div className="mb-2 flex items-center justify-between gap-3">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted">
          {t.pipeline.title}
        </h2>
        <p aria-live="polite" className="truncate font-mono text-[11px] text-info">
          {working ? fill(t.pipeline.working, { name: working }) : ''}
        </p>
      </div>
      <ol className="grid grid-cols-2 gap-1.5 md:grid-cols-4">
        {t.pipeline.steps.map((item, i) => {
          const status = statusOf(i, step);
          return (
            <li
              key={item.label}
              aria-current={status === 'active' ? 'step' : undefined}
              className={`rounded-lg border px-2.5 py-2 transition-all duration-500 ${card[status]}`}
            >
              <div className="flex items-center gap-1.5">
                <span
                  className={`h-2 w-2 shrink-0 rounded-full border transition-all duration-500 ${dot[status]}`}
                />
                <span className="text-xs font-medium text-foreground">
                  {item.label}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] leading-snug text-muted">
                {item.description}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
