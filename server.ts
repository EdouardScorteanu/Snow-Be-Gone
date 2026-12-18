import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import nodemailer from 'nodemailer';
import {
  parseAndValidateRequest,
  type SanitizedRequest,
} from './src/utils/requestNotifications.ts';

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const DEFAULT_NOTIFY_EMAIL = 'edouardscorteanu@gmail.com';

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

async function persistRequest(data: SanitizedRequest): Promise<void> {
  const dataDir = path.resolve(process.cwd(), 'data');
  await fs.mkdir(dataDir, { recursive: true });
  const targetFile = path.resolve(dataDir, 'requests.ndjson');
  if (!targetFile.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid storage path');
  }
  const record = JSON.stringify({
    id: data.id,
    createdAt: data.createdAt,
    lang: data.lang,
    name: data.values.name,
    phone: data.values.phone,
    email: data.values.email || null,
    address: data.values.address,
    planType: data.values.planType,
    preferredDate: data.values.preferredDate,
    preferredTimeSlots: data.values.preferredTimeSlots,
    hasEarlyMorning: data.hasEarlyMorning,
    includeCarClearing: Boolean(data.values.includeCarClearing),
    referralCode: data.values.referralCode || null,
    notes: data.values.notes || null,
    shareableReferralCode: data.shareableReferralCode,
  });
  await fs.appendFile(targetFile, `${record}\n`, 'utf8');
}

async function sendOwnerEmail(
  data: SanitizedRequest,
): Promise<{ sent: boolean; configured: boolean }> {
  const rawToEmail = (process.env.NOTIFY_EMAIL || DEFAULT_NOTIFY_EMAIL).trim();
  const toEmail =
    rawToEmail.toLowerCase() === 'edouardscoreanu@gmial.com'
      ? DEFAULT_NOTIFY_EMAIL
      : rawToEmail;
  const resendKey = (process.env.RESEND_API_KEY || '').trim();
  const smtpUser = (process.env.SMTP_USER || '').trim();
  const smtpPass = (process.env.SMTP_PASS || '').trim();

  const replyTo =
    data.values.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.values.email)
      ? data.values.email
      : undefined;

  if (resendKey) {
    const fromEmail =
      (process.env.RESEND_FROM_EMAIL || '').trim() ||
      'Snow Be Gone <onboarding@resend.dev>';

    const postToResend = async (recipient: string) =>
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipient],
          reply_to: replyTo,
          subject: data.subject,
          text: data.textBody,
          html: data.htmlBody,
        }),
      });

    try {
      const response = await postToResend(toEmail);
      if (response.ok) {
        return { sent: true, configured: true };
      }

      const errorBody = await response.text().catch(() => '');
      const sandboxMatch = errorBody.match(
        /your own email address \(([^)\s]+@[^)\s]+)\)/i,
      );
      if (
        response.status === 403 &&
        sandboxMatch &&
        sandboxMatch[1].toLowerCase() !== toEmail.toLowerCase()
      ) {
        const retryResponse = await postToResend(sandboxMatch[1]);
        if (retryResponse.ok) {
          return { sent: true, configured: true };
        }
      }

      console.error(
        `Resend delivery failed with status ${response.status}${errorBody ? `: ${errorBody.slice(0, 200)}` : ''}`,
      );
      return { sent: false, configured: true };
    } catch (err) {
      console.error('Resend delivery error:', (err as Error).message);
      return { sent: false, configured: true };
    }
  }

  if (smtpUser && smtpPass) {
    const host = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
    const port = Number(process.env.SMTP_PORT) || 587;
    const fromAddress = (process.env.SMTP_FROM || '').trim() || smtpUser;

    try {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: fromAddress,
        to: toEmail,
        replyTo,
        subject: data.subject,
        text: data.textBody,
        html: data.htmlBody,
      });
      return { sent: true, configured: true };
    } catch (err) {
      console.error('SMTP delivery error:', (err as Error).message);
      return { sent: false, configured: true };
    }
  }

  return { sent: false, configured: false };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  const ALLOWED_ORIGINS = new Set([
    'https://edouardscorteanu.github.io',
    'http://localhost:3000',
  ]);
  app.use('/api', (req, res, next) => {
    const origin = req.headers.origin;
    if (origin && ALLOWED_ORIGINS.has(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    }
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    const emailConfigured = Boolean(
      (process.env.RESEND_API_KEY || '').trim() ||
        ((process.env.SMTP_USER || '').trim() && (process.env.SMTP_PASS || '').trim()),
    );
    res.json({
      ok: true,
      channels: {
        email: emailConfigured,
      },
    });
  });

  app.post('/api/requests', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({ ok: false, error: 'rate_limited' });
      return;
    }

    const parsed = parseAndValidateRequest(req.body ?? {});
    if (!parsed.ok) {
      res.status(400).json({ ok: false, errors: parsed.errors });
      return;
    }

    const requestData = parsed.data;

    try {
      await persistRequest(requestData);
    } catch (err) {
      console.error('Failed to persist request:', (err as Error).message);
    }

    const emailResult = await sendOwnerEmail(requestData);

    res.json({
      ok: true,
      id: requestData.id,
      shareableReferralCode: requestData.shareableReferralCode,
      emailSent: emailResult.sent,
      emailConfigured: emailResult.configured,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Snow Be Gone server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
