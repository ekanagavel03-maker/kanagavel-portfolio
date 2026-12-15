import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitStatus =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'success'; message: string }
  | { state: 'error'; message: string; showMailtoFallback?: boolean };

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;
const IS_EMAIL_SERVICE_CONFIGURED = Boolean(
  (FORMSPREE_ENDPOINT && FORMSPREE_ENDPOINT.trim()) ||
    (WEB3FORMS_KEY && WEB3FORMS_KEY.trim())
);

export const Contact: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ state: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = 'Please write a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.state === 'error' || status.state === 'success') {
      setStatus({ state: 'idle' });
    }
  };

  const handleCopyEmail = async () => {
    const textToCopy = PORTFOLIO_CONFIG.contact.isEmailPlaceholder
      ? PORTFOLIO_CONFIG.contact.emailAddress
      : PORTFOLIO_CONFIG.contact.emailDisplay;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(values.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Kanagavel,\n\nName: ${values.name}\nEmail: ${values.email}\n\n${values.message}`
    );
    return `mailto:${PORTFOLIO_CONFIG.contact.emailAddress}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!IS_EMAIL_SERVICE_CONFIGURED) {
      setStatus({
        state: 'error',
        message:
          'Email service is not configured yet. Set VITE_FORMSPREE_ENDPOINT or VITE_WEB3FORMS_ACCESS_KEY in .env to enable direct form delivery, or use your email client below.',
        showMailtoFallback: true,
      });
      return;
    }

    setStatus({ state: 'submitting' });

    try {
      if (FORMSPREE_ENDPOINT && FORMSPREE_ENDPOINT.trim()) {
        const res = await fetch(FORMSPREE_ENDPOINT.trim(), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
      } else if (WEB3FORMS_KEY && WEB3FORMS_KEY.trim()) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY.trim(),
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          }),
        });
        const data = (await res.json()) as { success?: boolean; message?: string };
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Unable to send message.');
        }
      }

      setStatus({
        state: 'success',
        message: 'Thank you! Your message has been delivered successfully.',
      });
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        state: 'error',
        message:
          err instanceof Error
            ? `Failed to deliver message: ${err.message}`
            : 'Unable to send message right now. Please try again later.',
        showMailtoFallback: true,
      });
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Great Together."
          subtitle="Have an interesting idea, exciting opportunity, or project in mind? I'd love to hear from you."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Channels */}
          <Reveal className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-border-subtle bg-bg-secondary p-6 shadow-card sm:p-7">
              <h3 className="font-display text-lg font-semibold text-text-primary">
                Direct Channels
              </h3>
              <p className="mt-1.5 text-sm text-text-secondary">
                {PORTFOLIO_CONFIG.availability}
              </p>

              <div className="mt-6 space-y-3.5">
                {/* Email Card with Copy Button */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-border-subtle bg-bg-primary/75 p-4">
                  <div className="min-w-0">
                    <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                      <Mail className="h-3.5 w-3.5 text-accent-cyan" />
                      <span>Email</span>
                    </span>
                    <p className="mt-1 truncate text-sm font-medium text-text-primary">
                      {PORTFOLIO_CONFIG.contact.emailDisplay}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address to clipboard"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-border-subtle bg-bg-secondary px-3 py-2 text-xs font-medium text-text-primary transition-colors hover:border-accent-cyan/50"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-accent-cyan" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* GitHub */}
                <a
                  href={PORTFOLIO_CONFIG.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-border-subtle bg-bg-primary/75 p-4 transition-colors hover:border-accent-purple/40"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary text-text-primary">
                      <Github className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                        GitHub
                      </p>
                      <p className="truncate text-sm font-medium text-text-primary">
                        {PORTFOLIO_CONFIG.contact.githubDisplay}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-text-muted" />
                </a>

                {/* LinkedIn */}
                <a
                  href={PORTFOLIO_CONFIG.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-border-subtle bg-bg-primary/75 p-4 transition-colors hover:border-accent-cyan/40"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary text-text-primary">
                      <Linkedin className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                        LinkedIn
                      </p>
                      <p className="truncate text-sm font-medium text-text-primary">
                        {PORTFOLIO_CONFIG.contact.linkedinDisplay}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-text-muted" />
                </a>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-2xl border border-border-subtle bg-bg-primary/75 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary text-accent-purple">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                      Location
                    </p>
                    <p className="text-sm font-medium text-text-primary">
                      {PORTFOLIO_CONFIG.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Validated Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-border-subtle bg-bg-secondary p-6 shadow-card sm:p-8"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-text-primary">
                  Send a Message
                </h3>
                <span
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] ${
                    IS_EMAIL_SERVICE_CONFIGURED
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                      : 'border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                  }`}
                >
                  {IS_EMAIL_SERVICE_CONFIGURED
                    ? 'Email Service Connected'
                    : 'Setup Required in .env'}
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-text-secondary"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-cyan focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-text-secondary"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-cyan focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-text-secondary"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={handleChange}
                  placeholder="Opportunity / Collaboration / Project Idea"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-cyan focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-text-secondary"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, role, or idea..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-y rounded-xl border border-border-subtle bg-bg-primary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-cyan focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {/* Status Feedback */}
              {status.state === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-400"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.state === 'error' && (
                <div
                  role="alert"
                  className="mt-5 space-y-3 rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-300"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{status.message}</span>
                  </div>
                  {status.showMailtoFallback && (
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-bg-primary px-3.5 py-2 text-xs font-medium text-text-primary hover:border-accent-cyan"
                    >
                      <Mail className="h-3.5 w-3.5 text-accent-cyan" />
                      <span>Open in Email Client</span>
                    </a>
                  )}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-text-muted">
                  All fields are validated before submission.
                </p>

                <MagneticButton
                  type="submit"
                  disabled={status.state === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-purple to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status.state === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </MagneticButton>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
