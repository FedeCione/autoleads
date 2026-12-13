import type { LogEntry as LogEntryType } from '@/types/lead';

const typeColors: Record<LogEntryType['type'], string> = {
  info: 'text-foreground/70',
  success: 'text-success',
  error: 'text-danger',
  processing: 'text-info',
};

export function LogEntryRow({
  entry,
  locale,
}: {
  entry: LogEntryType;
  locale: string;
}) {
  const time = entry.timestamp.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  return (
    <div className={`font-mono text-[11px] leading-5 ${typeColors[entry.type]}`}>
      <span className="text-muted">{time}</span> {entry.message}
    </div>
  );
}
