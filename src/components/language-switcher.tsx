/**
 * Chrome-locale switcher. Switches only the Paraglide UI locale
 * via the URL prefix (`/de/`, `/fr/`); the board's content language is
 * unaffected — jobs, companies, and blog stay in the board's single
 * language while labels, nav, and headings follow the chosen locale.
 *
 * Hidden while only one public locale is compiled (the default: English).
 * Enabling a second locale (`pnpm locale:add de`) makes this appear.
 *
 * Each option is a real anchor to the localized version of the CURRENT
 * path (`localizeHref(href, { locale })`), so a switch is a full document
 * load: `paraglideMiddleware` resolves the locale server-side, `getLocale()`
 * feeds the copy seam, and there is no flash of the wrong language. Real
 * hrefs (not client-only handlers) keep the alternates crawlable and let
 * each carry an `hrefLang` hint. The base locale is served unprefixed.
 */

import { useRouterState } from '@tanstack/react-router';

import { localizePath } from '../lib/localized-path';
import { publicLocales } from '../lib/public-locales';
import { m } from '../paraglide/messages';
import { getLocale, locales } from '../paraglide/runtime';

import { LanguageSwitcherMenu } from './language-switcher-menu';

export const LOCALE_ENDONYMS = new Map([
  ['en', 'English'],
  ['de', 'Deutsch'],
  ['fr', 'Français'],
  ['es', 'Español'],
  ['it', 'Italiano'],
  ['nl', 'Nederlands'],
  ['pt', 'Português'],
  ['pl', 'Polski'],
  ['zh-cn', '简体中文'],
]);

export function localeEndonym(locale: string): string {
  return LOCALE_ENDONYMS.get(locale) ?? locale;
}

export function publicChromeLocales(): string[] {
  return publicLocales(locales);
}

export interface LocaleOption {
  locale: string;
  label: string;
  /** The current path re-localized to this option's locale. */
  href: string;
  active: boolean;
}

/**
 * Pure: given the active locale and the current (delocalized) href, build
 * the switcher options. Kept separate from the component so the
 * path-preserving contract is unit-testable without a DOM — pass
 * `localeCodes` to exercise extra locales without compiling them.
 */
export function buildLocaleOptions(
  activeLocale: string,
  href: string,
  localeCodes: readonly string[] = publicChromeLocales(),
): LocaleOption[] {
  return localeCodes.map((locale) => ({
    locale,
    label: localeEndonym(locale),
    href: localizePath(href, { locale }),
    active: locale === activeLocale,
  }));
}

export function LanguageSwitcherPanel({
  options,
  className,
}: {
  options: LocaleOption[];
  className?: string;
}) {
  const label = m.languageSwitcher_label();

  return (
    <LanguageSwitcherMenu
      options={options}
      label={label}
      className={className}
    />
  );
}

export function LanguageSwitcher({ className }: { className?: string }) {
  // The router sees the delocalized href (rewrite.input); localizePath
  // re-prefixes it per option. Preserves pathname + search + hash.
  const href = useRouterState({ select: (state) => state.location.href });
  const options = buildLocaleOptions(getLocale(), href);

  if (options.length < 2) return null;

  return <LanguageSwitcherPanel options={options} className={className} />;
}
