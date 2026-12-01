#!/usr/bin/env node
/**
 * Losslessly re-encodes PNG masters and caps them at 1920×1440 (inside fit).
 * Keeps PNG as the master format; Next/Image delivers AVIF/WebP to browsers.
 * Usage: node scripts/optimize-images.mjs
 */
import sharp from "sharp";
import { readdir, stat, rename } from "node:fs/promises";
import path from "node:path";

const dir = path.resolve(import.meta.dirname, "../public/images");
let before = 0, after = 0;
for (const sector of await readdir(dir, { withFileTypes: true })) {
  if (!sector.isDirectory()) continue;
  for (const f of await readdir(path.join(dir, sector.name))) {
    if (!f.endsWith(".png")) continue;
    const file = path.join(dir, sector.name, f);
    const tmp = file + ".tmp";
    before += (await stat(file)).size;
    await sharp(file)
      .resize({ width: 1920, height: 1440, fit: "inside", withoutEnlargement: true })
      .png({ compressionLevel: 9, effort: 10, adaptiveFiltering: true })
      .toFile(tmp);
    await rename(tmp, file);
    const s = (await stat(file)).size;
    after += s;
    const m = await sharp(file).metadata();
    console.log(`${sector.name}/${f} ${m.width}x${m.height} ${(s / 1e6).toFixed(1)}MB`);
  }
}
console.log(`total ${(before / 1e6).toFixed(0)}MB -> ${(after / 1e6).toFixed(0)}MB`);
