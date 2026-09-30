import { getLocale } from '../paraglide/runtime';

export type ContactFormContent = {
  name: string;
  email: string;
  subject: string;
  message: string;
  submit: string;
  sending: string;
  success: string;
  error: string;
};

export type ContactContent = {
  title: string;
  intro: string;
  jobEnquiriesTitle: string;
  jobEnquiriesText: string;
  employerEnquiriesTitle: string;
  employerEnquiriesText: string;
  sendMessageTitle: string;
  sendMessageText: string;
  form: ContactFormContent;
};

export const contactContent = {
  en: {
    title: 'Contact us',
    intro:
      'Have a question about Jobs.ac.cn or need help with our services? We’re here to help.',
    jobEnquiriesTitle: 'Job enquiries',
    jobEnquiriesText:
      'If you have a question about a specific job vacancy, please contact the employer directly using the contact details provided in the job listing.',
    employerEnquiriesTitle: 'Employer enquiries',
    employerEnquiriesText:
      'For questions about posting jobs, managing your employer account, or recruiting through Jobs.ac.cn, please use the contact form below.',
    sendMessageTitle: 'Send us a message',
    sendMessageText:
      'Please complete the form below and we’ll get back to you by email.',
    form: {
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      submit: 'Send message',
      sending: 'Sending…',
      success: 'Your message has been sent. Thank you.',
      error: 'Something went wrong. Please try again.',
    },
  },

  'zh-cn': {
    title: '联系我们',
    intro:
      '对 Jobs.ac.cn 有疑问，或需要了解我们的服务？我们很乐意为您提供帮助。',
    jobEnquiriesTitle: '职位咨询',
    jobEnquiriesText:
      '如果您对某个具体职位空缺有疑问，请使用职位信息中提供的联系方式直接联系招聘单位。',
    employerEnquiriesTitle: '雇主咨询',
    employerEnquiriesText:
      '如果您对发布职位、管理雇主账户或通过 Jobs.ac.cn 招聘有疑问，请使用下面的联系表单。',
    sendMessageTitle: '给我们留言',
    sendMessageText:
      '请填写下面的表单，我们会通过电子邮件回复您。',
    form: {
      name: '姓名',
      email: '电子邮件',
      subject: '主题',
      message: '留言',
      submit: '发送留言',
      sending: '发送中…',
      success: '您的留言已发送。谢谢。',
      error: '发送失败，请稍后再试。',
    },
  },

  'zh-hk': {
    title: '聯絡我們',
    intro:
      '對 Jobs.ac.cn 有疑問，或需要了解我們的服務？我們很樂意為您提供協助。',
    jobEnquiriesTitle: '職位查詢',
    jobEnquiriesText:
      '如果您對某個具體職位空缺有疑問，請使用職位資訊中提供的聯絡方式直接聯絡招聘單位。',
    employerEnquiriesTitle: '僱主查詢',
    employerEnquiriesText:
      '如果您對發布職位、管理僱主帳戶或透過 Jobs.ac.cn 招聘有疑問，請使用下面的聯絡表單。',
    sendMessageTitle: '給我們留言',
    sendMessageText:
      '請填寫下面的表單，我們會透過電子郵件回覆您。',
    form: {
      name: '姓名',
      email: '電子郵件',
      subject: '主題',
      message: '留言',
      submit: '發送留言',
      sending: '發送中…',
      success: '您的留言已發送。謝謝。',
      error: '發送失敗，請稍後再試。',
    },
  },
} satisfies Record<string, ContactContent>;

const CONTACT_LOCALES = [
  'en',
  'zh-cn',
  'zh-hk',
] as const;

function resolveContactLocale(locale: string) {
  return (
    CONTACT_LOCALES.find((candidate) => candidate === locale) ?? 'en'
  );
}

export function resolveContactContent(): ContactContent {
  return contactContent[resolveContactLocale(getLocale())];
}
