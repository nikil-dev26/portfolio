import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { asset } from '../lib/utils';

/**
 * Hero portrait: transparent-background cutout on a theme-coloured backdrop,
 * inside a slowly rotating gradient border with a soft glow.
 * Motion: gentle float + pointer tilt on hover. All of it switches off for
 * reduced-motion users (MotionConfig in App + CSS media query).
 */
export default function ProfilePortrait({ src, alt, children }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 15 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 15 });

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      className="relative"
      style={{ perspective: 1000 }}
    >
      {/* soft outer glow */}
      <div
        className="absolute animate-glow -inset-5 -z-10 rounded-[2.75rem] bg-gradient-to-br from-cobalt/50 via-coral/25 to-coral/50 blur-2xl"
        aria-hidden="true"
      />
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY }}
        className="group relative overflow-hidden rounded-[2rem] p-[3px] shadow-2xl [isolation:isolate] [transform:translateZ(0)] shadow-black/30"
      >
        {/* rotating gradient border */}
        <span
          className="absolute left-1/2 top-1/2 aspect-square w-[180%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow"
          style={{
            background:
              'conic-gradient(from 0deg, rgb(var(--coral)), transparent 25%, rgb(var(--cobalt)) 50%, transparent 75%, rgb(var(--coral)))',
          }}
          aria-hidden="true"
        />
        <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-[#10141c]">
          {/* themed backdrop behind the cutout */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(85% 60% at 80% 8%, rgb(var(--coral) / .55), transparent 60%), radial-gradient(80% 60% at 8% 100%, rgb(var(--cobalt) / .55), transparent 60%), linear-gradient(180deg, #161b26, #0c0f14)',
            }}
            aria-hidden="true"
          />
          <div className="bg-grid absolute inset-0 opacity-40 [mask-image:none]" style={{ backgroundSize: '32px 32px' }} aria-hidden="true" />
          {/* light sweep on hover */}
          <div
            className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
            aria-hidden="true"
          />
          <img
            src={asset(src)}
            alt={alt}
            width="559"
            height="724"
            fetchpriority="high"
            decoding="async"
            className="relative z-10 aspect-[4/5] w-full object-contain object-bottom drop-shadow-[0_20px_30px_rgba(0,0,0,.45)] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            style={{ transformOrigin: 'bottom center' }}
          />
          {/* bottom fade so overlays stay legible */}
          <div className="absolute inset-x-0 bottom-0 z-10 h-1/3 bg-gradient-to-t from-black/55 to-transparent" aria-hidden="true" />
          <div className="absolute inset-0 z-30">{children}</div>
        </div>
      </motion.div>
    </motion.div>
  );
}
