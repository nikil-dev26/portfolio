import Section from '../components/Section';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { skills } from '../data/profile';
import { cx } from '../lib/utils';

export default function Skills() {
  const all = skills.flatMap((s) => s.items);

  return (
    <Section
      id="skills"
      eyebrow="Technical skills"
      title="The stack I build with."
      intro="Grouped by where they sit in an application — from the interface down to the data."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={(i % 3) * 0.06} className={cx('h-full', s.span)}>
            <article className="card group relative h-full overflow-hidden p-6 transition duration-300 hover:-translate-y-1 hover:border-coral/30">
              <div
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-coral/0 blur-2xl transition duration-500 group-hover:bg-coral/20"
                aria-hidden="true"
              />
              <div className="relative flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-line/[0.06] text-ink transition group-hover:bg-coral group-hover:text-black">
                  <Icon name={s.icon} />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{s.group}</h3>
                  <p className="text-sm text-muted">{s.blurb}</p>
                </div>
              </div>
              <ul className="relative mt-6 flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <li key={item} className="chip glow transition hover:border-coral/40 hover:text-coral">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Decorative moving strip of every skill */}
      <div
        className="relative mt-14 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
        aria-hidden="true"
      >
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-2xl font-bold text-ink/15 sm:text-3xl">
          {[...all, ...all].map((s, i) => (
            <span key={i} className="flex items-center gap-10">
              {s}
              <span className="h-2 w-2 rounded-full bg-coral/50" />
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
