import { LegalPlaceholderCallout } from './placeholder-callout';

import type { LegalLocale, LegalPageContent } from './types';

/** Titles match `breadcrumbs_about` per locale so h1 / title / crumb agree. */
export const aboutContent = {
    en: {
    placeholder: false,
    title: 'About Jobs.ac.cn',
    description:
      'Jobs.ac.cn connects China’s institutions with global academic and professional talent.',
    Body: function AboutBodyEn() {
      return (
        <>
          <h2>About Jobs.ac.cn</h2>
          <h3>Connecting China’s institutions with global talent</h3>
          <p>
            Jobs.ac.cn is a specialist platform for academic and professional
            recruitment, connecting universities, research institutes,
            international campuses, and other academic organisations in China
            with talent from around the world.
          </p>
          <p>
            We provide an accessible platform for institutions to promote
            opportunities and for academic and professional talent to discover
            positions that match their expertise, experience, and career goals.
          </p>

          <h2>What we do</h2>
          <p>
            We help academic and research institutions expand their recruitment
            reach through international recruitment and professional talent
            solutions.
          </p>
          <p>
            Our platform enables institutions to promote academic and
            professional vacancies and helps candidates discover opportunities
            across disciplines, functions, and locations.
          </p>

          <h3>Job promotion</h3>
          <p>
            Increase the visibility of academic and professional vacancies and
            reach qualified candidates through targeted promotion.
          </p>

          <h3>Employer of Record</h3>
          <p>
            Support the employment of international talent with local payroll
            and compliance support.
          </p>

          <h3>Executive search</h3>
          <p>
            Identify and engage qualified candidates for academic and
            professional positions.
          </p>

          <h2>Our values</h2>
          <p>
            Our work is guided by professionalism, integrity, a global
            perspective, and accessibility.
          </p>

          <h3>Professionalism</h3>
          <p>
            We provide a reliable and professional experience for institutions
            and talent.
          </p>

          <h3>Integrity</h3>
          <p>
            We promote accuracy, transparency, and responsible communication
            across our platform.
          </p>

          <h3>Global perspective</h3>
          <p>
            We connect institutions and talent across borders, cultures, and
            academic communities.
          </p>

          <h3>Accessibility</h3>
          <p>
            We make academic and professional opportunities easier to discover
            and access.
          </p>

          <h2>Connect with global talent</h2>
          <p>
            Whether you are an institution looking to recruit or a professional
            looking for opportunities, Jobs.ac.cn helps make meaningful
            connections across borders.
          </p>
          <p>
            <a href="/jobs">Browse jobs</a>
            {' · '}
            <a href="/post">Post a job</a>
          </p>
        </>
      );
    },
  },
  de: {
    placeholder: true,
    title: 'Über uns',
    description:
      'Platzhalter-About-Seite. Beschreibung und Inhalt vor dem Launch ersetzen.',
    Body: function AboutBodyDe() {
      return (
        <>
          <LegalPlaceholderCallout />
          <h2>Wer wir sind</h2>
          <p>
            Ersetzen Sie diesen Abschnitt durch eine kurze Vorstellung Ihrer
            Organisation oder Ihres Boards.
          </p>
          <h2>Wofür dieses Board ist</h2>
          <p>
            Ersetzen Sie diesen Abschnitt durch den Zweck des Boards und die
            Zielgruppe.
          </p>
          <h2>So erreichen Sie uns</h2>
          <p>
            Ersetzen Sie diesen Abschnitt durch die öffentlichen Kontaktdaten
            für Kandidaten und Arbeitgeber.
          </p>
        </>
      );
    },
  },
  fr: {
    placeholder: true,
    title: 'À propos',
    description:
      "Page à propos d'espace réservé. Remplacez cette description et le corps avant le lancement.",
    Body: function AboutBodyFr() {
      return (
        <>
          <LegalPlaceholderCallout />
          <h2>Qui nous sommes</h2>
          <p>
            Remplacez cette section par une courte présentation de votre
            organisation ou board.
          </p>
          <h2>À quoi sert ce board</h2>
          <p>
            Remplacez cette section par l&apos;objectif du board et le public
            qu&apos;il sert.
          </p>
          <h2>Nous contacter</h2>
          <p>
            Remplacez cette section par les coordonnées publiques destinées aux
            candidats et employeurs.
          </p>
        </>
      );
    },
  },
  es: {
    placeholder: true,
    title: 'Acerca de',
    description:
      'Página «Acerca de» de ejemplo. Sustituye esta descripción y este contenido antes del lanzamiento.',
    Body: function AboutBodyEs() {
      return (
        <>
          <LegalPlaceholderCallout />
          <h2>Quiénes somos</h2>
          <p>
            Sustituye esta sección por una breve presentación de tu organización
            o de tu portal.
          </p>
          <h2>Para qué sirve este portal</h2>
          <p>
            Sustituye esta sección por el propósito del portal y por el público
            al que se dirige.
          </p>
          <h2>Cómo contactarnos</h2>
          <p>
            Sustituye esta sección por los datos de contacto públicos que
            quieras ofrecer a candidatos y empresas.
          </p>
        </>
      );
    },
  },
  pl: {
    placeholder: true,
    title: 'O nas',
    description:
      'Przykładowa strona „O nas”. Zastąp ten opis i treść przed uruchomieniem.',
    Body: function AboutBodyPl() {
      return (
        <>
          <LegalPlaceholderCallout />
          <h2>Kim jesteśmy</h2>
          <p>
            Zastąp tę sekcję krótkim przedstawieniem swojej organizacji lub
            portalu.
          </p>
          <h2>Czemu służy ten portal</h2>
          <p>Zastąp tę sekcję opisem celu portalu i grupy, której służy.</p>
          <h2>Jak się z nami skontaktować</h2>
          <p>
            Zastąp tę sekcję publicznymi danymi kontaktowymi dla kandydatów i
            pracodawców.
          </p>
        </>
      );
    },
  },
  nl: {
    placeholder: true,
    title: 'Over ons',
    description:
      'Tijdelijke Over ons-pagina. Vervang deze beschrijving en inhoud vóór de lancering.',
    Body: function AboutBodyNl() {
      return (
        <>
          <LegalPlaceholderCallout />
          <h2>Wie wij zijn</h2>
          <p>
            Vervang dit onderdeel door een korte introductie van uw organisatie
            of vacaturesite.
          </p>
          <h2>Waar deze vacaturesite voor dient</h2>
          <p>
            Vervang dit onderdeel door het doel van de vacaturesite en een
            beschrijving van de doelgroep.
          </p>
          <h2>Contact met ons opnemen</h2>
          <p>
            Vervang dit onderdeel door de openbare contactgegevens die
            kandidaten en werkgevers kunnen gebruiken.
          </p>
        </>
      );
    },
  },
} satisfies Record<LegalLocale, LegalPageContent>;
