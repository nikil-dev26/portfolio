import Icon from './Icon';
import { navLinks, personal, social } from '../data/profile';
import { asset } from '../lib/utils';

export default function Footer() {
  return (
    <footer className="relative mt-10 border-t border-line/10">
      <div className="wrap py-14">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-display text-[clamp(2.5rem,8vw,5.5rem)] font-extrabold leading-none tracking-[-0.04em]">
              {personal.name}
              <span className="text-[rgb(var(--coral))]">.</span>
            </p>
            <p className="mt-3 text-lg text-muted">{personal.title} · {personal.location}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={asset(personal.resume)} download className="btn-ghost">
              <Icon name="download" className="h-4 w-4" /> Resume
            </a>
            {social.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={`${s.name} profile (opens in a new tab)`}>
                <Icon name={s.icon} className="h-[18px] w-[18px]" />
              </a>
            ))}
            <a href={`mailto:${personal.email}`} className="icon-btn" aria-label={`Email ${personal.email}`}>
              <Icon name="mail" className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="mt-12">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-muted">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="hover:text-ink">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-4 border-t border-line/10 pt-6 text-sm text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()}. Build by {personal.name} </p>
          <a href="#top" className="glow-parent inline-flex items-center gap-2 font-semibold hover:text-ink">
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line/15 glow-child transition">
              <Icon name="chevronUp" className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
