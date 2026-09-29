'use client';

import { useState, type FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

type SubmissionState = 'idle' | 'submitting' | 'success' | 'error';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
// Web3Forms access keys are public by design and are safe to use client-side.
const WEB3FORMS_ACCESS_KEY = '98cd78ca-11bd-4824-9f87-972c90e72337';

export function ContactForm() {
  const [status, setStatus] = useState<SubmissionState>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('submitting');
    setMessage('');

    const form = event.currentTarget;
    const formData = new FormData(form);
    const accessKey = WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setStatus('error');
      setMessage('The contact form is not configured yet.');
      return;
    }

    formData.set('access_key', accessKey);
    formData.set(
      'subject',
      `Jobs.ac.cn contact form: ${formData.get('subject') ?? ''}`,
    );
    formData.set('from_name', 'Jobs.ac.cn Contact Form');
    formData.set('replyto', String(formData.get('email') ?? ''));

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send your message.');
      }

      form.reset();
      setStatus('success');
      setMessage(
        'Thank you. Your message has been sent successfully. We will get back to you by email.',
      );
    } catch {
      setStatus('error');
      setMessage(
        'We could not send your message. Please try again in a moment.',
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-border bg-card rounded-2xl border p-6 shadow-sm sm:p-8"
    >
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
      />

      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="contact-name">Name</FieldLabel>
          <Input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
            disabled={status === 'submitting'}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="contact-email">Email address</FieldLabel>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            disabled={status === 'submitting'}
          />
          <FieldDescription>
            We will use this address to reply to your enquiry.
          </FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="contact-subject">Subject</FieldLabel>
          <Input
            id="contact-subject"
            name="subject"
            type="text"
            placeholder="What can we help you with?"
            required
            disabled={status === 'submitting'}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="contact-message">Message</FieldLabel>
          <Textarea
            id="contact-message"
            name="message"
            placeholder="Tell us how we can help."
            rows={7}
            required
            disabled={status === 'submitting'}
            className="min-h-40 resize-y"
          />
        </Field>

        {status === 'success' || status === 'error' ? (
          <div
            role="status"
            aria-live="polite"
            className={
              status === 'success'
                ? 'text-sm text-green-700 dark:text-green-400'
                : 'text-destructive text-sm'
            }
          >
            {message}
          </div>
        ) : null}

        <div className="flex items-center justify-end">
          <Button type="submit" disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Sending…' : 'Send message'}
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
}
