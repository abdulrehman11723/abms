// Draws the silencer pictures used in the blog: two numbered drawings in public/blog,
// and the panels in scripts/assets that make-blog-covers.mjs uses as "art:<name>".
// Usage: node scripts/make-silencer-art.mjs "D:/Downloads/WhatsApp Image 2026-12-27 at 2.27.45 PM.jpeg"   (the Beat poster)
import sharp from "sharp";

const defs = `<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a191e"/><stop offset="1" stop-color="#0e0d11"/></linearGradient>
  <radialGradient id="glow"><stop offset="0" stop-color="#7a4300"/><stop offset="1" stop-color="#7a4300" stop-opacity="0"/></radialGradient>
  <linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d939c"/><stop offset=".18" stop-color="#fff"/><stop offset=".38" stop-color="#aeb5bf"/><stop offset=".55" stop-color="#3f444c"/><stop offset=".72" stop-color="#cfd5dc"/><stop offset="1" stop-color="#5a6068"/></linearGradient>
  <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd500"/><stop offset="1" stop-color="#ff6a00"/></linearGradient>
</defs>`;

const bend = "M120 150 C120 330 170 402 330 402";
const pipe = `<path d="${bend}" fill="none" stroke="#3f444c" stroke-width="66"/><path d="${bend}" fill="none" stroke="#aeb5bf" stroke-width="54"/><path d="${bend}" fill="none" stroke="#fff" stroke-width="12" transform="translate(-6 -12)"/>
  <rect x="72" y="122" width="96" height="34" rx="6" fill="#5a6068"/>`;
const body = "M320 368 L430 318 L1070 300 Q1090 300 1090 320 L1090 484 Q1090 504 1070 504 L430 486 L320 436 Z";
const mark = (n, x, y, tx, ty) => `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="#ffd500" stroke-width="5"/><circle cx="${tx}" cy="${ty}" r="10" fill="#ffd500"/><circle cx="${x}" cy="${y}" r="42" fill="#d60a0a" stroke="#fff" stroke-width="5"/><text x="${x}" y="${y + 20}" text-anchor="middle" font-family="Arial" font-weight="700" font-size="56" fill="#fff">${n}</text>`;
const frame = (content) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">${defs}<rect width="1200" height="675" fill="url(#bg)"/><ellipse cx="720" cy="400" rx="620" ry="330" fill="url(#glow)"/>${content}</svg>`;

const plate = (x, top, bottom) => `<line x1="${x}" y1="${top}" x2="${x}" y2="${bottom}" stroke="#cfd5dc" stroke-width="14"/>`;
const holes = Array.from({ length: 22 }, (_, i) => `<circle cx="${500 + i * 23}" cy="${i % 2 ? 392 : 414}" r="5" fill="#0e0d11"/>`).join("");
const inside = frame(`${pipe}
  <path d="${body}" fill="#26242c" stroke="url(#chrome)" stroke-width="16"/>
  ${plate(560, 324, 480)}${plate(740, 319, 486)}${plate(920, 314, 490)}
  <rect x="470" y="374" width="540" height="56" rx="8" fill="#8d939c" stroke="#fff" stroke-width="3"/>${holes}
  <rect x="1082" y="378" width="60" height="48" rx="6" fill="url(#chrome)"/>
  ${[430, 650, 830].map((x, i) => `<path d="M${x} ${i % 2 ? 460 : 348} q30 ${i % 2 ? 16 : -16} 60 0" fill="none" stroke="url(#gold)" stroke-width="9" stroke-linecap="round"/>`).join("")}
  ${mark(1, 290, 210, 190, 345)}${mark(2, 740, 190, 740, 335)}${mark(3, 640, 600, 640, 420)}${mark(4, 1110, 210, 1112, 385)}`);

const silencer = `${pipe}<path d="${body}" fill="url(#chrome)" stroke="#2a2d32" stroke-width="3"/><rect x="1078" y="372" width="62" height="58" rx="6" fill="#15141a" stroke="#cfd5dc" stroke-width="6"/>
  <rect x="690" y="262" width="150" height="58" rx="8" fill="#8d939c" stroke="#e4e7eb" stroke-width="3"/><circle cx="725" cy="291" r="11" fill="#15141a"/><circle cx="805" cy="291" r="11" fill="#15141a"/>`;
const crack = `<path d="M560 470 l22 -16 l14 14 l24 -10 l10 16 l-20 14 l-40 0 z" fill="#15141a" stroke="#7a3b12" stroke-width="8"/>`;
const leaks = frame(`${silencer}${crack}
  ${mark(1, 270, 90, 150, 138)}${mark(2, 90, 480, 150, 330)}${mark(3, 370, 230, 340, 372)}${mark(4, 765, 130, 765, 280)}${mark(5, 590, 610, 592, 480)}${mark(6, 1110, 210, 1110, 388)}`);

const bars = [70, 130, 210, 300, 390, 300, 440, 340, 230, 310, 180, 110, 60];
const sound = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="675">${defs}<rect width="800" height="675" fill="url(#bg)"/><ellipse cx="400" cy="337" rx="420" ry="340" fill="url(#glow)"/>${bars.map((h, i) => `<rect x="${127 + i * 43}" y="${337 - h / 2}" width="24" height="${h}" rx="12" fill="url(#gold)"/>`).join("")}</svg>`;
const repair = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="675" viewBox="330 90 720 607">${defs}<rect x="0" y="0" width="1200" height="800" fill="url(#bg)"/><ellipse cx="700" cy="400" rx="460" ry="320" fill="url(#glow)"/>${silencer}${crack}${mark("!", 590, 610, 592, 480)}</svg>`;

// The two pipes on the Beat poster, without the text around them.
async function pipes(file) {
  const outline = "448,8 555,20 600,45 690,90 698,230 660,300 240,585 160,592 140,520 60,530 5,470 5,385 60,350 350,215 480,160 540,110 510,70 448,60";
  const mask = await sharp(Buffer.from(`<svg width="700" height="595"><polygon fill="#fff" points="${outline}"/></svg>`)).blur(4).png().toBuffer();
  const cut = await sharp(file).extract({ left: 380, top: 535, width: 700, height: 595 }).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  await sharp(Buffer.from(`<svg width="800" height="675">${defs}<rect width="800" height="675" fill="url(#bg)"/><ellipse cx="400" cy="337" rx="420" ry="340" fill="url(#glow)"/></svg>`))
    .composite([{ input: await sharp(cut).resize({ width: 600 }).toBuffer(), left: 90, top: 82, blend: "lighten" }]).webp({ quality: 88 }).toFile("scripts/assets/pipes.webp");
}

const save = (svg, file) => sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile(file);
await Promise.all([
  save(inside, "public/blog/inside-a-bike-silencer.webp"),
  save(leaks, "public/blog/where-bike-silencers-leak.webp"),
  save(sound, "scripts/assets/sound.webp"),
  save(repair, "scripts/assets/repair.webp"),
  ...(process.argv[2] ? [pipes(process.argv[2])] : []),
]);
