import { useEffect, useRef, useState } from 'react';
import { LEADERSHIP } from '../data/profile';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const container = timelineRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.62;
      const raw = (viewportMid - rect.top) / Math.max(rect.height, 1);
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollProgress(clamped);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <section
      id="pengalaman"
      aria-labelledby="heading-pengalaman"
      className="border-b border-divider py-16 sm:py-20 lg:py-26"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-maroon-ink uppercase">
            ORGANIZATION &amp; LEADERSHIP
          </p>
          <h2 id="heading-pengalaman" className="section-title mt-2 text-ink">
            Pengalaman Organisasi
          </h2>
          <p className="mx-auto mt-3 max-w-[54ch] text-sm leading-relaxed text-ink-body sm:text-base">
            Rekam jejak kepemimpinan dan digitalisasi alur kerja organisasi
            siswa di SMKN 1 Dukuhturi.
          </p>
        </Reveal>

        <div ref={timelineRef} className="relative mt-14">
          {/* Background spine line: left rail on mobile/tablet, centered on desktop */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-[2px] bg-[#B4C3DA] lg:left-1/2 lg:-translate-x-1/2 dark:bg-divider"
          />

          {/* Scroll-driven progressive filled line (GPU transform scaleY) */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-[2px] origin-top bg-linear-to-b from-navy via-navy to-maroon lg:left-1/2 lg:-translate-x-1/2 dark:from-navy-ink dark:via-navy-ink dark:to-maroon-ink"
            style={{
              transform: `scaleY(${scrollProgress})`,
              transition: 'transform 110ms linear',
            }}
          />

          <ol className="space-y-10 lg:space-y-14">
            {LEADERSHIP.map((item, index) => {
              const isRightOnDesktop = index % 2 === 0;
              const nodeThreshold =
                LEADERSHIP.length === 1
                  ? 0.2
                  : (index + 0.35) / LEADERSHIP.length;
              const isNodeActive = scrollProgress >= nodeThreshold;

              return (
                <li
                  key={`${item.period}-${item.role}`}
                  className="relative grid grid-cols-1 lg:grid-cols-2 lg:gap-12"
                >
                  {/* Progressive milestone node */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 left-4 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 transition-colors duration-200 lg:left-1/2 ${
                      isNodeActive
                        ? 'border-maroon-ink bg-surface'
                        : 'border-[#7E92B0] bg-surface dark:border-divider dark:bg-paper'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                        isNodeActive ? 'bg-maroon-ink' : 'bg-transparent'
                      }`}
                    />
                  </span>

                  {/* Desktop alternating spacer */}
                  {isRightOnDesktop && <div className="hidden lg:block" />}

                  <Reveal
                    delayMs={index * 90}
                    className={`pl-11 lg:pl-0 ${
                      isRightOnDesktop ? 'lg:pl-6' : 'lg:pr-6'
                    }`}
                  >
                    <article className="rounded-[var(--radius-card)] border border-divider bg-surface p-6 shadow-[0_6px_24px_rgba(15,30,61,0.05)] transition-colors duration-200 hover:border-border-control dark:shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
                      <p className="font-mono text-xs font-medium text-maroon-ink">
                        {item.period}
                      </p>
                      <h3 className="mt-1.5 text-lg font-bold text-ink sm:text-xl">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-ink-muted uppercase">
                        {item.organization}
                      </p>

                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-body">
                        {item.points.map((point) => (
                          <li key={point} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-ink"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-divider pt-4">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-md bg-surface-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>

                  {!isRightOnDesktop && <div className="hidden lg:block" />}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
