import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/constants';

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    sameAs: [],
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/blog?query={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function blogPostingJsonLd({
  title,
  description,
  slug,
  datePublished,
  dateModified,
  author = SITE_NAME,
}: {
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      '@type': 'Person',
      name: author,
    },
    mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
  };
}
