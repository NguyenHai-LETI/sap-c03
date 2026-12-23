// Hosted mode (Render): the real server behind TRAINER_PASSWORD — closed without a password, login → cookie, practice scope.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { freePort, makeSandbox } from '../helpers/server.ts';
import { TRAINER_ROOT } from '../helpers/paths.ts';
import { sessionToken, validSession } from '../../server/lib/hosted.ts';

const PW = 'correct horse battery';

async function hosted(env: Record<string, string>, fn: (base: string) => Promise<void>) {
  const box = makeSandbox();
  const port = await freePort();
  const childEnv: NodeJS.ProcessEnv = { ...process.env, TRAINER_HOME: box.home, PORT: String(port), RENDER: 'true', TRAINER_UI: 'dist', ...env };
  for (const k of ['OPEN', 'NODE_TEST_CONTEXT', 'NODE_OPTIONS', ...('TRAINER_PASSWORD' in env ? [] : ['TRAINER_PASSWORD'])]) delete childEnv[k];
  const proc = spawn(process.execPath, ['server/index.ts'], { cwd: TRAINER_ROOT, env: childEnv, stdio: 'ignore' });
  const base = `http://127.0.0.1:${port}`;
  try {
    for (let i = 0; ; i++) {
      if (await fetch(`${base}/healthz`).then((r) => r.ok, () => false)) break;
      if (i > 120) throw new Error('hosted server did not start');
      await new Promise((r) => setTimeout(r, 250));
    }
    await fn(base);
  } finally {
    const gone = new Promise((r) => proc.once('exit', r));
    proc.kill('SIGKILL');
    await gone;
    box.cleanup();
  }
}

const login = (base: string, password: string) =>
  fetch(`${base}/login`, { method: 'POST', redirect: 'manual', headers: { 'X-Forwarded-Proto': 'https' }, body: new URLSearchParams({ password }) });

test('session tokens: expiry, tampering, another password', () => {
  const exp = Math.floor(Date.now() / 1000) + 60;
  const t = sessionToken(exp, PW);
  assert.ok(validSession(t, PW));
  assert.ok(!validSession(t, PW + 'x'));
  assert.ok(!validSession(t.replace(String(exp), String(exp + 1)), PW));
  assert.ok(!validSession(t, PW, (exp + 1) * 1000));
  assert.ok(!validSession(undefined, PW));
});

test('no or a short password: nothing is served', { timeout: 120_000 }, async () => {
  for (const env of [{}, { TRAINER_PASSWORD: 'short' }] as Record<string, string>[]) {
    await hosted(env, async (base) => {
      assert.equal((await fetch(base)).status, 503);
      assert.equal((await fetch(`${base}/api/bank`)).status, 503);
      assert.equal((await login(base, env.TRAINER_PASSWORD ?? '')).status, 503);
    });
  }
});

test('password → cookie → practice only', { timeout: 120_000 }, async () => {
  await hosted({ TRAINER_PASSWORD: PW }, async (base) => {
    assert.equal((await fetch(base)).status, 401);
    // loopback and a forged Host / forwarded address are not trusted
    assert.equal((await fetch(`${base}/api/bank`, { headers: { 'X-Forwarded-For': '127.0.0.1' } })).status, 401);
    assert.equal((await login(base, 'wrong password!')).status, 401);
    const ok = await login(base, PW);
    assert.equal(ok.status, 303);
    const set = ok.headers.get('set-cookie') ?? '';
    assert.match(set, /HttpOnly; SameSite=Lax; Secure/);
    const Cookie = set.split(';')[0];
    const home = await fetch(base, { headers: { Cookie } });
    assert.equal(home.status, 200);
    const html = await home.text();
    const asset = /\/assets\/[^"]+\.js/.exec(html)?.[0];
    assert.ok(asset);
    assert.equal((await fetch(base + asset, { headers: { Cookie } })).status, 200);
    const meta = (await (await fetch(`${base}/api/meta`, { headers: { Cookie } })).json()) as { access: { scope: string; local: boolean } };
    assert.equal(meta.access.scope, 'practice');
    assert.equal(meta.access.local, false);
    const post = (p: string, body: unknown) =>
      fetch(base + p, { method: 'POST', headers: { Cookie, 'X-Trainer': '1', 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    for (const p of ['/api/sync', '/api/coach/run', '/api/lan', '/api/restart']) assert.equal((await post(p, {})).status, 403, p);
    for (let i = 0; i < 12; i++) await login(base, `wrong ${i}`);
    assert.equal((await login(base, PW)).status, 429);
    assert.equal((await fetch(base, { headers: { Cookie } })).status, 200); // signed-in browsers keep working
  });
});
