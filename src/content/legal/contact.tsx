import { PageLayout } from '@/components/layout/page-layout';
import { Prose } from '@/components/prose';
import { ContactForm } from '@/components/contact-form';
import { getLocale } from '@/paraglide/runtime';

export function ContactPage() {
  const locale = getLocale() as string;

  const copy =
    locale === 'zh-cn'
      ? {
          title: '联系我们',
          intro:
            '对 Jobs.ac.cn 有疑问，或需要了解我们的服务？我们很乐意为您提供帮助。',
          jobEnquiries: '职位咨询',
          jobEnquiriesText:
            '如果您对某个具体职位空缺有疑问，请使用职位信息中提供的联系方式直接联系招聘单位。',
          employerEnquiries: '雇主咨询',
          employerEnquiriesText:
            '如果您对发布职位、管理雇主账户或通过 Jobs.ac.cn 招聘有疑问，请使用下面的联系表单。',
          sendMessage: '给我们留言',
          sendMessageText: '请填写下面的表单，我们会通过电子邮件回复您。',
        }
      : locale === 'zh-hk'
        ? {
            title: '聯絡我們',
            intro:
              '對 Jobs.ac.cn 有疑問，或需要了解我們的服務？我們很樂意為您提供協助。',
            jobEnquiries: '職位查詢',
            jobEnquiriesText:
              '如果您對某個具體職位空缺有疑問，請使用職位資訊中提供的聯絡方式直接聯絡招聘單位。',
            employerEnquiries: '僱主查詢',
            employerEnquiriesText:
              '如果您對發布職位、管理僱主帳戶或透過 Jobs.ac.cn 招聘有疑問，請使用下面的聯絡表單。',
            sendMessage: '給我們留言',
            sendMessageText:
              '請填寫下面的表單，我們會透過電子郵件回覆您。',
          }
        : {
            title: 'Contact us',
            intro:
              'Have a question about Jobs.ac.cn or need help with our services? We’re here to help.',
            jobEnquiries: 'Job enquiries',
            jobEnquiriesText:
              'If you have a question about a specific job vacancy, please contact the employer directly using the contact details provided in the job listing.',
            employerEnquiries: 'Employer enquiries',
            employerEnquiriesText:
              'For questions about posting jobs, managing your employer account, or recruiting through Jobs.ac.cn, please use the contact form below.',
            sendMessage: 'Send us a message',
            sendMessageText:
              'Please complete the form below and we’ll get back to you by email.',
          };

  return (
    <PageLayout>
      <div className="mx-auto w-full max-w-3xl">
        <Prose as="article" dir={undefined}>
          <h1>{copy.title}</h1>

          <p>{copy.intro}</p>

          <h2>{copy.jobEnquiries}</h2>

          <p>{copy.jobEnquiriesText}</p>

          <h2>{copy.employerEnquiries}</h2>

          <p>{copy.employerEnquiriesText}</p>

          <h2>{copy.sendMessage}</h2>

          <p>{copy.sendMessageText}</p>

          <ContactForm />
        </Prose>
      </div>
    </PageLayout>
  );
}
