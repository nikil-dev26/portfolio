import Section from '../components/Section';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { training, totalInternship } from '../data/profile';

export default function Training() {
  return (
    <Section
      id="training"
      eyebrow="Training & internship"
      title="Hands-on MERN stack learning."
      intro="Structured training and an internship, listed separately from employment."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {training.map((t, i) => (
          <Reveal key={t.title} delay={i * 0.1}>
            <article className="card group relative h-full overflow-hidden p-7 sm:p-9">
              <div className="absolute -right-6 -top-8 font-display text-[9rem] font-extrabold leading-none text-line/[0.04] transition duration-500 group-hover:text-coral/10" aria-hidden="true">
                {t.duration.split(' ')[0]}
              </div>
              <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-coral/30 text-coral dark:bg-coral/10">
                <Icon name={t.icon} className="h-6 w-6" />
              </span>
              <p className="relative mt-6 text-sm font-semibold text-muted">{t.kind}</p>
              <h3 className="relative mt-1 text-2xl font-bold">{t.title}</h3>
              <p className="relative mt-5 inline-flex items-center gap-2 font-semibold">
                <Icon name="clock" className="h-4 w-4 text-coral" /> {t.duration}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.15} className="glow mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-dashed border-line/20 px-7 py-5">
        <p className="font-semibold">Total professional internship experience</p>
        <p className="font-display text-2xl font-bold text-coral">{totalInternship}</p>
      </Reveal>
    </Section>
  );
}
