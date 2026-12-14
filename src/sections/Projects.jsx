import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { projects } from '../data/profile';
import { asset, cx } from '../lib/utils';
import { useDialog } from '../hooks/useDialog';

// Layout: wide cards on rows 1 and 3, three-up in the middle.
const WIDE = [0, 1, 5, 6];

/** Screenshot if provided; otherwise a generated cover clearly marked as pending. */
function Cover({ p, large }) {
  if (p.screenshot) {
    return (
      <img
        src={asset(p.screenshot)}
        alt={`Screenshot of ${p.name}`}
        loading="lazy"
        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
    );
  }
  const initials = p.name.replace(/[^A-Za-z ]/g, '').split(' ').map((w) => w[0]).join('').slice(0, 2);
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, hsl(${p.hue} 85% 60% / .55), transparent 55%),
                     radial-gradient(90% 80% at 10% 100%, hsl(${(p.hue + 60) % 360} 80% 55% / .35), transparent 60%),
                     #10141c`,
      }}
    >
      <div className="bg-grid absolute inset-0 opacity-60 [mask-image:none]" style={{ backgroundSize: '28px 28px' }} aria-hidden="true" />
      <span
        className={cx(
          'relative font-display font-extrabold tracking-tight text-white/90 transition duration-700 group-hover:scale-110',
          large ? 'text-7xl sm:text-8xl' : 'text-6xl'
        )}
        aria-hidden="true"
      >
        {initials}
      </span>
      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1 text-xs font-semibold text-white/85 backdrop-blur">
        <Icon name="image" className="h-3.5 w-3.5" /> Screenshot pending
      </span>
    </div>
  );
}

function LinkOrPending({ href, label, icon }) {
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="btn-ghost !min-h-[42px] !px-4 text-sm">
        <Icon name={icon} className="h-4 w-4" /> {label}
        <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
      </a>
    );
  }
  return (
    <span className="chip-pending" title={`${label} coming soon`}>
      <Icon name={icon} className="h-3.5 w-3.5" /> {label} · Coming soon
    </span>
  );
}

function TechList({ tech }) {
  if (!tech.length) {
    return (
      <span className="chip-pending">
        <Icon name="clock" className="h-3.5 w-3.5" /> Tech stack to be updated
      </span>
    );
  }
  return tech.map((t) => (
    <span key={t} className="chip">
      {t}
    </span>
  ));
}

function ProjectCard({ p, index, onOpen }) {
  const large = WIDE.includes(index);
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <article
      onMouseMove={onMove}
      className="card spotlight group relative flex h-full flex-col overflow-hidden p-2.5 transition duration-300 hover:-translate-y-1.5 hover:border-coral/30 hover:shadow-2xl"
    >
      <div className={cx('overflow-hidden rounded-[1.25rem]', large ? 'aspect-[16/9]' : 'aspect-[16/10]')}>
        <Cover p={p} large={large} />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-xl font-bold sm:text-2xl">{p.name}</h3>
        <p className="mt-1 text-sm font-semibold text-coral">{p.title}</p>
        <p className="mt-3 line-clamp-3 leading-relaxed text-muted">{p.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <TechList tech={p.technologies} />
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <button
            type="button"
            onClick={() => onOpen(p)}
            className="group/btn inline-flex min-h-[44px] items-center gap-2 font-semibold text-ink after:absolute after:inset-0 after:content-['']"
            aria-label={`View details for ${p.name}`}
          >
            View details
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-bg transition group-hover:rotate-[-45deg] group-hover:bg-coral group-hover:text-white">
              <Icon name="arrowRight" className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}

function ProjectModal({ p, onClose }) {
  const ref = useDialog(Boolean(p), onClose);
  return (
    <AnimatePresence>
      {p && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button type="button" aria-label="Close project details" tabIndex={-1} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-[2rem] border border-line/10 bg-surface p-3 shadow-2xl sm:rounded-[2rem]"
          >
            <div className="group relative aspect-[16/8] overflow-hidden rounded-[1.5rem]">
              <Cover p={p} large />
              <button type="button" onClick={onClose} className="icon-btn absolute right-3 top-3 !bg-black/40 !text-white backdrop-blur" aria-label="Close">
                <Icon name="x" />
              </button>
            </div>
            <div className="p-5 sm:p-8">
              <h3 id="project-modal-title" className="text-3xl font-bold sm:text-4xl">
                {p.name}
              </h3>
              <p className="mt-2 text-lg font-semibold text-coral">{p.title}</p>
              <p className="mt-5 text-lg leading-relaxed text-ink/85">{p.description}</p>

              <dl className="mt-8 grid gap-5 border-t border-line/10 pt-6 sm:grid-cols-[140px_1fr]">
                <dt className="text-sm font-semibold text-muted">Technologies</dt>
                <dd className="flex flex-wrap gap-2">
                  <TechList tech={p.technologies} />
                </dd>
                <dt className="text-sm font-semibold text-muted">Links</dt>
                <dd className="flex flex-wrap gap-2">
                  <LinkOrPending href={p.github} label="GitHub" icon="github" />
                  <LinkOrPending href={p.live} label="Live demo" icon="arrowUpRight" />
                </dd>
              </dl>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <Section
      id="projects"
      eyebrow="Featured projects"
      title="Things I'm building."
      intro="Seven applications across HR, support, education, commerce and productivity. Tech stacks, source links and screenshots are being added."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 0.08} className={cx('h-full', WIDE.includes(i) ? 'lg:col-span-3' : 'lg:col-span-2', i === projects.length - 1 && projects.length % 2 && 'md:col-span-2 lg:col-span-3')}>
            <ProjectCard p={p} index={i} onOpen={setSelected} />
          </Reveal>
        ))}
      </div>
      <ProjectModal p={selected} onClose={close} />
    </Section>
  );
}
