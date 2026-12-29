// Writes the sticker codes and the script for the Google Sheet into a folder outside this project.
// node scripts/make-verify-codes.mjs <folder> [first number]
// The secret comes from .env.local. It is made there on the first run.
import fs from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { issuedCodes, makeCode, readCode, sheetKey } from "../src/lib/verify-code.mjs";

const [folder, first = "1"] = process.argv.slice(2);
if (!folder) throw new Error("Give a folder outside the project: the codes must never go to GitHub.");
const root = path.resolve(import.meta.dirname, "..");
if (!path.relative(root, path.resolve(folder)).startsWith("..") && !path.isAbsolute(path.relative(root, path.resolve(folder))))
  throw new Error("That folder is inside the project. The repository is public, so choose another one.");

const envFile = path.join(root, ".env.local");
const env = fs.existsSync(envFile) ? fs.readFileSync(envFile, "utf8") : "";
let secret = /^VERIFY_SECRET=(\S+)$/m.exec(env)?.[1];
if (!secret) {
  secret = randomBytes(32).toString("hex");
  fs.writeFileSync(envFile, `${env}${env && !env.endsWith("\n") ? "\n" : ""}VERIFY_SECRET=${secret}\n`);
}

const numbers = Array.from({ length: issuedCodes - first + 1 }, (_, i) => Number(first) + i);
const codes = numbers.map((n) => makeCode(n, secret));
if (new Set(codes).size !== codes.length || codes.some((c) => readCode(c, secret) !== c)) throw new Error("Bad codes");

fs.mkdirSync(folder, { recursive: true });
const write = (name, text) => fs.writeFileSync(path.join(folder, name), text, { flag: "wx" });
write(`beat-rise-codes-${numbers[0]}-${numbers.at(-1)}.csv`, `Number,Code\r\n${codes.map((c, i) => `${numbers[i]},${c}`).join("\r\n")}\r\n`);
const script = fs.readFileSync(path.join(import.meta.dirname, "assets", "verify-sheet.gs"), "utf8");
if (first === "1") write("google-sheet-script.txt", script.replace("PASTE_KEY", sheetKey(secret)));
console.log(`${codes.length} codes in ${folder}`);
