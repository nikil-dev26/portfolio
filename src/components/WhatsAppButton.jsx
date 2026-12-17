import { motion } from 'framer-motion';
import Icon from './Icon';
import { whatsappUrl } from '../lib/utils';

export default function WhatsAppButton() {
  return (
    <motion.a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Nikil on WhatsApp (opens in a new tab)"
      className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-coral text-black shadow-[0_12px_30px_-8px_rgba(255,171,0,.7)] glow transition-[transform,box-shadow] hover:scale-105 sm:bottom-7 sm:right-7"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 18 }}
    >
      <span className="absolute inset-0 animate-ping2 rounded-full bg-coral/40" aria-hidden="true" />
      <Icon name="whatsapp" className="relative h-7 w-7" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-sm font-semibold text-bg opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
    </motion.a>
  );
}
