# Google Sheets & Vercel Integration Guide

This guide walks you through connecting your website's **Enquiry Form** to **Google Sheets** and configuring environment variables in **Vercel**.

---

## Step 1: Create & Configure Your Google Sheet

1. Go to [Google Sheets](https://sheets.new) and create a new spreadsheet named **"Mintvest CSR Enquiries"**.
2. Click on **Extensions** → **Apps Script**.
3. Clear any existing code in the editor and paste the code from [`google_apps_script.js`](file:///Users/dharanshsingh/mintvest/google_apps_script.js):

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp", "Company Name", "Contact Person", "Phone Number", "Email ID"]);
      sheet.getRange(1, 1, 1, 5).setFontWeight("bold").setBackground("#E9F6F1");
    }

    var data = JSON.parse(e.postData.contents);
    var timestamp = data.timestamp || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    
    sheet.appendRow([timestamp, data.company, data.name, data.phone, data.email]);

    return ContentService
      .createTextOutput(JSON.stringify({ "status": "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ "status": "error", "message": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. Click **Save** (💾 icon).

---

## Step 2: Deploy as a Web App

1. Click **Deploy** → **New deployment**.
2. Select type: **Web app** (⚙️ gear icon).
3. Configuration:
   - **Description**: `Mintvest Web App Endpoint`
   - **Execute as**: `Me`
   - **Who has access**: **`Anyone`** *(Crucial so Vercel can post data)*
4. Click **Deploy**.
5. Authorize access when prompted.
6. Copy the **Web App URL** (starts with `https://script.google.com/macros/s/.../exec`).

---

## Step 3: Set Environment Variables in Vercel

1. Open your project on [Vercel Dashboard](https://vercel.com/dashboard).
2. Go to **Settings** → **Environment Variables**.
3. Add a new variable:
   - **Key**: `GOOGLE_SHEETS_WEBHOOK_URL`
   - **Value**: *(Paste your Google Web App URL from Step 2)*
   - **Target**: Select `Production`, `Preview`, `Development`.
4. Click **Save**.
5. Redeploy your site on Vercel so the environment variable takes effect.

---

## Step 4: Local Development Setup

For testing locally on your computer:
1. Open `.env` in your project root.
2. Set:
   ```env
   GOOGLE_SHEETS_WEBHOOK_URL="https://script.google.com/macros/s/YOUR_ACTUAL_SCRIPT_ID/exec"
   ```

---

## Step 5: SQL Table Setup (Optional Database Backup)

If you also wish to log enquiries in a relational database (PostgreSQL, Supabase, MySQL), run the query from [`schema.sql`](file:///Users/dharanshsingh/mintvest/schema.sql):

```sql
CREATE TABLE IF NOT EXISTS enquiries (
    id SERIAL PRIMARY KEY,
    company VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'new',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```
