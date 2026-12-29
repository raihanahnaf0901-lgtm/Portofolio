import { useEffect, useRef, useState } from 'react';
import {
  ArrowSquareOut,
  Check,
  CheckCircle,
  Copy,
  PaperPlaneTilt,
  WarningCircle,
} from '@phosphor-icons/react';
import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'copied' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: keyof FormValues, value: string): string | undefined {
  const trimmed = value.trim();
  if (field === 'name') {
    if (!trimmed) return 'Masukkan nama lengkap kamu.';
    if (trimmed.length < 2) return 'Nama minimal terdiri dari 2 karakter.';
  }
  if (field === 'email') {
    if (!trimmed) return 'Masukkan alamat email aktif.';
    if (!EMAIL_PATTERN.test(trimmed)) {
      return 'Format email belum valid (contoh: nama@email.com).';
    }
  }
  if (field === 'message') {
    if (!trimmed) return 'Tulis pesan atau keperluan yang ingin didiskusikan.';
    if (trimmed.length < 10) return 'Pesan minimal terdiri dari 10 karakter.';
  }
  return undefined;
}

function validateAll(values: FormValues): FormErrors {
  return {
    name: validateField('name', values.name),
    email: validateField('email', values.email),
    message: validateField('message', values.message),
  };
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<keyof FormValues, boolean>>({
    name: false,
    email: false,
    message: false,
  });
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [submitFeedback, setSubmitFeedback] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const endpoint = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim();
  const configuredEmail = PROFILE.contact.email.trim();
  const configuredGithub = PROFILE.contact.github.trim();
  const configuredLinkedin = PROFILE.contact.linkedin.trim();

  const activeErrorEntries = (
    Object.entries(errors) as Array<[keyof FormValues, string | undefined]>
  ).filter((entry): entry is [keyof FormValues, string] => Boolean(entry[1]));

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, values[field]),
    }));
  };

  const handleChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (touched[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateField(field, nextValue),
      }));
    }
  };

  const handleCopyEmail = async () => {
    if (!configuredEmail) return;
    try {
      await navigator.clipboard.writeText(configuredEmail);
      setCopiedEmail(true);
      if (copyTimerRef.current !== null) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 3000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });

    const nextErrors = validateAll(values);
    setErrors(nextErrors);

    const invalidKeys = (
      Object.entries(nextErrors) as Array<[keyof FormValues, string | undefined]>
    )
      .filter((entry) => Boolean(entry[1]))
      .map((entry) => entry[0]);

    if (invalidKeys.length > 0) {
      if (invalidKeys.length > 1) {
        requestAnimationFrame(() => errorSummaryRef.current?.focus());
      } else {
        document.getElementById(`contact-${invalidKeys[0]}`)?.focus();
      }
      return;
    }

    if (endpoint) {
      setSubmitState('submitting');
      setSubmitFeedback('');
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            message: values.message.trim(),
          }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setSubmitState('success');
        setSubmitFeedback('Pesan terkirim. Terima kasih sudah menghubungi saya.');
        setValues({ name: '', email: '', message: '' });
        setTouched({ name: false, email: false, message: false });
      } catch {
        setSubmitState('error');
        setSubmitFeedback(
          'Pengiriman pesan ke server gagal. Periksa koneksi internet kamu lalu coba kirim ulang.'
        );
      }
      return;
    }

    if (configuredEmail) {
      const subject = encodeURIComponent(
        `Pesan Portofolio dari ${values.name.trim()}`
      );
      const body = encodeURIComponent(
        `Nama: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
      );
      window.location.href = `mailto:${configuredEmail}?subject=${subject}&body=${body}`;
      setSubmitState('success');
      setSubmitFeedback(
        'Aplikasi email dibuka dengan isi pesan yang sudah disiapkan.'
      );
      return;
    }

    const formattedDraft = `Kepada: ${PROFILE.fullName}\nDari: ${values.name.trim()} (${values.email.trim()})\n\n${values.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formattedDraft);
      setSubmitState('copied');
      setSubmitFeedback(
        'Draf pesan telah disalin ke clipboard. Lengkapi VITE_CONTACT_ENDPOINT atau alamat email di src/data/profile.ts sebelum publikasi untuk pengiriman langsung.'
      );
    } catch {
      setSubmitState('error');
      setSubmitFeedback(
        'Akses clipboard ditolak browser dan endpoint email belum dikonfigurasi di src/data/profile.ts.'
      );
    }
  };

  const resetForm = () => {
    setValues({ name: '', email: '', message: '' });
    setErrors({});
    setTouched({ name: false, email: false, message: false });
    setSubmitState('idle');
    setSubmitFeedback('');
  };

  const submitButtonLabel = endpoint
    ? 'SEND MESSAGE'
    : configuredEmail
      ? 'OPEN IN EMAIL APP'
      : 'COPY MESSAGE DRAFT';

  return (
    <section
      id="kontak"
      aria-labelledby="heading-kontak"
      className="py-16 sm:py-20 lg:py-26"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-maroon-ink uppercase">
            GET IN TOUCH
          </p>
          <h2 id="heading-kontak" className="section-title mt-2 text-ink">
            Contact Me
          </h2>
          <p className="mx-auto mt-3 max-w-[50ch] text-sm leading-relaxed text-ink-body sm:text-base">
            Terbuka untuk diskusi proyek perangkat lunak, peluang magang,
            kompetisi teknologi, maupun kolaborasi kegiatan pelajar.
          </p>
        </Reveal>

        {/* Clean centered card matching Video 2 layout */}
        <Reveal delayMs={80} className="mt-12">
          <div className="rounded-[var(--radius-media)] border border-divider bg-surface p-6 shadow-[0_12px_36px_rgba(15,30,61,0.06)] sm:p-9 dark:shadow-[0_16px_40px_rgba(0,0,0,0.4)]">
            <div className="no-print">
            <h3 className="text-xl font-bold text-ink">
              Send an Email directly.
            </h3>
            <p className="mt-1 text-sm text-ink-muted">
              Lengkapi kolom di bawah agar pesanmu dapat segera saya tindak
              lanjuti.
            </p>

            {activeErrorEntries.length > 1 && (
              <div
                ref={errorSummaryRef}
                role="alert"
                tabIndex={-1}
                className="mt-5 rounded-[var(--radius-control)] border border-maroon/35 bg-maroon-tint p-4 text-sm text-maroon-ink dark:border-maroon-ink/40"
              >
                <p className="font-semibold">
                  Periksa kembali {activeErrorEntries.length} kolom berikut:
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {activeErrorEntries.map(([field, message]) => (
                    <li key={field}>
                      <a
                        href={`#contact-${field}`}
                        className="underline underline-offset-2"
                      >
                        {message}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(submitState === 'success' || submitState === 'copied') && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 rounded-[var(--radius-control)] border border-navy/25 bg-navy-tint p-4 text-sm text-navy-ink dark:border-navy-ink/35"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle
                    size={20}
                    weight="regular"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                  />
                  <div>
                    <p className="font-medium">{submitFeedback}</p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-3 inline-flex min-h-11 items-center rounded-[var(--radius-control)] border border-border-control bg-surface px-3.5 text-xs font-semibold text-ink hover:bg-paper"
                    >
                      Tulis Pesan Baru
                    </button>
                  </div>
                </div>
              </div>
            )}

            {submitState === 'error' && (
              <div
                role="alert"
                className="mt-5 rounded-[var(--radius-control)] border border-maroon/35 bg-maroon-tint p-4 text-sm text-maroon-ink dark:border-maroon-ink/40"
              >
                <div className="flex items-start gap-2.5">
                  <WarningCircle
                    size={20}
                    weight="regular"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                  />
                  <p>{submitFeedback}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs font-medium tracking-[0.12em] text-ink-muted uppercase"
                >
                  NAME <span className="text-maroon-ink">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  onBlur={() => handleBlur('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Nama lengkap kamu"
                  className={`mt-2 block min-h-12 w-full rounded-[var(--radius-control)] border bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-muted ${
                    errors.name ? 'border-maroon-ink' : 'border-border-control'
                  }`}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-maroon-ink"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs font-medium tracking-[0.12em] text-ink-muted uppercase"
                >
                  EMAIL <span className="text-maroon-ink">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'contact-email-error' : undefined
                  }
                  placeholder="nama@email.com"
                  className={`mt-2 block min-h-12 w-full rounded-[var(--radius-control)] border bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-muted ${
                    errors.email ? 'border-maroon-ink' : 'border-border-control'
                  }`}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-maroon-ink"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium tracking-[0.12em] text-ink-muted uppercase"
                >
                  MESSAGE <span className="text-maroon-ink">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  onBlur={() => handleBlur('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  placeholder="Tulis keperluan atau detail proyek yang ingin didiskusikan..."
                  className={`mt-2 block w-full rounded-[var(--radius-control)] border bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-muted ${
                    errors.message ? 'border-maroon-ink' : 'border-border-control'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-maroon-ink"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitState === 'submitting'}
                aria-busy={submitState === 'submitting'}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-control)] bg-navy px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-white transition-colors duration-200 hover:bg-maroon disabled:opacity-60"
              >
                <PaperPlaneTilt size={17} weight="regular" aria-hidden="true" />
                <span>
                  {submitState === 'submitting'
                    ? 'SENDING...'
                    : submitButtonLabel}
                </span>
              </button>
            </form>
            </div>

            {/* Direct Channels Bar (Remains visible in printed CV) */}
            <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-divider pt-6 sm:grid-cols-3 print:mt-0 print:border-t-0 print:pt-0">
              <div>
                <dt className="font-mono text-[11px] text-ink-muted uppercase">
                  Email
                </dt>
                <dd className="mt-1 text-xs text-ink-body">
                  {configuredEmail ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${configuredEmail}`}
                        className="inline-flex min-h-11 items-center wrap-anywhere font-semibold text-navy-ink underline underline-offset-2"
                      >
                        {configuredEmail}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="no-print inline-flex min-h-11 items-center gap-1 rounded border border-border-control px-3 text-[11px] font-medium text-ink hover:bg-navy-tint"
                      >
                        {copiedEmail ? (
                          <>
                            <Check size={13} aria-hidden="true" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} aria-hidden="true" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                      <span role="status" aria-live="polite" className="sr-only">
                        {copiedEmail
                          ? `Alamat email ${configuredEmail} telah disalin ke clipboard.`
                          : ''}
                      </span>
                    </div>
                  ) : (
                    <span>Belum diisi di profile.ts</span>
                  )}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[11px] text-ink-muted uppercase">
                  GitHub
                </dt>
                <dd className="mt-1 text-xs text-ink-body">
                  {configuredGithub ? (
                    <a
                      href={configuredGithub}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1 font-semibold text-navy-ink underline underline-offset-2"
                    >
                      <span>{PROFILE.contact.githubHandle}</span>
                      <ArrowSquareOut size={13} aria-hidden="true" />
                      <span className="sr-only">(buka di tab baru)</span>
                    </a>
                  ) : (
                    <span>Belum ditautkan sebelum publikasi</span>
                  )}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[11px] text-ink-muted uppercase">
                  LinkedIn
                </dt>
                <dd className="mt-1 flex min-h-11 items-center text-xs text-ink-body">
                  {configuredLinkedin ? (
                    <a
                      href={configuredLinkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1 font-semibold text-navy-ink underline underline-offset-2"
                    >
                      <span>{PROFILE.contact.linkedinName}</span>
                      <ArrowSquareOut size={13} aria-hidden="true" />
                      <span className="sr-only">(buka di tab baru)</span>
                    </a>
                  ) : (
                    <span className="font-semibold text-ink">
                      {PROFILE.contact.linkedinName}
                    </span>
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
