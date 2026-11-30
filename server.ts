import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express, {type Request, type Response} from 'express';
import {createServer as createViteServer} from 'vite';

const PORT = 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const MESSAGES_FILE = path.resolve(DATA_DIR, 'contact_messages.json');

interface ContactMessageRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
}

// Simple in-memory rate limit map: IP -> timestamps
const rateLimitMap = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const recent = (rateLimitMap.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS,
  );
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateLimitMap.set(ip, recent);
    return false;
  }
  recent.push(now);
  rateLimitMap.set(ip, recent);
  return true;
}

function isSafePathInside(baseDir: string, targetPath: string): boolean {
  const resolvedBase = path.resolve(baseDir);
  const resolvedTarget = path.resolve(targetPath);
  return resolvedTarget.startsWith(resolvedBase + path.sep);
}

async function appendContactMessage(record: ContactMessageRecord): Promise<void> {
  if (!isSafePathInside(DATA_DIR, MESSAGES_FILE)) {
    throw new Error('Invalid message storage path');
  }
  await fs.mkdir(DATA_DIR, {recursive: true});

  let existing: ContactMessageRecord[] = [];
  try {
    const raw = await fs.readFile(MESSAGES_FILE, 'utf-8');
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed as ContactMessageRecord[];
    }
  } catch {
    existing = [];
  }

  existing.push(record);
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({limit: '32kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ok: true});
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many messages sent recently. Please try again in a few minutes.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const subject = typeof body?.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2 || name.length > 80) {
      fieldErrors.name = 'Nama harus terdiri dari 2 hingga 80 karakter.';
    }
    if (!validateEmail(email) || email.length > 120) {
      fieldErrors.email = 'Masukkan alamat email yang valid.';
    }
    if (subject.length < 2 || subject.length > 120) {
      fieldErrors.subject = 'Subjek harus terdiri dari 2 hingga 120 karakter.';
    }
    if (message.length < 10 || message.length > 2000) {
      fieldErrors.message = 'Pesan harus terdiri dari 10 hingga 2000 karakter.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Beberapa kolom masih belum sesuai ketentuan.',
        fieldErrors,
      });
      return;
    }

    const record: ContactMessageRecord = {
      id: `MSG-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
      name,
      email,
      subject,
      message,
      receivedAt: new Date().toISOString(),
    };

    try {
      await appendContactMessage(record);
      res.status(201).json({
        ok: true,
        id: record.id,
        receivedAt: record.receivedAt,
      });
    } catch (err) {
      console.error('Failed to persist contact message:', err);
      res.status(500).json({
        ok: false,
        error: 'Gagal menyimpan pesan di server. Silakan gunakan tombol email langsung.',
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: {middlewareMode: true},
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

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Retro Digital Workspace server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
