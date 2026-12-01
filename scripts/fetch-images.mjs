#!/usr/bin/env node
/**
 * Downloads the showcase photos from Pexels (free for commercial use,
 * https://www.pexels.com/license/) as high-resolution PNG masters into
 * /public/images/<sector>/<name>.png. Next/Image serves them as AVIF/WebP.
 *
 * Usage: node scripts/fetch-images.mjs [--force]
 * The list lives in scripts/images.txt: "<sector> <name> <pexelsId>" per line.
 */
import { mkdir, readFile, writeFile, access } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const force = process.argv.includes("--force");
const WIDTH = 1920;
const CONCURRENCY = 6;

const lines = (await readFile(path.join(root, "scripts/images.txt"), "utf8"))
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter(Boolean)
  .map((l) => l.split(/\s+/));

const exists = (p) => access(p).then(() => true, () => false);

async function download([sector, name, id]) {
  const dir = path.join(root, "public/images", sector);
  const file = path.join(dir, `${name}.png`);
  if (!force && (await exists(file))) return `skip ${sector}/${name}`;
  await mkdir(dir, { recursive: true });
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?w=${WIDTH}&fm=png`;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(180_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      await writeFile(file, buf);
      return `ok   ${sector}/${name} ${(buf.length / 1e6).toFixed(1)}MB`;
    } catch (e) {
      if (attempt === 3) return `FAIL ${sector}/${name}: ${e.message}`;
    }
  }
}

const queue = [...lines];
const workers = Array.from({ length: CONCURRENCY }, async () => {
  while (queue.length) console.log(await download(queue.shift()));
});
await Promise.all(workers);

await writeFile(
  path.join(root, "public/images/CREDITS.md"),
  "# Image credits\n\nAll photos from [Pexels](https://www.pexels.com/license/) — free for commercial use.\n\n" +
    lines.map(([s, n, id]) => `- \`${s}/${n}.png\` — https://www.pexels.com/photo/${id}/`).join("\n") +
    "\n",
);
