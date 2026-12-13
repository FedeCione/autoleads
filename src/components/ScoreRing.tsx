import { priorityFromScore, type Priority } from '@/lib/priority';

// Same colors as the priority badges, so ring and label always agree.
const COLOR: Record<Priority, string> = {
  alta: 'var(--danger)',
  media: 'var(--warning)',
  baja: 'var(--info)',
};

export function ScoreRing({ score, label }: { score: number; label?: string }) {
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const filled = (score / 100) * circumference;
  const color = COLOR[priorityFromScore(score)];

  return (
    <div className="flex shrink-0 flex-col items-center gap-0.5">
      <div className="relative flex h-10 w-10 items-center justify-center">
        <svg className="-rotate-90" width="40" height="40" viewBox="0 0 40 40" aria-hidden>
          <circle
            cx="20"
            cy="20"
            r={radius}
            fill="none"
            stroke="var(--border)"
            strokeWidth="3"
          />
          <circle
            cx="20"
            cy="20"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeDasharray={`${filled} ${circumference}`}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
            style={{ filter: `drop-shadow(0 0 3px ${color})` }}
          />
        </svg>
        <span className="absolute font-mono text-[11px] font-semibold">
          {score}
        </span>
      </div>
      {label && (
        <span className="font-mono text-[9px] uppercase tracking-wider text-muted">
          {label}
        </span>
      )}
    </div>
  );
}
