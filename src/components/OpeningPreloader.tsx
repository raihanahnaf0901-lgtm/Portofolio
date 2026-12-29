import { useEffect, useRef, useState } from 'react';
import { TechLogo } from './TechLogo';

export type PreloaderTheme = 'light' | 'dark';
export type PreloaderMode = 'initial' | 'toggle';

interface OpeningPreloaderProps {
  theme: PreloaderTheme;
  mode: PreloaderMode;
  runId: number;
  onComplete: (runId: number) => void;
}

interface FloatingTechTile {
  id: 'laravel' | 'javascript' | 'mysql' | 'rust' | 'firebase' | 'css';
  label: string;
  positionClass: string;
  rot: string;
  fromX: string;
  fromY: string;
  delayMs: number;
  parallaxFactor: number;
  lightAccent: 'navy' | 'maroon';
}

const FLOATING_TILES: FloatingTechTile[] = [
  {
    id: 'laravel',
    label: 'Laravel',
    positionClass: 'top-[13%] left-[6%] sm:top-[16%] sm:left-[12%]',
    rot: '-11deg',
    fromX: '-36px',
    fromY: '-24px',
    delayMs: 80,
    parallaxFactor: 14,
    lightAccent: 'maroon',
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    positionClass: 'top-[15%] right-[6%] sm:top-[17%] sm:right-[13%]',
    rot: '10deg',
    fromX: '36px',
    fromY: '-22px',
    delayMs: 170,
    parallaxFactor: -12,
    lightAccent: 'navy',
  },
  {
    id: 'mysql',
    label: 'MySQL',
    positionClass: 'bottom-[24%] left-[6%] sm:bottom-[23%] sm:left-[14%]',
    rot: '-9deg',
    fromX: '-34px',
    fromY: '26px',
    delayMs: 260,
    parallaxFactor: 10,
    lightAccent: 'navy',
  },
  {
    id: 'rust',
    label: 'Rust',
    positionClass: 'bottom-[15%] left-[42%] hidden sm:flex sm:left-[45%]',
    rot: '6deg',
    fromX: '0px',
    fromY: '34px',
    delayMs: 340,
    parallaxFactor: -8,
    lightAccent: 'maroon',
  },
  {
    id: 'firebase',
    label: 'Firebase',
    positionClass: 'bottom-[24%] right-[6%] sm:bottom-[23%] sm:right-[15%]',
    rot: '9deg',
    fromX: '34px',
    fromY: '26px',
    delayMs: 410,
    parallaxFactor: -14,
    lightAccent: 'maroon',
  },
  {
    id: 'css',
    label: 'CSS',
    positionClass: 'top-[47%] right-[5%] hidden md:flex md:right-[8%]',
    rot: '-7deg',
    fromX: '28px',
    fromY: '10px',
    delayMs: 470,
    parallaxFactor: 11,
    lightAccent: 'navy',
  },
];

const BOLD_PART = [
  { char: 'P', fromX: '-18px', fromY: '28px', rot: '-10deg', delayMs: 50 },
  { char: 'o', fromX: '-10px', fromY: '24px', rot: '-6deg', delayMs: 110 },
  { char: 'r', fromX: '-4px', fromY: '20px', rot: '4deg', delayMs: 170 },
  { char: 't', fromX: '0px', fromY: '22px', rot: '-4deg', delayMs: 230 },
];

const ITALIC_PART = [
  { char: 'o', fromX: '6px', fromY: '28px', rot: '8deg', delayMs: 290 },
  { char: 'f', fromX: '10px', fromY: '-20px', rot: '-8deg', delayMs: 350 },
  { char: 'o', fromX: '14px', fromY: '24px', rot: '6deg', delayMs: 410 },
  { char: 'l', fromX: '16px', fromY: '-16px', rot: '-5deg', delayMs: 470 },
  { char: 'i', fromX: '18px', fromY: '20px', rot: '5deg', delayMs: 520 },
  { char: 'o', fromX: '22px', fromY: '26px', rot: '-6deg', delayMs: 570 },
];

export function OpeningPreloader({
  theme,
  mode,
  runId,
  onComplete,
}: OpeningPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const finishedRef = useRef(false);
  const skipTimerRef = useRef<number | null>(null);

  const isDark = theme === 'dark';
  const isToggle = mode === 'toggle';
  const delayScale = isToggle ? 0.52 : 1;

  useEffect(() => {
    finishedRef.current = false;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) {
      finishedRef.current = true;
      onComplete(runId);
      return;
    }

    const duration = isToggle ? 1050 : 2200;
    const settleMs = isToggle ? 140 : 210;
    const exitMs = isToggle ? 520 : 660;

    let rafId = 0;
    let exitTimer = 0;
    let doneTimer = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const linear = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - linear, 2.25);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (linear < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          setExiting(true);
          doneTimer = window.setTimeout(() => {
            if (!finishedRef.current) {
              finishedRef.current = true;
              onComplete(runId);
            }
          }, exitMs);
        }, settleMs);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      if (skipTimerRef.current !== null) {
        clearTimeout(skipTimerRef.current);
      }
    };
  }, [isToggle, onComplete, runId]);

  const handleSkip = () => {
    if (finishedRef.current || exiting) return;
    setExiting(true);
    skipTimerRef.current = window.setTimeout(() => {
      if (!finishedRef.current) {
        finishedRef.current = true;
        onComplete(runId);
      }
    }, 380);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !finishedRef.current && !exiting) {
        setExiting(true);
        skipTimerRef.current = window.setTimeout(() => {
          if (!finishedRef.current) {
            finishedRef.current = true;
            onComplete(runId);
          }
        }, 380);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [exiting, onComplete, runId]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    setPointerOffset({ x: nx, y: ny });
  };

  const formattedProgress = String(progress).padStart(2, '0');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Pembukaan portofolio Mukhammad Raihan Ahnaf (${
        isDark ? 'Mode Gelap' : 'Mode Terang'
      })`}
      onPointerMove={handlePointerMove}
      className={`no-print fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden transition-transform ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isToggle ? 'duration-500' : 'duration-700'
      } ${exiting ? '-translate-y-full' : 'translate-y-0'} ${
        isDark
          ? 'bg-[#080C17] text-white'
          : 'bg-linear-to-br from-[#E4ECF7] via-[#EEF2F7] to-[#F3E9EC] text-[#0B1220]'
      }`}
    >
      {/* Ambient radial glow: strictly 2 controlled brand-aligned glows adapted per theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 46%, rgba(23, 47, 94, 0.52) 0%, rgba(15, 30, 61, 0.16) 44%, transparent 72%), radial-gradient(circle at 78% 72%, rgba(122, 28, 36, 0.24) 0%, transparent 52%)'
            : 'radial-gradient(ellipse 62% 52% at 30% 34%, rgba(26, 61, 130, 0.19) 0%, rgba(15, 30, 61, 0.05) 48%, transparent 74%), radial-gradient(ellipse 56% 48% at 72% 68%, rgba(122, 28, 36, 0.16) 0%, rgba(122, 28, 36, 0.04) 48%, transparent 74%)',
        }}
      />

      {/* Skip control */}
      <button
        type="button"
        onClick={handleSkip}
        className={`absolute top-5 right-5 z-20 inline-flex min-h-11 items-center rounded-full border px-4 font-mono text-xs font-medium transition-colors duration-150 ${
          isDark
            ? 'border-white/20 bg-white/5 text-[#CBD5E1] hover:border-white/40 hover:bg-white/10 hover:text-white focus-visible:outline-white'
            : 'border-[#0F1E3D]/40 bg-white/90 text-[#0F1E3D] shadow-xs hover:border-[#0F1E3D] hover:bg-[#0F1E3D] hover:text-white focus-visible:outline-[#0F1E3D]'
        }`}
      >
        Lewati Intro
      </button>

      {/* Floating official tech icon tiles around perimeter */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-all duration-400 ${
          exiting ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        {FLOATING_TILES.map((tile) => {
          const lightTileClasses =
            tile.lightAccent === 'maroon'
              ? 'border-[#D4A4AB] bg-linear-to-b from-white to-[#FAF2F3] shadow-[0_14px_30px_rgba(122,28,36,0.13)]'
              : 'border-[#9FB4D4] bg-linear-to-b from-white to-[#F1F6FC] shadow-[0_14px_30px_rgba(15,30,61,0.14)]';

          return (
            <div
              key={tile.id}
              className={`absolute ${tile.positionClass}`}
              style={{
                transform: `translate3d(${pointerOffset.x * tile.parallaxFactor}px, ${pointerOffset.y * tile.parallaxFactor}px, 0)`,
                transition: 'transform 260ms ease-out',
              }}
            >
              <div
                className={`preloader-tile flex h-15 w-15 flex-col items-center justify-center rounded-2xl border sm:h-17 sm:w-17 ${
                  isDark
                    ? 'border-white/15 bg-[#10192D]/92 shadow-[0_14px_30px_rgba(0,0,0,0.48)]'
                    : lightTileClasses
                }`}
                style={
                  {
                    '--tile-rot': tile.rot,
                    '--tile-from-x': tile.fromX,
                    '--tile-from-y': tile.fromY,
                    '--tile-delay': `${Math.round(tile.delayMs * delayScale)}ms`,
                  } as React.CSSProperties
                }
              >
                <TechLogo id={tile.id} size={26} theme={theme} />
                <span
                  className={`mt-1 font-mono text-[9px] font-semibold tracking-wide ${
                    isDark
                      ? 'text-[#CBD5E1]'
                      : tile.lightAccent === 'maroon'
                        ? 'text-[#7A1C24]'
                        : 'text-[#0F1E3D]'
                  }`}
                >
                  {tile.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Central kinetic typography */}
      <div
        className={`relative z-10 px-6 text-center transition-all duration-400 ${
          exiting
            ? '-translate-y-5 scale-95 opacity-0'
            : 'translate-y-0 scale-100 opacity-100'
        }`}
      >
        <div className="flex items-center justify-center gap-3">
          {!isDark && (
            <span
              aria-hidden="true"
              className="h-[1px] w-7 bg-[#0F1E3D]/40"
            />
          )}
          <p
            className={`font-mono text-[11px] font-semibold tracking-[0.28em] uppercase sm:text-xs ${
              isDark ? 'text-[#CBD5E1]' : 'text-[#0F1E3D]'
            }`}
          >
            WELCOME TO MY
          </p>
          {!isDark && (
            <span
              aria-hidden="true"
              className="h-[1px] w-7 bg-[#7A1C24]/50"
            />
          )}
        </div>

        <div
          aria-label="Portofolio"
          className="mt-2 flex items-baseline justify-center select-none"
        >
          <span className="font-sans text-5xl font-extrabold tracking-tight sm:text-7xl md:text-[5.25rem]">
            {BOLD_PART.map((item, idx) => (
              <span
                key={`b-${idx}`}
                className={`preloader-letter px-[0.08em] -mx-[0.08em] py-[0.12em] -my-[0.12em] ${
                  isDark
                    ? 'text-white'
                    : 'bg-linear-to-b from-[#0B1220] via-[#0F1E3D] to-[#1D3E7A] bg-clip-text text-transparent'
                }`}
                style={
                  {
                    '--from-x': item.fromX,
                    '--from-y': item.fromY,
                    '--from-rot': item.rot,
                    '--letter-delay': `${Math.round(item.delayMs * delayScale)}ms`,
                  } as React.CSSProperties
                }
              >
                {item.char}
              </span>
            ))}
          </span>
          <span className="ml-[0.02em] font-display text-5xl font-medium italic tracking-tight sm:text-7xl md:text-[5.5rem]">
            {ITALIC_PART.map((item, idx) => (
              <span
                key={`i-${idx}`}
                className={`preloader-letter px-[0.28em] -mx-[0.28em] py-[0.18em] -my-[0.18em] ${
                  isDark
                    ? 'text-[#E89AA2]'
                    : 'bg-linear-to-br from-[#61131A] via-[#7A1C24] to-[#9E2430] bg-clip-text text-transparent'
                }`}
                style={
                  {
                    '--from-x': item.fromX,
                    '--from-y': item.fromY,
                    '--from-rot': item.rot,
                    '--letter-delay': `${Math.round(item.delayMs * delayScale)}ms`,
                  } as React.CSSProperties
                }
              >
                {item.char}
              </span>
            ))}
          </span>
        </div>

        <p
          className={`mt-3 font-mono text-xs font-medium ${
            isDark ? 'text-[#94A3B8]' : 'text-[#273449]'
          }`}
        >
          Mukhammad Raihan Ahnaf{' '}
          <span className={isDark ? 'text-[#E89AA2]' : 'text-[#7A1C24]'}>·</span>{' '}
          XII RPL SMKN 1 Dukuhturi
        </p>
      </div>

      {/* Minimalist bottom progress bar */}
      <div
        className={`absolute inset-x-0 bottom-10 z-10 mx-auto w-[min(86vw,360px)] transition-opacity duration-300 ${
          exiting ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div
          className={`flex items-center justify-between font-mono text-[11px] font-medium tracking-[0.16em] ${
            isDark ? 'text-[#CBD5E1]' : 'text-[#273449]'
          }`}
        >
          <span>LOADING PORTOFOLIO</span>
          <span
            className={`tabular-nums font-bold ${
              isDark ? 'text-[#E89AA2]' : 'text-[#7A1C24]'
            }`}
          >
            {formattedProgress}%
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="Progres pembukaan portofolio"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className={`mt-2.5 h-[4px] w-full overflow-hidden rounded-full ${
            isDark
              ? 'bg-white/15'
              : 'bg-[#0F1E3D]/15 ring-1 ring-[#0F1E3D]/10'
          }`}
        >
          <div
            className={`h-full origin-left rounded-full ${
              isDark
                ? 'bg-linear-to-r from-[#93B4F5] via-[#FFFFFF] to-[#E89AA2]'
                : 'bg-linear-to-r from-[#0F1E3D] via-[#274B8F] to-[#8E202A]'
            }`}
            style={{
              transform: `scaleX(${progress / 100})`,
              transition: 'transform 80ms linear',
            }}
          />
        </div>
      </div>
    </div>
  );
}
