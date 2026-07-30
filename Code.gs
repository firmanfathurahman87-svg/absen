// KODE GOOGLE APPS SCRIPT (Code.gs)
function doGet(e) {
  return ContentService.createTextOutput("Web App Presensi Barcode Aktif dan Siap Digunakan!");
}

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Tanggal & Waktu", "Jenis Presensi", "Kode ID", "Nama Lengkap", "Peran", "Kelas/Jabatan", "Status"]);
    }
    var data = JSON.parse(e.postData.contents);
    sheet.appendRow([
      data.timestamp || new Date().toLocaleString("id-ID"),
      data.presensiType || "Masuk",
      data.id,
      data.name,
      data.role,
      data.department,
      data.status
    ]);
    return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ "result": "error", "error": err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}