import test from 'node:test';
import assert from 'node:assert/strict';
import { remapAssetUrls } from './prerender-site.mjs';

const bundle = {
  'assets/hero-abcd.png': { type: 'asset', fileName: 'assets/hero-abcd.png', originalFileNames: ['hero.png'] },
  'assets/photo-efgh.png': { type: 'asset', fileName: 'assets/photo-efgh.png', originalFileNames: ['src/photos/photo.png', 'src/photos/identical.png'] },
  'assets/app-ijkl.js': { type: 'chunk', fileName: 'assets/app-ijkl.js' },
};

test('maps every imported image and preload to its emitted URL, including deduplicated assets', () => {
  const html = '<link rel="preload" href="/hero.png"/><img src="/hero.png"/><img src="/src/photos/photo.png"/><img src="/src/photos/identical.png"/>';
  assert.equal(remapAssetUrls(html, bundle), '<link rel="preload" href="/assets/hero-abcd.png"/><img src="/assets/hero-abcd.png"/><img src="/assets/photo-efgh.png"/><img src="/assets/photo-efgh.png"/>');
});

test('maps source sets and keeps URL suffixes without changing public files or external URLs', () => {
  const html = '<source srcset="/hero.png?v=2 640w, /src/photos/photo.png 960w"/><img src="/images/public.webp"/><a href="https://example.org/hero.png">/hero.png</a><video poster="/hero.png#preview"></video>';
  assert.equal(remapAssetUrls(html, bundle), '<source srcset="/assets/hero-abcd.png?v=2 640w, /assets/photo-efgh.png 960w"/><img src="/images/public.webp"/><a href="https://example.org/hero.png">/hero.png</a><video poster="/assets/hero-abcd.png#preview"></video>');
});

test('does not rewrite paths by filename alone or touch assets without source metadata', () => {
  const html = '<img src="/other/hero.png"/><img src="/hero.png.backup"/><p>/hero.png</p>';
  assert.equal(remapAssetUrls(html, bundle), html);
});
