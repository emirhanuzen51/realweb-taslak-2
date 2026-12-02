// Arama motoru ve paylaşım (Open Graph / Twitter) yapılandırması.
// Hem tarayıcıda hem de derleme sırasındaki ön-oluşturmada (scripts/prerender.mjs) kullanılır.
import { BRAND, COPY, SECTOR_CATEGORIES } from './data/realwebData';
import { LEGAL_DOCS, SECTOR_PAGE_DETAILS, getCategoryIdBySectorSlug, getPageMeta } from './data/pagesData';

export const SITE_NAME = 'RealWeb Tasarım';

const OG_BY_CATEGORY: Record<string, string> = {
  avukat: 'og-avukat',
  'dis-klinigi': 'og-dis',
  'dugun-salonu': 'og-dugun',
  psikolog: 'og-psikolog',
  diyetisyen: 'og-diyetisyen',
  fizyoterapist: 'og-fizyo',
  'surucu-kursu': 'og-surucu',
};

/** Ön-oluşturulacak tüm sayfalar */
export function allRoutes(): string[] {
  return [
    '/',
    '/projeler',
    '/iletisim',
    ...Object.values(SECTOR_PAGE_DETAILS).map((d) => `/sektor/${d.slug}`),
    ...LEGAL_DOCS.map((d) => `/${d.slug}`),
  ];
}

export function isKnownRoute(path: string): boolean {
  return allRoutes().includes(path);
}

export function ogImageFor(path: string): string {
  if (path === '/projeler') return '/og/og-projeler.jpg';
  if (path === '/iletisim') return '/og/og-iletisim.jpg';
  if (path.startsWith('/sektor/')) {
    const id = getCategoryIdBySectorSlug(path.replace('/sektor/', ''));
    if (id && OG_BY_CATEGORY[id]) return `/og/${OG_BY_CATEGORY[id]}.jpg`;
  }
  return '/og/og-default.jpg';
}

export function metaFor(path: string) {
  if (!isKnownRoute(path)) {
    return {
      title: 'Sayfa bulunamadı — RealWeb Tasarım',
      description: 'Aradığınız sayfa taşınmış ya da kaldırılmış olabilir. Ana sayfadan devam edebilirsiniz.',
    };
  }
  return getPageMeta(path, 'tr');
}

/** schema.org yapılandırılmış verisi */
export function jsonLdFor(path: string, siteUrl: string): object[] {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/#organization`,
    name: SITE_NAME,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/icon-512.png`,
    image: `${siteUrl}/og/og-default.jpg`,
    description: getPageMeta('/', 'tr').description,
    email: BRAND.email,
    areaServed: 'TR',
    knowsLanguage: ['tr', 'en'],
    sameAs: [BRAND.instagramUrl],
    makesOffer: SECTOR_CATEGORIES.map((c) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: `${c.tr.sector} web tasarımı` },
    })),
  };
  const site = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: SITE_NAME,
    inLanguage: 'tr-TR',
    publisher: { '@id': `${siteUrl}/#organization` },
  };
  const out: object[] = [org, site];

  const crumbs: { name: string; url: string }[] = [{ name: 'Ana sayfa', url: `${siteUrl}/` }];
  if (path === '/projeler') crumbs.push({ name: 'Tüm tasarımlar', url: `${siteUrl}/projeler` });
  if (path === '/iletisim') crumbs.push({ name: 'İletişim', url: `${siteUrl}/iletisim` });
  if (path.startsWith('/sektor/')) {
    const id = getCategoryIdBySectorSlug(path.replace('/sektor/', ''));
    const cat = SECTOR_CATEGORIES.find((c) => c.id === id);
    crumbs.push({ name: 'Tüm tasarımlar', url: `${siteUrl}/projeler` });
    if (cat) crumbs.push({ name: cat.tr.sector, url: `${siteUrl}${path}` });
  }
  const legal = LEGAL_DOCS.find((d) => `/${d.slug}` === path);
  if (legal) crumbs.push({ name: legal.tr.title, url: `${siteUrl}${path}` });
  if (crumbs.length > 1) {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
    });
  }

  if (path === '/') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: COPY.tr.faq.items.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  return out;
}
