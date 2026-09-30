import { useState } from 'react';

import { useRouterState } from '@tanstack/react-router';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const WEB3FORMS_ACCESS_KEY = '98cd78ca-11bd-4824-9f87-972c90e72337';

export function ContactForm() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const locale =
    pathname === '/zh-cn' || pathname.startsWith('/zh-cn/')
      ? 'zh-cn'
      : pathname === '/zh-hk' || pathname.startsWith('/zh-hk/')
        ? 'zh-hk'
        : 'en';

  const copy =
    locale === 'zh-cn'
      ? {
          name: '姓名',
          namePlaceholder: '您的姓名',
          email: '电子邮件地址',
          emailPlaceholder: '您的电子邮件地址',
          subject: '主题',
          subjectPlaceholder: '我们可以为您提供什么帮助？',
          message: '留言',
          messagePlaceholder: '请在此输入您的留言……',
          success: '感谢您，您的留言已成功发送。',
          error: '抱歉，您的留言未能发送。请重试。',
          sending: '发送中……',
          send: '发送留言',
        }
      : locale === 'zh-hk'
        ? {
            name: '姓名',
            namePlaceholder: '您的姓名',
            email: '電郵地址',
            emailPlaceholder: '您的電郵地址',
            subject: '主題',
            subjectPlaceholder: '我們可以為您提供甚麼協助？',
            message: '留言',
            messagePlaceholder: '請在此輸入您的留言……',
            success: '多謝您，您的留言已成功發送。',
            error: '抱歉，您的留言未能發送。請重試。',
            sending: '發送中……',
            send: '發送留言',
          }
        : {
            name: 'Name',
            namePlaceholder: 'Your name',
            email: 'Email address',
            emailPlaceholder: 'Your email address',
            subject: 'Subject',
            subjectPlaceholder: 'What can we help you with?',
            message: 'Message',
            messagePlaceholder: 'Write your message here...',
            success: 'Thank you. Your message has been sent successfully.',
            error: 'Sorry, your message could not be sent. Please try again.',
            sending: 'Sending…',
            send: 'Send message',
          };

  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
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
        {status === 'submitting' ? copy.sending : copy.send}
      </Button>
    </form>
  );
}
