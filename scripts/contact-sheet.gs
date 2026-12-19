// Google Apps Script: paste into Extensions → Apps Script of your Google Sheet.
// Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone.
// Copy the web app URL into SHEET_WEBHOOK_URL (Vercel env vars and .env.local).
// After changing this file: Deploy → Manage deployments → edit (pencil) → Version: New version → Deploy.
// That keeps the same web app URL. Export anytime with File → Download → Microsoft Excel (.xlsx).

const HEADERS = ['Submitted at', 'Name', 'Email', 'Company', 'Phone', 'Country', 'Service', 'Message', 'Source']

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS)
  const d = JSON.parse(e.postData.contents)
  sheet.appendRow([d.submittedAt, d.name, d.email, d.company, d.phone, d.phoneCountry, d.service, d.message, d.source])
  return ContentService.createTextOutput('ok')
}
