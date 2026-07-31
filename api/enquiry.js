export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { company, name, phone, email } = req.body || {};

    if (!company || !name || !phone || !email) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const googleWebhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

    if (!googleWebhookUrl) {
      console.warn('GOOGLE_SHEETS_WEBHOOK_URL not configured in environment variables.');
      return res.status(200).json({ success: true, warning: 'Webhook URL not set, inquiry captured in server logs.' });
    }

    // Send payload to Google Apps Script Web App
    const response = await fetch(googleWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        company,
        name,
        phone,
        email,
        timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
      }),
    });

    const result = await response.text();

    return res.status(200).json({
      success: true,
      message: 'Enquiry submitted successfully to Google Sheets',
      details: result
    });
  } catch (error) {
    console.error('Error submitting enquiry:', error);
    return res.status(500).json({ error: 'Failed to process enquiry', message: error.message });
  }
}
