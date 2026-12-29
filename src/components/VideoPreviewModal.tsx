import { useEffect, useRef, useState } from 'react';
import { ArrowSquareOut, X } from '@phosphor-icons/react';
import { siInstagram, siTiktok } from 'simple-icons';
import { CLIENT_PARTNERS, type AnimationWorkItem } from '../data/profile';

interface VideoPreviewModalProps {
  work: AnimationWorkItem | null;
  onClose: () => void;
}

function PlatformIcon({
  platform,
  size = 14,
}: {
  platform: AnimationWorkItem['platform'];
  size?: number;
}) {
  const icon = platform === 'tiktok' ? siTiktok : siInstagram;
  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={
        platform === 'tiktok'
          ? 'text-ink'
          : 'text-[#C13584] dark:text-[#F472B6]'
      }
    >
      <path d={icon.path} />
    </svg>
  );
}

export function VideoPreviewModal({ work, onClose }: VideoPreviewModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setVideoError(false);
  }, [work?.id]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (work) {
      if (!dialog.open) {
        dialog.showModal();
      }
      const video = videoRef.current;
      if (video) {
        video.currentTime = 0;
        const reducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;
        if (!reducedMotion) {
          void video.play().catch(() => {
            // Autoplay with audio may require manual click in some browsers
          });
        }
      }
    } else {
      videoRef.current?.pause();
      if (dialog.open) {
        dialog.close();
      }
    }
  }, [work]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      videoRef.current?.pause();
      onClose();
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  const requestClose = () => {
    const dialog = dialogRef.current;
    videoRef.current?.pause();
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

  const client = work
    ? CLIENT_PARTNERS.find((partner) => partner.id === work.clientId)
    : undefined;

  return (
    <dialog
      ref={dialogRef}
      onClick={handleBackdropClick}
      aria-labelledby={work ? `video-modal-title-${work.id}` : undefined}
      className="no-print m-auto max-h-[92dvh] w-[min(94vw,860px)] overflow-y-auto rounded-[var(--radius-media)] border border-divider bg-surface p-0 text-ink shadow-2xl"
    >
      {work && (
        <div className="p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4 border-b border-divider pb-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-navy-tint px-2.5 py-1 font-mono text-[11px] font-semibold text-navy-ink">
                  {work.originalUrl && (
                    <PlatformIcon platform={work.platform} size={13} />
                  )}
                  <span>{work.platformLabel}</span>
                </span>
                <span className="font-mono text-xs text-maroon-ink">
                  {work.clientHandle}
                  {work.year ? ` · ${work.year}` : ''}
                </span>
              </div>
              <h3
                id={`video-modal-title-${work.id}`}
                className="mt-2 font-display text-2xl font-medium text-ink sm:text-3xl"
              >
                {work.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={requestClose}
              aria-label="Tutup pemutar cuplikan video"
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-border-control bg-paper text-ink transition-colors duration-150 hover:bg-navy-tint"
            >
              <X size={20} weight="regular" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* Dual-Theme Cinema Player Bezel */}
            <div className="lg:col-span-6">
              <div className="rounded-[var(--radius-card)] border border-[#C2CFE3] bg-linear-to-b from-[#E5EDF8] via-[#EEF2F7] to-[#F3E9EC] p-3 shadow-xs dark:border-[#24314A] dark:from-[#0B1325] dark:via-[#101B33] dark:to-[#1B1119]">
                <div className="mb-2.5 flex items-center justify-between gap-2 px-1 font-mono text-[11px] text-ink-muted">
                  <span className="truncate font-semibold text-ink">
                    {work.clientName}
                  </span>
                  <span className="shrink-0 rounded bg-surface px-2 py-0.5 text-[10px] font-medium text-navy-ink ring-1 ring-divider">
                    Cuplikan {work.clipDuration} / {work.fullDuration}
                  </span>
                </div>

                <div className="relative mx-auto aspect-[9/16] w-[min(100%,300px)] overflow-hidden rounded-[12px] border border-[#C2CFE3] bg-[#0A0E17] dark:border-[#24314A]">
                  {videoError ? (
                    <div className="flex h-full flex-col items-center justify-center gap-3 bg-paper p-5 text-center dark:bg-[#0A1020]">
                      <img
                        src={work.poster}
                        alt={work.title}
                        width={540}
                        height={960}
                        className="h-44 w-auto rounded-lg object-cover"
                      />
                      <p className="text-xs leading-relaxed text-ink-body">
                        Cuplikan video gagal dimuat di browser ini.
                      </p>
                    </div>
                  ) : (
                    <video
                      ref={videoRef}
                      key={work.id}
                      src={work.previewVideo}
                      poster={work.poster}
                      controls
                      playsInline
                      preload="metadata"
                      onError={() => setVideoError(true)}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Client Context & Original Link */}
            <div className="flex flex-col justify-between space-y-5 lg:col-span-6">
              {client && (
                <div className="rounded-xl border border-divider bg-paper p-4">
                  <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-ink-muted uppercase">
                    Klien &amp; Kolaborasi
                  </p>
                  <div className="mt-3 flex items-center gap-3.5">
                    {client.logoShape === 'wide' ? (
                      <div className="flex h-13 w-32 shrink-0 items-center justify-center rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-divider dark:ring-white/15">
                        <img
                          src={client.logo}
                          alt={client.logoAlt}
                          width={client.logoWidth}
                          height={client.logoHeight}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="h-13 w-13 shrink-0 overflow-hidden rounded-full bg-[#09090B] ring-2 ring-divider dark:ring-white/20">
                        <img
                          src={client.logo}
                          alt={client.logoAlt}
                          width={client.logoWidth}
                          height={client.logoHeight}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-ink">{client.name}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {client.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <h4 className="font-mono text-xs font-medium tracking-wide text-ink-muted uppercase">
                  Ringkasan Karya
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-body">
                  {work.summary}
                </p>
              </div>

              <div className="rounded-xl border border-divider bg-paper p-4">
                <h4 className="font-mono text-[11px] font-medium tracking-wide text-ink-muted uppercase">
                  Kutipan Konten
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink">
                  &ldquo;{work.captionExcerpt}&rdquo;
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-3 border-t border-divider pt-4">
                <div>
                  <dt className="font-mono text-[11px] text-ink-muted uppercase">
                    Kategori
                  </dt>
                  <dd className="mt-0.5 text-xs font-semibold text-ink">
                    {work.categoryLabel}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] text-ink-muted uppercase">
                    Durasi Video
                  </dt>
                  <dd className="mt-0.5 text-xs font-semibold text-ink">
                    Cuplikan {work.clipDuration} (Penuh {work.fullDuration})
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-3 border-t border-divider pt-5">
                {work.originalUrl ? (
                  <a
                    href={work.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[var(--radius-control)] bg-navy px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-maroon"
                  >
                    <span>Tonton Video Penuh ({work.platformLabel})</span>
                    <ArrowSquareOut
                      size={16}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(buka di tab baru)</span>
                  </a>
                ) : (
                  <span className="inline-flex min-h-12 flex-1 items-center justify-center rounded-[var(--radius-control)] border border-divider bg-paper px-4 font-mono text-xs font-medium text-ink-muted">
                    Cuplikan Portofolio Klien
                  </span>
                )}

                <button
                  type="button"
                  onClick={requestClose}
                  className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-control)] border border-border-control bg-paper px-4 text-sm font-medium text-ink transition-colors duration-150 hover:bg-navy-tint hover:text-navy-ink"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
