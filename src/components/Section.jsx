import Reveal from './Reveal';
import { cx } from '../lib/utils';

export default function Section({ id, eyebrow, title, intro, children, className }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cx('relative py-20 sm:py-28', className)}>
      <div className="wrap">
        <Reveal className="mb-12 max-w-2xl sm:mb-16">
          {eyebrow && (
            <p className="eyebrow">
              <span className="h-px w-8 bg-coral" aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h2 id={`${id}-title`} className="mt-3 text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.05]">
            {title}
          </h2>
          {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
