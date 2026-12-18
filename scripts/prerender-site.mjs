import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';
import react from '@vitejs/plugin-react';

const escape = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

/** SSR serves imported files by source URL; production serves the emitted, hashed URL. */
export function remapAssetUrls(html, bundle) {
  const urls = new Map();
  for (const asset of Object.values(bundle)) {
    if (asset.type !== 'asset') continue;
    for (const original of asset.originalFileNames ?? []) {
      urls.set(`/${original.replaceAll('\\', '/')}`, `/${asset.fileName}`);
    }
  }
  const resolveUrl = value => {
    const suffix = value.search(/[?#]/);
    const source = suffix < 0 ? value : value.slice(0, suffix);
    const emitted = urls.get(source);
    return emitted ? emitted + (suffix < 0 ? '' : value.slice(suffix)) : value;
  };
  // Restrict replacement to URL attributes, leaving text and external URLs untouched.
  return html.replace(/\b(src|href|poster|srcset)="([^"]*)"/g, (_, attribute, value) => {
    const resolved = attribute === 'srcset'
      ? value.replace(/(^|,\s*)(\S+)/g, (_, separator, url) => separator + resolveUrl(url))
      : resolveUrl(value);
    return `${attribute}="${resolved}"`;
  });
}

/** Render the two existing routes at build time; the browser hydrates the same app. */
export async function prerenderSite(output, bundle) {
  const template = fs.readFileSync(path.join(output, 'index.html'), 'utf8');
  const photograph = Object.keys(bundle).find(file => /site-foto-geane-secao-1-[\w-]+\.png$/.test(file));
  if (!photograph) throw new Error('Current hero photograph was not emitted.');
  const server = await createServer({ configFile: false, root: process.cwd(), plugins: [react()], optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false }, appType: 'custom', logLevel: 'error' });
  try {
    const { default: App } = await server.ssrLoadModule('/src/App.tsx');
    const { pageSEO, structuredData, siteOrigin, seoRevision } = await server.ssrLoadModule('/src/seo.ts');
    const imageUrl = `${siteOrigin}/${photograph}`;
    {
      const metadata = pageSEO();
      const head = `
    <title>${escape(metadata.title)}</title>
    <meta name="description" content="${escape(metadata.description)}" />
    <meta name="author" content="Geane Crozeta" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${metadata.url}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:site_name" content="${escape(pageSEO().title)}" />
    <meta property="og:title" content="${escape(metadata.title)}" />
    <meta property="og:description" content="${escape(metadata.description)}" />
    <meta property="og:url" content="${metadata.url}" />
    <meta property="og:image" content="${imageUrl}" />
    <meta property="og:image:width" content="3840" />
    <meta property="og:image:height" content="1920" />
    <meta property="og:image:alt" content="Geane Crozeta em seu consultório" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escape(metadata.title)}" />
    <meta name="twitter:description" content="${escape(metadata.description)}" />
    <meta name="twitter:image" content="${imageUrl}" />
    <meta name="twitter:image:alt" content="Geane Crozeta em seu consultório" />
    <script type="application/ld+json">${JSON.stringify(structuredData(false, imageUrl)).replace(/</g, '\\u003c')}</script>`;
      const route = '/';
      const content = remapAssetUrls(renderToString(React.createElement(App, { path: route })), bundle);
      const html = template.replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, head).replace('<div id="root"></div>', `<div id="root">${content}</div>`);
      if (!html.includes('<h1')) throw new Error(`Pre-rendered content is missing for ${route}.`);
      fs.writeFileSync(path.join(output, 'index.html'), html);
    }
    fs.writeFileSync(path.join(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`);
    fs.writeFileSync(path.join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${pageSEO().url}</loc><lastmod>${seoRevision}</lastmod></url></urlset>\n`);
  } finally { await server.close(); }
}
