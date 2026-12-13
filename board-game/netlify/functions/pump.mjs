// Server for Armstrong – Pump Manager The Game: online games.
// Runs as a Netlify Function at /pm-api/*, storing everything in Netlify Blobs (store "pumpmanager").
//
// The devices run the game rules; the server only keeps the shared state safe:
//   g/<code>/meta          the game's seats and settings
//   g/<code>/state         { v, state }  the shared game, written only with the version it replaces
//   g/<code>/sub/<seat>    { step, data }  one player's action for the current step (written by that player)
//   g/<code>/set/<seat>    pump, valve and top-up settings (written by that player at any time)
//   open                   the tables waiting for players, for the join list: { code: { host, np, n, at } }
import { getStore } from '@netlify/blobs';

export const config = { path: '/pm-api/*' };

const CODE = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const MAX_STATE = 400000;      // bytes

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
});
const fail = (error, status = 400) => json({ error }, status);
const cleanName = v => String(v ?? '').replace(/[\u0000-\u001f<>&"']/g, '').trim().slice(0, 14);
const okId = v => typeof v === 'string' && /^[A-Za-z0-9_-]{8,40}$/.test(v);
const okCode = v => typeof v === 'string' && /^[A-Z2-9]{4}$/.test(v);
const OPEN_FOR = 3 * 3600e3;   // a table not started after 3 hours drops off the list

// change the list of open tables safely (others may be changing it at the same moment)
async function editOpen(store, fn) {
  for (let tries = 0; tries < 8; tries++) {
    const cur = await store.getWithMetadata('open', { type: 'json' });
    const list = { ...(cur && cur.data || {}) };
    fn(list);
    const t = Date.now();
    for (const k of Object.keys(list)) if (t - list[k].at > OPEN_FOR) delete list[k];
    const res = cur ? await store.setJSON('open', list, { onlyIfMatch: cur.etag }) : await store.setJSON('open', list, { onlyIfNew: true });
    if (res.modified !== false) return;
  }
}

export default async (req) => handle(req, getStore({ name: 'pumpmanager', consistency: 'strong' }));

export async function handle(req, store) {
  const url = new URL(req.url);
  const parts = url.pathname.replace(/^\/pm-api\/?/, '').split('/').filter(Boolean);
  const post = req.method === 'POST';
  const body = post ? await req.json().catch(() => ({})) : {};
  const now = Date.now();
  const getJ = k => store.get(k, { type: 'json' });
  try {
    const [a, b] = parts;
    if (a === 'ping') return json({ ok: true, now });
    if (a === 'open' && !post) {
      const list = (await getJ('open')) || {};
      return json({ tables: Object.entries(list).filter(([, t]) => now - t.at < OPEN_FOR && t.n < t.np).map(([code, t]) => ({ code, ...t })), now });
    }

    // a new game: the host takes seat 0
    if (a === 'new' && post) {
      const name = cleanName(body.name);
      if (!okId(body.pid) || !name) return fail('bad player');
      const np = [2, 3, 4].includes(+body.np) ? +body.np : 2;
      for (let tries = 0; tries < 10; tries++) {
        const code = Array.from({ length: 4 }, () => CODE[Math.floor(Math.random() * CODE.length)]).join('');
        const meta = { code, np, created: now, seats: [{ pid: body.pid, name }] };
        const res = await store.setJSON(`g/${code}/meta`, meta, { onlyIfNew: true });
        if (res.modified !== false) {
          await editOpen(store, l => { l[code] = { host: name, np, n: 1, at: now }; });
          return json({ meta, seat: 0, now });
        }
      }
      return fail('busy, try again', 503);
    }

    if (!okCode(a)) return fail('no such game', 404);
    const base = `g/${a}/`;

    // everything a device needs; the state only if it has changed since version v
    if (!post) {
      const meta = await getJ(base + 'meta');
      if (!meta) return fail('no such game', 404);
      const st = await getJ(base + 'state');
      const since = +url.searchParams.get('v') || 0;
      const subs = {}, sets = {};
      await Promise.all(meta.seats.map(async (_, i) => {
        const [s, t] = await Promise.all([getJ(base + 'sub/' + i), getJ(base + 'set/' + i)]);
        if (s) subs[i] = s;
        if (t) sets[i] = t;
      }));
      return json({ meta, v: st ? st.v : 0, state: st && st.v !== since ? st.state : null, subs, sets, now });
    }

    const meta = await getJ(base + 'meta');
    if (!meta) return fail('no such game', 404);
    const seat = meta.seats.findIndex(s => s.pid === body.pid);

    if (b === 'join') {
      const name = cleanName(body.name);
      if (!okId(body.pid) || !name) return fail('bad player');
      for (let tries = 0; tries < 8; tries++) {
        const cur = await store.getWithMetadata(base + 'meta', { type: 'json' });
        const m = cur.data, i = m.seats.findIndex(s => s.pid === body.pid);
        if (i >= 0) return json({ meta: m, seat: i, now });             // back again
        if (m.closed) return fail('this table has closed', 404);
        if (m.seats.length >= m.np || m.started) return fail('this game is full', 409);
        m.seats.push({ pid: body.pid, name });
        const res = await store.setJSON(base + 'meta', m, { onlyIfMatch: cur.etag });
        if (res.modified !== false) {
          await editOpen(store, l => { if (l[a]) l[a].n = m.seats.length; });
          return json({ meta: m, seat: m.seats.length - 1, now });
        }
      }
      return fail('busy, try again', 503);
    }

    if (seat < 0) return fail('not in this game', 403);

    // leaving a table before the game starts: the host leaving closes it
    if (b === 'leave') {
      for (let tries = 0; tries < 8; tries++) {
        const cur = await store.getWithMetadata(base + 'meta', { type: 'json' });
        const m = cur.data, i = m.seats.findIndex(s => s.pid === body.pid);
        if (m.started || i < 0) return json({ ok: true, now });
        if (i === 0) m.closed = true; else m.seats.splice(i, 1);
        const res = await store.setJSON(base + 'meta', m, { onlyIfMatch: cur.etag });
        if (res.modified !== false) {
          await editOpen(store, l => { if (m.closed) delete l[a]; else if (l[a]) l[a].n = m.seats.length; });
          return json({ ok: true, now });
        }
      }
      return fail('busy, try again', 503);
    }

    // the shared state: only replaces the version the device started from
    if (b === 'state') {
      const text = JSON.stringify(body.state ?? null);
      if (!body.state || text.length > MAX_STATE) return fail('bad state');
      const v = +body.v || 0;
      const cur = await store.getWithMetadata(base + 'state', { type: 'json' });
      if ((cur ? cur.data.v : 0) !== v) return json({ error: 'someone else moved first', v: cur ? cur.data.v : 0 }, 409);
      const next = { v: v + 1, state: body.state, at: now };
      const res = cur ? await store.setJSON(base + 'state', next, { onlyIfMatch: cur.etag })
        : await store.setJSON(base + 'state', next, { onlyIfNew: true });
      if (res.modified === false) return json({ error: 'someone else moved first' }, 409);
      if (v === 0 && !meta.started) { meta.started = true; await store.setJSON(base + 'meta', meta); await editOpen(store, l => { delete l[a]; }); }
      return json({ v: v + 1, now });
    }
    if (b === 'sub') {
      if (!Number.isInteger(body.step) || JSON.stringify(body.data ?? null).length > 50000) return fail('bad action');
      await store.setJSON(base + 'sub/' + seat, { step: body.step, data: body.data ?? null, at: now });
      return json({ ok: true, now });
    }
    if (b === 'set') {
      if (JSON.stringify(body.data ?? null).length > 20000) return fail('bad settings');
      await store.setJSON(base + 'set/' + seat, { ...body.data, at: now });
      return json({ ok: true, now });
    }
    return fail('not found', 404);
  } catch (e) {
    return fail('server error: ' + (e && e.message || e), 500);
  }
}
