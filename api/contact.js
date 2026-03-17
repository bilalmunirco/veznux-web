import supabase from './_supabase.js';

async function sendNotificationEmail(submission) {
  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) return;

  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Veznux <notifications@veznux.com>',
        to: ['contact@veznux.com'],
        subject: `New Audit Request from ${submission.name}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0A0F; color: #F0F0F5; padding: 32px; border-radius: 16px;">
            <h1 style="color: #00AEFF; margin-bottom: 24px; font-size: 22px;">New Audit Request</h1>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 10px 0; color: #A0A0B0; width: 140px; vertical-align: top;">Name</td><td style="padding: 10px 0; font-weight: bold;">${submission.name}</td></tr>
              <tr><td style="padding: 10px 0; color: #A0A0B0; vertical-align: top;">Email</td><td style="padding: 10px 0;"><a href="mailto:${submission.email}" style="color: #00AEFF;">${submission.email}</a></td></tr>
              ${submission.company ? `<tr><td style="padding: 10px 0; color: #A0A0B0; vertical-align: top;">Company</td><td style="padding: 10px 0;">${submission.company}</td></tr>` : ''}
              ${submission.monthly_revenue ? `<tr><td style="padding: 10px 0; color: #A0A0B0; vertical-align: top;">Monthly Revenue</td><td style="padding: 10px 0;">${submission.monthly_revenue}</td></tr>` : ''}
              ${submission.message ? `<tr><td style="padding: 10px 0; color: #A0A0B0; vertical-align: top;">Message</td><td style="padding: 10px 0;">${submission.message}</td></tr>` : ''}
            </table>
            <hr style="border: none; border-top: 1px solid #1E1E2E; margin: 24px 0;" />
            <p style="color: #A0A0B0; font-size: 12px;">Sent from veznux.com contact form</p>
          </div>
        `,
      }),
    });
  } catch (emailErr) {
    console.error('Email notification failed:', emailErr);
  }
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'POST') {
      const { name, email, company, message, monthly_revenue } = req.body;
      if (!name || !email) return res.status(400).json({ error: 'Name and email required' });
      const { data, error } = await supabase
        .from('contact_submissions')
        .insert({ name, email, company, message, monthly_revenue })
        .select()
        .single();
      if (error) throw error;

      // Send email notification (non-blocking)
      sendNotificationEmail(data).catch(() => {});

      return res.status(201).json(data);
    }
    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API error:', err);
    res.status(500).json({ error: err.message });
  }
}
