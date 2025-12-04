const fetch = require('node-fetch');
const sgMail = require('@sendgrid/mail');

exports.handler = async function(event, context) {
  try {
    const data = JSON.parse(event.body);
    const name = data.name || 'No name';
    const email = data.email || 'no-reply@example.com';
    const message = data.message || '';

    // Environment variables set in Netlify UI
    const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
    const TO_EMAIL = process.env.TO_EMAIL || 'support@example.com';
    const FROM_EMAIL = process.env.FROM_EMAIL || 'no-reply@yourdomain.com';

    if (!SENDGRID_API_KEY) {
      return { statusCode: 500, body: JSON.stringify({ error: 'SENDGRID_API_KEY not configured' }) };
    }

    sgMail.setApiKey(SENDGRID_API_KEY);

    const msg = {
      to: TO_EMAIL,
      from: FROM_EMAIL,
      subject: `New contact form submission from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nMessage:\n${message}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong><br/>${message}</p>`
    };

    await sgMail.send(msg);

    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};