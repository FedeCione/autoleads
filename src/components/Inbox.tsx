import type { Dictionary } from '@/i18n/dictionaries';
import type { ProcessedLead } from '@/types/lead';
import { ResultCard } from '@/components/ResultCard';

function Group({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="flex items-baseline justify-between gap-2 border-b border-border/60 bg-surface/60 px-4 py-2 sm:px-6">
        <h3 className="text-xs font-medium text-foreground/80">{title}</h3>
        {note && <span className="text-[11px] text-muted">{note}</span>}
      </div>
      {children}
    </section>
  );
}

export function Inbox({
  t,
  mine,
  examples,
  openId,
  onToggle,
}: {
  t: Dictionary;
  mine: ProcessedLead[];
  examples: ProcessedLead[];
  openId: string | null;
  onToggle: (id: string) => void;
}) {
  const card = (result: ProcessedLead) => (
    <ResultCard
      key={result.id}
      t={t}
      result={result}
      open={openId === result.id}
      onToggle={() => onToggle(result.id)}
    />
  );

  return (
    <div className="log-scroll flex-1 lg:min-h-0 lg:overflow-y-auto">
      <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-6">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted">
          {t.inbox.title}
        </h2>
        <span className="rounded-full bg-accent/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
          {mine.length + examples.length}
        </span>
      </div>
      {mine.length > 0 && <Group title={t.inbox.yours}>{mine.map(card)}</Group>}
      <Group title={t.inbox.samples} note={t.inbox.sorted}>
        {examples.map(card)}
      </Group>
    </div>
  );
}
