// Shrinks every photo in public/images/ when the site is built.
// Photos wider than 1600px are scaled down and re-compressed, so you can
// upload full-size press photos without slowing the site down.
// File names and formats stay the same, so story files need no changes.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export default function optimizeImages({ maxWidth = 1600, quality = 80 } = {}) {
  return {
    name: 'gv-optimize-images',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        let sharp;
        try {
          sharp = (await import('sharp')).default;
        } catch {
          logger.warn('sharp is not installed, so photos were not optimised');
          return;
        }
        const root = path.join(fileURLToPath(dir), 'images');
        let files = [];
        try {
          files = await fs.readdir(root, { recursive: true });
        } catch {
          return; // no images folder yet
        }
        let saved = 0;
        for (const name of files) {
          const ext = path.extname(name).toLowerCase();
          if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue;
          const file = path.join(root, name);
          try {
            const input = await fs.readFile(file);
            const img = sharp(input, { failOn: 'none' }).rotate().resize({ width: maxWidth, withoutEnlargement: true });
            const output =
              ext === '.png'
                ? await img.png({ compressionLevel: 9, palette: true }).toBuffer()
                : ext === '.webp'
                  ? await img.webp({ quality }).toBuffer()
                  : await img.jpeg({ quality, mozjpeg: true, progressive: true }).toBuffer();
            if (output.length < input.length) {
              await fs.writeFile(file, output);
              saved += input.length - output.length;
              logger.info(`${name}: ${Math.round(input.length / 1024)} KB -> ${Math.round(output.length / 1024)} KB`);
            }
          } catch (err) {
            logger.warn(`${name} skipped: ${err.message}`);
          }
        }
        if (saved) logger.info(`Photos optimised, ${Math.round(saved / 1024)} KB saved`);
      },
    },
  };
}
