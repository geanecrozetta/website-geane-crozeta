/** Mobile-only size variants. The supplied photograph is read without changing it. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

const toolDirectory = process.env.GEANE_IMAGE_TOOLS || path.join(os.homedir(), '.codex', 'tmp', 'geane-brand-icons');
const requireTools = createRequire(path.join(toolDirectory, 'package.json'));
const sharp = requireTools('sharp');
const source = 'site-foto-geane-secao-1.png';
const hash = () => crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex');
const before = hash();
const output = path.resolve('public/images/mobile');
fs.mkdirSync(output, { recursive: true });
for (const width of [900, 1600, 2400, 2880]) {
  const file = path.join(output, `hero-${width}.webp`);
  await sharp(source).resize({ width, withoutEnlargement: true }).keepIccProfile().webp({ quality: 90, effort: 6 }).toFile(file);
  console.log(JSON.stringify({ file, ...(await sharp(file).metadata()), bytes: fs.statSync(file).size }));
}
if (hash() !== before) throw new Error('Source photograph changed.');
