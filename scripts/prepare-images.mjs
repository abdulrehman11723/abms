// Turns the original photos into web-ready images.
// Usage: node scripts/prepare-images.mjs "D:/Downloads/ABMS"
import sharp from "sharp";

const src = process.argv[2];
if (!src) throw new Error("Pass the folder that holds the original images");

// [photo, output name, centre x, centre y, crop width] as fractions of the photo. Crops are 4:5.
const photos = [
  ["IMG-20261108-WA0053.jpg.jpeg", "abms-genuine-cdi-unit", 0.47, 0.53, 0.85],
  ["IMG-20261121-WA0085.jpg.jpeg", "abms-safety-lock-chrome", 0.52, 0.51, 0.75],
  ["IMG-20261121-WA0099.jpg.jpeg", "abms-heavy-duty-mini-lock", 0.54, 0.52, 0.85],
  ["IMG-20261121-WA0122.jpg.jpeg", "abms-safety-lock-black", 0.535, 0.53, 0.7],
  ["IMG-20261121-WA0128.jpg.jpeg", "abms-rear-shock-pump-cd-70", 0.5, 0.49, 1],
  ["IMG-20261121-WA0130(1).jpg.jpeg", "abms-rear-shock-pump-cg-125", 0.5, 0.49, 1],
  ["IMG-20261121-WA0134.jpg.jpeg", "rear-shock-pump-china-bike", 0.5, 0.48, 1],
  ["IMG-20261121-WA0144.jpg.jpeg", "beat-silencer-chrome", 0.5, 0.5, 1],
  ["IMG-20261121-WA0154.jpg.jpeg", "beat-silencer-chrome-2", 0.5, 0.5, 1],
  ["IMG-20261121-WA0163.jpg.jpeg", "extended-mud-flap-cg-125", 0.5, 0.49, 1],
  ["IMG-20261122-WA0038.jpg.jpeg", "china-bike-rear-spring-chrome", 0.47, 0.51, 1],
  ["IMG-20261122-WA0041.jpg.jpeg", "rear-shock-spring-cg-125", 0.48, 0.51, 0.95],
  ["IMG-20261122-WA0045.jpg.jpeg", "cd-70-rear-spring-black", 0.515, 0.48, 0.8],
  ["IMG-20261122-WA0048.jpg.jpeg", "cg-125-rear-shock", 0.5, 0.52, 0.93],
  ["IMG-20261122-WA0055.jpg.jpeg", "cg-125-front-shock", 0.5, 0.5, 0.95],
  ["IMG-20261122-WA0057.jpg.jpeg", "china-bike-front-shock", 0.5, 0.5, 1],
  ["IMG-20261205-WA0044.jpg.jpeg", "mt-footrest-cd-70", 0.5, 0.52, 1],
  ["IMG-20261205-WA0065.jpg.jpeg", "oil-seal-cd-70", 0.51, 0.47, 0.8],
  ["IMG-20261205-WA0067.jpg.jpeg", "oil-seal-cg-125", 0.51, 0.5, 0.85],
  ["IMG-20261205-WA0074.jpg.jpeg", "oil-seal-china-bike", 0.47, 0.47, 0.85],
  ["IMG-20261205-WA0069.jpg.jpeg", "control-spring-cd-70", 0.49, 0.53, 0.6],
  ["IMG-20261205-WA0072.jpg.jpeg", "control-spring-cg-125", 0.49, 0.56, 0.6],
  ["IMG-20261205-WA0078.jpg.jpeg", "control-spring-china-bike", 0.485, 0.545, 0.6],
  ["IMG-20261205-WA0089.jpg.jpeg", "front-shock-nozzle-cd-70", 0.48, 0.49, 0.95],
  ["IMG-20261205-WA0091.jpg.jpeg", "front-shock-nozzle-cg-125", 0.49, 0.47, 0.95],
  ["IMG-20261206-WA0073(1).jpg.jpeg", "cd-70-front-shock", 0.5, 0.5, 1],
  // These four came later and are in the folder above the others.
  ["../../WhatsApp Image 2026-12-27 at 2.25.26 PM.jpeg", "abms-handle-cupset", 0.5, 0.4625, 1],
  ["../../IMG-20261207-WA0002.jpg.jpeg", "cd-70-tuning-poster", 0.5, 0.645, 1],
  ["../../IMG-20261206-WA0079.jpg.jpeg", "cg-125-tuning-poster", 0.5, 0.59, 1],
  ["../../IMG-20261206-WA0079.jpg.jpeg", "cg-125-engine-repair", 0.745, 0.735, 0.51],
  ["IMG-20261206-WA0075.jpg.jpeg", "rear-shock-genuine-cd-70", 0.5, 0.5, 1],
  ["IMG-20261206-WA0077.jpg.jpeg", "rear-shock-china-bike", 0.5, 0.5, 1],
];

// Black parts get a lighter mat so they stay visible.
const darkParts = /cdi|lock-black|mud-flap|footrest|oil-seal|control-spring|spring-black/;
// These have brass or gold in them, so yellow tones are left alone.
const goldParts = /pump-cd-70|lock|silencer/;

// Pictures that were not taken on the green mat.
const noMat = /tuning|engine/;

const smooth = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// Turns the green grass mat into neutral charcoal. Other colours are not touched.
function neutralMat(d, name) {
  const darken = darkParts.test(name) ? 0.2 : 0.55;
  const from = goldParts.test(name) ? 44 : 36;
  for (let i = 0; i < d.length; i += 3) {
    const r = d[i], g = d[i + 1], b = d[i + 2];
    const max = Math.max(r, g, b), c = max - Math.min(r, g, b);
    if (!c) continue;
    let hue = max === r ? 60 * ((g - b) / c) : max === g ? 60 * (2 + (b - r) / c) : 60 * (4 + (r - g) / c);
    if (hue < 0) hue += 360;
    const green = smooth(from, from + 12, hue) * (1 - smooth(160, 190, hue));
    const sat = c / max;
    const mix = green * smooth(0.03, 0.2, sat);
    const grey = (0.3 * r + 0.59 * g + 0.11 * b) * (1 - darken * green * smooth(0.12, 0.45, sat));
    d[i] = r * (1 - mix) + grey * mix;
    d[i + 1] = g * (1 - mix) + grey * mix;
    d[i + 2] = b * (1 - mix) + Math.min(255, grey * 1.05) * mix;
  }
}

const clamp = (v, max) => Math.max(0, Math.min(Math.round(v), max));

async function photo([file, name, cx, cy, size]) {
  const input = `${src}/images/${file}`;
  const { width: W, height: H } = await sharp(input).metadata();
  const width = Math.floor(Math.min(size * W, H / 1.25));
  const height = Math.floor(width * 1.25);
  const { data, info } = await sharp(input)
    .extract({ left: clamp(cx * W - width / 2, W - width), top: clamp(cy * H - height / 2, H - height), width, height })
    .resize(960, 1200)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  if (!noMat.test(name)) neutralMat(data, name);
  await sharp(data, { raw: info }).webp({ quality: 82 }).toFile(`public/parts/${name}.webp`);
}

// Finds the badge's outer cream ring and trims everything outside it.
async function badge(file, outputs) {
  const input = `${src}/${file}`;
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  let x0 = W, x1 = 0, y0 = H, y1 = 0;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      if (data[i] > 225 && data[i + 1] > 210 && data[i + 2] > 170 && data[i + 3] > 250) {
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      }
    }
  const w = x1 - x0 + 1, h = y1 - y0 + 1;
  console.log(file, { x0, y0, w, h });
  const mask = Buffer.from(`<svg width="${w}" height="${h}"><ellipse cx="${w / 2}" cy="${h / 2}" rx="${w / 2 - 1}" ry="${h / 2 - 1}"/></svg>`);
  const cut = await sharp(input).ensureAlpha().extract({ left: x0, top: y0, width: w, height: h })
    .composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  for (const [out, size] of outputs) await sharp(cut).resize(size, size, { fit: "contain", background: "#0000" }).toFile(out);
}

await Promise.all([
  sharp(`${src}/../IMG-20261207-WA0002.jpg.jpeg`).webp({ quality: 84 }).toFile("public/tuning-cd-70.webp"),
  sharp(`${src}/../IMG-20261206-WA0079.jpg.jpeg`).webp({ quality: 84 }).toFile("public/tuning-cg-125.webp"),
  ...photos.map(photo),
  badge("ABMS logo.png", [["public/logo.webp", 640]]),
  badge("ABMS Favicon.png", [["src/app/icon.png", 192], ["src/app/apple-icon.png", 180]]),
  sharp(`${src}/Banner.webp`).toFile("public/banner.webp"),
  sharp(`${src}/Mobile Banner.webp`).toFile("public/banner-mobile.webp"),
  sharp(`${src}/Banner.webp`).resize(1200, 630, { fit: "contain", background: "#fff" }).jpeg({ quality: 85 }).toFile("src/app/opengraph-image.jpg"),
]);
