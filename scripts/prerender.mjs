// Derleme sonrası ön-oluşturma: her sayfa gerçek içeriği, kendi başlığı, açıklaması,
// kanonik adresi, Open Graph / Twitter etiketleri ve schema.org verisiyle ayrı bir HTML olarak yazılır.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const entry = fs.readdirSync(ssrDir).find((f) => f.startsWith('entry-server') && f.endsWith('.js'));
const m = await import(pathToFileURL(path.join(ssrDir, entry)).href);

// Netlify derleme sırasında sitenin birincil adresini URL değişkeniyle verir; özel alan adı bağlanınca otomatik güncellenir.
const SITE = (process.env.URL || process.env.SITE_URL || 'http://localhost:4173').replace(/\/$/, '');
let template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

// Türkçe metin için gerekli ana yazı tipi parçalarını önceden yükle (latin + latin-ext)
const fontFiles = fs.readdirSync(path.join(dist, 'assets')).filter((f) => /^plus-jakarta-sans-latin(-ext)?-wght-normal-.*\.woff2$/.test(f));
const preloads = fontFiles.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`).join('\n    ');
template = template.replace('<!--seo-->', `${preloads}\n    <!--seo-->`);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function page(route, { notFound = false } = {}) {
  const meta = m.metaFor(route);
  const url = `${SITE}${route === '/' ? '/' : route}`;
  const img = `${SITE}${m.ogImageFor(route)}`;
  const tags = [
    notFound ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(m.SITE_NAME)}" />`,
    `<meta property="og:locale" content="tr_TR" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(meta.title)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${img}" />`,
    ...(notFound ? [] : m.jsonLdFor(route, SITE).map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\u003c')}</script>`)),
  ].join('\n    ');
  const html = m.render(route);
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${esc(meta.description)}" />`)
    .replace('<!--seo-->', tags)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
}

const routes = m.allRoutes();
for (const r of routes) {
  // /projeler → dist/projeler.html (Netlify yönlendirme yapmadan /projeler adresinden sunar)
  const file = r === '/' ? path.join(dist, 'index.html') : path.join(dist, `${r.slice(1)}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(r));
}
fs.writeFileSync(path.join(dist, '404.html'), page('/404', { notFound: true }));

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => {
    const pr = r === '/' ? '1.0' : r.startsWith('/sektor/') || r === '/projeler' ? '0.8' : r === '/iletisim' ? '0.7' : '0.3';
    return `  <url><loc>${SITE}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`;
  })
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Ön-oluşturma tamam: ${routes.length} sayfa + 404 · ${fontFiles.length} yazı tipi önyükleme · site adresi ${SITE}`);
