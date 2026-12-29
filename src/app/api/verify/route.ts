import { readCode, sheetKey } from "@/lib/verify-code.mjs";
import type { VerifyResult } from "@/lib/verify";

type Entry = { code: string; name: string; phone: string; device: string };

/** Asks the Google Sheet if the code was used before, and writes it down if not. Null when there is no sheet or it does not answer. */
async function askSheet(entry: Entry, secret: string): Promise<VerifyResult | null> {
  const url = process.env.VERIFY_SHEET_URL;
  if (!url) return null;
  try {
    const res = await fetch(url, {
      method: "POST",
      body: JSON.stringify({ ...entry, key: sheetKey(secret) }),
      signal: AbortSignal.timeout(9000),
    });
    const { status, date } = await res.json();
    if (status !== "new" && status !== "again" && status !== "used") throw new Error(`Unexpected answer: ${status}`);
    return { status, date, code: entry.code, checked: true };
  } catch (error) {
    console.error("Verify sheet:", error);
    return null;
  }
}

export async function POST(request: Request) {
  const secret = process.env.VERIFY_SECRET;
  if (!secret) {
    console.error("VERIFY_SECRET is not set");
    return Response.json({ status: "error" } satisfies VerifyResult, { status: 503 });
  }
  const body = await request.json().catch(() => null);
  const get = (key: string, max: number) => (typeof body?.[key] === "string" ? body[key].trim().slice(0, max) : "");
  const code = readCode(get("code", 40), secret);
  if (!code) return Response.json({ status: "unknown" } satisfies VerifyResult);
  const entry = { code, name: get("name", 80), phone: get("phone", 20), device: get("device", 60) };
  if (!entry.name || !entry.phone) return Response.json({ status: "error" } satisfies VerifyResult, { status: 400 });
  const result: VerifyResult = (await askSheet(entry, secret)) ?? { status: "new", code, checked: false };
  return Response.json(result);
}
