/** Responsive encodings of user-supplied photos; preserve transparency and framing. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const toolDirectory = process.env.GEANE_IMAGE_TOOLS || path.join(os.homedir(), '.codex', 'tmp', 'geane-brand-icons');
const requireTools = createRequire(path.join(toolDirectory, 'package.json'));
const sharp = requireTools('sharp');
const output = path.resolve('public/images');
fs.mkdirSync(output, { recursive: true });
const photographs = [
  { input: 'image-geane-1.png', name: 'formatura', widths: [240, 400, 640] },
  { input: 'image-geane-2.png', name: 'retrato', widths: [320, 480, 720, 971] },
  { input: 'image-geane-3.png', name: 'sentada', widths: [320, 480, 720, 934] },
];
const manifest = [];
for (const photograph of photographs) {
  const original = await sharp(photograph.input).metadata();
  const variants = [];
  for (const width of photograph.widths) {
    const file = `geane-sobre-${photograph.name}-${width}.webp`;
    const info = await sharp(photograph.input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 88, alphaQuality: 100, effort: 6 })
      .toFile(path.join(output, file));
    variants.push({ file, width: info.width, height: info.height, bytes: info.size });
  }
  manifest.push({ input: photograph.input, width: original.width, height: original.height, alphaPreserved: original.hasAlpha, variants });
}
console.log(JSON.stringify(manifest, null, 2));
