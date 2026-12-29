import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowSquareOut,
  ArrowsOutSimple,
  CaretLeft,
  CaretRight,
  Pause,
  Play,
  SpeakerHigh,
  SpeakerSlash,
} from '@phosphor-icons/react';
import { siInstagram, siTiktok } from 'simple-icons';
import {
  ANIMATION_WORKS,
  CLIENT_PARTNERS,
  type AnimationWorkItem,
  type ClientPartner,
} from '../data/profile';
import { Reveal } from './Reveal';
import { VideoPreviewModal } from './VideoPreviewModal';

interface ClientVideoCardProps {
  partner: ClientPartner;
  works: AnimationWorkItem[];
  unmutedClientId: string | null;
  modalOpen: boolean;
  onToggleMute: (clientId: string) => void;
  onOpenModal: (work: AnimationWorkItem, triggerEl: HTMLButtonElement | null) => void;
}

interface DeckTransition {
  leavingId: string | null;
  enteringId: string | null;
  direction: 'next' | 'prev';
  fromX: number;
  fromRot: number;
}

function PlatformMiniMark({
  platform,
}: {
  platform: AnimationWorkItem['platform'];
}) {
  const icon = platform === 'tiktok' ? siTiktok : siInstagram;
  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={12}
      height={12}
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

function ClientLogoBadge({ partner }: { partner: ClientPartner }) {
  if (partner.logoShape === 'wide') {
    return (
      <div className="flex h-12 w-30 shrink-0 items-center justify-center rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-divider dark:ring-white/15">
        <img
          src={partner.logo}
          alt={partner.logoAlt}
          width={partner.logoWidth}
          height={partner.logoHeight}
          loading="lazy"
          decoding="async"
          className="max-h-full max-w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#09090B] ring-2 ring-divider dark:ring-white/20">
      <img
        src={partner.logo}
        alt={partner.logoAlt}
        width={partner.logoWidth}
        height={partner.logoHeight}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </div>
  );
}

function ClientVideoCard({
  partner,
  works,
  unmutedClientId,
  modalOpen,
  onToggleMute,
  onOpenModal,
}: ClientVideoCardProps) {
  const isDeck = works.length > 1;
  const [activeIndex, setActiveIndex] = useState(0);
  const [navDirection, setNavDirection] = useState<'next' | 'prev'>('next');
  const [deckMotion, setDeckMotion] = useState<DeckTransition | null>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoReadyId, setVideoReadyId] = useState<string | null>(null);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const motionTimerRef = useRef<number | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(
    null
  );
  const didSwipeRef = useRef(false);

  const activeWork = works[activeIndex] ?? works[0];
  const isMuted = unmutedClientId !== partner.id;
  const hasVideoError = Boolean(failedIds[activeWork.id]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    return () => {
      if (motionTimerRef.current !== null) {
        clearTimeout(motionTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || hasVideoError) return;

    video.muted = isMuted;

    if (modalOpen || !inView || userPaused || reducedMotion) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    void video
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        setIsPlaying(false);
      });
  }, [activeWork.id, hasVideoError, inView, isMuted, modalOpen, reducedMotion, userPaused]);

  const navigateTo = useCallback(
    (nextIndex: number, direction: 'next' | 'prev', fromX = 0) => {
      if (nextIndex === activeIndex) return;
      const currentWork = works[activeIndex];
      const targetWork = works[nextIndex];

      setNavDirection(direction);
      setActiveIndex(nextIndex);
      setUserPaused(false);
      setVideoReadyId(null);

      if (!reducedMotion && isDeck) {
        if (motionTimerRef.current !== null) {
          clearTimeout(motionTimerRef.current);
        }
        setDeckMotion({
          leavingId: direction === 'next' ? currentWork.id : null,
          enteringId: direction === 'prev' ? targetWork.id : null,
          direction,
          fromX,
          fromRot: fromX * 0.04,
        });
        motionTimerRef.current = window.setTimeout(() => {
          setDeckMotion(null);
        }, 410);
      }
    },
    [activeIndex, isDeck, reducedMotion, works]
  );

  const goNext = useCallback(
    (fromX = 0) => {
      const nextIdx = (activeIndex + 1) % works.length;
      navigateTo(nextIdx, 'next', fromX);
    },
    [activeIndex, navigateTo, works.length]
  );

  const goPrev = useCallback(() => {
    const prevIdx = (activeIndex - 1 + works.length) % works.length;
    navigateTo(prevIdx, 'prev', 0);
  }, [activeIndex, navigateTo, works.length]);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video || hasVideoError) return;

    if (video.paused) {
      setUserPaused(false);
      void video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setUserPaused(true);
      video.pause();
      setIsPlaying(false);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDeck) return;
    if ((e.target as HTMLElement).closest('button, a')) return;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      pointerId: e.pointerId,
    };
    didSwipeRef.current = false;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDeck || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 6) {
      const clamped = Math.max(-135, Math.min(135, dx));
      setDragX(clamped);
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDeck || !dragStartRef.current) return;
    if (e.currentTarget.hasPointerCapture(dragStartRef.current.pointerId)) {
      e.currentTarget.releasePointerCapture(dragStartRef.current.pointerId);
    }
    const threshold = 48;
    const releasedX = dragX;
    dragStartRef.current = null;
    setIsDragging(false);
    setDragX(0);

    if (releasedX <= -threshold) {
      didSwipeRef.current = true;
      goNext(releasedX);
    } else if (releasedX >= threshold) {
      didSwipeRef.current = true;
      goPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!isDeck) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  const formattedIndex = `${String(activeIndex + 1).padStart(2, '0')} / ${String(
    works.length
  ).padStart(2, '0')}`;

  const dragProgress = Math.min(Math.abs(dragX) / 110, 1);

  return (
    <article className="flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-divider bg-surface shadow-[0_8px_28px_rgba(15,30,61,0.06)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.36)]">
      {/* Client Identity Header */}
      <div className="flex items-center justify-between gap-3 border-b border-divider px-5 py-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3.5">
          <ClientLogoBadge partner={partner} />
          <div className="min-w-0">
            <h4 className="truncate text-base font-bold text-ink">
              {partner.name}
            </h4>
            <p className="truncate text-xs text-ink-muted">{partner.subtitle}</p>
          </div>
        </div>

        <span
          className={`shrink-0 rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold ${
            isDeck
              ? 'bg-maroon-tint text-maroon-ink'
              : 'bg-navy-tint text-navy-ink'
          }`}
        >
          {isDeck ? `Deck · ${works.length} Video` : '1 Video'}
        </span>
      </div>

      {/* Dual-Theme Video / Stacked Deck Stage */}
      <div
        ref={stageRef}
        role={isDeck ? 'region' : undefined}
        aria-roledescription={isDeck ? 'carousel' : undefined}
        aria-label={
          isDeck
            ? `Galeri deck video animasi ${partner.name}`
            : `Cuplikan video animasi ${partner.name}`
        }
        tabIndex={isDeck ? 0 : undefined}
        onKeyDown={handleKeyDown}
        className="no-print relative flex flex-col items-center justify-between overflow-hidden border-b border-divider bg-linear-to-b from-[#E5EDF8] via-[#EEF2F7] to-[#F3E9EC] px-4 py-6 sm:px-6 sm:py-7 dark:from-[#0B1325] dark:via-[#101B33] dark:to-[#1B1119]"
      >
        {/* Physical Stacked Deck Area (Stable keys by work.id for smooth shuffle) */}
        <div
          className={`relative flex w-full items-center justify-center ${
            isDeck ? 'pr-8 sm:pr-10' : ''
          }`}
        >
          <div className="relative aspect-[9/16] w-[236px] sm:w-[258px]">
            {works.map((work, idx) => {
              const offset = (idx - activeIndex + works.length) % works.length;
              const isFront = offset === 0;
              const isLeaving = deckMotion?.leavingId === work.id;
              const isDealingIn = deckMotion?.enteringId === work.id;
              const isVisibleSlot = isFront || isLeaving || offset === 1 || offset === 2;

              // Compute smooth resting & interactive drag transforms for each layer
              let transform = 'translate3d(52px, 18px, 0) scale(0.82) rotate(7deg)';
              let opacity = 0;
              let zIndex = 5;

              if (isLeaving) {
                zIndex = 40;
                opacity = 1;
                transform = 'translate3d(0, 0, 0) scale(1) rotate(0deg)';
              } else if (isFront) {
                zIndex = 30;
                opacity = 1;
                transform =
                  isDeck && !reducedMotion
                    ? `translate3d(${dragX}px, 0, 0) rotate(${dragX * 0.04}deg) scale(1)`
                    : 'translate3d(0, 0, 0) scale(1)';
              } else if (offset === 1) {
                zIndex = 20;
                opacity = 0.92 + dragProgress * 0.08;
                const x1 = reducedMotion ? 14 : 24 - dragProgress * 12;
                const y1 = reducedMotion ? 4 : 7 - dragProgress * 4;
                const s1 = reducedMotion ? 0.96 : 0.93 + dragProgress * 0.04;
                const r1 = reducedMotion ? 0 : 3.2 - dragProgress * 1.6;
                transform = `translate3d(${x1}px, ${y1}px, 0) scale(${s1}) rotate(${r1}deg)`;
              } else if (offset === 2) {
                zIndex = 10;
                opacity = 0.65 + dragProgress * 0.18;
                const x2 = reducedMotion ? 24 : 44 - dragProgress * 10;
                const y2 = reducedMotion ? 8 : 15 - dragProgress * 4;
                const s2 = reducedMotion ? 0.92 : 0.86 + dragProgress * 0.04;
                const r2 = reducedMotion ? 0 : 6.2 - dragProgress * 1.5;
                transform = `translate3d(${x2}px, ${y2}px, 0) scale(${s2}) rotate(${r2}deg)`;
              }

              const cardStyle: React.CSSProperties = {
                zIndex,
                opacity,
                transform,
                pointerEvents: isFront || offset === 1 ? 'auto' : 'none',
                transition:
                  isFront && isDragging
                    ? 'none'
                    : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 340ms ease, box-shadow 340ms ease',
              };

              if (isLeaving && deckMotion) {
                (cardStyle as Record<string, string | number>)['--deck-from-x'] =
                  `${deckMotion.fromX}px`;
                (cardStyle as Record<string, string | number>)['--deck-from-rot'] =
                  `${deckMotion.fromRot}deg`;
              }

              const isVideoReady = videoReadyId === work.id;

              return (
                <div
                  key={work.id}
                  aria-hidden={!isFront}
                  onPointerDown={isFront ? handlePointerDown : undefined}
                  onPointerMove={isFront ? handlePointerMove : undefined}
                  onPointerUp={isFront ? finishDrag : undefined}
                  onPointerCancel={isFront ? finishDrag : undefined}
                  className={`absolute inset-0 overflow-hidden rounded-[16px] border-2 bg-[#0B1120] p-1.5 select-none ${
                    isFront
                      ? 'border-[#B3C3DC] shadow-[0_18px_40px_rgba(15,30,61,0.22)] dark:border-[#35486E] dark:shadow-[0_20px_44px_rgba(0,0,0,0.55)]'
                      : 'border-[#C2CFE3] shadow-md dark:border-[#24314A]'
                  } ${
                    isFront && isDeck
                      ? isDragging
                        ? 'cursor-grabbing'
                        : 'cursor-grab'
                      : ''
                  } ${isLeaving ? 'deck-card-toss-left' : ''} ${
                    isDealingIn ? 'deck-card-deal-in' : ''
                  }`}
                  style={{
                    ...cardStyle,
                    touchAction: isFront && isDeck ? 'pan-y' : 'auto',
                    visibility: isVisibleSlot ? 'visible' : 'hidden',
                  }}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[11px] bg-[#090D18]">
                    {/* Always-present crisp poster base prevents any flicker during deck transitions */}
                    <img
                      src={work.poster}
                      alt={isFront ? work.title : ''}
                      width={540}
                      height={960}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="h-full w-full object-cover"
                    />

                    {/* Mount native video ONLY on the active front card (1 active decoder at a time) */}
                    {isFront && !hasVideoError && (
                      <video
                        ref={videoRef}
                        src={work.previewVideo}
                        poster={work.poster}
                        muted={isMuted}
                        loop
                        playsInline
                        preload="metadata"
                        onLoadedData={() => setVideoReadyId(work.id)}
                        onPlaying={() => setVideoReadyId(work.id)}
                        onClick={() => {
                          if (!didSwipeRef.current) {
                            handleTogglePlay();
                          }
                        }}
                        onError={() =>
                          setFailedIds((prev) => ({ ...prev, [work.id]: true }))
                        }
                        className={`absolute inset-0 h-full w-full cursor-pointer object-cover transition-opacity duration-250 ${
                          isVideoReady ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    )}

                    {/* Clickable overlay on peeking Card +1 so clicking it shuffles the deck */}
                    {!isFront && offset === 1 && !isLeaving && (
                      <button
                        type="button"
                        onClick={() => goNext(0)}
                        aria-label={`Lanjut ke video berikutnya: ${work.title}`}
                        className="absolute inset-0 flex items-end justify-end bg-linear-to-t from-[#080C17]/70 via-[#080C17]/20 to-transparent p-2.5 transition-opacity duration-200 hover:from-[#080C17]/55"
                      >
                        <span className="rounded-full bg-white/92 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0F1E3D] shadow-xs dark:bg-[#0F172A]/90 dark:text-[#F4F6FA]">
                          Berikutnya
                        </span>
                      </button>
                    )}

                    {/* Subtle dimming tint for back card #2 */}
                    {!isFront && offset === 2 && !isLeaving && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[#0F1E3D]/35 dark:bg-[#080C17]/50"
                      />
                    )}

                    {/* Front Card Error Notice */}
                    {isFront && hasVideoError && (
                      <div className="absolute inset-x-3 bottom-3 rounded-lg bg-[#080C17]/88 px-3 py-2 text-center text-[11px] text-white">
                        Cuplikan video tidak dapat diputar di browser ini.
                      </div>
                    )}

                    {/* Front Card Scrims & Tactile Controls */}
                    {isFront && (
                      <>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-linear-to-b from-[#080C17]/75 to-transparent"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-[#080C17]/80 to-transparent"
                        />

                        <div className="pointer-events-none absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-surface/94 px-2.5 py-1 font-mono text-[10px] font-semibold text-ink shadow-xs">
                            {work.originalUrl && (
                              <PlatformMiniMark platform={work.platform} />
                            )}
                            <span>Cuplikan {work.clipDuration}</span>
                          </span>

                          {isDeck && (
                            <span className="rounded-full bg-[#080C17]/80 px-2 py-1 font-mono text-[10px] font-semibold text-white tabular-nums">
                              {formattedIndex}
                            </span>
                          )}
                        </div>

                        {!hasVideoError && (
                          <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={handleTogglePlay}
                              aria-label={
                                isPlaying
                                  ? `Jeda cuplikan ${work.title}`
                                  : `Putar cuplikan ${work.title}`
                              }
                              aria-pressed={isPlaying}
                              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#080C17]/78 text-white ring-1 ring-white/25 backdrop-blur-xs transition-colors duration-150 hover:bg-maroon"
                            >
                              {isPlaying ? (
                                <Pause size={16} weight="fill" aria-hidden="true" />
                              ) : (
                                <Play
                                  size={16}
                                  weight="fill"
                                  aria-hidden="true"
                                  className="translate-x-[1px]"
                                />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => onToggleMute(partner.id)}
                              aria-label={
                                isMuted
                                  ? `Nyalakan suara cuplikan ${work.title}`
                                  : `Bisukan suara cuplikan ${work.title}`
                              }
                              aria-pressed={!isMuted}
                              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#080C17]/78 text-white ring-1 ring-white/25 backdrop-blur-xs transition-colors duration-150 hover:bg-navy"
                            >
                              {isMuted ? (
                                <SpeakerSlash
                                  size={17}
                                  weight="regular"
                                  aria-hidden="true"
                                />
                              ) : (
                                <SpeakerHigh
                                  size={17}
                                  weight="fill"
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Deck Controls Bar (for multi-video clients) OR Single-Video Status Line */}
        {isDeck ? (
          <div className="mt-6 flex min-h-11 w-full items-center justify-between gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Video sebelumnya di deck ${partner.name}`}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-control/70 bg-surface text-ink shadow-2xs transition-colors duration-150 hover:border-navy hover:bg-navy hover:text-white active:scale-95"
            >
              <CaretLeft size={18} weight="bold" aria-hidden="true" />
            </button>

            <div className="min-w-0 text-center">
              <p className="font-mono text-xs font-bold text-ink tabular-nums">
                {formattedIndex}
              </p>
              <p className="text-[11px] text-ink-muted">
                Geser kartu atau klik panah
              </p>
            </div>

            <button
              type="button"
              onClick={() => goNext(0)}
              aria-label={`Video berikutnya di deck ${partner.name}`}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-control/70 bg-surface text-ink shadow-2xs transition-colors duration-150 hover:border-navy hover:bg-navy hover:text-white active:scale-95"
            >
              <CaretRight size={18} weight="bold" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="mt-6 flex min-h-11 items-center justify-center text-center">
            <p className="font-mono text-[11px] text-ink-muted">
              Live Preview Cuplikan ({activeWork.clipDuration} dari{' '}
              {activeWork.fullDuration}) · Format {activeWork.aspectRatio}
            </p>
          </div>
        )}
      </div>

      {/* Dynamic Footer Info & Actions (Fixed height to prevent card jump on swipe) */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div
          key={activeWork.id}
          className={`min-h-[144px] sm:min-h-[152px] ${
            isDeck
              ? navDirection === 'next'
                ? 'deck-copy-next'
                : 'deck-copy-prev'
              : ''
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
            <span className="rounded bg-navy-tint px-2 py-0.5 font-medium text-navy-ink">
              {activeWork.categoryLabel}
            </span>
            <span>
              {activeWork.clientHandle}
              {activeWork.year ? ` · ${activeWork.year}` : ''}
            </span>
          </div>

          <h5 className="project-title mt-3 line-clamp-2 font-bold text-ink">
            {activeWork.title}
          </h5>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-body">
            {activeWork.summary}
          </p>
        </div>

        <div className="no-print mt-5 flex flex-col gap-2 border-t border-divider pt-4 sm:flex-row">
          <button
            type="button"
            onClick={(e) => onOpenModal(activeWork, e.currentTarget)}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-border-control bg-surface px-4 font-mono text-xs font-semibold tracking-wider text-ink transition-colors duration-150 hover:border-navy hover:bg-navy hover:text-white"
          >
            <ArrowsOutSimple size={15} weight="regular" aria-hidden="true" />
            <span>MODE BIOSKOP</span>
          </button>

          {activeWork.originalUrl && (
            <a
              href={activeWork.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-[var(--radius-control)] bg-maroon-tint px-3.5 text-xs font-semibold text-maroon-ink transition-colors duration-150 hover:bg-maroon hover:text-white"
            >
              <span>Tonton di {activeWork.platformLabel}</span>
              <ArrowSquareOut size={14} weight="regular" aria-hidden="true" />
              <span className="sr-only">(buka di tab baru)</span>
            </a>
          )}
        </div>

        <div className="hidden pt-3 text-xs text-ink-muted print:block">
          {works.length > 1
            ? `Daftar karya (${works.length} video): ${works.map((w) => w.title).join(', ')}.`
            : `Tautan video: ${activeWork.originalUrl ?? '-'}`}
        </div>
      </div>
    </article>
  );
}

interface ClientAnimationShowcaseProps {
  standalone?: boolean;
}

export function ClientAnimationShowcase({
  standalone = false,
}: ClientAnimationShowcaseProps) {
  const [unmutedClientId, setUnmutedClientId] = useState<string | null>(null);
  const [modalWork, setModalWork] = useState<AnimationWorkItem | null>(null);
  const modalTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleToggleMute = (clientId: string) => {
    setUnmutedClientId((prev) => (prev === clientId ? null : clientId));
  };

  const handleOpenModal = (
    work: AnimationWorkItem,
    triggerEl: HTMLButtonElement | null
  ) => {
    modalTriggerRef.current = triggerEl;
    setUnmutedClientId(null);
    setModalWork(work);
  };

  const handleCloseModal = useCallback(() => {
    setModalWork(null);
    requestAnimationFrame(() => {
      modalTriggerRef.current?.focus();
    });
  }, []);

  return (
    <div
      className={
        standalone
          ? 'mt-12 space-y-8'
          : 'mt-16 space-y-8 border-t border-divider pt-14'
      }
    >
      {/* Clean Editorial Header */}
      <Reveal>
        <p className="font-mono text-xs font-medium tracking-[0.2em] text-maroon-ink uppercase">
          CLIENT &amp; COLLABORATION
        </p>
        <h3 className="mt-2 font-display text-2xl font-medium text-ink sm:text-3xl">
          Video Animasi &amp; Mitra Klien
        </h3>
        <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-ink-body">
          Selain membangun aplikasi, saya bekerja sama dengan institusi dan
          software house untuk memproduksi konten video animasi 3D dan motion
          graphics. Geser deck kartu untuk melihat kumpulan karya per klien.
        </p>
      </Reveal>

      {/* 2 Side-by-Side Client Showcase Cards */}
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 lg:items-stretch">
        {CLIENT_PARTNERS.map((partner, idx) => {
          const clientWorks = ANIMATION_WORKS.filter(
            (item) => item.clientId === partner.id
          );
          if (clientWorks.length === 0) return null;

          return (
            <Reveal key={partner.id} delayMs={idx * 90} className="h-full">
              <ClientVideoCard
                partner={partner}
                works={clientWorks}
                unmutedClientId={unmutedClientId}
                modalOpen={Boolean(modalWork)}
                onToggleMute={handleToggleMute}
                onOpenModal={handleOpenModal}
              />
            </Reveal>
          );
        })}
      </div>

      <VideoPreviewModal work={modalWork} onClose={handleCloseModal} />
    </div>
  );
}
