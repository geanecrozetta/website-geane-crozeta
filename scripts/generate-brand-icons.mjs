/**
 * Generate the brand's G from the actual locally licensed Instrument Serif font.
 * No font fallback or runtime font request is used by the finished icons.
 *
 * Tools stay outside the app's dependencies:
 * npm install --prefix <tools-directory> fontkit sharp
 * GEANE_ICON_TOOLS=<tools-directory> node scripts/generate-brand-icons.mjs
 * The default tools directory is ~/.codex/tmp/geane-brand-icons.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const toolsDirectory = process.env.GEANE_ICON_TOOLS || path.join(os.homedir(), '.codex', 'tmp', 'geane-brand-icons');
const requireTools = createRequire(path.join(toolsDirectory, 'package.json'));
const fontkit = requireTools('fontkit');
const sharp = requireTools('sharp');
const fontPath = path.join(root, 'public', 'fonts', 'instrument-serif-regular.woff2');
const font = fontkit.openSync(fontPath);
assert.equal(font.postscriptName, 'InstrumentSerif-Regular');
const glyph = font.glyphForCodePoint(0x47);
assert.notEqual(glyph.id, 0, 'The font must contain uppercase G.');
const bounds = glyph.bbox;
const scale = 48 / (bounds.maxY - bounds.minY);
const centerX = (bounds.minX + bounds.maxX) / 2;
const centerY = (bounds.minY + bounds.maxY) / 2;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#5F4A8B"/><path d="${glyph.path.toSVG()}" transform="translate(32 32) scale(${scale} ${-scale}) translate(${-centerX} ${-centerY})" fill="#FEFFAF"/></svg>\n`;
const output = path.join(root, 'public');
fs.writeFileSync(path.join(output, 'favicon.svg'), svg);

const pngs = new Map();
for (const [size, name] of [[32, 'favicon-32.png'], [48, 'favicon-48.png'], [180, 'apple-touch-icon.png']]) {
  const buffer = await sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();
  const metadata = await sharp(buffer).metadata();
  assert.equal(metadata.width, size);
  assert.equal(metadata.height, size);
  fs.writeFileSync(path.join(output, name), buffer);
  pngs.set(size, buffer);
}

// Modern ICO files can store PNG payloads; provide both 32px and 48px entries.
const sizes = [32, 48];
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
for (const [index, size] of sizes.entries()) {
  const entry = 6 + index * 16;
  const png = pngs.get(size);
  header[entry] = size;
  header[entry + 1] = size;
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(png.length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += png.length;
}
fs.writeFileSync(path.join(output, 'favicon.ico'), Buffer.concat([header, ...sizes.map(size => pngs.get(size))]));
console.log(JSON.stringify({ font: font.postscriptName, glyph: 'G', glyphId: glyph.id, generated: ['favicon.svg', 'favicon-32.png', 'favicon-48.png', 'apple-touch-icon.png', 'favicon.ico'] }, null, 2));
