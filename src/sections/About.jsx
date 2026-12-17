import Section from '../components/Section';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { personal, experience, education, certifications } from '../data/profile';

export default function About() {
  const current = experience.find((e) => e.current);
  const facts = [
    { icon: 'pin', label: 'Location', value: personal.location },
    current && { icon: 'briefcase', label: 'Current role', value: `${current.role}, ${current.company}` },
    { icon: 'graduation', label: 'Highest degree', value: `${education[0].short} · ${education[0].year}` },
    certifications[0] && { icon: 'award', label: 'Certification', value: `MERN Stack · Grade ${certifications[0].grade}` },
  ].filter(Boolean);

  return (
    <Section id="about" eyebrow="About me" title="Ideas in, practical products out.">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="card p-7 sm:p-10">
          <p className="text-[clamp(1.15rem,2vw,1.4rem)] leading-relaxed text-ink/90">{personal.bio}</p>
          <dl className="mt-10 grid gap-4 sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.label} className="glow flex items-start gap-3 rounded-2xl border border-line/10 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-coral/30 text-coral dark:bg-coral/10">
                  <Icon name={f.icon} />
                </span>
                <div>
                  <dt className="text-sm text-muted">{f.label}</dt>
                  <dd className="font-semibold">{f.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="glow relative overflow-hidden rounded-3xl bg-ink p-7 text-bg sm:p-10">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-coral/40 blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-cobalt/40 blur-3xl" aria-hidden="true" />
          <div className="relative">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-bg/10">
              <Icon name="sparkles" className="h-6 w-6" />
            </span>
            <h3 className="mt-6 text-2xl font-bold">Career objective</h3>
            <p className="mt-4 leading-relaxed text-bg/80">{personal.objective}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
