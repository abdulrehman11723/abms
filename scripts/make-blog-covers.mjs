// Builds a 1200x675 cover for each blog post from the shop's own photos.
// Usage: node scripts/make-blog-covers.mjs   (panels are listed in src/content/blog/covers.json)
// When a live cover changes, raise its "version" there: the host keeps old pictures under the same name for weeks.
import fs from "node:fs";
import sharp from "sharp";

const W = 1200, H = 675, LEAN = 120, GAP = 22;
const covers = JSON.parse(fs.readFileSync("src/content/blog/covers.json", "utf8"));

// Close-ups of the bike in public/banner-mobile.webp, where nothing overlaps it: centre x, centre y, height.
const bike = {
  rear: [215, 1185, 430],
  engine: [505, 1180, 330],
  front: [790, 1190, 420],
  tank: [520, 1050, 240],
  handle: [645, 935, 290],
  exhaust: [250, 1255, 260],
};

// Photos where a plain centre crop would cut the part or show the edge of the mat: the same three values, from 0 to 1.
const focus = {
  "abms-safety-lock-black": [0.3, 0.42, 0.66],
  "abms-safety-lock-chrome": [0.28, 0.42, 0.66],
  "abms-heavy-duty-mini-lock": [0.28, 0.42, 0.66],
  "oil-seal-cd-70": [0.72, 0.48, 0.6],
  "oil-seal-cg-125": [0.71, 0.495, 0.6],
  "oil-seal-china-bike": [0.71, 0.495, 0.6],
  "cg-125-front-shock": [0.5, 0.55, 0.88],
  "china-bike-front-shock": [0.48, 0.5, 0.8],
};

/** Crops around a point. Where the crop passes the edge of a photo, the mat is mirrored to fill it. */
async function crop(file, [cx, cy, h], width, shift) {
  const { width: fw, height: fh } = await sharp(file).metadata();
  const w = Math.round((h * width) / H);
  const left = Math.round(cx - w / 2 - (shift * h) / H), top = Math.round(cy - h / 2);
  const pad = { left: Math.max(0, -left), top: Math.max(0, -top), right: Math.max(0, left + w - fw), bottom: Math.max(0, top + h - fh) };
  const padded = await sharp(file).extend({ ...pad, extendWith: "mirror" }).toBuffer();
  return sharp(padded).extract({ left: left + pad.left, top: top + pad.top, width: w, height: h }).resize(width, H).sharpen().toBuffer();
}

async function panel(source, width, shift) {
  if (focus[source]) {
    const file = `public/parts/${source}.webp`;
    const { width: w, height: h } = await sharp(file).metadata();
    const [x, y, size] = focus[source];
    return crop(file, [x * w, y * h, Math.round(size * h)], width, shift);
  }
  if (source === "bike:whole") {
    // Its edges are stretched to fill the panel.
    const img = await sharp("public/banner-mobile.webp").extract({ left: 12, top: 790, width: 917, height: 620 }).resize({ width }).toBuffer({ resolveWithObject: true });
    const space = Math.max(0, H - img.info.height);
    const top = Math.floor(space / 2);
    return sharp(img.data).extend({ top, bottom: space - top, extendWith: "copy" }).toBuffer();
  }
  if (source.startsWith("art:")) return sharp(`scripts/assets/${source.slice(4)}.webp`).resize(width, H, { fit: "cover" }).toBuffer();
  if (source.startsWith("bike:")) return crop("public/banner-mobile.webp", bike[source.slice(5)], width, shift);
  return sharp(`public/parts/${source}.webp`).resize(width, H, { fit: "cover" }).toBuffer();
}

async function cover(slug, sources, version) {
  const n = sources.length;
  // Give the whole bike more room than the close-ups.
  const share = sources.map((s) => (s === "bike:whole" ? 1.9 : 1));
  const total = share.reduce((a, b) => a + b, 0);
  let x = 0;
  const layers = [], stripes = [];
  for (let i = 0; i < n; i++) {
    const start = x, end = (x += (share[i] / total) * W);
    const l = i === 0 ? 0 : Math.floor(start - LEAN / 2);
    const r = i === n - 1 ? W : Math.ceil(end + LEAN / 2);
    const top = [i === 0 ? 0 : start + LEAN / 2 + GAP / 2, i === n - 1 ? W : end + LEAN / 2 - GAP / 2];
    const bottom = [i === 0 ? 0 : start - LEAN / 2 + GAP / 2, i === n - 1 ? W : end - LEAN / 2 - GAP / 2];
    const mask = Buffer.from(`<svg width="${r - l}" height="${H}"><polygon points="${top[0] - l},0 ${top[1] - l},0 ${bottom[1] - l},${H} ${bottom[0] - l},${H}"/></svg>`);
    // The outer panels are slanted on one side only, so their visible middle is off centre.
    const shift = n === 1 ? 0 : i === 0 ? -LEAN / 4 : i === n - 1 ? LEAN / 4 : 0;
    const img = await sharp(await panel(sources[i], r - l, shift)).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
    layers.push({ input: img, left: l, top: 0 });
    if (i < n - 1) stripes.push(end);
  }
  const lines = stripes.map((s, i) => `<line x1="${s + LEAN / 2}" y1="0" x2="${s - LEAN / 2}" y2="${H}" stroke="${i % 2 ? "#ffd500" : "#d60a0a"}" stroke-width="10"/>`).join("");
  await sharp({ create: { width: W, height: H, channels: 3, background: "#0e0d11" } })
    .composite([...layers, { input: Buffer.from(`<svg width="${W}" height="${H}">${lines}</svg>`) }])
    .webp({ quality: 80 })
    .toFile(`public/blog/${slug}${version ? `-v${version}` : ""}.webp`);
}

await Promise.all(Object.entries(covers).map(([slug, { panels, version }]) => cover(slug, panels, version)));
console.log(`${Object.keys(covers).length} covers written to public/blog`);
