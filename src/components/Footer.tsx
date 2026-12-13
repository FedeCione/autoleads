import type { Dictionary } from '@/i18n/dictionaries';

export function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className="relative border-t border-border bg-surface px-4 py-3 text-center sm:px-6">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
      <span className="text-xs text-muted">{t.footer.cta} </span>
      <a
        href="https://fedecione-portfolio.vercel.app#contact"
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs font-medium text-accent transition-colors hover:text-info"
      >
        {t.footer.book}
      </a>
      <span className="text-xs text-muted"> · </span>
      <a
        href="https://fedecione-portfolio.vercel.app"
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-muted transition-colors hover:text-foreground"
      >
        {t.footer.site}
      </a>
    </footer>
  );
}
