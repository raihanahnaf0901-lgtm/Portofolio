import { ArrowSquareOut, FileText, Medal } from '@phosphor-icons/react';
import { ACHIEVEMENTS } from '../data/profile';
import { Reveal } from './Reveal';

export function AchievementsSection() {
  return (
    <section
      id="prestasi"
      aria-labelledby="heading-prestasi"
      className="border-b border-divider py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-maroon-ink uppercase">
            VERIFIED AWARDS
          </p>
          <h2 id="heading-prestasi" className="section-title mt-2 text-ink">
            Prestasi &amp; Piagam Nasional
          </h2>
          <p className="mx-auto mt-3 max-w-[54ch] text-sm leading-relaxed text-ink-body sm:text-base">
            Penghargaan tingkat nasional jenjang SMA/MA/SMK dilengkapi nomor
            piagam resmi dan salinan dokumen PDF yang dapat diverifikasi.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((award, idx) => (
            <Reveal key={award.id} delayMs={idx * 100}>
              <article className="flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-divider bg-surface p-6 shadow-[0_6px_24px_rgba(15,30,61,0.05)] sm:p-7 dark:shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-maroon-tint px-3 py-1 font-mono text-xs font-semibold text-maroon-ink">
                      <Medal size={15} weight="regular" aria-hidden="true" />
                      <span>
                        {award.medal} · {award.predicate}
                      </span>
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      {award.date}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-medium text-ink sm:text-2xl">
                    {award.field}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-ink-body">
                    {award.event}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {award.level} · {award.organizer} ({award.foundation}) ·{' '}
                    {award.location}
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="rounded-lg border border-divider bg-paper px-3.5 py-2.5">
                    <p className="font-mono text-[11px] text-ink-muted">
                      Nomor Piagam Resmi
                    </p>
                    <p className="mt-0.5 wrap-anywhere font-mono text-xs font-medium text-ink">
                      {award.certificateNumber}
                    </p>
                  </div>

                  <div className="no-print">
                    <a
                      href={award.certificatePdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-control)] border border-border-control bg-surface px-4 text-xs font-semibold text-navy-ink transition-colors duration-150 hover:border-navy hover:bg-navy-tint"
                    >
                      <FileText size={16} weight="regular" aria-hidden="true" />
                      <span>Buka Piagam Resmi (PDF)</span>
                      <ArrowSquareOut
                        size={14}
                        weight="regular"
                        aria-hidden="true"
                      />
                      <span className="sr-only">(buka di tab baru)</span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
