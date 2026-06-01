import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..', '..');
const frontendDir = path.join(rootDir, 'frontend');
const publicDir = path.join(frontendDir, 'public');
const legacyPublicDir = path.join(rootDir, 'public');
const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL?.trim() || 'rutujajadhav733@gmail.com';
const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
const smtpPortRaw = Number(process.env.SMTP_PORT || 465);
const smtpPort = Number.isFinite(smtpPortRaw) && smtpPortRaw > 0 ? smtpPortRaw : 465;
const smtpSecureEnv = process.env.SMTP_SECURE?.trim();
const smtpSecure = smtpSecureEnv ? smtpSecureEnv.toLowerCase() === 'true' : smtpPort === 465;
const smtpUser = process.env.SMTP_USER?.trim() || process.env.GMAIL_USER?.trim() || '';
const smtpPass = process.env.SMTP_PASS?.trim() || process.env.GMAIL_APP_PASSWORD?.trim() || '';
const port = Number(process.env.PORT || 5000);
const previewPath = path.join(rootDir, 'react-preview.html');
let transporter;

function sendJson(res, statusCode, data) {
  const body = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(body);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getTransporter() {
  if (!smtpUser || !smtpPass) {
    throw new Error(
      'Missing SMTP credentials. Set SMTP_USER and SMTP_PASS on the backend environment.'
    );
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass
      }
    });
  }

  return transporter;
}

function sendHtml(res, filePath) {
  const html = fs.readFileSync(filePath, 'utf8');
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8'
  });
  res.end(html);
}

function collectBody(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        resolve({});
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${port}`);

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end();
    return;
  }

  if (url.pathname === '/api/health') {
    sendJson(res, 200, {
      ok: true,
      service: 'portfolio-api',
      timestamp: new Date().toISOString()
    });
    return;
  }

  if (url.pathname === '/api/contact' && req.method === 'POST') {
    const body = await collectBody(req);
    const {
      user_name,
      user_email,
      name,
      email,
      subject,
      message
    } = body || {};

    const contactName = user_name || name;
    const contactEmail = user_email || email;

    if (!contactName || !contactEmail || !subject || !message) {
      sendJson(res, 400, { ok: false, message: 'Missing required fields' });
      return;
    }

    try {
      const info = await getTransporter().sendMail({
        from: `"Portfolio Contact Form" <${smtpUser}>`,
        to: recipientEmail,
        replyTo: contactEmail,
        subject: `Portfolio contact: ${subject}`,
        text: [
          `Name: ${contactName}`,
          `Email: ${contactEmail}`,
          `Subject: ${subject}`,
          '',
          message
        ].join('\n'),
        html: `
          <h2>Portfolio Contact Submission</h2>
          <p><strong>Name:</strong> ${escapeHtml(contactName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(contactEmail)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <p><strong>Message:</strong></p>
          <pre style="white-space:pre-wrap;font-family:inherit;">${escapeHtml(message)}</pre>
        `
      });

      console.log('[portfolio contact]', {
        name: contactName,
        email: contactEmail,
        subject,
        recipientEmail,
        messageId: info.messageId
      });
      sendJson(res, 200, {
        ok: true,
        message: 'Message sent successfully',
        messageId: info.messageId
      });
    } catch (error) {
      console.error('[portfolio contact] send failed', error);
      sendJson(res, 500, {
        ok: false,
        message: error?.message || 'Unable to send message'
      });
    }
    return;
  }

  if (url.pathname === '/' || url.pathname === '/index.html') {
    sendHtml(res, previewPath);
    return;
  }

  const relativePath = url.pathname.replace(/^\//, '');
  const publicAssetPath = path.join(publicDir, relativePath);
  const legacyPublicAssetPath = path.join(legacyPublicDir, relativePath);
  const rootAssetPath = path.join(rootDir, relativePath);
  const assetPath =
    (fs.existsSync(publicAssetPath) && publicAssetPath) ||
    (fs.existsSync(legacyPublicAssetPath) && legacyPublicAssetPath) ||
    (fs.existsSync(rootAssetPath) && rootAssetPath);

  if (assetPath && fs.existsSync(assetPath) && fs.statSync(assetPath).isFile()) {
    const contentType = assetPath.endsWith('.pdf')
      ? 'application/pdf'
      : assetPath.endsWith('.svg')
        ? 'image/svg+xml'
        : assetPath.endsWith('.json')
          ? 'application/json; charset=utf-8'
          : 'application/octet-stream';

    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(assetPath).pipe(res);
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found');
});

server.listen(port, () => {
  console.log(`Portfolio server running at http://localhost:${port}`);
});
