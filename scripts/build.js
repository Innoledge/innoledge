const fs = require('node:fs/promises');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const SITE_ORIGIN = 'https://innoledge.com';

function canonicalUrl(relative) {
  const clean = relative.replace(/\\/g, '/');
  if (clean === 'index.html') return `${SITE_ORIGIN}/`;
  if (clean.endsWith('/index.html')) return `${SITE_ORIGIN}/${clean.slice(0, -'index.html'.length)}`;
  return `${SITE_ORIGIN}/${clean}`;
}

async function build() {
  const dist = path.join(root, 'dist');
  await fs.rm(dist, {recursive: true, force: true});
  await fs.mkdir(dist, {recursive: true});
  await fs.cp(path.join(root, 'assets'), path.join(dist, 'assets'), {recursive: true});
  const partners = JSON.parse(await fs.readFile(path.join(root, 'data/partners.json'), 'utf8'));
  const sitemapUrls = [];

  async function copyPage(relative) {
    let html = await fs.readFile(path.join(root, relative), 'utf8');
    const lang = relative.startsWith('fr/') ? 'fr' : relative.startsWith('zh/') ? 'zh' : 'en';
    const title = {en:'Related Links',fr:'Liens utiles',zh:relative.startsWith('zh/rafaelo/')?'相關連結':'相关链接'}[lang];
    const sidebar = `<aside class="partner-sidebar" aria-label="${title}"><h2>${title}</h2><ul>${partners.map(p => {
      const href = p.url.replace('{lang}', lang);
      const external = /^https?:\/\//i.test(href);
      const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<li><a href="${href}"${attrs}><img src="${p.image}" alt="${p.name}" loading="lazy" decoding="async"></a></li>`;
    }).join('')}</ul></aside>`;
    if (html.includes('<main') && !relative.includes('thank-you')) {
      html = html.replace(/(<main\b[^>]*>)/, '$1<div class="restored-layout"><div class="restored-primary">');
      html = html.replace('</main>', `</div>${sidebar}</div></main>`);
    }
    const url = canonicalUrl(relative);
    if (!/rel=["']canonical["']/i.test(html)) {
      html = html.replace('</head>', `<link rel="canonical" href="${url}">\n</head>`);
    }
    html = html.replace('</head>', '<link rel="stylesheet" href="/assets/css/restoration.css"></head>');
    const destination = path.join(dist, relative);
    await fs.mkdir(path.dirname(destination), {recursive: true});
    await fs.writeFile(destination, html);
    if (!relative.includes('thank-you')) sitemapUrls.push(url);
  }
  async function pages(dir) {
    for (const e of await fs.readdir(path.join(root, dir), {withFileTypes:true})) {
      const rel = path.join(dir, e.name);
      if (e.isDirectory()) await pages(rel);
      else if (e.name.endsWith('.html')) await copyPage(rel);
    }
  }
  await copyPage('index.html');
  for (const lang of ['en','fr','zh']) await pages(lang);
  let error = await fs.readFile(path.join(root, '404.html'), 'utf8');
  await fs.writeFile(path.join(dist, '404.html'), error.replaceAll('/innoledge/', '/').replace(/[ \t]+$/gm, ''));
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapUrls.sort().map(u => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`),
    '</urlset>',
    ''
  ].join('\n');
  await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap);
  await fs.writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`);
  console.log(`Built cleaned site with partner sidebar and ${sitemapUrls.length}-URL sitemap in dist/`);
}
if (require.main === module) build().catch(e => { console.error(e); process.exitCode = 1; });
module.exports = {build};
