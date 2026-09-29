import { ContactForm } from '@/components/contact-form';

import type { LegalLocale, LegalPageContent } from './types';

const contactBody = {
  en: {
    title: 'Contact us',
    description:
      'Contact Jobs.ac.cn with questions about jobs, employers, accounts, or our services.',
    intro:
      "Have a question about Jobs.ac.cn or need help with our services? We're here to help.",
    jobTitle: 'Job enquiries',
    jobText:
      'If you have a question about a specific job vacancy, please contact the employer directly using the contact details provided in the job listing.',
    employerTitle: 'Employer enquiries',
    employerText:
      'For questions about posting jobs, managing your employer account, or recruiting through Jobs.ac.cn, please use the contact form above.',
  },
  de: {
    title: 'Kontakt',
    description:
      'Kontaktieren Sie Jobs.ac.cn bei Fragen zu Stellen, Arbeitgebern, Konten oder unseren Dienstleistungen.',
    intro:
      'Haben Sie eine Frage zu Jobs.ac.cn oder benötigen Sie Hilfe? Wir helfen Ihnen gerne weiter.',
    jobTitle: 'Fragen zu Stellen',
    jobText:
      'Bei Fragen zu einer bestimmten Stelle wenden Sie sich bitte direkt an den Arbeitgeber über die in der Stellenanzeige angegebenen Kontaktdaten.',
    employerTitle: 'Fragen von Arbeitgebern',
    employerText:
      'Bei Fragen zur Veröffentlichung von Stellen, zu Ihrem Arbeitgeberkonto oder zur Personalgewinnung über Jobs.ac.cn verwenden Sie bitte das Kontaktformular.',
  },
  fr: {
    title: 'Nous contacter',
    description:
      'Contactez Jobs.ac.cn pour toute question concernant les offres, les employeurs, les comptes ou nos services.',
    intro:
      'Vous avez une question sur Jobs.ac.cn ou besoin d’aide ? Nous sommes là pour vous aider.',
    jobTitle: 'Questions sur les offres',
    jobText:
      'Pour toute question concernant une offre précise, veuillez contacter directement l’employeur à l’aide des coordonnées indiquées dans l’offre.',
    employerTitle: 'Questions des employeurs',
    employerText:
      'Pour toute question concernant la publication d’offres, votre compte employeur ou le recrutement via Jobs.ac.cn, utilisez le formulaire de contact ci-dessus.',
  },
  es: {
    title: 'Contacto',
    description:
      'Contacta con Jobs.ac.cn para consultas sobre empleos, empleadores, cuentas o nuestros servicios.',
    intro:
      '¿Tienes alguna pregunta sobre Jobs.ac.cn o necesitas ayuda? Estamos aquí para ayudarte.',
    jobTitle: 'Consultas sobre empleos',
    jobText:
      'Si tienes una pregunta sobre una oferta concreta, contacta directamente con el empleador mediante los datos de contacto indicados en la oferta.',
    employerTitle: 'Consultas de empleadores',
    employerText:
      'Para preguntas sobre publicar empleos, gestionar tu cuenta de empleador o contratar a través de Jobs.ac.cn, utiliza el formulario de contacto anterior.',
  },
  pl: {
    title: 'Kontakt',
    description:
      'Skontaktuj się z Jobs.ac.cn w sprawie ofert pracy, pracodawców, kont lub naszych usług.',
    intro:
      'Masz pytanie dotyczące Jobs.ac.cn lub potrzebujesz pomocy? Chętnie pomożemy.',
    jobTitle: 'Pytania dotyczące ofert',
    jobText:
      'W przypadku pytań dotyczących konkretnej oferty skontaktuj się bezpośrednio z pracodawcą, korzystając z danych kontaktowych podanych w ogłoszeniu.',
    employerTitle: 'Pytania pracodawców',
    employerText:
      'W sprawie publikowania ofert, zarządzania kontem pracodawcy lub rekrutacji przez Jobs.ac.cn skorzystaj z powyższego formularza kontaktowego.',
  },
  nl: {
    title: 'Contact',
    description:
      'Neem contact op met Jobs.ac.cn voor vragen over vacatures, werkgevers, accounts of onze diensten.',
    intro: 'Heeft u een vraag over Jobs.ac.cn of hulp nodig? We helpen u graag.',
    jobTitle: 'Vragen over vacatures',
    jobText:
      'Heeft u een vraag over een specifieke vacature, neem dan rechtstreeks contact op met de werkgever via de contactgegevens in de vacature.',
    employerTitle: 'Vragen van werkgevers',
    employerText:
      'Voor vragen over vacatures plaatsen, uw werkgeversaccount of werving via Jobs.ac.cn kunt u het bovenstaande contactformulier gebruiken.',
  },
} as const;

function createContactContent(locale: LegalLocale): LegalPageContent {
  const content = contactBody[locale];

  return {
    placeholder: false,
    title: content.title,
    description: content.description,
    Body: function ContactBody() {
      return (
        <>
          <p>{content.intro}</p>
          <ContactForm />
          <h2>{content.jobTitle}</h2>
          <p>{content.jobText}</p>
          <h2>{content.employerTitle}</h2>
          <p>{content.employerText}</p>
        </>
      );
    },
  };
}

export const contactContent = {
  en: createContactContent('en'),
  de: createContactContent('de'),
  fr: createContactContent('fr'),
  es: createContactContent('es'),
  pl: createContactContent('pl'),
  nl: createContactContent('nl'),
} satisfies Record<LegalLocale, LegalPageContent>;
