import { SKILL_GROUPS } from '../data/profile';
import { Reveal } from './Reveal';
import { TechLogo } from './TechLogo';

export function SkillsSection() {
  return (
    <section
      id="keahlian"
      aria-labelledby="heading-keahlian"
      className="border-b border-divider py-16 sm:py-20 lg:py-26"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-maroon-ink uppercase">
            SKILLS &amp; TOOLS
          </p>
          <h2 id="heading-keahlian" className="section-title mt-2 text-ink">
            My Tech Stack
          </h2>
        </Reveal>

        <div className="mt-14 divide-y divide-divider">
          {SKILL_GROUPS.map((group, groupIdx) => (
            <div
              key={group.category}
              className="grid grid-cols-1 gap-6 py-9 first:pt-0 last:pb-0 lg:grid-cols-12 lg:items-start lg:gap-10"
            >
              <Reveal delayMs={groupIdx * 40} className="min-w-0 lg:col-span-4">
                <h3 className="text-lg font-bold text-ink">{group.category}</h3>
                <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-ink-body">
                  {group.focus}
                </p>
              </Reveal>

              <div className="min-w-0 lg:col-span-8">
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {group.items.map((item, itemIdx) => (
                    <li key={item.name}>
                      <Reveal delayMs={Math.min(itemIdx * 45, 240)} className="h-full">
                        <div className="flex h-full flex-col items-center justify-center rounded-xl border border-divider bg-surface px-3 py-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-navy-ink hover:shadow-[0_8px_20px_rgba(15,30,61,0.07)] dark:hover:shadow-[0_8px_20px_rgba(0,0,0,0.35)]">
                          <span className="inline-flex h-11 min-w-11 items-center justify-center rounded-xl bg-surface-subtle/80 px-2 ring-1 ring-divider">
                            <TechLogo id={item.logoId} size={26} />
                          </span>
                          <span className="mt-3 text-xs font-semibold leading-snug text-ink sm:text-[13px]">
                            {item.name}
                          </span>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
