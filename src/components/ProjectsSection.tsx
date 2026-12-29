import { useCallback, useRef, useState } from 'react';
import { ArrowSquareOut } from '@phosphor-icons/react';
import {
  ANIMATION_WORKS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/profile';
import { ClientAnimationShowcase } from './ClientAnimationShowcase';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';

type FilterValue = 'all' | ProjectCategory | 'video-animasi';

const FILTERS: Array<{ value: FilterValue; label: string }> = [
  { value: 'all', label: 'Semua' },
  { value: 'mobile-game', label: 'Mobile & Game' },
  { value: 'web-backend', label: 'Web & Backend' },
  { value: 'video-animasi', label: 'Video Animasi' },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const showAnimationWorks = filter === 'all' || filter === 'video-animasi';
  const filtered =
    filter === 'video-animasi'
      ? []
      : filter === 'all'
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === filter);

  const totalDisplayed =
    filtered.length + (showAnimationWorks ? ANIMATION_WORKS.length : 0);

  const featured = filtered.find((project) => project.featured);
  const secondary = filtered.filter((project) => !project.featured);

  const openModal = (
    project: ProjectItem,
    buttonEl: HTMLButtonElement | null
  ) => {
    triggerRef.current = buttonEl;
    setActiveProject(project);
  };

  const closeModal = useCallback(() => {
    setActiveProject(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  return (
    <section
      id="proyek"
      aria-labelledby="heading-proyek"
      className="border-b border-divider py-16 sm:py-20 lg:py-26"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-maroon-ink uppercase">
            PORTFOLIO
          </p>
          <h2 id="heading-proyek" className="section-title mt-2 text-ink">
            Selected Works
          </h2>

          <div
            role="group"
            aria-label="Filter kategori proyek"
            className="no-print mt-6 flex flex-wrap justify-center gap-2"
          >
            {FILTERS.map((item) => {
              const selected = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(item.value)}
                  className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors duration-150 ${
                    selected
                      ? 'border-navy bg-navy text-white'
                      : 'border-border-control/65 bg-surface text-ink-body hover:border-navy-ink hover:bg-navy-tint hover:text-navy-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <p role="status" aria-live="polite" className="sr-only">
          Menampilkan {totalDisplayed} karya portofolio.
        </p>

        {totalDisplayed === 0 ? (
          <div className="mt-10 rounded-[var(--radius-card)] border border-divider bg-surface p-8 text-center">
            <p className="text-base font-medium text-ink">
              Belum ada proyek pada kategori ini.
            </p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="mt-4 inline-flex min-h-11 items-center rounded-[var(--radius-control)] bg-navy px-4 text-sm font-semibold text-white hover:bg-navy-hover"
            >
              Tampilkan Semua Proyek
            </button>
          </div>
        ) : (
          <>
          {filtered.length > 0 && (
          <div className="mt-12 space-y-8">
            {/* Flagship Featured Project: Aplikasi Rainara with 9:16 banner harmoniously framed */}
            {featured && (
              <Reveal>
                <article className="overflow-hidden rounded-[var(--radius-card)] border border-divider bg-surface shadow-[0_10px_32px_rgba(15,30,61,0.06)] dark:shadow-[0_12px_34px_rgba(0,0,0,0.38)]">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="flex flex-col bg-[#0D1225] p-6 text-white sm:p-8 lg:col-span-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-[#7A1C24] px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                            PROYEK UTAMA
                          </span>
                          <span className="font-mono text-xs text-[#CBD5E1]">
                            {featured.period}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-2xl font-medium text-white sm:text-3xl">
                          {featured.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#93B4F5]">
                          {featured.role}
                        </p>
                      </div>

                      {featured.image && (
                        <div className="flex flex-1 items-center justify-center pt-6 pb-2 lg:pt-8 lg:pb-4">
                          <div className="aspect-square w-full max-w-[350px] overflow-hidden">
                            <img
                              src={featured.image}
                              alt={featured.imageAlt ?? featured.title}
                              width={1125}
                              height={2000}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover object-[50%_32%]"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right Details Panel */}
                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                      <div>
                        <p className="text-sm leading-relaxed text-ink-body sm:text-base">
                          {featured.summary}
                        </p>

                        {featured.pillars && (
                          <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                            {featured.pillars.map((pillar) => (
                              <div
                                key={pillar.label}
                                className="border-t border-divider pt-3"
                              >
                                <dt className="text-sm font-bold text-ink">
                                  {pillar.label}
                                </dt>
                                <dd className="mt-1 text-xs leading-relaxed text-ink-body sm:text-[13px]">
                                  {pillar.detail}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        )}
                      </div>

                      <div className="mt-6 border-t border-divider pt-5">
                        <ul className="flex flex-wrap gap-1.5">
                          {featured.stack.slice(0, 8).map((tech) => (
                            <li
                              key={tech}
                              className="rounded-md bg-surface-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
                            >
                              {tech}
                            </li>
                          ))}
                          {featured.stack.length > 8 && (
                            <li className="rounded-md border border-divider px-2.5 py-1 font-mono text-[11px] text-ink-muted">
                              +{featured.stack.length - 8} lainnya
                            </li>
                          )}
                        </ul>

                        <div className="no-print mt-5">
                          <button
                            type="button"
                            onClick={(e) => openModal(featured, e.currentTarget)}
                            className="inline-flex min-h-11 w-full items-center justify-center rounded-[var(--radius-control)] bg-navy px-5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-maroon sm:w-auto"
                          >
                            VIEW DETAILS
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            {/* Secondary Projects Grid with crisp unobstructed 16:9 banners */}
            {secondary.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {secondary.map((project, idx) => (
                  <Reveal key={project.id} delayMs={idx * 80}>
                    <article className="flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-divider bg-surface shadow-[0_6px_24px_rgba(15,30,61,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-border-control dark:shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
                      <div>
                        {project.image && (
                          <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-divider bg-[#0B1325]">
                            <img
                              src={project.image}
                              alt={project.imageAlt ?? project.title}
                              width={2000}
                              height={1125}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                            />
                          </div>
                        )}

                        <div className="p-6 pb-4">
                          <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
                            <span>{project.period}</span>
                            <span className="rounded bg-navy-tint px-2 py-0.5 font-medium text-navy-ink">
                              {project.role}
                            </span>
                          </div>

                          <h3 className="project-title mt-3 font-bold text-ink">
                            {project.title}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-ink-muted">
                            {project.subtitle}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-ink-body">
                            {project.summary}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-6 pt-2">
                        <ul className="flex flex-wrap gap-1.5 border-t border-divider pt-4">
                          {project.stack.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-md bg-surface-subtle px-2 py-0.5 font-mono text-[11px] font-medium text-ink"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>

                        <div className="no-print mt-4 flex flex-col gap-2">
                          <button
                            type="button"
                            onClick={(e) => openModal(project, e.currentTarget)}
                            className="inline-flex min-h-11 w-full items-center justify-center rounded-[var(--radius-control)] border border-border-control bg-surface px-4 font-mono text-xs font-semibold tracking-wider text-ink transition-colors duration-150 hover:border-navy hover:bg-navy hover:text-white"
                          >
                            VIEW DETAILS
                          </button>

                          {project.externalLink && (
                            <a
                              href={project.externalLink.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-[var(--radius-control)] bg-maroon-tint px-3 text-xs font-semibold text-maroon-ink transition-colors duration-150 hover:bg-maroon hover:text-white"
                            >
                              <span>
                                {project.externalLink.shortLabel ??
                                  project.externalLink.label}
                              </span>
                              <ArrowSquareOut
                                size={14}
                                weight="regular"
                                aria-hidden="true"
                              />
                              <span className="sr-only">(buka di tab baru)</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
          )}

          {showAnimationWorks && (
            <ClientAnimationShowcase standalone={filter === 'video-animasi'} />
          )}
          </>
        )}
      </div>

      <ProjectModal project={activeProject} onClose={closeModal} />
    </section>
  );
}
