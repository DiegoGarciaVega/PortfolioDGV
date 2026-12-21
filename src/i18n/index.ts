import { getRelativeLocaleUrl } from 'astro:i18n';
import { ui, type UIKey } from '../data/ui';
import type { Locale, Localized } from '../data/profile';

export const t = (locale: Locale, key: UIKey) => ui[locale][key];

export const pick = <T>(value: Localized<T>, locale: Locale) => value[locale];

/** '2024-12' → "Dec 2024" / "dic 2024" */
export const formatMonth = (month: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${month}-01`));

export const formatPeriod = (start: string, end: string | undefined, locale: Locale) =>
  start === end
    ? formatMonth(start, locale)
    : `${formatMonth(start, locale)} – ${end ? formatMonth(end, locale) : t(locale, 'role.present')}`;

/** '9.5' → "9.5" / "9,5" */
export const formatDecimal = (value: string, locale: Locale) => (locale === 'es' ? value.replace('.', ',') : value);

/** `getRelativeLocaleUrl` adds the trailing slash after a hash, so the hash is appended afterwards. */
export const localePath = (path: string, locale: Locale) => {
  const [route, hash] = path.split('#');
  return getRelativeLocaleUrl(locale, route) + (hash ? `#${hash}` : '');
};

/** Joins a file in `public/` to the base path without double slashes. */
export const assetPath = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

/** The same page in the other language. Momentum and 404 have no pair, so they map to the home page. */
export const alternatePath = (currentPath: string, target: Locale) => {
  const route = currentPath.slice(assetPath('').length - 1).replace(/^\/es(?=\/)/, '');
  return localePath(route === '/cv/' ? route : '/', target);
};
