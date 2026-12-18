/** Re-encode the approved desktop hero without resizing or changing a decoded pixel. */
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const toolDirectory = process.env.GEANE_IMAGE_TOOLS || path.join(os.homedir(), '.codex', 'tmp', 'geane-brand-icons');
const requireTools = createRequire(path.join(toolDirectory, 'package.json'));
const sharp = requireTools('sharp');
const input = 'site-foto-geane-secao-1.png';
const output = 'public/images/desktop/hero-3840.webp';
const approvedSourceSha256 = 'c5b2bc2d61d4cdd4eb62b6553fd937b42d911a114322029e47a26bc64fdd2818';
const hash = data => crypto.createHash('sha256').update(data).digest('hex');
const source = fs.readFileSync(input);

assert.equal(hash(source), approvedSourceSha256, 'The hero source changed. Review the photograph and update its approved hash and browser cache key deliberately.');
const original = await sharp(source).metadata();
assert.equal(original.width, 3840);
assert.equal(original.height, 1920);

const encoded = await sharp(source).webp({ lossless: true, effort: 6 }).toBuffer();
const rgba = data => sharp(data).ensureAlpha().raw().toBuffer();
const originalRGBA = await rgba(source);
const encodedRGBA = await rgba(encoded);
assert.ok(originalRGBA.equals(encodedRGBA), 'Lossless verification failed: decoded RGBA pixels differ.');
assert.ok(encoded.length < source.length, 'The optimized hero must be smaller than the original.');

fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, encoded);
console.log(JSON.stringify({
  input,
  output,
  width: original.width,
  height: original.height,
  sourceSha256: approvedSourceSha256,
  outputSha256: hash(encoded),
  originalBytes: source.length,
  optimizedBytes: encoded.length,
  savedBytes: source.length - encoded.length,
  savedPercent: Number(((1 - encoded.length / source.length) * 100).toFixed(2)),
  originalRGBASha256: hash(originalRGBA),
  optimizedRGBASha256: hash(encodedRGBA),
  decodedPixelsIdentical: true,
}, null, 2));
