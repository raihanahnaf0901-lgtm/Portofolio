import { ArrowClockwise, ArrowUp } from '@phosphor-icons/react';
import { NAV_ITEMS, PROFILE } from '../data/profile';

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  return (
    <footer className="border-t border-divider bg-paper pb-24 pt-8 sm:pb-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-sans text-sm font-bold text-ink">
            {PROFILE.fullName}
          </p>
          <p className="mt-0.5 text-xs text-ink-muted">
            {PROFILE.schoolShort} · {PROFILE.domicile}
          </p>
        </div>

        <nav
          aria-label="Navigasi footer"
          className="no-print flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-body"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="inline-flex min-h-11 items-center transition-colors duration-150 hover:text-navy-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="no-print flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-control)] border border-border-control/65 bg-surface px-3 text-xs font-medium text-ink transition-colors duration-150 hover:border-navy hover:bg-navy-tint hover:text-navy-ink"
          >
            <ArrowClockwise size={14} weight="regular" aria-hidden="true" />
            <span>Putar Intro</span>
          </button>

          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-control)] border border-border-control bg-surface px-3.5 text-xs font-medium text-navy-ink transition-colors duration-150 hover:bg-navy-tint"
          >
            <ArrowUp size={15} weight="regular" aria-hidden="true" />
            <span>Kembali ke atas</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
