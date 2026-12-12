'use client';

import { startTransition, useActionState, useEffect, useRef } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { CONTACT_ROLES, type ContactField, type ContactState } from '@/lib/contact/schema';
import { PREFILL_EVENT } from '@/components/research/PreprintButton';
import { cn } from '@/components/ui/cn';

type Action = (prev: ContactState, data: FormData) => Promise<ContactState>;

const ERROR_KEY = {
  validation: 'errorValidation',
  rate: 'errorRate',
  tooFast: 'errorTooFast',
  generic: 'errorGeneric',
} as const;

export function ContactForm({ action }: { action: Action }) {
  const t = useTranslations('Contact');
  const locale = useLocale();
  const [state, formAction, pending] = useActionState(action, { status: 'idle' } as ContactState);
  const subjectRef = useRef<HTMLInputElement>(null);
  const mountedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    mountedAt.current = Date.now();
    const setSubject = (v: string) => {
      if (subjectRef.current) subjectRef.current.value = v.slice(0, 150);
    };
    const fromQuery = new URLSearchParams(window.location.search).get('subject');
    if (fromQuery) setSubject(fromQuery.slice(0, 150));
    const onPrefill = (e: Event) =>
      setSubject((e as CustomEvent<{ subject: string }>).detail.subject);
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  useEffect(() => {
    if (state.status === 'ok') formRef.current?.reset();
  }, [state]);

  const invalid = (f: ContactField) => state.status === 'error' && !!state.fields?.includes(f);
  const field = (f: ContactField) => ({
    id: `cf-${f}`,
    name: f,
    'aria-invalid': invalid(f) || undefined,
    'aria-describedby': invalid(f) ? `cf-${f}-err` : undefined,
    className: cn('field', invalid(f) && 'field-invalid'),
  });
  const err = (f: ContactField) =>
    invalid(f) ? (
      <p id={`cf-${f}-err`} className="text-orange-ink mt-1 font-mono text-xs">
        {t(`errors.${f}`)}
      </p>
    ) : null;

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={(e) => {
        // Keep the user's input on errors: React would otherwise auto-reset the form after the action.
        // The `action` attribute still handles submissions before hydration / without JS.
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        data.set('startedAt', String(mountedAt.current));
        startTransition(() => formAction(data));
      }}
      className="space-y-4"
      aria-describedby="cf-status"
    >
      <input type="hidden" name="locale" value={locale} />
      {/* honeypot: hidden from humans and assistive tech */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="cf-website">{t('honeypot')}</label>
        <input
          id="cf-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="label">
            {t('name')}
          </label>
          <input
            {...field('name')}
            type="text"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
          />
          {err('name')}
        </div>
        <div>
          <label htmlFor="cf-email" className="label">
            {t('email')}
          </label>
          <input {...field('email')} type="email" required maxLength={200} autoComplete="email" />
          {err('email')}
        </div>
      </div>

      <div>
        <label htmlFor="cf-role" className="label">
          {t('role')}
        </label>
        <select {...field('role')} required defaultValue="">
          <option value="" disabled>
            —
          </option>
          {CONTACT_ROLES.map((r) => (
            <option key={r} value={r}>
              {t(`roles.${r}`)}
            </option>
          ))}
        </select>
        {err('role')}
      </div>

      <div>
        <label htmlFor="cf-subject" className="label">
          {t('subject')}
        </label>
        <input
          {...field('subject')}
          type="text"
          required
          minLength={3}
          maxLength={150}
          ref={subjectRef}
        />
        {err('subject')}
      </div>

      <div>
        <label htmlFor="cf-message" className="label">
          {t('message')}
        </label>
        <textarea {...field('message')} required minLength={10} maxLength={5000} rows={6} />
        {err('message')}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? t('sending') : `${t('submit')} ▸`}
        </button>
        <p className="text-muted text-xs">
          {t('privacyNote')}{' '}
          <a href={`/${locale}/privacy`} className="link">
            ↗
          </a>
        </p>
      </div>

      <p id="cf-status" role="status" aria-live="polite" className="min-h-6 font-mono text-sm">
        {state.status === 'ok' ? <span className="text-ok">{t('success')}</span> : null}
        {state.status === 'error' ? (
          <span className="text-orange-ink">{t(ERROR_KEY[state.code])}</span>
        ) : null}
      </p>
    </form>
  );
}
