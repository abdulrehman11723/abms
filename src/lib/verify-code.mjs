import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Codes on the Beat silencer stickers, for example BR-0001-7K4M9X.
 * The first part is a running number. The last part is worked out from it with VERIFY_SECRET,
 * so no list of codes is kept in this public repository and nobody can guess the next one.
 * Server only. Never change the secret: every printed sticker would stop working.
 */

/** How many codes were printed. Raise it before you make the next batch. */
export const issuedCodes = 2000;

// No 0, 1, I, L, O or U: they are easy to misread on a sticker.
const letters = "23456789ABCDEFGHJKMNPQRSTVWXYZ";

/** @param {number} number @param {string} secret */
export function makeCode(number, secret) {
  const serial = String(number).padStart(4, "0");
  let n = createHmac("sha256", secret).update(`beat-rise:${serial}`).digest().readUIntBE(0, 6);
  let tail = "";
  for (let i = 0; i < 6; i++) {
    tail += letters[n % letters.length];
    n = Math.floor(n / letters.length);
  }
  return `BR-${serial}-${tail}`;
}

/** Returns the code as it is printed, or null if it is not one of ours. Spaces, dashes, small letters and a missing BR are fine.
 * @param {string} typed @param {string} secret */
export function readCode(typed, secret) {
  const plain = typed.toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^BR(?=.{10}$)/, "");
  if (plain.length !== 10) return null;
  const serial = plain.slice(0, 4).replace(/O/g, "0").replace(/[IL]/g, "1");
  const number = /^\d{4}$/.test(serial) ? Number(serial) : 0;
  if (number < 1 || number > issuedCodes) return null;
  const code = makeCode(number, secret);
  return timingSafeEqual(Buffer.from(code), Buffer.from(`BR-${serial}-${plain.slice(4)}`)) ? code : null;
}

/** The password between this site and the Google Sheet. @param {string} secret */
export const sheetKey = (secret) => createHmac("sha256", secret).update("google-sheet").digest("hex").slice(0, 40);
