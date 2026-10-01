export type QRCodeContent = {
  title: string;
  text: string;
  alt: string;
};

export type ContactFormContent = {
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  subject: string;
  subjectPlaceholder: string;
  message: string;
  messagePlaceholder: string;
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
  qrCode: QRCodeContent;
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
      namePlaceholder: 'Your name',
      email: 'Email address',
      emailPlaceholder: 'Your email address',
      subject: 'Subject',
      subjectPlaceholder: 'What can we help you with?',
      message: 'Message',
      messagePlaceholder: 'Write your message here...',
      submit: 'Send message',
      sending: 'Sending…',
      success: 'Thank you. Your message has been sent successfully.',
      error: 'Sorry, your message could not be sent. Please try again.',
    },
    qrCode: {
      title: 'Connect with us on WeChat',
      text: 'Scan the QR code to connect with Jobs.ac.cn on WeChat.',
      alt: 'Jobs.ac.cn WeChat QR code',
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
      namePlaceholder: '您的姓名',
      email: '电子邮件地址',
      emailPlaceholder: '您的电子邮件地址',
      subject: '主题',
      subjectPlaceholder: '我们可以为您提供什么帮助？',
      message: '留言',
      messagePlaceholder: '请在此输入您的留言……',
      submit: '发送留言',
      sending: '发送中……',
      success: '感谢您，您的留言已成功发送。',
      error: '抱歉，您的留言未能发送。请重试。',
    },
    qrCode: {
      title: '通过企业微信联系我们',
      text: '扫描二维码，在企业微信上联系 Jobs.ac.cn。',
      alt: 'Jobs.ac.cn 企业微信二维码',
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
      namePlaceholder: '您的姓名',
      email: '電郵地址',
      emailPlaceholder: '您的電郵地址',
      subject: '主題',
      subjectPlaceholder: '我們可以為您提供甚麼協助？',
      message: '留言',
      messagePlaceholder: '請在此輸入您的留言……',
      submit: '發送留言',
      sending: '發送中……',
      success: '多謝您，您的留言已成功發送。',
      error: '抱歉，您的留言未能發送。請重試。',
    },
    qrCode: {
      title: '透過企業微信聯絡我們',
      text: '掃描二維碼，在企業微信上聯絡 Jobs.ac.cn。',
      alt: 'Jobs.ac.cn 企業微信二維碼',
    },
  },
} satisfies Record<string, ContactContent>;
