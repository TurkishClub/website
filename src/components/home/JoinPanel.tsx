'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { cn } from '@/lib/utils';
import SlidingArrow from '../SlidingArrow';
import styles from './JoinPanel.module.css';

type ContactValues = { name: string; email: string; subject: string; message: string };

function Field({
  id,
  label,
  error,
  children
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="label-caps text-ink-700">
        {label}
      </label>
      <div
        className={styles.field}
        onPointerDown={(event) => {
          const field = event.currentTarget;
          field.style.setProperty('--origin', `${event.clientX - field.getBoundingClientRect().left}px`);
        }}
        onBlur={(event) => event.currentTarget.style.removeProperty('--origin')}
      >
        {children}
      </div>
      {error && (
        <p id={`${id}-error`} className="text-sm text-cardinal-700">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  'block w-full border-0 border-b border-ink-950/30 bg-transparent px-0 py-3 text-lg text-ink-950 placeholder:text-ink-500/70 focus:outline-none focus:ring-0 aria-[invalid=true]:border-cardinal-700';

function SentEnvelope() {
  return (
    <svg aria-hidden className={styles.envelope} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M5 19h38v23H5Z" fill="currentColor" />
      <g className={styles.letter}>
        <rect x="10" y="6" width="28" height="21" rx="2" fill="var(--color-stone-50)" />
        <path d="M18 15h12m-12 5h8" strokeLinecap="round" />
      </g>
      <path d="M5 19 24 32l19-13v23H5Z" fill="var(--color-stone-100)" />
      <path d="m5 42 15-12m23 12L28 30" />
      <path className={styles.flap} d="M5 19 24 5l19 14Z" fill="var(--color-stone-50)" />
    </svg>
  );
}

/**
 * Two-up call to action: giant serif type on cardinal, contact form on stone.
 * The envelope appears only after /api/contact confirms delivery.
 */
export default function JoinPanel() {
  const t = useTranslations('contact');
  const tJoin = useTranslations('HomePage.join');
  const [serverError, setServerError] = useState<string | null>(null);
  const [serverSuccess, setServerSuccess] = useState<string | null>(null);

  const schema = z.object({
    name: z
      .string()
      .min(2, { message: t('form.name.errors.tooShort') })
      .max(50, { message: t('form.name.errors.tooLong') })
      .trim(),
    email: z.email({ message: t('form.email.errors.invalid') }),
    subject: z
      .string()
      .trim()
      .max(120, { message: t('form.subject.errors.tooLong') })
      .refine((value) => !value || value.length >= 3, { message: t('form.subject.errors.tooShort') }),
    message: z
      .string()
      .min(10, { message: t('form.message.errors.tooShort') })
      .max(500, { message: t('form.message.errors.tooLong') })
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', subject: '', message: '' },
    mode: 'onTouched'
  });

  const onSubmit = async (values: ContactValues) => {
    setServerError(null);
    setServerSuccess(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: values.name, email: values.email, message: values.message })
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 429) throw new Error(t('form.rateLimited'));
        throw new Error(data?.error || t('form.genericError'));
      }
      setServerSuccess(t('form.success'));
      reset();
    } catch (err: any) {
      setServerError(err?.message || t('form.error'));
    }
  };

  const describe = (name: keyof ContactValues) =>
    errors[name] ? { 'aria-invalid': true, 'aria-describedby': `contact-${name}-error` } : {};

  return (
    <section id="contact" className="grid scroll-mt-6 lg:grid-cols-2">
      <div className="@container bg-cardinal-800 px-4 py-14 text-white md:px-6 md:py-20">
        <p
          aria-hidden
          className="pointer-events-none select-none font-serif text-[min(24cqw,12rem)] font-normal leading-[0.95] tracking-[-0.03em] [&:lang(de)]:text-[min(18cqw,12rem)]"
        >
          {tJoin('giant')}
        </p>
      </div>

      <div className="bg-stone-50 px-4 py-16 text-ink-950 md:px-10 md:py-20 lg:px-14">
        <h2 className="sr-only">{tJoin('giant')}</h2>
        <p className="max-w-xl font-serif text-[clamp(1.6rem,2.6vw,2.4rem)] font-normal leading-[1.2] tracking-[-0.01em]">
          {tJoin('text')}
        </p>

        <form onSubmit={handleSubmit(onSubmit)} onChange={() => setServerSuccess(null)} noValidate className="mt-12 flex max-w-xl flex-col gap-8">
          <div className="grid gap-8 sm:grid-cols-2">
            <Field id="contact-name" label={t('form.name.label')} error={errors.name?.message}>
              <input id="contact-name" autoComplete="name" placeholder={t('form.name.placeholder')} className={inputClass} {...describe('name')} {...register('name')} />
            </Field>
            <Field id="contact-email" label={t('form.email.label')} error={errors.email?.message}>
              <input id="contact-email" type="email" autoComplete="email" placeholder={t('form.email.placeholder')} className={inputClass} {...describe('email')} {...register('email')} />
            </Field>
          </div>
          <Field id="contact-subject" label={t('form.subject.label')} error={errors.subject?.message}>
            <input id="contact-subject" placeholder={t('form.subject.placeholder')} className={inputClass} {...describe('subject')} {...register('subject')} />
          </Field>
          <Field id="contact-message" label={t('form.message.label')} error={errors.message?.message}>
            <textarea id="contact-message" rows={5} placeholder={t('form.message.placeholder')} className={cn(inputClass, 'resize-none')} {...describe('message')} {...register('message')} />
          </Field>

          {serverError && (
            <p role="alert" className="rounded-xl bg-cardinal-700/10 px-4 py-3 text-sm text-cardinal-800">
              {serverError}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex items-center gap-2 rounded-full bg-ink-950 px-7 py-3.5 text-sm font-medium text-white transition-[background-color,scale] duration-160 ease-out-strong hover:bg-cardinal-700 motion-safe:active:scale-[0.97] disabled:opacity-60"
            >
              {isSubmitting ? t('form.submitting') : t('form.submit')}
              <SlidingArrow glyph="→" />
            </button>
            <p role="status" className="flex flex-1 items-center gap-3 text-sm text-ink-950 not-empty:min-w-[min(100%,14rem)]">
              {serverSuccess && <SentEnvelope />}
              {serverSuccess}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
