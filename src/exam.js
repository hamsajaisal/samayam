/* Samayam - exam duty planner (no UI in this file).
 *
 * An exam plan covers one group of teachers (normally one section):
 *   days:    [{ date, am, pm, note }]  am / pm = number of rooms that session
 *   members: [{ t, role: 'duty'|'wing'|'leader', sess: 'both'|'am'|'pm', off: 'auto'|'none'|date }]
 *   reserve / minReserve: reserve teachers wanted / never go below, per session
 *   offDays: off days for each teacher
 *   roster:  { key, days: { date: { off: [], am: { rooms: [slot], reserve: [] }, pm } }, absent: [] }
 *   slot:    { t, orig, via }  orig = the absent teacher who had this room
 *
 * Order of importance: every room has a teacher; then everyone's off day; then
 * the wanted number of reserves (it may go down to minReserve). Inside that,
 * duties are equal, both-sessions-in-a-day are few, morning / afternoon and
 * reserve turns are shared, and a teacher gets a different room each time.
 * The exam wing (question papers, leader) has no room duty; it is used only
 * when the reserves are finished.
 */
(function (root) {
  'use strict';
  const SESS = ['am', 'pm'];

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rnd) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const isWing = (m) => m.role === 'wing' || m.role === 'leader';
  const canSit = (m, s) => !m.sess || m.sess === 'both' || m.sess === s;
  const num = (v) => Math.max(0, Math.floor(+v || 0));
  const sortedDays = (plan) => plan.days.slice().sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  const memberOf = (plan, t) => plan.members.find((m) => m.t === t);
  const sessionOf = (plan, date, s) => plan.roster && plan.roster.days[date] && plan.roster.days[date][s];

  // Everything the duty list depends on; when it changes the list is out of date.
  function planKey(plan) {
    return JSON.stringify([
      sortedDays(plan).map((d) => [d.date, num(d.am), num(d.pm)]),
      num(plan.reserve), num(plan.minReserve), num(plan.offDays),
      plan.members.map((m) => [m.t, m.role, m.sess, m.off]).sort((a, b) => (a[0] < b[0] ? -1 : 1))
    ]);
  }

  // Who is already engaged in the other exams: { 'date|am': Set(teacherIds) }
  function busyElsewhere(exams, planId) {
    const busy = {};
    for (const p of exams || []) {
      if (p.id === planId || !p.roster) continue;
      for (const date of Object.keys(p.roster.days)) {
        for (const s of SESS) {
          const x = p.roster.days[date][s];
          if (!x || !x.rooms.length) continue;
          const set = (busy[date + '|' + s] = busy[date + '|' + s] || new Set());
          x.rooms.forEach((r) => r.t && set.add(r.t));
          x.reserve.forEach((t) => set.add(t));
          p.members.filter(isWing).forEach((m) => set.add(m.t));
        }
      }
    }
    return busy;
  }
  const isBusy = (busy, date, s, t) => !!(busy && busy[date + '|' + s] && busy[date + '|' + s].has(t));

  function attempt(plan, busy, rnd) {
    const days = sortedDays(plan).filter((d) => num(d.am) || num(d.pm));
    const want = num(plan.reserve), min = Math.min(want, num(plan.minReserve));
    const team = plan.members.filter((m) => !isWing(m));
    const off = {}; // date -> Set
    days.forEach((d) => (off[d.date] = new Set()));
    const serves = (m, d, s) => num(d[s]) > 0 && canSit(m, s) && !isBusy(busy, d.date, s, m.t);
    const avail = {};
    for (const d of days) for (const s of SESS) avail[d.date + s] = team.filter((m) => serves(m, d, s)).length;
    const giveOff = (m, d) => {
      off[d.date].add(m.t);
      for (const s of SESS) if (serves(m, d, s)) avail[d.date + s]--;
    };

    // ---- off days: fixed dates first, then the day with most teachers to spare
    const left = {};
    for (const m of team) {
      left[m.t] = m.off === 'none' ? 0 : num(plan.offDays);
      const d = days.find((x) => x.date === m.off);
      if (d) { giveOff(m, d); left[m.t]--; }
    }
    let noOff = 0;
    for (let round = 0; round < num(plan.offDays); round++) {
      for (const m of shuffle(team, rnd)) {
        if (left[m.t] <= 0) continue;
        let best = null, bestSc = -Infinity;
        for (const d of days) {
          if (off[d.date].has(m.t)) continue;
          const ss = SESS.filter((s) => serves(m, d, s));
          if (!ss.length) continue;
          const spare = Math.min(...ss.map((s) => avail[d.date + s] - 1 - num(d[s])));
          if (spare < min) continue;
          const sc = spare - want + rnd() * 0.5;
          if (sc > bestSc) { bestSc = sc; best = d; }
        }
        if (best) { giveOff(m, best); left[m.t]--; } else noOff++;
      }
    }

    // ---- who sits when: first a fair guess, then many small exchanges
    const sess = [];
    for (const d of days) for (const s of SESS) if (num(d[s])) sess.push({ d, s, n: num(d[s]), st: {} });
    const duty = {};
    team.forEach((m) => (duty[m.t] = 0));
    for (const x of sess) {
      const here = shuffle(team.filter((m) => serves(m, x.d, x.s) && !off[x.d.date].has(m.t)).map((m) => m.t), rnd)
        .sort((a, b) => duty[a] - duty[b]);
      here.forEach((t, i) => { x.st[t] = i < x.n ? 'D' : i < x.n + want ? 'R' : 'F'; if (x.st[t] === 'D') duty[t]++; });
      x.ids = here;
    }
    const role = {};
    team.forEach((m) => (role[m.t] = m.sess || 'both'));
    function cost(t) {
      let n = 0, am = 0, pm = 0, r = 0, dbl = 0, seq = 0, prev = null, prevX = null;
      for (const x of sess) {
        const v = x.st[t];
        if (!v) continue;
        if (v === 'D') { n++; if (x.s === 'am') am++; else pm++; if (prev === 'D' && prevX.d === x.d) dbl++; }
        if (v === 'R') { r++; if (prev === 'R') seq++; }
        prev = v; prevX = x;
      }
      return n * n * 100 + dbl * 8 + (role[t] === 'both' ? (am - pm) * (am - pm) * 3 : 0) + r * r * 4 + seq * 3;
    }
    const c = {};
    team.forEach((m) => (c[m.t] = cost(m.t)));
    const steps = sess.length ? Math.min(40000, 400 * team.length + 300 * sess.length) : 0;
    for (let i = 0; i < steps; i++) {
      const x = sess[(rnd() * sess.length) | 0];
      if (x.ids.length < 2) continue;
      const a = x.ids[(rnd() * x.ids.length) | 0], b = x.ids[(rnd() * x.ids.length) | 0];
      if (x.st[a] === x.st[b]) continue;
      [x.st[a], x.st[b]] = [x.st[b], x.st[a]];
      const ca = cost(a), cb = cost(b);
      if (ca + cb <= c[a] + c[b]) { c[a] = ca; c[b] = cb; } else [x.st[a], x.st[b]] = [x.st[b], x.st[a]];
    }

    // ---- which room: avoid giving a teacher the same room again
    const been = {};
    const key = (t, r) => t + '|' + r;
    for (const x of sess) {
      const ts = shuffle(x.ids.filter((t) => x.st[t] === 'D'), rnd);
      x.rooms = [];
      for (let r = 0; r < x.n; r++) x.rooms.push(ts[r] || null);
      const w = (t, r) => (t ? (been[key(t, r)] || 0) : 0);
      for (let k = 0; k < x.n * 60; k++) {
        const i = (rnd() * x.n) | 0, j = (rnd() * x.n) | 0;
        const A = x.rooms[i], B = x.rooms[j];
        if (w(A, j) + w(B, i) < w(A, i) + w(B, j)) { x.rooms[i] = B; x.rooms[j] = A; }
      }
      x.rooms.forEach((t, r) => t && (been[key(t, r)] = (been[key(t, r)] || 0) + 1));
    }

    const out = { key: planKey(plan), days: {}, absent: [] };
    for (const d of days) out.days[d.date] = { off: [...off[d.date]], am: { rooms: [], reserve: [] }, pm: { rooms: [], reserve: [] } };
    for (const x of sess) {
      out.days[x.d.date][x.s] = { rooms: x.rooms.map((t) => ({ t })), reserve: x.ids.filter((t) => x.st[t] === 'R') };
    }
    return { roster: out, noOff, cost: team.reduce((a, m) => a + c[m.t], 0) };
  }

  // Makes plan.roster. opts: { busy, seed }
  function makeRoster(plan, opts) {
    const o = opts || {};
    let best = null;
    for (let i = 0; i < 6; i++) {
      const r = attempt(plan, o.busy, rng((o.seed || 1) + i * 7919));
      if (!best || r.noOff < best.noOff || (r.noOff === best.noOff && r.cost < best.cost)) best = r;
    }
    plan.roster = best.roster;
    for (const date of Object.keys(plan.roster.days)) for (const s of SESS) fillGaps(plan, date, s, o.busy);
    return plan.roster;
  }

  // Numbers for every member: duties, morning, afternoon, reserve, off dates
  function stats(plan) {
    const out = {};
    plan.members.forEach((m) => (out[m.t] = { duty: 0, am: 0, pm: 0, reserve: 0, off: [] }));
    if (!plan.roster) return out;
    for (const date of Object.keys(plan.roster.days).sort()) {
      const d = plan.roster.days[date];
      d.off.forEach((t) => out[t] && out[t].off.push(date));
      for (const s of SESS) {
        d[s].rooms.forEach((r) => { if (r.t && out[r.t]) { out[r.t].duty++; out[r.t][s]++; } });
        d[s].reserve.forEach((t) => out[t] && out[t].reserve++);
      }
    }
    return out;
  }

  const isAbsent = (plan, date, s, t) => plan.roster.absent.some((a) => a.date === date && a.sess === s && a.t === t);

  // Teachers not sitting in a room that session, best choice first.
  // kind: reserve, free, wing, leader; with opts.all also: off, other (not their session)
  function candidates(plan, date, s, busy, all) {
    const x = sessionOf(plan, date, s);
    if (!x) return [];
    const sitting = new Set(x.rooms.map((r) => r.t).filter(Boolean));
    const st = stats(plan);
    const order = { reserve: 0, free: 1, wing: 2, leader: 3, other: 4, off: 5 };
    const out = [];
    for (const m of plan.members) {
      if (sitting.has(m.t) || isAbsent(plan, date, s, m.t) || isBusy(busy, date, s, m.t)) continue;
      const kind = m.role === 'leader' || m.role === 'wing' ? m.role
        : plan.roster.days[date].off.includes(m.t) ? 'off'
          : x.reserve.includes(m.t) ? 'reserve'
            : canSit(m, s) ? 'free' : 'other';
      if (!all && (kind === 'off' || kind === 'other')) continue;
      out.push({ t: m.t, kind, duty: st[m.t].duty });
    }
    return out.sort((a, b) => order[a.kind] - order[b.kind] || a.duty - b.duty);
  }

  function put(x, slot, cand) {
    slot.t = cand.t;
    slot.via = cand.kind;
    x.reserve = x.reserve.filter((t) => t !== cand.t);
  }
  // Rooms without a teacher: reserves, then free teachers, then the exam wing.
  function fillGaps(plan, date, s, busy) {
    const x = sessionOf(plan, date, s);
    if (!x) return;
    for (const slot of x.rooms) {
      if (slot.t) continue;
      const c = candidates(plan, date, s, busy)[0];
      if (c) put(x, slot, c); else delete slot.via;
    }
  }

  // Sudden leave. Returns { was, room, sub } - room is an index, sub may be null.
  function markAbsent(plan, date, s, t, busy) {
    const x = sessionOf(plan, date, s);
    const m = memberOf(plan, t);
    if (!x || !m || isAbsent(plan, date, s, t)) return null;
    const room = x.rooms.findIndex((r) => r.t === t);
    const was = room >= 0 ? (x.rooms[room].via || 'duty') : x.reserve.includes(t) ? 'reserve' : isWing(m) ? m.role : 'free';
    plan.roster.absent.push({ date, sess: s, t, was });
    x.reserve = x.reserve.filter((y) => y !== t);
    if (room < 0) return { was, room };
    const slot = x.rooms[room];
    if (!slot.orig) slot.orig = t;
    slot.t = null;
    fillGaps(plan, date, s, busy);
    return { was, room, sub: slot.t, via: slot.via };
  }
  // The teacher came after all: gets the room back; the replacement goes back too.
  function undoAbsent(plan, date, s, t, busy) {
    const x = sessionOf(plan, date, s);
    const rec = plan.roster.absent.find((a) => a.date === date && a.sess === s && a.t === t);
    if (!rec) return;
    plan.roster.absent = plan.roster.absent.filter((a) => a !== rec);
    if (!x) return;
    const slot = x.rooms.find((r) => r.orig === t);
    if (slot) {
      if (slot.t && slot.via === 'reserve') x.reserve.push(slot.t);
      slot.t = t;
      delete slot.orig;
      delete slot.via;
    } else if (rec.was === 'reserve' || rec.was === 'duty') x.reserve.push(t);
    fillGaps(plan, date, s, busy);
  }
  // Change made by hand. A teacher already in another room changes places.
  function setRoom(plan, date, s, i, t, busy) {
    const x = sessionOf(plan, date, s);
    const slot = x.rooms[i];
    const old = slot.t, oldVia = slot.via;
    if (old === (t || null)) return;
    const other = t && x.rooms.find((r) => r.t === t);
    if (other) {
      slot.t = t; slot.via = other.via;
      other.t = old; other.via = oldVia;
      return;
    }
    if (t) {
      const c = candidates(plan, date, s, busy, true).find((y) => y.t === t);
      if (!c) return;
      put(x, slot, c);
      if (c.kind === 'off') plan.roster.days[date].off = plan.roster.days[date].off.filter((y) => y !== t);
    } else { slot.t = null; delete slot.via; }
    const om = old && memberOf(plan, old);
    if (om && !isWing(om)) x.reserve.push(old);
  }
  // A teacher was deleted from the school.
  function forgetTeacher(exams, t) {
    for (const p of exams || []) {
      p.members = p.members.filter((m) => m.t !== t);
      if (!p.roster) continue;
      p.roster.absent = p.roster.absent.filter((a) => a.t !== t);
      for (const d of Object.values(p.roster.days)) {
        d.off = d.off.filter((y) => y !== t);
        for (const s of SESS) {
          d[s].reserve = d[s].reserve.filter((y) => y !== t);
          d[s].rooms.forEach((r) => { if (r.t === t) { r.t = null; delete r.via; } if (r.orig === t) delete r.orig; });
        }
      }
    }
  }

  // What the user should know about the list as it is now.
  function review(plan) {
    const out = { empty: [], lowReserve: [], noOff: [], byWing: [], duties: 0, min: 0, max: 0 };
    if (!plan.roster) return out;
    const st = stats(plan);
    for (const date of Object.keys(plan.roster.days).sort()) for (const s of SESS) {
      const x = plan.roster.days[date][s];
      if (!x.rooms.length) continue;
      out.duties += x.rooms.length;
      x.rooms.forEach((r, i) => {
        if (!r.t) out.empty.push({ date, sess: s, room: i });
        else if (r.via === 'wing' || r.via === 'leader') out.byWing.push({ date, sess: s, room: i, t: r.t });
      });
      if (x.reserve.length < num(plan.reserve)) out.lowReserve.push({ date, sess: s, n: x.reserve.length });
    }
    const team = plan.members.filter((m) => !isWing(m));
    if (num(plan.offDays)) out.noOff = team.filter((m) => m.off !== 'none' && st[m.t].off.length < num(plan.offDays)).map((m) => m.t);
    const n = team.map((m) => st[m.t].duty);
    if (n.length) { out.min = Math.min(...n); out.max = Math.max(...n); }
    return out;
  }

  // Before making the list: [{ level, key, ... }]
  function precheck(plan, busy) {
    const out = [];
    const days = plan.days.filter((d) => num(d.am) || num(d.pm));
    const team = plan.members.filter((m) => !isWing(m));
    if (!days.length) out.push({ level: 'error', key: 'noDays' });
    if (!team.length) out.push({ level: 'error', key: 'noTeachers' });
    if (out.length) return out;
    for (const d of sortedDays(plan)) for (const s of SESS) {
      const have = team.filter((m) => canSit(m, s) && m.off !== d.date && !isBusy(busy, d.date, s, m.t)).length;
      if (num(d[s]) > have) out.push({ level: 'warn', key: 'short', date: d.date, sess: s, need: num(d[s]), have });
    }
    return out;
  }

  const api = { SESS, isWing, planKey, busyElsewhere, makeRoster, stats, candidates, markAbsent, undoAbsent, setRoom, forgetTeacher, review, precheck, sortedDays };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SamayamExam = api;
})(typeof self !== 'undefined' ? self : this);
