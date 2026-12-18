/** Re-encode the supplied photographs without retouching. Tooling stays outside the app. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
const toolDirectory = process.env.GEANE_IMAGE_TOOLS || path.join(os.homedir(), '.codex', 'tmp', 'geane-brand-icons');
const requireTools = createRequire(path.join(toolDirectory, 'package.json'));
const sharp = requireTools('sharp');
const output = path.resolve('public/images');
fs.mkdirSync(output, { recursive: true });
for (const width of [900, 1440, 1774]) await sharp('site-foto-geane-secao-1.png').resize({ width, withoutEnlargement: true }).webp({ quality: 86, effort: 6 }).toFile(path.join(output, `geane-hero-${width}.webp`));
for (const width of [400, 640, 941]) await sharp('public/images/geane-formada-image00.png').resize({ width, withoutEnlargement: true }).webp({ quality: 86, effort: 6 }).toFile(path.join(output, `geane-sobre-${width}.webp`));
console.log('Responsive copies created from the original photographs.');
