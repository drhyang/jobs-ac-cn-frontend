import { useState, type FormEvent } from 'react';

import type { ContactFormContent } from '../content/legal/contact';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const WEB3FORMS_ACCESS_KEY = '98cd78ca-11bd-4824-9f87-972c90e72337';

type ContactFormProps = {
  copy: ContactFormContent;
};

export function ContactForm({ copy }: ContactFormProps) {
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus('submitting');

    const form = event.currentTarget;
    const formData = new FormData(form);

    formData.append('access_key', WEB3FORMS_ACCESS_KEY);

    const visitorSubject =
      formData.get('subject')?.toString().trim() || '';

    const visitorName =
      formData.get('name')?.toString().trim() || '';

    const visitorEmail =
      formData.get('email')?.toString().trim() || '';

    formData.set('subject', `${visitorSubject} - ${visitorName}`);
    formData.set('replyto', visitorEmail);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        form.reset();
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="not-typeset space-y-6">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium">
          {copy.name} <span className="text-destructive">*</span>
        </label>
        <Input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder={copy.namePlaceholder}
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium">
          {copy.email} <span className="text-destructive">*</span>
        </label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={copy.emailPlaceholder}
        />
      </div>

      <div>
        <label htmlFor="subject" className="mb-2 block text-sm font-medium">
          {copy.subject} <span className="text-destructive">*</span>
        </label>
        <Input
          id="subject"
          name="subject"
          type="text"
          required
          placeholder={copy.subjectPlaceholder}
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium">
          {copy.message} <span className="text-destructive">*</span>
        </label>
        <Textarea
          id="message"
          name="message"
          required
          className="min-h-40"
          placeholder={copy.messagePlaceholder}
        />
      </div>

      {/* Honeypot field for basic spam protection */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        style={{ display: 'none' }}
        tabIndex={-1}
        autoComplete="off"
      />

      {status === 'success' ? (
        <p className="rounded-md border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          {copy.success}
        </p>
      ) : null}

      {status === 'error' ? (
        <p className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {copy.error}
        </p>
      ) : null}

      <Button type="submit" disabled={status === 'submitting'}>
        {status === 'submitting' ? copy.sending : copy.submit}
      </Button>
    </form>
  );
}
