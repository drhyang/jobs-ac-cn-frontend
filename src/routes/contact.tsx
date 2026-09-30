import { createFileRoute } from '@tanstack/react-router';

import { ContactForm } from '../components/contact-form';
import { resolveStaticContent } from '../content/legal';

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
        <h1>{content.title}</h1>

        <p>{content.intro}</p>

        <section>
          <h2>{content.jobEnquiriesTitle}</h2>
          <p>{content.jobEnquiriesText}</p>
        </section>

        <section>
          <h2>{content.employerEnquiriesTitle}</h2>
          <p>{content.employerEnquiriesText}</p>
        </section>

        <section>
          <h2>{content.sendMessageTitle}</h2>
          <p>{content.sendMessageText}</p>

          <ContactForm copy={content.form} />
        </section>
      </div>
    </PageLayout>
  );
}
