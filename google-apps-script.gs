// ============================================================
//  GOOGLE APPS SCRIPT — Wedding RSVP to Google Sheets
//  Paste this entire file into Extensions → Apps Script
// ============================================================

var SHEET_NAME = 'RSVP';

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);

    // Create sheet with headers if it doesn't exist
    if (!sheet) {
      sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet(SHEET_NAME);
      sheet.appendRow([
        'Tarikh Hantar',
        'Nama Penuh',
        'Emel',
        'No. Telefon',
        'Kehadiran',
        'Jumlah Tetamu',
        'Ucapan / Pesanan'
      ]);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, 7).setFontWeight('bold');
    }

    // Parse the incoming form data
    var data = e.parameter;

    sheet.appendRow([
      new Date(),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.attendance || '',
      data.guests || '',
      data.message || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: test in browser — visit this URL to check it works
function doGet() {
  return ContentService
    .createTextOutput('✅ RSVP Web App is live. Use POST to submit.')
    .setMimeType(ContentService.MimeType.TEXT);
}
