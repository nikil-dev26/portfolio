import Section from '../components/Section';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { education } from '../data/profile';

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic foundation.">
      <ol className="relative grid gap-6 lg:grid-cols-3">
        <span
          className="absolute left-0 right-0 top-[27px] hidden h-px bg-gradient-to-r from-coral via-cobalt to-transparent lg:block"
          aria-hidden="true"
        />
        {education.map((e, i) => (
          <Reveal as="li" key={e.short} delay={i * 0.1} className="relative">
            <div className="relative z-10 mb-6 hidden items-center gap-3 lg:flex">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-line/10 bg-surface font-display text-sm font-bold shadow-lg">
                {e.year}
              </span>
            </div>
            <article className="card group h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-coral/30 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cobalt/10 text-cobalt">
                  <Icon name="graduation" />
                </span>
                <span className="chip lg:hidden">
                  <Icon name="calendar" className="h-3.5 w-3.5" /> {e.year}
                </span>
              </div>
              <p className="mt-5 font-display text-4xl font-extrabold text-ink/90">{e.short}</p>
              <h3 className="mt-1 text-lg font-semibold">{e.degree}</h3>
              <p className="mt-3 text-muted">{e.institution}</p>
              {e.department && <p className="mt-1 text-sm text-muted">Department of {e.department}</p>}
              <div className="mt-6 flex items-baseline justify-between border-t border-line/10 pt-4">
                <span className="text-sm text-muted">{e.scoreLabel}</span>
                <span className="font-display text-2xl font-bold text-coral">{e.score}</span>
              </div>
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
