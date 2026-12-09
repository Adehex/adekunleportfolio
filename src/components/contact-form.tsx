'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRight, Mail } from 'lucide-react';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { profile } from '@/data/profile';
import { contactSchema, interests, type ContactValues } from '@/lib/contact-schema';

export function ContactForm({ online }: { online: boolean }) {
  const [status, setStatus] = useState<{ ok: boolean; message: string }>();
  const honeypot = useRef<HTMLInputElement>(null);
  const submission = useRef<string | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', company: '', interest: undefined, subject: '', message: '' },
  });
  const attrs = (field: keyof ContactValues) => ({ 'aria-invalid': Boolean(errors[field]), 'aria-describedby': errors[field] ? `error-${field}` : undefined });
  const error = (field: keyof ContactValues) => errors[field] && <span className="field-error" id={`error-${field}`}>{errors[field]?.message}</span>;

  function messageLink(values: ContactValues) {
    const body = [values.message, '', values.name, values.email, values.company, values.interest].filter(Boolean).join('\n');
    return `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
  }

  async function onSubmit(values: ContactValues) {
    setStatus(undefined);
    if (!online) {
      window.location.assign(messageLink(values));
      setStatus({ ok: true, message: 'Your email app can open a draft with the details you entered.' });
      return;
    }

    try {
      submission.current ??= crypto.randomUUID();
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, website: honeypot.current?.value || '', submissionId: submission.current }),
        signal: AbortSignal.timeout(15000),
      });
      const data: { message: string } = await response.json();
      setStatus({ ok: response.ok, message: data.message });
      if (response.ok) { reset(); submission.current = null; }
    } catch {
      setStatus({ ok: false, message: 'Sending failed. Please try again or email me directly.' });
    }
  }

  return <form className="contact-form" data-scroll-reveal="" onSubmit={(event) => { void handleSubmit(onSubmit)(event); }} noValidate>
    <h2>Send a message</h2>
    {!online && <p className="form-note">The form opens a draft in your email app.</p>}
    <div className="form-grid">
      <label htmlFor="name">Full name<input id="name" autoComplete="name" maxLength={100} required {...register('name')} {...attrs('name')} />{error('name')}</label>
      <label htmlFor="email">Email address<input id="email" type="email" autoComplete="email" maxLength={254} required {...register('email')} {...attrs('email')} />{error('email')}</label>
      <label htmlFor="company">Company name <span>(optional)</span><input id="company" autoComplete="organization" maxLength={120} {...register('company')} {...attrs('company')} />{error('company')}</label>
      <label htmlFor="interest">Area of interest<select id="interest" defaultValue="" required {...register('interest')} {...attrs('interest')}><option value="" disabled>Choose an area</option>{interests.map((interest) => <option key={interest}>{interest}</option>)}</select>{error('interest')}</label>
      <label className="full-width" htmlFor="subject">Subject<input id="subject" maxLength={120} required {...register('subject')} {...attrs('subject')} />{error('subject')}</label>
      <label className="full-width" htmlFor="message">Message<textarea id="message" rows={5} maxLength={4000} required {...register('message')} {...attrs('message')} />{error('message')}</label>
    </div>
    <div className="form-trap" aria-hidden="true"><label htmlFor="website">Leave this field empty<input id="website" name="website" ref={honeypot} autoComplete="off" tabIndex={-1} /></label></div>
    <div className="form-actions"><button type="submit" className="button" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : online ? 'Send message' : 'Open email draft'} {online ? <ArrowUpRight size={17} aria-hidden /> : <Mail size={17} aria-hidden />}</button>
      <a className="text-link" href={`mailto:${profile.email}`}>Email me directly</a>
    </div>
    {status && <p className={status.ok ? 'form-status' : 'form-status form-error'} role={status.ok ? 'status' : 'alert'}>{status.message}</p>}
  </form>;
}
