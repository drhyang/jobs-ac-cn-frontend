import { PageLayout } from '@/components/layout/page-layout';
import { Prose } from '@/components/prose';
import { ContactForm } from '@/components/contact-form';

export function ContactPage() {
  return (
    <PageLayout>
      <div className="mx-auto w-full max-w-3xl">
        <Prose as="article" dir={undefined}>
          <h1>Contact us</h1>

          <p>
            Have a question about Jobs.ac.cn or need help with our services?
            We’re here to help.
          </p>

          <h2>Send us a message</h2>

          <p>
            Please complete the form below and we’ll get back to you by email.
          </p>

          <ContactForm />

          <h2>Job enquiries</h2>

          <p>
            If you have a question about a specific job vacancy, please contact
            the employer directly using the contact details provided in the job
            listing.
          </p>

          <h2>Employer enquiries</h2>

          <p>
            For questions about posting jobs, managing your employer account,
            or recruiting through Jobs.ac.cn, please use the contact form
            above.
          </p>
        </Prose>
      </div>
    </PageLayout>
  );
}
