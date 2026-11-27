import { en } from './en';
import { es, type Translations } from './es';

export type { Translations } from './es';
export type Locale = 'es' | 'en';

export const locales: Locale[] = ['es', 'en'];

const dictionaries: Record<Locale, Translations> = { es, en };

/** Slugs traducidos: sólo afectan a las rutas en inglés. */
const englishPaths: Record<string, string> = {
  '/servicios/': '/services/',
  '/privacidad/': '/privacy/',
};
const spanishPaths: Record<string, string> = Object.fromEntries(
  Object.entries(englishPaths).map(([spanish, english]) => [english, spanish]),
);

export const localeOf = (value: string | undefined): Locale => (value === 'en' ? 'en' : 'es');

export const translationsFor = (value: string | undefined): Translations =>
  dictionaries[localeOf(value)];

/** Traduce una ruta interna al idioma dado: `/servicios/` → `/en/services/`. */
export const localizedPath = (value: string | undefined, path: string): string => {
  if (localeOf(value) === 'es') return path;
  if (path === '/') return '/en/';
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `/en${englishPaths[normalized] ?? normalized}`;
};

/** Ruta destino del botón de idioma, conservando la página actual. */
export const switchLocalePath = (value: string | undefined, pathname: string): string => {
  if (localeOf(value) === 'en') {
    let spanishPath = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
    for (const [english, spanish] of Object.entries(spanishPaths)) {
      if (spanishPath.startsWith(english)) {
        spanishPath = `${spanish}${spanishPath.slice(english.length)}`;
        break;
      }
    }
    return spanishPath;
  }
  return localizedPath('en', pathname);
};
