// Hosted mode: the app on a public platform (Render sets RENDER=true; elsewhere TRAINER_HOSTED=1). The server listens on
// 0.0.0.0 behind the platform's HTTPS proxy, and EVERY request needs the password of TRAINER_PASSWORD — nobody is "this
// machine" here, whatever the peer address. No (or a short) password = nothing is served but a page saying so.
// The session cookie is an HMAC of its expiry keyed by the password: it survives restarts of an instance without a disk,
// and changing the password signs every browser out. Visitors get the practice scope only (no AI, sync, settings).
import crypto from 'node:crypto';
import type http from 'node:http';

export const HOSTED = process.env.RENDER === 'true' || process.env.TRAINER_HOSTED === '1';
export const MIN_PASSWORD = 12;
const COOKIE = 'trainer_session';
const SESSION_S = 30 * 86_400;
const MAX_FAILURES = 10; // wrong passwords per window, all clients together (a proxy header could be forged)
const WINDOW_MS = 5 * 60_000;
const MAX_BODY = 4096;

const password = (): string => process.env.TRAINER_PASSWORD ?? '';
const configuredOk = (): boolean => password().length >= MIN_PASSWORD;
const digest = (s: string): Buffer => crypto.createHash('sha256').update(s).digest();
const same = (a: string, b: string): boolean => crypto.timingSafeEqual(digest(a), digest(b));

function sign(expires: number, secret: string): string {
  return crypto.createHmac('sha256', secret).update(`trainer-session:${expires}`).digest('base64url');
}

/** Cookie value valid until `expires` (epoch seconds). */
export function sessionToken(expires: number, secret: string): string {
  return `${expires}.${sign(expires, secret)}`;
}

export function validSession(token: string | undefined, secret: string, now = Date.now()): boolean {
  const m = /^(\d{1,12})\.([\w-]+)$/.exec(token ?? '');
  if (!m || Number(m[1]) * 1000 <= now) return false;
  return same(m[2], sign(Number(m[1]), secret));
}

function cookieOf(req: http.IncomingMessage): string | undefined {
  for (const part of String(req.headers.cookie ?? '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === COOKIE) return part.slice(i + 1).trim();
  }
  return undefined;
}

export function hostedAuthorized(req: http.IncomingMessage): boolean {
  return configuredOk() && validSession(cookieOf(req), password());
}

function page(res: http.ServerResponse, status: number, body: string): void {
  res.writeHead(status, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
    'Referrer-Policy': 'same-origin',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
  });
  res.end(
    '<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>SAP-C03 Trainer</title>' +
      '<style>body{font:16px system-ui,sans-serif;background:#1a1a19;color:#eee;display:grid;place-items:center;min-height:100vh;margin:0}main{max-width:22rem;padding:1.5rem}input,button{font:inherit;width:100%;box-sizing:border-box;padding:.7rem;margin-top:.7rem;border-radius:.5rem;border:1px solid #666}button{background:#c96f2b;color:#fff;border:0}.err{color:#ff9b8a}</style>' +
      `</head><body><main>${body}</main></body></html>`,
  );
}

function loginPage(res: http.ServerResponse, status: number, error = ''): void {
  page(
    res,
    status,
    '<h1>🔐 SAP-C03 Trainer</h1>' +
      (error ? `<p class="err">${error}</p>` : '') +
      '<form method="post" action="/login"><input type="password" name="password" autocomplete="current-password" aria-label="Mật khẩu" placeholder="Mật khẩu" autofocus required><button type="submit">Vào học</button></form>',
  );
}

let failures: number[] = [];

async function readForm(req: http.IncomingMessage): Promise<URLSearchParams | undefined> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const c of req) {
    size += (c as Buffer).length;
    if (size > MAX_BODY) return undefined;
    chunks.push(c as Buffer);
  }
  return new URLSearchParams(Buffer.concat(chunks).toString('utf8'));
}

async function login(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
  const form = await readForm(req);
  if (!form) return loginPage(res, 413, 'Yêu cầu quá lớn.');
  const now = Date.now();
  failures = failures.filter((t) => now - t < WINDOW_MS);
  if (failures.length >= MAX_FAILURES) return loginPage(res, 429, 'Sai mật khẩu quá nhiều lần — thử lại sau 5 phút.');
  if (!same(form.get('password') ?? '', password())) {
    failures.push(now);
    return loginPage(res, 401, 'Sai mật khẩu.');
  }
  const secure = String(req.headers['x-forwarded-proto'] ?? '').split(',')[0].trim() === 'https' ? '; Secure' : '';
  const token = sessionToken(Math.floor(now / 1000) + SESSION_S, password());
  res.writeHead(303, { Location: '/', 'Cache-Control': 'no-store', 'Set-Cookie': `${COOKIE}=${token}; Path=/; Max-Age=${SESSION_S}; HttpOnly; SameSite=Lax${secure}` });
  res.end();
}

/** Runs before every request in hosted mode; false = already answered. */
export async function gateHosted(req: http.IncomingMessage, res: http.ServerResponse, url: URL): Promise<boolean> {
  if (url.pathname === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'text/plain', 'Cache-Control': 'no-store' });
    res.end('ok');
    return false;
  }
  const api = url.pathname.startsWith('/api/');
  const refuse = (status: number, error: string) => {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ error }));
  };
  if (!configuredOk()) {
    const why = `Chưa đặt mật khẩu: thêm biến môi trường TRAINER_PASSWORD (từ ${MIN_PASSWORD} ký tự) rồi deploy lại.`;
    if (api) refuse(503, why);
    else page(res, 503, `<h1>🔐 App đang khoá</h1><p>${why}</p>`);
    return false;
  }
  if (url.pathname === '/login' && req.method === 'POST') {
    await login(req, res);
    return false;
  }
  if (hostedAuthorized(req)) return true;
  if (api) refuse(401, 'Phiên đăng nhập đã hết — tải lại trang và nhập mật khẩu.');
  else loginPage(res, 401);
  return false;
}
