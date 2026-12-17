import { motion, useReducedMotion } from 'framer-motion';
import Icon from '../components/Icon';
import ProfilePortrait from '../components/ProfilePortrait';
import { personal, social, experience, certifications } from '../data/profile';
import { asset } from '../lib/utils';

const ease = [0.22, 1, 0.36, 1];

function Letters({ text, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <span className="inline-block">
      <span className="sr-only">{text}</span>
      {[...text].map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          initial={reduce ? false : { y: '0.9em', opacity: 0, rotate: 6 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: delay + i * 0.06, ease }}
        >
          {ch === ' ' ? ' ' : ch}
        </motion.span>
      ))}
    </span>
  );
}

const fade = (d) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d, ease },
});

export default function Hero() {
  const current = experience.find((e) => e.current);
  const cert = certifications[0];

  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex min-h-[100svh] items-center overflow-x-clip pb-16 pt-28 sm:pt-32">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
        <div>
          <motion.p {...fade(0.1)} className="chip !py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-mint/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            Based in {personal.location}
          </motion.p>

          <h1 id="hero-title" className="mt-6 font-display font-extrabold leading-[0.92]">
            <span className="block text-[clamp(4rem,13vw,9.5rem)] tracking-[-0.04em]">
              <Letters text={personal.name} delay={0.15} />
            </span>
            <motion.span
              {...fade(0.55)}
              className="gradient-text mt-3 block pb-1 text-[clamp(1.6rem,4.2vw,3rem)] font-bold tracking-[-0.02em]"
            >
              {personal.title}
            </motion.span>
          </h1>

          <motion.p {...fade(0.7)} className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            {personal.intro}
          </motion.p>

          <motion.div {...fade(0.85)} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary group">
              View Projects
              <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href={asset(personal.resume)} download className="btn-ghost">
              <Icon name="download" className="h-4 w-4" /> Download Resume
            </a>
            <a href="#contact" className="btn-ghost">
              <Icon name="mail" className="h-4 w-4" /> Contact Me
            </a>
          </motion.div>

          <motion.ul {...fade(1)} className="mt-8 flex items-center gap-3" aria-label="Social profiles">
            {social.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={`${s.name} profile (opens in a new tab)`}>
                  <Icon name={s.icon} className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
            <li className="ml-2 text-sm text-muted">
              <a href={`mailto:${personal.email}`} className="hover:text-coral">{personal.email}</a>
            </li>
          </motion.ul>
        </div>

        {/* Visual: portrait + code card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease }}
          className="relative mx-auto w-full max-w-[min(400px,86vw)]"
        >
          <ProfilePortrait
            src={personal.profileImage}
            alt={personal.profileImageIsPlaceholder ? 'Placeholder portrait for Nikil V' : 'Portrait of Nikil V'}
          >
            {current && (
              <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/45 p-3 text-white backdrop-blur-md sm:inset-x-5 sm:bottom-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <Icon name="briefcase" className="h-5 w-5" />
                </span>
                <div className="min-w-0 text-sm leading-tight">
                  <p className="text-white/70">Currently</p>
                  <p className="truncate font-semibold">
                    {current.role} · {current.company}
                  </p>
                </div>
              </div>
            )}
          </ProfilePortrait>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.05, ease }}
            className="card absolute -left-4 -top-6 z-40 hidden w-[250px] !rounded-2xl p-4 font-mono text-[12.5px] leading-relaxed shadow-2xl sm:block lg:-left-16"
            aria-hidden="true"
          >
            <div className="mb-2 flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-coral/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-cobalt/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-muted/70" />
            </div>
            <p><span className="text-cobalt">const</span> stack = [</p>
            <p className="pl-4 text-coral">'MongoDB', 'Express',</p>
            <p className="pl-4 text-coral">'React', 'Node.js'</p>
            <p>];</p>
          </motion.div>

          {cert && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2, ease }}
              className="card absolute -right-2 bottom-[24%] z-40 flex items-center gap-3 !rounded-2xl p-3 pr-4 shadow-2xl sm:-right-6 lg:-right-10"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-coral/15 font-display text-lg font-bold text-coral">
                {cert.grade}
              </span>
              <div className="text-sm leading-tight">
                <p className="font-semibold">MERN certified</p>
                <p className="text-muted">Grade {cert.grade} · {cert.year}</p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        {...fade(1.4)}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-semibold text-muted hover:text-ink md:flex"
      >
        Scroll
        <span className="flex h-9 w-5 justify-center rounded-full border border-line/25 pt-1.5">
          <motion.span
            className="h-1.5 w-1 rounded-full bg-coral"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.a>
    </section>
  );
}
