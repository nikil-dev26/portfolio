import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { personal, social } from '../data/profile';
import { whatsappUrl, cx } from '../lib/utils';

/**
 * Delivery: Web3Forms (https://web3forms.com) — set VITE_WEB3FORMS_ACCESS_KEY in .env.
 * Without a key the form never claims success; it shows an error with direct contact options.
 */
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
const ENDPOINT = 'https://api.web3forms.com/submit';

const EMPTY = { name: '', email: '', subject: '', message: '' };
const LIMITS = { name: 80, email: 120, subject: 120, message: 3000 };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (v.subject.trim().length < 3) e.subject = 'Please add a short subject.';
  if (v.message.trim().length < 10) e.message = 'Your message should be at least 10 characters.';
  return e;
}

const methods = [
  { icon: 'mail', label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
  { icon: 'phone', label: 'Phone', value: personal.phone, href: `tel:${personal.phoneHref}` },
  { icon: 'whatsapp', label: 'WhatsApp', value: personal.phone, href: whatsappUrl(), external: true },
  { icon: 'pin', label: 'Location', value: personal.location },
];

function Field({ id, label, error, as = 'input', className = 'field', ...props }) {
  const Tag = as;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        {label}
      </label>
      <Tag
        id={id}
        name={id}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cx(className, error && '!border-coral/70')}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-coral">
          <Icon name="alert" className="h-4 w-4" /> {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const onChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    if (touched[e.target.name]) setErrors(validate(next));
    if (status === 'error' || status === 'success') setStatus('idle');
  };
  const onBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate(values));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    if (e.target.botcheck?.checked) return; // honeypot: silently ignore bots

    if (!ACCESS_KEY) {
      setStatus('error');
      setErrorMsg("Online messaging isn't connected yet, so your message was not sent.");
      return;
    }

    setStatus('loading');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          from_name: 'Portfolio contact form',
          subject: `Portfolio: ${values.subject.trim()}`,
          name: values.name.trim(),
          email: values.email.trim(),
          replyto: values.email.trim(),
          message: values.message.trim(),
        }),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || `Request failed (${res.status})`);
      setStatus('success');
      setValues(EMPTY);
      setTouched({});
      setErrors({});
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err.name === 'AbortError'
          ? 'The request timed out, so your message may not have been sent.'
          : 'Something went wrong and your message was not sent.'
      );
    } finally {
      clearTimeout(timer);
    }
  };

  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something meaningful." intro="Have a role, a project or a question? Send a message, or reach me directly.">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.35fr]">
        <Reveal className="flex flex-col gap-4">
          {methods.map((m) => {
            const inner = (
              <>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-coral/30 text-coral dark:bg-coral/10 transition group-hover:bg-coral group-hover:text-black">
                  <Icon name={m.icon} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-muted">{m.label}</span>
                  <span className="block break-words font-semibold">{m.value}</span>
                </span>
                {m.href && <Icon name="arrowUpRight" className="ml-auto h-5 w-5 shrink-0 text-muted transition group-hover:text-coral" />}
              </>
            );
            return m.href ? (
              <a
                key={m.label}
                href={m.href}
                {...(m.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="card group flex items-center gap-4 p-4 transition hover:-translate-y-0.5 hover:border-coral/30"
              >
                {inner}
              </a>
            ) : (
              <div key={m.label} className="card flex items-center gap-4 p-4">
                {inner}
              </div>
            );
          })}
          <div className="flex gap-3 pt-2">
            {social.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="btn-ghost flex-1" aria-label={`${s.name} profile (opens in a new tab)`}>
                <Icon name={s.icon} className="h-4 w-4" /> {s.name}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="card relative p-6 sm:p-9" aria-describedby={!ACCESS_KEY ? 'form-config-note' : undefined}>
            {!ACCESS_KEY && (
              <p id="form-config-note" className="mb-6 flex gap-2.5 rounded-2xl bg-cobalt/10 p-4 text-sm text-ink/85">
                <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" />
                <span>
                  Online messaging is being set up. Until then, please email{' '}
                  <a className="font-semibold underline underline-offset-2" href={`mailto:${personal.email}`}>{personal.email}</a> or message on WhatsApp.
                </span>
              </p>
            )}
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Name" autoComplete="name" maxLength={LIMITS.name} value={values.name} onChange={onChange} onBlur={onBlur} error={touched.name && errors.name} placeholder="Your name" />
              <Field id="email" label="Email" type="email" autoComplete="email" maxLength={LIMITS.email} value={values.email} onChange={onChange} onBlur={onBlur} error={touched.email && errors.email} placeholder="you@example.com" />
            </div>
            <div className="mt-5 grid gap-5">
              <Field id="subject" label="Subject" maxLength={LIMITS.subject} value={values.subject} onChange={onChange} onBlur={onBlur} error={touched.subject && errors.subject} placeholder="What's this about?" />
              <Field id="message" label="Message" as="textarea" rows={6} maxLength={LIMITS.message} value={values.message} onChange={onChange} onBlur={onBlur} error={touched.message && errors.message} placeholder="Tell me a little about it…" className="field resize-y" />
            </div>
            {/* Honeypot (hidden from people) */}
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-primary min-w-[170px] disabled:cursor-wait disabled:opacity-70" disabled={status === 'loading'}>
                {status === 'loading' ? (
                  <>
                    <Icon name="loader" className="h-4 w-4 animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    <Icon name="send" className="h-4 w-4" /> Send message
                  </>
                )}
              </button>
              <p className="text-sm text-muted">I usually reply by email.</p>
            </div>

            <div aria-live="polite" className="mt-5">
              <AnimatePresence mode="wait">
                {status === 'success' && (
                  <motion.p key="ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-2.5 rounded-2xl bg-mint/10 p-4 text-sm font-medium text-mint">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" /> Thanks — your message was sent. I'll get back to you soon.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.div key="err" role="alert" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl bg-coral/10 p-4 text-sm">
                    <p className="flex items-start gap-2.5 font-semibold text-coral">
                      <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0" /> {errorMsg}
                    </p>
                    <p className="mt-2 pl-6 text-ink/80">
                      Please email <a href={`mailto:${personal.email}`} className="font-semibold underline underline-offset-2">{personal.email}</a> or{' '}
                      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">message on WhatsApp</a>.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
