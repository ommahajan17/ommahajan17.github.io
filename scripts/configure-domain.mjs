import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const rawArg = process.argv[2] || '';
let origin = '';
try {
  const parsed = new URL(rawArg.trim());
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('URL must start with https:// or http://');
  }
  const cleanPath = parsed.pathname.replace(/\/+$/, '');
  origin = `${parsed.origin}${cleanPath}`;
} catch {
  console.error('Usage: npm run set-domain -- https://your-live-domain.com');
  console.error('Example: npm run set-domain -- https://ommahajan.vercel.app');
  process.exit(1);
}

const canonicalUrl = `${origin}/`;
const ogImageUrl = `${origin}/public/og-preview.jpg`;
const sitemapUrl = `${origin}/sitemap.xml`;
const today = new Date().toISOString().slice(0, 10);

// 1. Update index.html with absolute canonical, og:url, og:image, twitter:image, and JSON-LD url/image
const indexPath = path.join(rootDir, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// Remove previously injected SEO domain block if re-run
html = html.replace(/\s*<!-- SEO-DOMAIN-START -->[\s\S]*?<!-- SEO-DOMAIN-END -->/g, '');
html = html.replace('<meta name="twitter:card" content="summary" />', '<meta name="twitter:card" content="summary_large_image" />');

const domainBlock = `
    <!-- SEO-DOMAIN-START -->
    <link rel="canonical" href="${canonicalUrl}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:image" content="${ogImageUrl}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Om Milind Mahajan — Full-Stack, Mobile & AI Software Engineer" />
    <meta name="twitter:image" content="${ogImageUrl}" />
    <meta name="twitter:image:alt" content="Om Milind Mahajan — Full-Stack, Mobile & AI Software Engineer" />
    <!-- SEO-DOMAIN-END -->`;

html = html.replace('</head>', `${domainBlock}\n  </head>`);
fs.writeFileSync(indexPath, html, 'utf8');

// 2. Generate sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${canonicalUrl}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
fs.writeFileSync(path.join(rootDir, 'sitemap.xml'), sitemapXml, 'utf8');

// 3. Update robots.txt with Sitemap directive
const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;
fs.writeFileSync(path.join(rootDir, 'robots.txt'), robotsTxt, 'utf8');

console.log(`Configured live SEO domain: ${canonicalUrl}`);
console.log(`  [OK] index.html (canonical, og:url, og:image, twitter:image)`);
console.log(`  [OK] sitemap.xml (${sitemapUrl})`);
console.log(`  [OK] robots.txt (Sitemap directive added)`);
