import { getLocale } from '../../paraglide/runtime';
import { aboutContent } from './about';
import { contactContent } from './contact';
import { cookiePolicyContent } from './cookie-policy';
import { impressumContent } from './impressum';
import { privacyPolicyContent } from './privacy-policy';
import { termsOfServiceContent } from './terms-of-service';
import { legalEntity } from './types';

import type { LegalLocale, LegalPageContent, LegalPageType } from './types';

export { legalEntity } from './types';
export type {
  LegalEntityConfig,
  LegalLocale,
  LegalPageContent,
  LegalPageType,
} from './types';

/**
 * Application-owned legal/about content, keyed by chrome locale then
 * `LegalPageType` (also the URL path segment). Resolved via `getLocale()` with
 * an English fallback. Server code reads title/description only; the view
 * renders each entry's `Body` as real elements.
 *
 * Edit the per-locale scaffolds in the sibling modules — plain TSX, in place.
 */
export const LEGAL_CONTENT = {
  en: {
    about: aboutContent.en,
    'privacy-policy': privacyPolicyContent.en,
    'terms-of-service': termsOfServiceContent.en,
    'cookie-policy': cookiePolicyContent.en,
    impressum: impressumContent.en,
  },
  de: {
    about: aboutContent.de,
    'privacy-policy': privacyPolicyContent.de,
    'terms-of-service': termsOfServiceContent.de,
    'cookie-policy': cookiePolicyContent.de,
    impressum: impressumContent.de,
  },
  fr: {
    about: aboutContent.fr,
    'privacy-policy': privacyPolicyContent.fr,
    'terms-of-service': termsOfServiceContent.fr,
    'cookie-policy': cookiePolicyContent.fr,
    impressum: impressumContent.fr,
  },
  es: {
    about: aboutContent.es,
    'privacy-policy': privacyPolicyContent.es,
    'terms-of-service': termsOfServiceContent.es,
    'cookie-policy': cookiePolicyContent.es,
    impressum: impressumContent.es,
  },
  'zh-cn': {
    about: aboutContent['zh-cn'],
    'privacy-policy': privacyPolicyContent['zh-cn'],
    'terms-of-service': termsOfServiceContent['zh-cn'],
    'cookie-policy': cookiePolicyContent['zh-cn'],
    impressum: impressumContent['zh-cn'],
  },
  'zh-hk': {
    about: aboutContent['zh-hk'],
    'privacy-policy': privacyPolicyContent['zh-hk'],
    'terms-of-service': termsOfServiceContent['zh-hk'],
    'cookie-policy': cookiePolicyContent['zh-hk'],
    impressum: impressumContent['zh-hk'],
  },
} satisfies Record<LegalLocale, Record<LegalPageType, LegalPageContent>>;

/**
 * Application-owned static page content.
 */
export const STATIC_CONTENT = {
  en: {
    contact: contactContent.en,
  },
  'zh-cn': {
    contact: contactContent['zh-cn'],
  },
  'zh-hk': {
    contact: contactContent['zh-hk'],
  },
};

/**
 * Page types with a scaffold in at least one locale. Kept for consumers that
 * need an inventory; request-time indexing uses the resolved locale below.
 */
export const LEGAL_PLACEHOLDER_PAGES: ReadonlySet<LegalPageType> = new Set(
  Object.values(LEGAL_CONTENT).flatMap((pages) =>
    // SAFETY: LEGAL_CONTENT is checked above against every LegalPageType.
    (Object.entries(pages) as [LegalPageType, LegalPageContent][])
      .filter(([, content]) => content.placeholder === true)
      .map(([type]) => type),
  ),
);

/** Indexing follows the same content and locale fallback as the page body. */
export function isLegalPlaceholder(type: LegalPageType): boolean {
  return resolveLegalContent(type).placeholder === true;
}

const LEGAL_LOCALES = [
  'en',
  'de',
  'fr',
  'es',
  'zh-cn',
  'zh-hk',
] as const satisfies readonly LegalLocale[];

function resolveLegalLocale(locale: string): LegalLocale {
  return LEGAL_LOCALES.find((candidate) => candidate === locale) ?? 'en';
}

/** Resolve legal page content for the current chrome locale (en fallback). */
export function resolveLegalContent(type: LegalPageType): LegalPageContent {
  return LEGAL_CONTENT[resolveLegalLocale(getLocale())][type];
}

const STATIC_LOCALES = [
  'en',
  'zh-cn',
  'zh-hk',
] as const;

function resolveStaticLocale(locale: string) {
  return STATIC_LOCALES.find((candidate) => candidate === locale) ?? 'en';
}

/** Resolve static page content for the current chrome locale. */
export function resolveStaticContent(type: 'contact') {
  return STATIC_CONTENT[resolveStaticLocale(getLocale())][type];
}

/**
 * Resolve impressum legal-entity facts for the view.
 *
 * The legal NAME comes from the board over the wire: hosted stores it as
 * `companyLegalName` and `board.context().contact.legalName` serves it (SDK
 * 4.13.0), so a migrated board keeps the name its operator already set without
 * anyone editing this file. The static `legalEntity` below stays the fallback
 * for a hand-run board, and is the only source for the ADDRESS, which the
 * board context does not carry.
 *
 * Returns `null` when both fields are empty so the facts card is omitted.
 */
export function resolveLegalEntity(contactLegalName?: string | null) {
  const legalName =
    contactLegalName?.trim() || legalEntity?.legalName?.trim() || null;
  const address = legalEntity?.address?.trim() || null;
  if (!legalName && !address) return null;
  return { legalName, address };
}
