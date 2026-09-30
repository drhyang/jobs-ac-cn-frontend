import { createFileRoute } from '@tanstack/react-router';

import { ContactForm } from '../components/contact-form';
import { resolveStaticContent } from '../content/legal';

import { Prose } from '@/components/prose';
import { PageLayout } from '@/components/layout/page-layout';

export const Route = createFileRoute('/contact')({
  staticData: { fullBleed: true, ownsMain: true },
  component: ContactPage,
});

function ContactPage() {
  const content = resolveStaticContent('contact');

  return (
    <PageLayout>
      <div className="mx-auto w-full max-w-3xl">
        <Prose as="article" dir={undefined}>
          <h1 dir="auto">{content.title}</h1>

          <div dir="auto">
            <p>{content.intro}</p>

            <h2>{content.jobEnquiriesTitle}</h2>
            <p>{content.jobEnquiriesText}</p>

            <h2>{content.employerEnquiriesTitle}</h2>
            <p>{content.employerEnquiriesText}</p>

            <h2>{content.sendMessageTitle}</h2>
            <p>{content.sendMessageText}</p>
          </div>

          <div className="not-typeset mt-6">
            <ContactForm copy={content.form} />
          </div>
        </Prose>
      </div>
    </PageLayout>
  );
}
