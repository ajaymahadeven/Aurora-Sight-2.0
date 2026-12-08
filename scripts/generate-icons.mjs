/**
 * Generates the PWA icons from the master logo.
 * Run with: npm run generate-icons
 */
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));
const MASTER = path('../public/aurora-sight.png');
const out = (name) => path(`../public/icons/${name}`);
const BACKGROUND = '#0b1220';

// Plain icons: the logo on a transparent background
for (const size of [192, 512]) {
    await sharp(MASTER)
        .resize(size, size)
        .png()
        .toFile(out(`icon-${size}.png`));
}

// Maskable: the logo inside the 80% safe zone on a solid background, so
// Android can crop it to any shape without cutting the artwork
const size = 512;
const inner = Math.round(size * 0.7);
await sharp({
    create: { width: size, height: size, channels: 4, background: BACKGROUND },
})
    .composite([
        {
            input: await sharp(MASTER).resize(inner, inner).toBuffer(),
            gravity: 'center',
        },
    ])
    .png()
    .toFile(out('maskable-512.png'));

console.log('Icons written to public/icons');
