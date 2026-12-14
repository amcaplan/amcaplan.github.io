import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TALKS_DIR = path.join(ROOT, 'src', 'content', 'talks');
const SLIDES_OUT_DIR = path.join(ROOT, 'public', 'images', 'talks');

// Slides manually cropped to remove baked-in letterboxing/white margins from
// SpeakerDeck exports. Preserve these files on bulk sync unless removed first.
const MANUALLY_CROPPED_SLIDES = new Set(['the-stories-we-tell-our-children']);

function parseFrontmatterField(raw, key) {
  const m = raw.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
  if (!m) return null;
  const val = m[1].trim();
  if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
    return val.slice(1, -1);
  }
  const num = Number(val);
  return Number.isNaN(num) ? val : num;
}

function updateSlideNumber(mdPath, newSlideNumber) {
  const raw = fs.readFileSync(mdPath, 'utf8');
  if (/^slideNumber:\s*\d+/m.test(raw)) {
    const updated = raw.replace(/^slideNumber:\s*\d+/m, `slideNumber: ${newSlideNumber}`);
    fs.writeFileSync(mdPath, updated, 'utf8');
    return;
  }
  const updated = raw.replace(/^(slideImage:.*)$/m, `$1\nslideNumber: ${newSlideNumber}`);
  fs.writeFileSync(mdPath, updated, 'utf8');
}

async function fetchBuffer(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const arr = await res.arrayBuffer();
  return Buffer.from(arr);
}

function writeValidatedJpeg(buf, outPath, isPng = false) {
  if (buf.length < 3000) {
    throw new Error(`Image too small (${buf.length} bytes) for ${outPath}`);
  }
  if (!isPng && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    fs.writeFileSync(outPath, buf);
    return buf.length;
  }
  const tmpPng = `${outPath}.tmp.png`;
  fs.writeFileSync(tmpPng, buf);
  try {
    execFileSync('/usr/bin/sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '84', tmpPng, '--out', outPath]);
  } finally {
    if (fs.existsSync(tmpPng)) fs.unlinkSync(tmpPng);
  }
  const finalBuf = fs.readFileSync(outPath);
  if (finalBuf[0] !== 0xff || finalBuf[1] !== 0xd8 || finalBuf[2] !== 0xff) {
    throw new Error(`Invalid JPEG output for ${outPath}`);
  }
  return finalBuf.length;
}

async function syncTalkSlide(slug) {
  const mdPath = path.join(TALKS_DIR, `${slug}.md`);
  if (!fs.existsSync(mdPath)) {
    throw new Error(`Talk not found: ${mdPath}`);
  }
  const raw = fs.readFileSync(mdPath, 'utf8');
  const speakerdeckId = parseFrontmatterField(raw, 'speakerdeckId');
  const youtubeId = parseFrontmatterField(raw, 'youtubeId');
  const slideNumber = Number(parseFrontmatterField(raw, 'slideNumber') || 1);
  const slidePathRel = parseFrontmatterField(raw, 'slideImage') || `/images/talks/${slug}.jpg`;
  const outPath = path.join(ROOT, 'public', slidePathRel.replace(/^\/+/, ''));

  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  if (MANUALLY_CROPPED_SLIDES.has(slug) && fs.existsSync(outPath)) {
    console.log(`Skipped ${slug} (manually cropped thumbnail preserved; remove ${slidePathRel} to re-fetch)`);
    return;
  }

  if (speakerdeckId) {
    const idx = Math.max(0, slideNumber - 1);
    for (const ext of ['jpg', 'png']) {
      const url = `https://files.speakerdeck.com/presentations/${speakerdeckId}/slide_${idx}.${ext}`;
      try {
        const buf = await fetchBuffer(url);
        const bytes = writeValidatedJpeg(buf, outPath, ext === 'png');
        console.log(`Synced ${slug} (slide #${slideNumber} -> slide_${idx}.${ext}, ${bytes} bytes)`);
        return;
      } catch (err) {
        if (ext === 'png') {
          throw new Error(`Could not fetch slide #${slideNumber} for ${slug} (${speakerdeckId}): ${err.message}`);
        }
      }
    }
  } else if (youtubeId && !fs.existsSync(outPath)) {
    for (const variant of ['maxresdefault.jpg', 'hqdefault.jpg']) {
      const url = `https://i.ytimg.com/vi/${youtubeId}/${variant}`;
      try {
        const buf = await fetchBuffer(url);
        const bytes = writeValidatedJpeg(buf, outPath, false);
        console.log(`Synced YouTube thumbnail for ${slug} (${variant}, ${bytes} bytes)`);
        return;
      } catch {}
    }
    throw new Error(`Failed YouTube thumbnail fallback for ${slug}`);
  } else {
    console.log(`Skipped ${slug} (no speakerdeckId; existing thumbnail kept)`);
  }
}

async function main() {
  fs.mkdirSync(SLIDES_OUT_DIR, { recursive: true });
  const args = process.argv.slice(2);

  if (args.length > 0) {
    const [slugArg, numArg] = args;
    const slug = slugArg.replace(/\.md$/, '');
    const mdPath = path.join(TALKS_DIR, `${slug}.md`);
    if (!fs.existsSync(mdPath)) {
      console.error(`Unknown talk slug "${slug}". Expected one of:\n` + fs.readdirSync(TALKS_DIR).map((f) => '  ' + f.replace(/\.md$/, '')).join('\n'));
      process.exit(1);
    }
    if (numArg !== undefined) {
      const slideNum = Number(numArg);
      if (!Number.isInteger(slideNum) || slideNum < 1) {
        console.error('Slide number must be an integer >= 1 (1-indexed). Usage: npm run sync:slides -- <slug> <slideNumber>');
        process.exit(1);
      }
      updateSlideNumber(mdPath, slideNum);
    }
    await syncTalkSlide(slug);
    return;
  }

  const slugs = fs
    .readdirSync(TALKS_DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''))
    .sort();

  for (const slug of slugs) {
    await syncTalkSlide(slug);
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
