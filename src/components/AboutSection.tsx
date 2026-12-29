import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';

export function AboutSection() {
  const details = [
    { label: 'NAME', value: PROFILE.fullName },
    { label: 'BIRTH', value: PROFILE.birthPlaceDate },
    {
      label: 'EDUCATION',
      value: `${PROFILE.education.school} (${PROFILE.education.period}) · XII RPL`,
    },
    { label: 'LOCATION', value: PROFILE.domicile },
  ];

  return (
    <section
      id="tentang"
      aria-labelledby="heading-tentang"
      className="border-b border-divider py-16 sm:py-20 lg:py-26"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-maroon-ink uppercase">
            DISCOVER
          </p>
          <h2 id="heading-tentang" className="section-title mt-2 text-ink">
            About Me
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Full Studio Portrait showing medals & official certificates */}
          <Reveal delayMs={60} className="lg:col-span-5">
            <figure className="mx-auto max-w-[380px] lg:mx-0">
              <div className="rounded-[var(--radius-media)] border border-divider bg-surface p-2.5 shadow-[0_14px_34px_rgba(15,30,61,0.08)] dark:shadow-[0_16px_38px_rgba(0,0,0,0.4)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] bg-[#1B2230]">
                  <img
                    src={PROFILE.portrait.src}
                    alt={PROFILE.portrait.alt}
                    width={PROFILE.portrait.width}
                    height={PROFILE.portrait.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_20%]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0F1E3D]/35 via-transparent to-transparent ring-1 ring-inset ring-ink/10"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between gap-2 px-1 pb-0.5 text-xs text-ink-muted">
                  <span className="truncate font-semibold text-ink">
                    {PROFILE.schoolShort}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-maroon-ink">
                    2024-2027
                  </span>
                </figcaption>
              </div>
            </figure>
          </Reveal>

          {/* Right Column: Who Am I / My Approach + Personal Details Grid (Video 2 structure) */}
          <div className="min-w-0 space-y-10 lg:col-span-7">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <Reveal delayMs={120}>
                <h3 className="text-lg font-bold text-ink">Who Am I</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-body sm:text-base">
                  {PROFILE.whoAmI}
                </p>
              </Reveal>

              <Reveal delayMs={180}>
                <h3 className="text-lg font-bold text-ink">My Approach</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-body sm:text-base">
                  {PROFILE.myApproach}
                </p>
              </Reveal>
            </div>

            <Reveal delayMs={240} className="border-t border-divider pt-8">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-5 w-1 rounded-full bg-maroon-ink"
                />
                <h3 className="text-base font-bold text-ink sm:text-lg">
                  Personal Details
                </h3>
              </div>

              <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                {details.map((item) => (
                  <div key={item.label} className="min-w-0">
                    <dt className="font-mono text-[11px] font-medium tracking-[0.14em] text-ink-muted uppercase">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-ink sm:text-[15px]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 rounded-xl border border-divider bg-surface p-4 sm:p-5">
                <p className="font-mono text-xs font-medium text-navy-ink">
                  Fokus Pendidikan RPL ({PROFILE.education.period})
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-body">
                  {PROFILE.education.focus}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
