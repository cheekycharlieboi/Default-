// Server for the 7×7 board game: shared leaderboard and multiplayer tables.
// Runs as a Netlify Function at /api/*, storing everything in Netlify Blobs.
//
// Storage keys (store "board7x7"):
//   lb/standard, lb/advanced, lb/mega { runs: [...] }  best 100 scores of each game, each with its finished board
//   open/<table>                 index of tables waiting for players
//   t/<table>/meta               table settings and status (written by the host only)
//   t/<table>/p/<player>         one player's record (written by that player only)
//   t/<table>/rm/<player>        a player removed for running out of time
import { getStore } from '@netlify/blobs';

export const config = { path: '/api/*' };

const STALE = 30000;                       // ms without a heartbeat before a lobby player or table counts as gone
const CODE = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const MODES = ['standard', 'advanced', 'mega'];

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
});
const fail = (error, status = 400) => json({ error }, status);
const cleanName = v => String(v ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 16);
const okId = v => typeof v === 'string' && /^[A-Za-z0-9_-]{8,40}$/.test(v);
const okTable = v => typeof v === 'string' && /^[A-Z2-9]{4}$/.test(v);
const int = (v, lo, hi, d) => Number.isFinite(+v) ? Math.min(hi, Math.max(lo, Math.round(+v))) : d;
// a board layout: up to 81 pieces (mega board) as [square, piece type, rotation, mirrored, round placed]
const cleanBoard = v => Array.isArray(v) && v.length <= 81
  ? v.filter(e => Array.isArray(e) && /^[A-I][1-9]$/.test(e[0]) && /^[a-z0-9-]{2,20}$/.test(e[1]))
    .map(([c, t, r, m, n]) => [c, t, int(r, 0, 3, 0), !!m, int(n, 0, 8, 0)])
  : null;

export default async (req) => handle(req, getStore({ name: 'board7x7', consistency: 'strong' }));

export async function handle(req, store) {
  const url = new URL(req.url);
  const parts = url.pathname.replace(/^\/api\/?/, '').split('/').filter(Boolean);
  const post = req.method === 'POST';
  const body = post ? await req.json().catch(() => ({})) : {};
  const now = Date.now();
  const getJ = k => store.get(k, { type: 'json' });
  try {
    const [a, b, c] = parts;
    if (a === 'ping') return json({ ok: true, now });

    /* ---------- leaderboard ---------- */
    if (a === 'lb' && !post && b) {                     // one finished board from the leaderboard: /api/lb/<mode>/<at>?n=<nick>
      const d = MODES.includes(b) ? await getJ('lb/' + b) : null, at = +c, nick = url.searchParams.get('n');
      const run = (d && d.runs || []).find(r => r.at === at && r.nick === nick);
      return run && run.board ? json({ board: run.board, now }) : fail('That board was not kept.', 404);
    }
    if (a === 'lb' && !post) {                          // the top 20 of each game; boards are fetched one at a time
      const runs = (await Promise.all(MODES.map(m => getJ('lb/' + m)))).flatMap(d => (d && d.runs || []).slice(0, 20))
        .map(({ board, ...r }) => ({ ...r, b: board ? 1 : 0 }));
      return json({ runs, now });
    }
    if (a === 'lb' && post) {
      const mode = MODES.includes(body.mode) ? body.mode : null;
      const nick = cleanName(body.nick);
      const score = Number.isInteger(body.score) && body.score >= -300 && body.score <= 600 ? body.score : null;
      if (!mode || !nick || score === null) return fail('bad score');
      const date = /^\d{4}-\d{2}-\d{2}$/.test(body.date) ? body.date : new Date(now).toISOString().slice(0, 10);
      const at = Number.isFinite(body.at) && Math.abs(body.at - now) < 864e5 ? body.at : now;
      const run = { nick, score, date, mode, at }, board = cleanBoard(body.board);
      if (board) run.board = board;
      for (let tries = 0; tries < 8; tries++) {           // compare-and-swap, so two scores at once both land
        const cur = await store.getWithMetadata('lb/' + mode, { type: 'json' });
        const runs = [...(cur && cur.data && cur.data.runs || []), run]
          .sort((x, y) => y.score - x.score || x.at - y.at).slice(0, 100);
        const res = cur ? await store.setJSON('lb/' + mode, { runs }, { onlyIfMatch: cur.etag })
          : await store.setJSON('lb/' + mode, { runs }, { onlyIfNew: true });
        if (res.modified !== false) {
          const i = runs.findIndex(r => r === run);
          return json({ rank: i >= 0 && i < 20 ? i + 1 : 0, now });
        }
      }
      return fail('busy, try again', 503);
    }

    /* ---------- tables waiting for players ---------- */
    if (a === 'tables' && !post) {
      const { blobs } = await store.list({ prefix: 'open/' });
      const tables = [];
      await Promise.all(blobs.map(async ({ key }) => {
        const id = key.slice(5), meta = await getJ(`t/${id}/meta`);
        if (!meta || meta.status !== 'open' || now - meta.seen > STALE) { await store.delete(key); return; }
        const players = await lobby(store, id, now);
        tables.push({ ...pub(meta), count: players.length, names: players.map(p => p.name) });
      }));
      tables.sort((x, y) => y.created - x.created);
      return json({ tables, now });
    }
    if (a === 'tables' && post) {                         // host opens a table
      const name = cleanName(body.name);
      if (!okId(body.pid) || !name) return fail('bad player');
      await tidy(store, now);
      let id;
      for (let tries = 0; tries < 10 && !id; tries++) {
        const code = Array.from({ length: 4 }, () => CODE[Math.floor(Math.random() * CODE.length)]).join('');
        const meta = { id: code, host: body.pid, hostName: name, mode: MODES.includes(body.mode) ? body.mode : 'standard',
          live: !!body.live, timer: +body.timer === 0 ? 0 : int(body.timer, 10, 600, 90), max: int(body.max, 2, 8, 4),
          created: now, seen: now, status: 'open', seed: Math.random().toString(36).slice(2, 12) };
        const res = await store.setJSON(`t/${code}/meta`, meta, { onlyIfNew: true });
        if (res.modified !== false) id = code;
      }
      if (!id) return fail('busy, try again', 503);
      await store.setJSON(`open/${id}`, { at: now });
      await store.setJSON(`t/${id}/p/${body.pid}`, player(body.pid, name, now));
      return json({ table: await getJ(`t/${id}/meta`), now });
    }

    /* ---------- one table ---------- */
    if (a === 't' && okTable(b)) {
      const base = `t/${b}/`;
      const meta = await getJ(base + 'meta');
      if (!meta) return fail('no such table', 404);
      const isHost = body.pid === meta.host;
      const mine = okId(body.pid) ? await getJ(base + 'p/' + body.pid) : null;

      if (!post) return json({ ...(await everything(store, b)), now });

      if (c === 'join') {
        const name = cleanName(body.name);
        if (!okId(body.pid) || !name) return fail('bad player');
        if (mine && !mine.left) { mine.seen = now; mine.name = name; await store.setJSON(base + 'p/' + body.pid, mine); return json({ ok: true, now }); }
        if (meta.status !== 'open' || now - meta.seen > STALE) return fail('This table is no longer open.', 409);
        if ((await lobby(store, b, now)).length >= meta.max) return fail('This table is full.', 409);
        await store.setJSON(base + 'p/' + body.pid, player(body.pid, name, now));
        return json({ ok: true, now });
      }
      if (!mine) return fail('not at this table', 403);

      if (c === 'me') {                                   // a player's own update: heartbeat, ready, votes, score
        mine.seen = now;
        const round = int(body.ready, 1, 8, 0);
        if (round && meta.status === 'playing' && !mine.readyAt[round]) mine.readyAt[round] = now;
        if (body.votes && typeof body.votes === 'object')
          for (const [k, v] of Object.entries(body.votes)) if (okId(k)) mine.votes[k] = int(v, 1, 7, 1);
        if (Number.isInteger(body.score)) mine.score = int(body.score, -300, 600, 0);
        if (Number.isInteger(body.final)) mine.final = int(body.final, -300, 600, 0);
        if (body.parts && typeof body.parts === 'object' && !Array.isArray(body.parts))   // the final score, category by category
          mine.parts = Object.fromEntries(['depots', 'pipe', 'tray', 'centre', 'plant', 'open', 'four'].map(k => [k, int(body.parts[k], k === 'four' ? -300 : 0, 300, 0)]));
        const board = cleanBoard(body.board);                          // the layout so far, so the others can look at it
        if (board) mine.board = board;
        const un = int(body.unready, 1, 7, 0);
        if (un && mine.readyAt[un] && mine.final == null) {             // changed their mind: only while someone is still playing the round
          const { players, removed } = await everything(store, b), byId = Object.fromEntries(players.map(p => [p.id, p]));
          const stillPlaying = (meta.roster || []).some(id => {
            const p = byId[id]; if (!p || id === body.pid) return false;
            const gone = removed[id] || p.left; if (gone && gone.round <= un) return false;
            return !p.readyAt[un];
          });
          if (!stillPlaying) return fail('Everyone is ready: the next round is starting.', 409);
          delete mine.readyAt[un];
        }
        await store.setJSON(base + 'p/' + body.pid, mine);
        if (isHost && meta.status === 'open') { meta.seen = now; await store.setJSON(base + 'meta', meta); }
        return json({ ok: true, now });
      }
      if (c === 'leave') {
        mine.left = { at: now, round: body.round | 0 };
        await store.setJSON(base + 'p/' + body.pid, mine);
        if (isHost && meta.status === 'open') { meta.status = 'closed'; await store.setJSON(base + 'meta', meta); await store.delete('open/' + b); }
        return json({ ok: true, now });
      }
      if (c === 'remove') {                               // everyone with time left agreed to skip this player
        const target = body.target;
        if (!okId(target) || meta.status !== 'playing' || !(meta.roster || []).includes(target)) return fail('bad target');
        await store.setJSON(base + 'rm/' + target, { at: now, round: int(body.round, 1, 8, 1), by: body.pid }, { onlyIfNew: true });
        return json({ ok: true, now });
      }
      if (!isHost) return fail('only the host can do that', 403);
      if (c === 'settings' && meta.status === 'open') {
        meta.max = int(body.max, 2, 8, meta.max); meta.seen = now;
        await store.setJSON(base + 'meta', meta);
        return json({ ok: true, now });
      }
      if (c === 'start' && meta.status === 'open') {
        const players = await lobby(store, b, now);
        if (players.filter(p => p.id !== meta.host).length < 1) return fail('Wait for at least one other player to join before starting.', 409);
        meta.status = 'playing'; meta.startedAt = now; meta.seen = now;
        meta.roster = players.slice(0, meta.max).map(p => p.id);
        if (!meta.roster.includes(meta.host)) meta.roster.unshift(meta.host);
        await store.setJSON(base + 'meta', meta);
        await store.delete('open/' + b);
        return json({ ok: true, now });
      }
      if (c === 'close') {
        meta.status = 'closed'; await store.setJSON(base + 'meta', meta); await store.delete('open/' + b);
        return json({ ok: true, now });
      }
      return fail('not allowed now', 409);
    }
    return fail('not found', 404);
  } catch (e) {
    console.error(e);
    return fail('server error', 500);
  }
}

function player(id, name, now) {
  return { id, name, joined: now, seen: now, readyAt: {}, votes: {}, score: null, final: null, left: null };
}
const pub = m => ({ id: m.id, hostName: m.hostName, mode: m.mode, live: m.live, timer: m.timer, max: m.max, created: m.created });

async function records(store, id, dir) {
  const { blobs } = await store.list({ prefix: `t/${id}/${dir}/` });
  return (await Promise.all(blobs.map(({ key }) => store.get(key, { type: 'json' }).then(v => v && [key.split('/').pop(), v]))))
    .filter(Boolean);
}
// players still waiting at an open table, in order of joining
async function lobby(store, id, now) {
  return (await records(store, id, 'p')).map(([, p]) => p)
    .filter(p => !p.left && now - p.seen < STALE).sort((x, y) => x.joined - y.joined);
}
async function everything(store, id) {
  const [meta, players, removed] = await Promise.all([
    store.get(`t/${id}/meta`, { type: 'json' }), records(store, id, 'p'), records(store, id, 'rm')]);
  return { meta, players: players.map(([, p]) => p).sort((x, y) => x.joined - y.joined), removed: Object.fromEntries(removed) };
}
// delete a few tables more than two days old, so storage doesn't grow for ever
async function tidy(store, now) {
  const { directories } = await store.list({ prefix: 't/', directories: true });
  let done = 0;
  for (const dir of directories) {
    if (done >= 5) break;
    const meta = await store.get(`${dir}/meta`.replace('//', '/'), { type: 'json' });
    if (meta && now - meta.created < 2 * 864e5) continue;
    const { blobs } = await store.list({ prefix: dir.endsWith('/') ? dir : dir + '/' });
    await Promise.all(blobs.map(({ key }) => store.delete(key)));
    done++;
  }
}
