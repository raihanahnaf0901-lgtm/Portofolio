import { useEffect, useRef, useState } from 'react';
import { List, Moon, Sun, X } from '@phosphor-icons/react';
import { NAV_ITEMS, PROFILE } from '../data/profile';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [activeId, setActiveId] = useState<string>('top');
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 80) {
          setActiveId('top');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -60% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    const handleScrollBounds = () => {
      if (window.scrollY < 80) {
        setActiveId('top');
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveId('kontak');
      }
    };

    window.addEventListener('scroll', handleScrollBounds, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBounds);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  return (
    <>
      <a href="#main-content" className="skip-link no-print">
        Lewati ke konten utama
      </a>

      <header
        ref={headerRef}
        className="no-print fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-6"
      >
        <div className="mx-auto max-w-5xl">
          <div className="flex h-14 items-center justify-between gap-3 rounded-full border border-divider bg-surface/94 px-4 shadow-[0_10px_30px_rgba(15,30,61,0.11)] backdrop-blur-md sm:h-15 sm:px-6 dark:bg-surface/88 dark:shadow-[0_10px_30px_rgba(0,0,0,0.4)]">
            <a
              href="#top"
              className="inline-flex min-h-11 items-center font-sans text-sm font-extrabold tracking-tight text-ink transition-colors duration-150 hover:text-navy-ink sm:text-base"
            >
              {PROFILE.wordmark}
              <span className="text-maroon-ink">.</span>
            </a>

            <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative inline-flex min-h-11 items-center px-3.5 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'font-semibold text-ink'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3.5 bottom-2 h-[2px] rounded-full bg-maroon-ink"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-pressed={theme === 'dark'}
                aria-label={
                  theme === 'dark'
                    ? 'Beralih ke mode terang'
                    : 'Beralih ke mode gelap'
                }
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-control/60 bg-paper text-ink transition-colors duration-150 hover:border-navy-ink hover:bg-navy-tint hover:text-navy-ink"
              >
                {theme === 'dark' ? (
                  <Sun size={18} weight="regular" aria-hidden="true" />
                ) : (
                  <Moon size={18} weight="regular" aria-hidden="true" />
                )}
              </button>

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="mobile-pill-nav"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border-control bg-paper px-3.5 text-xs font-semibold text-ink transition-colors duration-150 hover:bg-navy-tint md:hidden"
              >
                {menuOpen ? (
                  <>
                    <X size={16} weight="regular" aria-hidden="true" />
                    <span>Tutup</span>
                  </>
                ) : (
                  <>
                    <List size={16} weight="regular" aria-hidden="true" />
                    <span>Menu</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {menuOpen && (
            <div
              id="mobile-pill-nav"
              className="mt-2 rounded-2xl border border-divider bg-surface p-3 shadow-lg md:hidden"
            >
              <nav aria-label="Navigasi ponsel" className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`flex min-h-11 items-center justify-between rounded-xl px-4 text-sm font-medium transition-colors duration-150 ${
                        isActive
                          ? 'bg-maroon-tint font-semibold text-maroon-ink'
                          : 'text-ink-body hover:bg-surface-subtle hover:text-ink'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="font-mono text-[11px]">Aktif</span>
                      )}
                    </a>
                  );
                })}
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
