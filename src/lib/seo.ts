import { site } from '../data/portfolio';
import { localeOf, localizedPath, translationsFor } from '../i18n';
import type { Locale } from '../i18n';

type LocaleInput = string | undefined;

export const absoluteUrl = (path: string) => new URL(path, site.website).toString();

export const PERSON_ID = `${site.website}/#person`;
export const WEBSITE_ID = `${site.website}/#website`;
export const OG_IMAGE = absoluteUrl('/images/og.jpg');

const languageTag = (value: LocaleInput): string => (localeOf(value) === 'en' ? 'en' : 'es-AR');

const knowsAbout = (locale: LocaleInput) => {
  const t = translationsFor(locale);
  return [
    t.about.tags[0] ?? 'Web development',
    'React',
    'Next.js',
    'Astro',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'React Native',
    'Expo',
    'PostgreSQL',
    'Python',
    t.about.tags[3] ?? 'Artificial intelligence',
  ];
};

const subjectOf = (locale: LocaleInput) => {
  const t = translationsFor(locale);
  return t.mentions
    .filter((mention) => mention.href.includes('eldiariosur'))
    .map((mention) => ({
      '@type': 'NewsArticle',
      headline: t.ui.mentions.headline,
      url: mention.href,
      publisher: { '@type': 'Organization', name: mention.outlet },
    }));
};

export const personSchema = (locale: LocaleInput = 'es') => {
  const t = translationsFor(locale);
  const skills = knowsAbout(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: t.site.fullName,
    alternateName: t.site.name,
    jobTitle: t.site.role,
    description: t.ui.home.description,
    url: t.site.website,
    image: {
      '@type': 'ImageObject',
      url: OG_IMAGE,
      width: 1200,
      height: 630,
    },
    email: `mailto:${t.site.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: t.site.location,
      addressCountry: 'AR',
    },
    sameAs: [t.site.github, t.site.linkedin, t.site.x],
    knowsAbout: skills,
    knowsLanguage: ['es', 'en'],
    hasOccupation: {
      '@type': 'Occupation',
      name: t.site.role,
      occupationLocation: { '@type': 'City', name: t.site.location },
      skills: skills.join(', '),
    },
    worksFor: { '@type': 'Organization', name: 'DG Systems' },
    ...(subjectOf(locale).length > 0 ? { subjectOf: subjectOf(locale) } : {}),
  };
};

export const websiteSchema = (locale: LocaleInput = 'es') => {
  const t = translationsFor(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: t.site.website,
    name: t.site.name,
    description: t.ui.home.description,
    inLanguage: languageTag(locale),
    publisher: { '@id': PERSON_ID },
  };
};

type PageInput = {
  path: string;
  name: string;
  description: string;
  locale?: LocaleInput;
};

export const webPageSchema = ({ path, name, description, locale = 'es' }: PageInput) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${absoluteUrl(localizedPath(locale, path))}#webpage`,
  url: absoluteUrl(localizedPath(locale, path)),
  name,
  description,
  isPartOf: { '@id': WEBSITE_ID },
  about: { '@id': PERSON_ID },
  inLanguage: languageTag(locale),
  primaryImageOfPage: {
    '@type': 'ImageObject',
    url: OG_IMAGE,
    width: 1200,
    height: 630,
  },
});

export const profilePageSchema = (input: PageInput) => ({
  ...webPageSchema(input),
  '@type': 'ProfilePage',
  mainEntity: { '@id': PERSON_ID },
});

export const breadcrumbSchema = (
  items: Array<{ name: string; path: string }>,
  locale: LocaleInput = 'es',
) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absoluteUrl(localizedPath(locale, item.path)),
  })),
});

export const projectsItemListSchema = (locale: LocaleInput = 'es') => {
  const t = translationsFor(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${t.ui.projects.title} — ${t.site.name}`,
    description: t.ui.home.description,
    numberOfItems: t.projects.length,
    itemListElement: t.projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'CreativeWork',
        name: project.title,
        description: project.description,
        url: project.demo ?? project.code ?? `${t.site.website}/#proyectos`,
        keywords: project.tech.join(', '),
        author: { '@id': PERSON_ID },
        inLanguage: languageTag(locale),
      },
    })),
  };
};

export const faqSchema = (items: Array<{ question: string; answer: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
});

export const servicesSchema = (
  services: Array<{ title: string; description: string }>,
  locale: LocaleInput = 'es',
) => {
  const t = translationsFor(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${absoluteUrl(localizedPath(locale, '/servicios/'))}#service`,
    name: `${t.site.name} — ${t.site.role}`,
    description: t.ui.services.description,
    url: absoluteUrl(localizedPath(locale, '/servicios/')),
    image: OG_IMAGE,
    email: `mailto:${t.site.email}`,
    founder: { '@id': PERSON_ID },
    areaServed: [
      { '@type': 'City', name: t.site.location },
      { '@type': 'Country', name: 'Argentina' },
    ],
    availableLanguage: ['es', 'en'] as Locale[],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.ui.services.section1Label,
      itemListElement: services.map((service, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.description,
          provider: { '@id': PERSON_ID },
        },
      })),
    },
  };
};
