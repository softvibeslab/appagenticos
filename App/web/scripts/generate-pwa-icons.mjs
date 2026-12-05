// Reuses Next's existing sharp dependency. No new production dependency.
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
const require = createRequire(import.meta.url);
const sharp = createRequire(require.resolve('next/package.json'))('sharp');
const dir = new URL('../public/brand/', import.meta.url);
const source = await readFile(new URL('favicon.svg', dir));
for (const size of [192, 512]) {
  await sharp(source).resize(size, size).flatten({ background: '#070B0B' }).png().toFile(new URL(`icon-${size}.png`, dir).pathname);
}
// Preserve the full original mark inside the central safe area for platform masking.
const mark = await sharp(source).resize(304, 304).png().toBuffer();
await sharp({ create: { width: 512, height: 512, channels: 4, background: '#070B0B' } })
  .composite([{ input: mark, gravity: 'center' }]).png().toFile(new URL('icon-maskable-512.png', dir).pathname);
console.log('PWA icons: 192, 512 and maskable 512 generated from official Nodo SVG.');
