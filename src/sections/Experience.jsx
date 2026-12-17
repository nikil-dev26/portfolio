import Section from '../components/Section';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { experience } from '../data/profile';

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Professional experience" title="Where I've worked.">
      <ol className="relative ml-3 border-l border-line/15 sm:ml-5">
        {experience.map((job, i) => (
          <Reveal as="li" key={`${job.company}-${i}`} delay={i * 0.08} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
            <span
              className="absolute -left-[9px] top-2 flex h-[17px] w-[17px] items-center justify-center rounded-full border-2 border-bg bg-coral"
              aria-hidden="true"
            >
              {job.current && <span className="absolute h-full w-full animate-ping2 rounded-full bg-coral/60" />}
            </span>

            <div className="card p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-2xl font-bold">{job.role}</h3>
                  <p className="mt-1 flex items-center gap-2 text-lg font-semibold text-coral">
                    <Icon name="briefcase" className="h-4 w-4" /> {job.company}
                  </p>
                </div>
                <span className={job.current ? 'chip !border-mint/40 !bg-mint/10 !text-mint' : 'chip'}>
                  <Icon name={job.current ? 'sparkles' : 'clock'} className="h-3.5 w-3.5" />
                  {job.duration}
                </span>
              </div>

              {job.summary && <p className="mt-5 max-w-3xl leading-relaxed text-muted">{job.summary}</p>}

              {job.points.length > 0 && (
                <>
                  <h4 className="mt-6 text-sm font-semibold text-muted">Responsibilities</h4>
                  <ul className="mt-3 grid gap-x-8 gap-y-2.5 md:grid-cols-2">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-3 leading-relaxed">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-coral/30 text-coral dark:bg-coral/10">
                          <Icon name="check" className="h-3 w-3" />
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {job.tech.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2 border-t border-line/10 pt-5">
                  {job.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
