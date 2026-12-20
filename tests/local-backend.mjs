// LOCAL TESTING ONLY. A small stand-in for Supabase (sign-in plus the REST calls this app makes),
// backed by a temporary PostgreSQL cluster with the real migration and real row level security.
// It is not Supabase: check the live project as well, using docs/launch-checklist.md.
//
//   node tests/local-backend.mjs            (then run the site with the values it prints)
import { execFileSync } from 'node:child_process';
import { createHmac, randomUUID } from 'node:crypto';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { join } from 'node:path';
import pg from 'pg';

const PORT = Number(process.env.PORT || 54321);
const SECRET = 'local-test-secret', PUBLISHABLE = 'local-test-publishable';
const USERS = [['staff@mento.test', 'Test Staff'], ['outsider@mento.test', null]];
const PASSWORD = 'local-test-only';

const dir = mkdtempSync('/tmp/mento-local.');
const sh = (cmd, args) => execFileSync(cmd, args, { stdio: ['ignore', 'ignore', 'inherit'] });
const stop = () => { try { sh('pg_ctl', ['-D', `${dir}/data`, '-m', 'immediate', 'stop']); } catch { /* already stopped */ } rmSync(dir, { recursive: true, force: true }); process.exit(); };
process.on('SIGINT', stop); process.on('SIGTERM', stop);
sh('initdb', ['-D', `${dir}/data`, '-U', 'postgres', '--auth=trust']);
sh('pg_ctl', ['-D', `${dir}/data`, '-o', `-c listen_addresses='' -k ${dir}`, '-w', '-l', `${dir}/log`, 'start']);
const pool = new pg.Pool({ host: dir, user: 'postgres' });
const root = new URL('..', import.meta.url).pathname;
await pool.query(readFileSync(join(root, 'tests/db/stub.sql'), 'utf8'));
for (const f of readdirSync(join(root, 'supabase/migrations')).sort()) await pool.query(readFileSync(join(root, 'supabase/migrations', f), 'utf8'));
for (const [email, name] of USERS) {
  const { rows } = await pool.query('insert into auth.users (email, password) values ($1, $2) returning id', [email, PASSWORD]);
  if (name) await pool.query('insert into public.admin_users (user_id, full_name) values ($1, $2)', [rows[0].id, name]);
}

const sign = (s) => createHmac('sha256', SECRET).update(s).digest('base64url');
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const refresh = new Map();
const userOf = (u) => ({ id: u.id, email: u.email, aud: 'authenticated', role: 'authenticated', app_metadata: {}, user_metadata: {}, created_at: new Date().toISOString() });
function session(u) {
  const exp = Math.floor(Date.now() / 1000) + 3600, body = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: u.id, role: 'authenticated', exp })}`, r = randomUUID();
  refresh.set(r, u);
  return { access_token: `${body}.${sign(body)}`, token_type: 'bearer', expires_in: 3600, expires_at: exp, refresh_token: r, user: userOf(u) };
}
function claims(token) {
  const [h, p, s] = (token || '').split('.');
  if (!s || s !== sign(`${h}.${p}`)) return null;
  const c = JSON.parse(Buffer.from(p, 'base64url'));
  return c.exp > Date.now() / 1000 ? c : null;
}
const id = (s) => { if (!/^[a-z_]+$/.test(s)) throw Object.assign(new Error('bad name'), { code: '42703' }); return `"${s}"`; };

async function rest(role, jwt, url, method, body, prefer) {
  const c = await pool.connect();
  try {
    await c.query('begin');
    const name = url.pathname.split('/').pop();
    const args = [];
    let sql;
    if (url.pathname.includes('/rpc/')) {
      const { rows } = await c.query(`select p.proargnames n, array(select format_type(t, null) from unnest(p.proargtypes) with ordinality x(t, o) order by o) t from pg_proc p where proname = $1 and pronamespace = 'public'::regnamespace`, [name]);
      const list = Object.entries(body).map(([k, v]) => { args.push(v && typeof v === 'object' ? JSON.stringify(v) : v); return `${id(k)} => $${args.length}::${rows[0].t[rows[0].n.indexOf(k)]}`; });
      sql = `select public.${id(name)}(${list}) as r`;
    } else {
      const where = [], cols = (url.searchParams.get('select') || '*').split(',').map((s) => (s.trim() === '*' ? '*' : id(s.trim()))).join(',');
      const val = (v) => { args.push(v); return `$${args.length}`; };
      const set = method === 'GET' ? [] : Object.entries(body).map(([k, v]) => [id(k), val(v)]);
      for (const [k, v] of url.searchParams) if (!['select', 'order', 'columns'].includes(k)) { if (!v.startsWith('eq.')) throw new Error(`unsupported filter ${v}`); where.push(`${id(k)}::text = ${val(v.slice(3))}`); }
      const w = where.length ? ` where ${where.join(' and ')}` : '', t = `public.${id(name)}`;
      const ret = prefer.includes('representation') ? ` returning ${cols}` : '';
      const order = url.searchParams.get('order')?.split('.');
      if (method === 'GET') sql = `select ${cols} from ${t}${w}${order ? ` order by ${id(order[0])} ${order[1] === 'desc' ? 'desc' : 'asc'}` : ''}`;
      else if (method === 'PATCH') sql = `update ${t} set ${set.map(([k, v]) => `${k} = ${v}`)}${w}${ret}`;
      else sql = `insert into ${t} (${set.map(([k]) => k)}) values (${set.map(([, v]) => v)})${ret}`;
    }
    await c.query(`set local role ${role}`);
    await c.query(`select set_config('request.jwt.claims', $1, true)`, [jwt ? JSON.stringify(jwt) : '']);
    const { rows } = await c.query(sql, args);
    await c.query('commit');
    return url.pathname.includes('/rpc/') ? rows[0].r : rows;
  } catch (e) {
    await c.query('rollback');
    throw e;
  } finally { c.release(); }
}

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const send = (code, data) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(data === undefined ? '' : JSON.stringify(data)); };
  let raw = '';
  for await (const chunk of req) raw += chunk;
  try {
    const body = raw ? JSON.parse(raw) : {};
    const token = (req.headers.authorization || '').replace(/^Bearer /, '');
    const jwt = claims(token);
    if (url.pathname === '/auth/v1/token') {
      let u;
      if (url.searchParams.get('grant_type') === 'password') u = (await pool.query('select * from auth.users where email = $1 and password = $2', [body.email, body.password])).rows[0];
      else { u = refresh.get(body.refresh_token); refresh.delete(body.refresh_token); }
      return u ? send(200, session(u)) : send(400, { code: 'invalid_credentials', msg: 'Invalid login credentials' });
    }
    if (url.pathname === '/auth/v1/user') {
      const u = jwt && (await pool.query('select * from auth.users where id = $1', [jwt.sub])).rows[0];
      return u ? send(200, userOf(u)) : send(401, { code: 'bad_jwt', msg: 'invalid token' });
    }
    if (url.pathname === '/auth/v1/logout') return send(204);
    if (url.pathname.startsWith('/rest/v1/')) {
      const role = jwt ? 'authenticated' : token === SECRET ? 'service_role' : 'anon';
      return send(req.method === 'POST' && !url.pathname.includes('/rpc/') ? 201 : 200, await rest(role, jwt, url, req.method, body, req.headers.prefer || ''));
    }
    send(404, { message: 'not found' });
  } catch (e) {
    console.error(req.method, url.pathname, e.code, e.message);
    send(e.code === '42501' ? 403 : 400, { code: e.code, message: e.message });
  }
}).listen(PORT, '127.0.0.1', () => console.log(`Ready. Run the site with:
SUPABASE_URL=http://localhost:${PORT} SUPABASE_PUBLISHABLE_KEY=${PUBLISHABLE} SUPABASE_SECRET_KEY=${SECRET}
Sign in at /admin with ${USERS[0][0]} and the PASSWORD value in this file.`));
