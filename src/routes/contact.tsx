import { createFileRoute } from '@tanstack/react-router';

import { ContactForm } from '@/components/contact-form';
import { PageLayout } from '@/components/layout/page-layout';
import { resolveStaticContent } from '@/content/legal';

export const Route = createFileRoute('/contact')({
  staticData: { fullBleed: true, ownsMain: true },
  component: ContactPage,
});

function ContactPage() {
  const content = resolveStaticContent('contact');

  return (
    <PageLayout>
      <div
        className="typeset typeset-content mx-auto w-full max-w-3xl"
        dir="auto"
      >
        <h1 dir="auto">{content.title}</h1>

        <p dir="auto">{content.intro}</p>

        <section>
          <h2 dir="auto">{content.jobEnquiriesTitle}</h2>
          <p dir="auto">{content.jobEnquiriesText}</p>
        </section>

        <section>
          <h2 dir="auto">{content.employerEnquiriesTitle}</h2>
          <p dir="auto">{content.employerEnquiriesText}</p>
        </section>

        <section>
          <h2 dir="auto">{content.sendMessageTitle}</h2>
          <p dir="auto">{content.sendMessageText}</p>

          <div className="not-typeset mt-6">
            <ContactForm copy={content.form} />
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
