/**
 * What /api/verify answers.
 * new: first time. again: same phone or same number as before. used: someone else used the code. unknown: not our code.
 * checked is false when the Google Sheet was not asked, so nobody knows yet if the code was used before.
 */
export type VerifyResult =
  | { status: "new" | "again" | "used"; code: string; checked: boolean; date?: string }
  | { status: "unknown" | "error" };

const key = "abms-verified";
type Memory = { device: string; codes: Record<string, string> };

/** What this phone remembers: a random id, and the codes it has checked with their dates. */
function memory(): Memory {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "null");
    if (saved?.device && saved.codes) return saved;
  } catch {}
  return { device: Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join(""), codes: {} };
}

export async function verify(input: { name: string; phone: string; code: string }): Promise<VerifyResult> {
  const mine = memory();
  try {
    const res = await fetch("/api/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...input, device: mine.device }),
    });
    const result: VerifyResult = await res.json();
    if (!("code" in result) || result.status === "used") return result;
    const before = mine.codes[result.code];
    mine.codes[result.code] ??= new Date().toISOString();
    try {
      localStorage.setItem(key, JSON.stringify(mine));
    } catch {}
    return result.status === "new" && before ? { ...result, status: "again", date: before } : result;
  } catch {
    return { status: "error" };
  }
}
