/**
 * Mintvest Solutions - Google Apps Script Web App Endpoint
 * Paste this entire script into your Google Sheet's Apps Script Editor (Extensions -> Apps Script).
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Ensure Header Row exists
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp", "Company Name", "Contact Person", "Phone Number", "Email ID"]);
      sheet.getRange(1, 1, 1, 5).setFontWeight("bold").setBackground("#E9F6F1");
    }

    var data;
    if (e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else {
      data = e.parameter;
    }

    var timestamp = data.timestamp || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    var company = data.company || "";
    var name = data.name || "";
    var phone = data.phone || "";
    var email = data.email || "";

    // Append entry to Google Sheet
    sheet.appendRow([timestamp, company, name, phone, email]);

    return ContentService
      .createTextOutput(JSON.stringify({ "status": "success", "message": "Enquiry saved to Google Sheet" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ "status": "error", "message": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ "status": "active", "message": "Mintvest Google Sheet Endpoint is running." }))
    .setMimeType(ContentService.MimeType.JSON);
}
