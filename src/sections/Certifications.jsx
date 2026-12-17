import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { certifications } from '../data/profile';
import { asset } from '../lib/utils';
import { useDialog } from '../hooks/useDialog';

function Lightbox({ cert, onClose }) {
  const ref = useDialog(Boolean(cert), onClose);
  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={`${cert.title} — enlarged`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button type="button" onClick={onClose} className="icon-btn absolute right-4 top-4 !bg-white/10 !text-white" aria-label="Close enlarged certificate">
            <Icon name="x" />
          </button>
          <motion.img
            src={asset(cert.image)}
            alt={cert.imageAlt}
            className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
            initial={{ scale: 0.92 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.92 }}
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Preview({ cert, onOpen }) {
  if (cert.image) {
    return (
      <button
        type="button"
        onClick={() => onOpen(cert)}
        className="glow group relative block w-full overflow-hidden rounded-2xl border border-line/10 bg-bg"
        aria-label={`Enlarge certificate: ${cert.title}`}
      >
        <img src={asset(cert.image)} alt={cert.imageAlt} loading="lazy" className="aspect-[4/3] w-full object-contain transition duration-500 group-hover:scale-[1.03]" />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur">
          <Icon name="maximize" className="h-4 w-4" /> Click to enlarge
        </span>
      </button>
    );
  }
  return (
    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-line/20 bg-line/[0.02] p-6 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-line/5 text-muted">
        <Icon name="image" className="h-7 w-7" />
      </span>
      <p className="font-semibold">Certificate image pending</p>
      <p className="max-w-xs text-sm text-muted">The photograph of this certificate will appear here once it's added.</p>
    </div>
  );
}

export default function Certifications() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <Section id="certifications" eyebrow="Certifications & achievements" title="Certified in the MERN stack.">
      {certifications.map((c) => (
        <Reveal key={c.title} className="card grid items-center gap-8 p-4 sm:p-6 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <Preview cert={c} onOpen={setOpen} />
          <div className="p-2 sm:p-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-coral/30 text-coral dark:bg-coral/10">
              <Icon name="award" className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-[clamp(1.6rem,3vw,2.2rem)] font-bold leading-tight">{c.title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-muted">{c.achievement}</p>
            <dl className="mt-8 grid grid-cols-[1.6fr_1fr_1fr] gap-3">
              {[
                ['Issued by', c.issuer],
                ['Year', c.year],
                ['Grade', c.grade],
              ].map(([k, v]) => (
                <div key={k} className="glow rounded-2xl border border-line/10 p-4">
                  <dt className="text-xs font-semibold text-muted">{k}</dt>
                  <dd className={k === 'Issued by' ? 'mt-1 text-sm font-semibold' : 'mt-1 font-display text-2xl font-bold text-coral'}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      ))}
      <Lightbox cert={open} onClose={close} />
    </Section>
  );
}
