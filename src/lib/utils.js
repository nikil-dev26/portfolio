import { personal } from '../data/profile';

/** Resolve a /public path against the configured base (works on any sub-path). */
export const asset = (path) => (path ? `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}` : null);

export const whatsappUrl = (text = personal.whatsappGreeting) =>
  `https://wa.me/${personal.whatsapp}?text=${encodeURIComponent(text)}`;

export const cx = (...c) => c.filter(Boolean).join(' ');
