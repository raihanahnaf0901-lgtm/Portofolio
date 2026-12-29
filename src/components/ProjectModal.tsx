import { useEffect, useRef } from 'react';
import { ArrowSquareOut, X } from '@phosphor-icons/react';
import type { ProjectItem } from '../data/profile';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  const requestClose = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      onClose();
    }
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      requestClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClick={handleBackdropClick}
      aria-labelledby={project ? `project-modal-title-${project.id}` : undefined}
      className="no-print m-auto max-h-[88dvh] w-[min(92vw,760px)] overflow-y-auto rounded-[var(--radius-card)] border border-divider bg-surface p-0 text-ink shadow-2xl"
    >
      {project && (
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-divider pb-5">
            <div className="min-w-0">
              <p className="font-mono text-xs text-maroon-ink">
                {project.period} · {project.role}
              </p>
              <h3
                id={`project-modal-title-${project.id}`}
                className="mt-1.5 font-display text-2xl font-medium text-ink sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{project.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={requestClose}
              aria-label="Tutup rincian proyek"
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-border-control bg-paper text-ink transition-colors duration-150 hover:bg-navy-tint"
            >
              <X size={20} weight="regular" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <h4 className="font-mono text-xs font-medium uppercase tracking-wide text-ink-muted">
                  Permasalahan
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-body">
                  {project.problem}
                </p>
              </div>
              <div>
                <h4 className="font-mono text-xs font-medium uppercase tracking-wide text-ink-muted">
                  Solusi &amp; Implementasi
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-body">
                  {project.solution}
                </p>
              </div>
            </div>

            {project.pillars && project.pillars.length > 0 && (
              <div className="border-t border-divider pt-5">
                <h4 className="font-mono text-xs font-medium uppercase tracking-wide text-ink-muted">
                  Rincian Modul &amp; Kontribusi Teknis
                </h4>
                <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.pillars.map((pillar) => (
                    <div
                      key={pillar.label}
                      className="rounded-xl border border-divider bg-paper p-4"
                    >
                      <dt className="text-sm font-bold text-navy-ink">
                        {pillar.label}
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-ink-body">
                        {pillar.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {project.previewMetrics && project.previewMetrics.length > 0 && (
              <div className="border-t border-divider pt-5">
                <h4 className="font-mono text-xs font-medium uppercase tracking-wide text-ink-muted">
                  Ringkasan Spesifikasi
                </h4>
                <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {project.previewMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-divider bg-paper px-3.5 py-3"
                    >
                      <dt className="font-mono text-[11px] text-ink-muted uppercase">
                        {metric.label}
                      </dt>
                      <dd className="mt-1 text-xs font-semibold text-ink sm:text-[13px]">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {project.architectureLayers && project.architectureLayers.length > 0 && (
              <div className="border-t border-divider pt-5">
                <h4 className="font-mono text-xs font-medium uppercase tracking-wide text-ink-muted">
                  Arsitektur End-to-End
                </h4>
                <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.architectureLayers.map((item) => (
                    <div
                      key={item.layer}
                      className="rounded-xl border border-divider bg-paper px-3.5 py-3"
                    >
                      <dt className="font-mono text-xs font-semibold text-navy-ink">
                        {item.layer}
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-ink-body">
                        {item.spec}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div className="border-t border-divider pt-5">
              <h4 className="font-mono text-xs font-medium uppercase tracking-wide text-ink-muted">
                Teknologi yang Digunakan
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-divider bg-surface-subtle px-2.5 py-1 font-mono text-xs text-ink"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-divider pt-5">
              {project.externalLink ? (
                <a
                  href={project.externalLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-control)] bg-navy px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-maroon"
                >
                  <span>{project.externalLink.label}</span>
                  <ArrowSquareOut size={16} weight="regular" aria-hidden="true" />
                  <span className="sr-only">(buka di tab baru)</span>
                </a>
              ) : (
                <span className="font-mono text-xs text-ink-muted">
                  {project.period} · {project.role}
                </span>
              )}

              <button
                type="button"
                onClick={requestClose}
                className="inline-flex min-h-11 items-center rounded-[var(--radius-control)] border border-border-control bg-paper px-4 text-sm font-medium text-ink transition-colors duration-150 hover:bg-navy-tint hover:text-navy-ink"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
