import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Code,
  DownloadSimple,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  Medal,
  Pause,
  Play,
  UsersThree,
} from '@phosphor-icons/react';
import { PROFILE } from '../data/profile';

export function HeroSection() {
  const roles = PROFILE.heroRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState<string>(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingPaused, setTypingPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (reducedMotion || typingPaused) {
      if (reducedMotion) {
        setDisplayText(roles[0]);
      }
      return;
    }

    const fullText = roles[roleIndex];
    let delay = isDeleting ? 42 : 78;

    if (!isDeleting && displayText === fullText) {
      delay = 1850;
    } else if (isDeleting && displayText === '') {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < fullText.length) {
          setDisplayText(fullText.slice(0, displayText.length + 1));
        } else {
          setIsDeleting(true);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(fullText.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, roles, reducedMotion, typingPaused]);

  const badgeIcon = (id: string) => {
    if (id === 'olympiad') return <Medal size={18} weight="regular" aria-hidden="true" />;
    if (id === 'leadership') return <UsersThree size={18} weight="regular" aria-hidden="true" />;
    return <Code size={18} weight="regular" aria-hidden="true" />;
  };

  const socialLinks = [
    {
      id: 'email',
      label: PROFILE.contact.email
        ? `Kirim email ke ${PROFILE.contact.email}`
        : 'Buka bagian Kontak untuk kirim pesan',
      href: PROFILE.contact.email ? `mailto:${PROFILE.contact.email}` : '#kontak',
      external: false,
      icon: <EnvelopeSimple size={18} weight="regular" aria-hidden="true" />,
    },
    {
      id: 'github',
      label: PROFILE.contact.github
        ? 'Buka profil GitHub Mukhammad Raihan Ahnaf'
        : 'Tautan GitHub belum diisi, lihat bagian Kontak',
      href: PROFILE.contact.github || '#kontak',
      external: Boolean(PROFILE.contact.github),
      icon: <GithubLogo size={18} weight="regular" aria-hidden="true" />,
    },
    {
      id: 'linkedin',
      label: PROFILE.contact.linkedin
        ? `Buka profil LinkedIn ${PROFILE.contact.linkedinName}`
        : `LinkedIn ${PROFILE.contact.linkedinName} (lihat informasi di bagian Kontak)`,
      href: PROFILE.contact.linkedin || '#kontak',
      external: Boolean(PROFILE.contact.linkedin),
      icon: <LinkedinLogo size={18} weight="regular" aria-hidden="true" />,
    },
  ];

  return (
    <section
      id="top"
      className="border-b border-divider pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-30 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-7">
          <p className="font-mono text-xs font-medium text-ink-muted sm:text-sm">
            {PROFILE.schoolShort} · {PROFILE.locationShort}
          </p>

          <h1 className="hero-title mt-3 font-extrabold text-ink">
            Hi, I&apos;m{' '}
            <span className="text-navy-ink">{PROFILE.shortName}</span>
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <p className="min-h-[1.85rem] text-xl font-bold tracking-tight text-ink sm:text-2xl">
              <span className="sr-only print:not-sr-only">{PROFILE.role}</span>
              <span aria-hidden="true" className="no-print">
                <span>{displayText}</span>
                {!reducedMotion && <span className="typing-cursor" />}
              </span>
            </p>
            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setTypingPaused((prev) => !prev)}
                aria-label={
                  typingPaused
                    ? 'Lanjutkan animasi teks peran'
                    : 'Jeda animasi teks peran'
                }
                aria-pressed={typingPaused}
                className="no-print group inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-body transition-colors duration-150 hover:text-navy-ink"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-control/65 bg-surface transition-colors duration-150 group-hover:border-navy-ink group-hover:bg-navy-tint">
                  {typingPaused ? (
                    <Play size={13} weight="fill" aria-hidden="true" />
                  ) : (
                    <Pause size={13} weight="fill" aria-hidden="true" />
                  )}
                </span>
              </button>
            )}
          </div>

          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink-body">
            {PROFILE.heroSummary}
          </p>

          <div className="no-print mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#proyek"
              className="inline-flex min-h-12 items-center gap-2 rounded-[var(--radius-control)] bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-maroon active:bg-maroon"
            >
              <span>Explore Work</span>
              <ArrowRight size={17} weight="regular" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-12 items-center gap-2 rounded-[var(--radius-control)] border border-border-control bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-navy hover:bg-navy-tint hover:text-navy-ink"
            >
              <span>Download CV</span>
              <DownloadSimple size={17} weight="regular" aria-hidden="true" />
            </button>
          </div>

          <div className="no-print mt-10">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-ink-muted uppercase">
              CONNECT
            </p>
            <div className="mt-3 flex items-center gap-2.5">
              {socialLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-control/65 bg-surface text-ink shadow-xs transition-colors duration-150 hover:border-navy hover:bg-navy hover:text-white"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Clean Unobstructed Circular Profile Frame */}
        <div className="mx-auto w-full max-w-[360px] lg:col-span-5 lg:mx-0 lg:ml-auto lg:max-w-[375px]">
          <div className="relative mx-auto w-[min(80vw,320px)] sm:w-[340px] lg:w-[360px]">
            <div className="relative aspect-square w-full rounded-full border-2 border-navy/35 bg-surface p-2 shadow-[0_18px_46px_rgba(15,30,61,0.15)] dark:border-navy-ink/30 dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-[#1B2230]">
                <img
                  src={PROFILE.heroPortrait.src}
                  alt={PROFILE.heroPortrait.alt}
                  width={PROFILE.heroPortrait.width}
                  height={PROFILE.heroPortrait.height}
                  fetchPriority="high"
                  decoding="sync"
                  className="h-full w-full scale-[1.06] -translate-x-[2.5%] object-cover object-[50%_22%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-linear-to-t from-[#0F1E3D]/25 via-transparent to-transparent ring-1 ring-inset ring-white/15"
                />
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1.5 rounded-full border border-dashed border-maroon/45 dark:border-maroon-ink/35"
              />
            </div>
          </div>
        </div>
        </div>

        {/* Highlight Badges Docked Cleanly Below Hero Split (Zero Overlap on Portrait) */}
        <ul
          aria-label="Sorotan profil utama"
          className="mt-10 grid grid-cols-1 gap-3.5 border-t border-divider pt-7 sm:grid-cols-3 lg:mt-12 lg:gap-4"
        >
          {PROFILE.heroBadges.map((badge) => (
            <li
              key={badge.id}
              className="flex items-center gap-3.5 rounded-xl border border-divider bg-surface px-4 py-3.5 shadow-[0_6px_20px_rgba(15,30,61,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-border-control dark:shadow-[0_8px_22px_rgba(0,0,0,0.34)]"
            >
              <span
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white ${
                  badge.accent === 'maroon' ? 'bg-maroon' : 'bg-navy'
                }`}
              >
                {badgeIcon(badge.id)}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold leading-snug text-ink">
                  {badge.title}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-ink-muted">
                  {badge.subtitle}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
