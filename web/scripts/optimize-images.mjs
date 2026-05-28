// Optimize all JPG/PNG in public/ for web delivery.
// Usage:
//   node scripts/optimize-images.mjs           (dry run — reports projected savings)
//   node scripts/optimize-images.mjs --apply   (actually rewrites files; backs up originals)
//
// What it does:
//   1. Re-compresses every JPG/PNG in-place (MozJPEG / palettised PNG).
//   2. Writes a .webp sidecar next to every JPG/PNG for modern browsers.
//   3. Generates hero-main-mobile.{webp,jpg} at MOBILE_WIDTH for the homepage hero.

import sharp from "sharp";
import { readdir, stat, mkdir, copyFile, writeFile, rename, unlink } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, relative, dirname, basename, extname } from "node:path";
import { fileURLToPath } from "node:url";

async function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

async function atomicWrite(targetPath, buffer) {
  const tmpPath = targetPath + ".opt-tmp";
  let lastErr;
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      await writeFile(tmpPath, buffer);
      try { await unlink(targetPath); } catch {}
      await rename(tmpPath, targetPath);
      return;
    } catch (e) {
      lastErr = e;
      try { await unlink(tmpPath); } catch {}
      await sleep(200 * (attempt + 1));
    }
  }
  throw lastErr;
}

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_DIR = join(ROOT, "public");
const BACKUP_DIR = join(ROOT, "_originals-backup");

const MAX_WIDTH_HERO    = 2400;
const MAX_WIDTH_CONTENT = 1800;
const MOBILE_WIDTH      = 900;   // hero-main-mobile.*
const JPG_QUALITY       = 82;
const PNG_QUALITY       = 85;
const WEBP_QUALITY      = 80;

const APPLY = process.argv.includes("--apply");

function isHero(rel) {
  return /(?:^|[\\/])hero\.(jpe?g|png)$/i.test(rel);
}

function isHomepageHero(rel) {
  return /^hero[\\/]hero-main\.(jpe?g|png)$/i.test(rel);
}

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

function fmtKB(b) {
  return (b / 1024).toFixed(0).padStart(6) + " KB";
}

async function processFile(absPath) {
  const rel = relative(PUBLIC_DIR, absPath);
  const ext = absPath.split(".").pop().toLowerCase();

  if (!["jpg", "jpeg", "png"].includes(ext)) return null;

  const beforeBytes = (await stat(absPath)).size;
  const meta = await sharp(absPath).metadata();
  const isJpeg = ext === "jpg" || ext === "jpeg";
  const maxWidth = isHero(rel) ? MAX_WIDTH_HERO : MAX_WIDTH_CONTENT;

  // ── 1. Re-compress original in-place ──────────────────────────────────────
  let pipeline = sharp(absPath, { failOn: "none" }).rotate();
  const willResize = meta.width && meta.width > maxWidth;
  if (willResize) pipeline = pipeline.resize({ width: maxWidth, withoutEnlargement: true });

  pipeline = isJpeg
    ? pipeline.jpeg({ quality: JPG_QUALITY, progressive: true, mozjpeg: true })
    : pipeline.png({ quality: PNG_QUALITY, compressionLevel: 9, palette: true });

  const outBuf = await pipeline.toBuffer();
  const afterBytes = outBuf.length;
  const savedBytes = beforeBytes - afterBytes;

  if (APPLY && afterBytes < beforeBytes) {
    const backupPath = join(BACKUP_DIR, rel);
    await mkdir(dirname(backupPath), { recursive: true });
    if (!existsSync(backupPath)) await copyFile(absPath, backupPath);
    await atomicWrite(absPath, outBuf);
  }

  // ── 2. WebP sidecar ───────────────────────────────────────────────────────
  const webpPath = absPath.replace(/\.(jpe?g|png)$/i, ".webp");
  const webpRel  = rel.replace(/\.(jpe?g|png)$/i, ".webp");
  const webpBeforeBytes = existsSync(webpPath) ? (await stat(webpPath)).size : 0;

  let webpPipeline = sharp(absPath, { failOn: "none" }).rotate();
  if (willResize) webpPipeline = webpPipeline.resize({ width: maxWidth, withoutEnlargement: true });
  webpPipeline = webpPipeline.webp({ quality: WEBP_QUALITY, effort: 6 });
  const webpBuf = await webpPipeline.toBuffer();

  const webpSavedBytes = webpBeforeBytes ? webpBeforeBytes - webpBuf.length : null;

  if (APPLY) {
    await atomicWrite(webpPath, webpBuf);
  }

  // ── 3. Mobile hero variant (homepage only) ────────────────────────────────
  let mobileResult = null;
  if (isHomepageHero(rel)) {
    const dir = dirname(absPath);
    const stem = basename(absPath, extname(absPath));
    const mobileJpgPath  = join(dir, `${stem}-mobile.jpg`);
    const mobileWebpPath = join(dir, `${stem}-mobile.webp`);

    const mobilePipeline = () =>
      sharp(absPath, { failOn: "none" })
        .rotate()
        .resize({ width: MOBILE_WIDTH, withoutEnlargement: true });

    const mobileJpgBuf  = await mobilePipeline().jpeg({ quality: JPG_QUALITY, progressive: true, mozjpeg: true }).toBuffer();
    const mobileWebpBuf = await mobilePipeline().webp({ quality: WEBP_QUALITY, effort: 6 }).toBuffer();

    if (APPLY) {
      await atomicWrite(mobileJpgPath,  mobileJpgBuf);
      await atomicWrite(mobileWebpPath, mobileWebpBuf);
    }

    mobileResult = { jpgSize: mobileJpgBuf.length, webpSize: mobileWebpBuf.length };
  }

  return {
    rel,
    beforeBytes,
    afterBytes,
    savedBytes,
    fromW: meta.width,
    toW: willResize ? maxWidth : meta.width,
    skipped: afterBytes >= beforeBytes,
    webpRel,
    webpSize: webpBuf.length,
    webpSavedBytes,
    mobileResult,
  };
}

console.log(APPLY ? "APPLY mode — files will be rewritten\n" : "DRY RUN — no files will be modified (run with --apply to commit changes)\n");

const results = [];
for await (const f of walk(PUBLIC_DIR)) {
  const r = await processFile(f);
  if (r) results.push(r);
}

results.sort((a, b) => b.savedBytes - a.savedBytes);

let totalBefore = 0;
let totalAfter  = 0;
let totalWebp   = 0;

for (const r of results) {
  totalBefore += r.beforeBytes;
  totalAfter  += r.afterBytes;
  totalWebp   += r.webpSize;

  const dim  = r.fromW === r.toW ? `${r.fromW}px` : `${r.fromW}→${r.toW}px`;
  const flag = r.skipped ? " (skipped — already optimal)" : "";
  console.log(`  ${fmtKB(r.beforeBytes)} → ${fmtKB(r.afterBytes)}  webp:${fmtKB(r.webpSize)}  ${dim.padEnd(12)} ${r.rel}${flag}`);

  if (r.mobileResult) {
    console.log(`    └─ mobile:  jpg ${fmtKB(r.mobileResult.jpgSize)}  webp ${fmtKB(r.mobileResult.webpSize)}`);
  }
}

console.log("\n──────────────────────────────────────────");
console.log(`  TOTAL ORIGINAL: ${fmtKB(totalBefore)} → ${fmtKB(totalAfter)}  (saved ${fmtKB(totalBefore - totalAfter)}, ${(((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1)}%)`);
console.log(`  TOTAL WEBP:     ${fmtKB(totalWebp)}  (webp vs original: ${(((totalBefore - totalWebp) / totalBefore) * 100).toFixed(1)}% smaller)`);
console.log(`  FILES:    ${results.length}`);
if (APPLY) console.log(`  Originals backed up to: ${relative(ROOT, BACKUP_DIR)}/`);
else console.log(`\nRun with --apply to actually rewrite the files. Originals will be backed up to _originals-backup/.`);
