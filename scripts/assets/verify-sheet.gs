// Google Apps Script for the sheet that remembers which sticker codes were used.
const KEY = "PASTE_KEY";

const answer = (data) => ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
const lastDigits = (phone) => String(phone).replace(/\D/g, "").slice(-10);

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.key !== KEY) return answer({ status: "wrong key" });
  const lock = LockService.getScriptLock();
  lock.waitLock(8000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(["Date", "Code", "Name", "WhatsApp", "Phone id", "Checks", "Used by others"]);
    const hit = sheet.getRange("B:B").createTextFinder(d.code).matchEntireCell(true).findNext();
    if (!hit) {
      // The ' keeps a name or number as plain text, never a formula.
      sheet.appendRow([new Date(), d.code, "'" + d.name, "'" + d.phone, "'" + d.device, 1, 0]);
      SpreadsheetApp.flush();
      return answer({ status: "new" });
    }
    const row = sheet.getRange(hit.getRow(), 1, 1, 7);
    const [date, , , phone, device, checks, others] = row.getValues()[0];
    const same = String(device) === d.device || lastDigits(phone) === lastDigits(d.phone);
    sheet.getRange(hit.getRow(), 6, 1, 2).setValues([[Number(checks) + 1, Number(others) + (same ? 0 : 1)]]);
    if (!same) row.setBackground("#ffd6d6");
    SpreadsheetApp.flush();
    return answer({ status: same ? "again" : "used", date: new Date(date).toISOString() });
  } finally {
    lock.releaseLock();
  }
}
