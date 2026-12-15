'use strict';
// Run with: npm test
const assert = require('assert');
const P = require('../src/presets.js');
const Solver = require('../src/solver.js');
const Sub = require('../src/substitution.js');

let failed = 0;
function test(name, fn) {
  try { fn(); console.log('ok   -', name); } catch (e) { failed++; console.log('FAIL -', name, '\n      ', e.message); }
}

function checkHard(data) {
  const { list } = Solver.findClashes(data);
  assert.strictEqual(list.length, 0, 'teacher clashes: ' + list.length);
  const D = data.school.workingDays.length, Pp = data.school.periodsPerDay;
  for (const l of data.lessons) {
    let n = 0;
    for (let d = 0; d < D; d++) {
      let day = 0;
      for (let p = 0; p < Pp; p++) if (data.timetable.cells[l.classId][d][p] === l.id) { n++; day++; }
      assert.ok(day <= l.maxPerDay, 'max per day broken');
    }
    assert.strictEqual(n, l.perWeek, 'lesson count wrong');
    // a combined lesson must sit in the same periods in every member class
    for (const c of l.classIds || []) {
      for (let d = 0; d < D; d++) for (let p = 0; p < Pp; p++) {
        assert.strictEqual(data.timetable.cells[c][d][p] === l.id, data.timetable.cells[l.classId][d][p] === l.id, 'combined lesson not aligned');
      }
    }
  }
}

test('demo has combined language groups and they line up', () => {
  const data = P.demoData();
  const combined = data.lessons.filter((l) => (l.classIds || []).length > 1);
  assert.strictEqual(combined.length, 6, 'one group per standard');
  assert.ok(combined.every((l) => l.teacherIds.length === 3));
  const r = Solver.generateTimetable(Solver.buildInput(data), { seed: 9, timeLimitMs: 15000 });
  assert.strictEqual(r.unplacedCount, 0);
  data.timetable.cells = r.cells;
  checkHard(data);
});

test('absent teacher in a combined group gives one substitution row', () => {
  const data = P.demoData();
  data.timetable.cells = Solver.generateTimetable(Solver.buildInput(data), { seed: 4 }).cells;
  const urdu = data.teachers.find((t) => t.short === 'AR');
  const { rows } = Sub.plan(data, '2026-11-24', [{ teacherId: urdu.id, session: 'full' }]);
  const per = new Set(rows.map((r) => r.lessonId + '|' + r.period));
  assert.strictEqual(per.size, rows.length, 'duplicate rows');
  assert.ok(rows.every((r) => r.classIds.length === 2));
});

test('presets fill the week exactly', () => {
  for (const k of Object.keys(P.PLANS)) {
    for (const slots of [30, 35, 36, 40, 42]) {
      const s = P.scalePlan(P.PLANS[k], slots).reduce((a, p) => a + p[2], 0);
      assert.strictEqual(s, slots, `${k} @ ${slots}`);
    }
  }
});

test('demo school generates a full clash-free timetable', () => {
  const data = P.demoData();
  const input = Solver.buildInput(data);
  const r = Solver.generateTimetable(input, { seed: 7, timeLimitMs: 15000 });
  console.log(`       ${data.classes.length} classes, ${data.teachers.length} teachers, ${r.attempts} attempts, ${r.ms} ms, unplaced ${r.unplacedCount}, penalty ${r.penalty}`);
  assert.strictEqual(r.unplacedCount, 0);
  data.timetable.cells = r.cells;
  checkHard(data);
});

test('higher secondary + LP school (6 days, 6 periods) generates', () => {
  const data = P.emptyData();
  data.school = Object.assign(P.defaultSchool(), { name: 'HSS', levels: ['LP', 'HSS'], workingDays: [1, 2, 3, 4, 5, 6], periodsPerDay: 6, lunchAfter: 3 });
  for (const std of ['1', '2', '3', '4']) {
    const c = { id: P.uid('c'), name: std + 'A', level: 'LP', std, stream: null };
    data.classes.push(c); P.applyPlanToClass(data, c);
  }
  for (const std of ['+1', '+2']) for (const st of ['science', 'commerce', 'humanities']) {
    const c = { id: P.uid('c'), name: P.className(std, 0, 'HSS', st), level: 'HSS', std, stream: st };
    data.classes.push(c); P.applyPlanToClass(data, c);
  }
  const demand = {};
  data.lessons.forEach((l) => (demand[l.subjectId] = (demand[l.subjectId] || 0) + l.perWeek));
  for (const s of data.subjects) {
    for (let i = 0; i < Math.ceil(demand[s.id] / 25); i++) data.teachers.push({ id: P.uid('t'), name: s.short + i, short: s.short + i, subjects: [s.id], maxPerWeek: 30, maxPerDay: 6, unavailable: [] });
  }
  P.autoAssign(data);
  assert.ok(data.lessons.every((l) => l.teacherIds.length));
  const r = Solver.generateTimetable(Solver.buildInput(data), { seed: 3, timeLimitMs: 15000 });
  console.log(`       ${data.classes.length} classes (${data.classes.map((c) => c.name).join(', ')}), unplaced ${r.unplacedCount}`);
  assert.strictEqual(r.unplacedCount, 0);
  data.timetable.cells = r.cells;
  checkHard(data);
});

test('locked cells stay in place', () => {
  const data = P.demoData();
  const c = data.classes[0];
  const l = data.lessons.find((x) => x.classId === c.id);
  data.timetable.cells = { [c.id]: [[l.id]] };
  data.timetable.locked = { [c.id + '|0|0']: true };
  const r = Solver.generateTimetable(Solver.buildInput(data), { seed: 11 });
  assert.strictEqual(r.cells[c.id][0][0], l.id);
});

test('substitutions: every absent period covered by a free teacher', () => {
  const data = P.demoData();
  data.timetable.cells = Solver.generateTimetable(Solver.buildInput(data), { seed: 5 }).cells;
  const abs = data.teachers.slice(0, 3).map((t, i) => ({ teacherId: t.id, session: i === 2 ? 'am' : 'full', note: '' }));
  const ds = '2026-11-24'; // a Tuesday
  const { rows, ctx } = Sub.plan(data, ds, abs);
  assert.ok(rows.length > 0, 'no rows');
  const d = ctx.dayIndex;
  const seen = new Set();
  for (const r of rows) {
    assert.ok(r.subTeacherId, 'uncovered row');
    assert.ok(!abs.some((a) => a.teacherId === r.subTeacherId && Sub.absentPeriods(a, data.school).includes(r.period)), 'absent teacher used');
    const key = r.subTeacherId + '|' + r.period;
    assert.ok(!seen.has(key), 'teacher double booked');
    seen.add(key);
    const own = data.classes.some((c) => {
      const lid = data.timetable.cells[c.id][d][r.period];
      const l = data.lessons.find((x) => x.id === lid);
      return l && l.teacherIds.includes(r.subTeacherId);
    });
    assert.ok(!own, 'substitute has own class then');
  }
  console.log(`       ${rows.length} periods covered`);
});

test('half-day leave only covers afternoon', () => {
  const school = P.defaultSchool();
  assert.deepStrictEqual(Sub.absentPeriods({ session: 'pm' }, school), [4, 5, 6]);
  assert.deepStrictEqual(Sub.absentPeriods({ session: 'am' }, school), [0, 1, 2, 3]);
});

test('every teacher keeps at least one free period each day', () => {
  const data = P.demoData();
  const r = Solver.generateTimetable(Solver.buildInput(data), { seed: 21 });
  assert.strictEqual(r.unplacedCount, 0);
  data.timetable.cells = r.cells;
  const Pp = data.school.periodsPerDay;
  for (const t of data.teachers) for (let d = 0; d < 5; d++) {
    let n = 0;
    for (let p = 0; p < Pp; p++) if (data.classes.some((c) => { const l = data.lessons.find((x) => x.id === r.cells[c.id][d][p]); return l && l.teacherIds.includes(t.id); })) n++;
    assert.ok(n <= Pp - 1, `${t.name} has no free period on day ${d}`);
  }
});

test('special days: a Saturday can follow Monday, a weekday can be a holiday', () => {
  const s = P.defaultSchool();
  const sp = { '2026-11-28': { type: 'follow', follow: 0 }, '2026-11-25': { type: 'holiday' } };
  assert.strictEqual(Sub.dayIndexFor(s, '2026-11-28', sp), 0);
  assert.strictEqual(Sub.dayIndexFor(s, '2026-11-25', sp), -1);
  assert.strictEqual(Sub.dayIndexFor(s, '2026-11-26', sp), 3);
});

test('school with Friday and Sunday holiday: Saturday has classes, Friday has none', () => {
  const data = P.demoData();
  data.school.workingDays = [1, 2, 3, 4, 6];
  const r = Solver.generateTimetable(Solver.buildInput(data), { seed: 13 });
  assert.strictEqual(r.unplacedCount, 0);
  data.timetable.cells = r.cells;
  checkHard(data);
  assert.strictEqual(Sub.dayIndexFor(data.school, '2026-11-27'), -1, 'Friday must be a holiday');
  assert.strictEqual(Sub.dayIndexFor(data.school, '2026-11-28'), 4, 'Saturday uses the 5th timetable day');
  const { rows } = Sub.plan(data, '2026-11-28', [{ teacherId: data.teachers[0].id, session: 'full' }]);
  assert.ok(rows.length > 0 && rows.every((x) => x.subTeacherId), 'Saturday leave gets substitutes');
  assert.strictEqual(Sub.plan(data, '2026-11-27', [{ teacherId: data.teachers[0].id, session: 'full' }]).rows.length, 0);
});

test('built-in guides: every contents link points to a real heading', () => {
  const MD = require('../src/md.js');
  const fs = require('fs');
  const path = require('path');
  for (const f of ['USER_GUIDE.md', 'USER_GUIDE_EN.md', 'USER_GUIDE_VISUAL.md', 'USER_GUIDE_VISUAL_EN.md']) {
    const src = fs.readFileSync(path.join(__dirname, '..', 'docs', f), 'utf8');
    const ids = new Set(MD.render(src).headings.map((h) => h.id));
    const missing = [...src.matchAll(/\]\(#([^)]+)\)/g)].map((m) => m[1]).filter((a) => !ids.has(a));
    assert.deepStrictEqual(missing, [], f + ' has broken links');
  }
});

test('Ctrl+F1 help: every part of the screen finds its part in all four guides', () => {
  const MD = require('../src/md.js');
  const H = require('../src/help.js');
  const fs = require('fs');
  const path = require('path');
  const files = { keyboard: ['USER_GUIDE.md', 'USER_GUIDE_EN.md'], visual: ['USER_GUIDE_VISUAL.md', 'USER_GUIDE_VISUAL_EN.md'] };
  const missing = [];
  for (const [kind, fl] of Object.entries(files)) {
    for (const f of fl) {
      const src = fs.readFileSync(path.join(__dirname, '..', 'docs', f), 'utf8');
      for (const key of Object.keys(H.MAP)) {
        const sec = MD.helpSection(src, H.ref(key, kind));
        if (!sec || sec.split('\n').length < 3) missing.push(`${f}: ${key} (${H.ref(key, kind)})`);
      }
    }
  }
  for (const k of Object.values(H.H2)) if (!H.MAP[k]) missing.push('H2 -> unknown key ' + k);
  assert.deepStrictEqual(missing, []);
  // the part ends where the next part of the same level starts
  const en = fs.readFileSync(path.join(__dirname, '..', 'docs', 'USER_GUIDE_EN.md'), 'utf8');
  const s = MD.helpSection(en, '9.3');
  assert.ok(s.startsWith('### 9.3 ') && !s.includes('### 9.4'));
  assert.ok(MD.helpSection(en, '14>Backup').startsWith('### Backup'));
});

test("what's new: this version is written in both languages", () => {
  const MD = require('../src/md.js');
  const fs = require('fs');
  const path = require('path');
  const { version } = require('../package.json');
  const src = fs.readFileSync(path.join(__dirname, '..', 'docs', 'WHATS_NEW.md'), 'utf8');
  const sec = MD.versionSection(src, version);
  assert.ok(sec, 'docs/WHATS_NEW.md needs a "## ' + version + '" section');
  const ml = MD.pickLang(sec, 'ml'), en = MD.pickLang(sec, 'en');
  assert.ok(/[ഀ-ൿ]/.test(ml) && !/\bThe\b|\bthe\b/.test(ml), 'Malayalam part only Malayalam');
  assert.ok(/[a-z]/.test(en) && !/[ഀ-ൿ]{6}/.test(en), 'English part only English');
  assert.ok(!/###/.test(ml + en), 'language headings removed');
  // the whole file, as the app shows it: older versions are kept, other language dropped
  const all = MD.pickLang(src, 'en');
  assert.ok(all.includes('## ' + version) && all.includes('## 1.5.0') && !/[ഀ-ൿ]{6}/.test(all.replace(/^#.*$/m, '')));
});

test('sunday is not a working day', () => {
  assert.strictEqual(Sub.dayIndexFor(P.defaultSchool(), '2026-11-22'), -1);
});

// ---------- exam duty ----------
const Exam = require('../src/exam.js');
const examPlan = (n, dates, am, pm, extra) => Object.assign({
  id: 'x', days: dates.map((date) => ({ date, am, pm })), reserve: 3, minReserve: 1, offDays: 1,
  members: [...Array(n).keys()].map((i) => ({ t: 'T' + (i + 1), role: 'duty', sess: 'both', off: 'auto' })), roster: null
}, extra);
const DATES = ['2026-08-13', '2026-08-14', '2026-08-17', '2026-08-18', '2026-08-19', '2026-08-20'];
// nobody in two places, nobody on an off day, absent people not used
function checkExam(plan) {
  for (const [date, d] of Object.entries(plan.roster.days)) for (const s of Exam.SESS) {
    const x = d[s];
    const all = x.rooms.map((r) => r.t).filter(Boolean).concat(x.reserve);
    assert.strictEqual(new Set(all).size, all.length, `${date} ${s}: someone is in two places`);
    all.forEach((t) => {
      const m = plan.members.find((y) => y.t === t);
      assert.ok(!d.off.includes(t), `${t} works on the off day`);
      assert.ok(m.sess === 'both' || m.sess === s, `${t} works in the wrong session`);
      assert.ok(!plan.roster.absent.some((a) => a.date === date && a.sess === s && a.t === t), `${t} is absent`);
    });
  }
}

test('exam duty: 9 teachers, 6 days, 5 rooms: fixed offs, 3 without off, equal duties', () => {
  const plan = examPlan(9, DATES, 5, 5);
  ['2026-08-19', '2026-08-17', '2026-08-20', '2026-08-13', '2026-08-18', '2026-08-14'].forEach((d, i) => (plan.members[i].off = d));
  [6, 7, 8].forEach((i) => (plan.members[i].off = 'none'));
  Exam.makeRoster(plan, { seed: 3 });
  checkExam(plan);
  const r = Exam.review(plan), st = Exam.stats(plan);
  assert.deepStrictEqual([r.duties, r.min, r.max], [60, 6, 7]);
  assert.deepStrictEqual([r.empty.length, r.lowReserve.length, r.noOff.length], [0, 0, 0]);
  assert.deepStrictEqual(st.T1.off, ['2026-08-19']);
  assert.ok(Object.values(st).every((x) => Math.abs(x.am - x.pm) <= 1), 'morning and afternoon balanced');
});

test('exam duty: an off day comes before a full reserve, but the reserve keeps its minimum', () => {
  const plan = examPlan(9, DATES, 5, 5);
  Exam.makeRoster(plan, { seed: 1 });
  checkExam(plan);
  const r = Exam.review(plan);
  assert.strictEqual(r.noOff.length, 0, 'all 9 get an off day');
  assert.ok(r.lowReserve.length > 0 && r.lowReserve.every((x) => x.n >= 1));
  // no room to spare at all: rooms are covered, and the missing offs are reported
  const tight = examPlan(6, DATES, 5, 5);
  Exam.makeRoster(tight, { seed: 1 });
  assert.strictEqual(Exam.review(tight).empty.length, 0);
  assert.strictEqual(Exam.review(tight).noOff.length, 6);
});

test('exam duty: morning only, afternoon only and a big school', () => {
  const plan = examPlan(60, DATES.concat(['2026-08-21', '2026-08-24']), 30, 22, { reserve: 5, minReserve: 2 });
  for (let i = 0; i < 5; i++) { plan.members[i].sess = 'am'; plan.members[10 + i].sess = 'pm'; }
  plan.members[20].role = 'leader'; plan.members[21].role = plan.members[22].role = 'wing';
  const t0 = Date.now();
  Exam.makeRoster(plan, { seed: 5 });
  console.log(`       60 teachers, 416 duties, ${Date.now() - t0} ms, ${Exam.review(plan).min}-${Exam.review(plan).max} each`);
  checkExam(plan);
  const r = Exam.review(plan);
  assert.deepStrictEqual([r.empty.length, r.noOff.length, r.byWing.length, r.lowReserve.length], [0, 0, 0, 0]);
  assert.ok(r.max - r.min <= 1, 'equal duties');
});

test('exam duty: sudden leave uses reserve, then exam wing (leader last), then says nobody', () => {
  const plan = examPlan(9, ['2026-08-13'], 4, 4, { reserve: 2, offDays: 0 });
  plan.members[7].role = 'leader'; plan.members[8].role = 'wing';
  plan.members[6].sess = 'pm';
  Exam.makeRoster(plan, { seed: 2 });
  const before = JSON.stringify(plan.roster);
  const am = () => plan.roster.days['2026-08-13'].am;
  const gone = [];
  const step = () => { const t = am().rooms[0].t; gone.push(t); const r = Exam.markAbsent(plan, '2026-08-13', 'am', t); checkExam(plan); return r.via || null; };
  assert.deepStrictEqual([step(), step(), step(), step(), step()], ['reserve', 'reserve', 'wing', 'leader', null]);
  assert.deepStrictEqual(Exam.review(plan).empty, [{ date: '2026-08-13', sess: 'am', room: 0 }]);
  gone.slice().reverse().forEach((t) => Exam.undoAbsent(plan, '2026-08-13', 'am', t));
  checkExam(plan);
  const a = JSON.parse(before).days['2026-08-13'].am;
  assert.deepStrictEqual(am().rooms, a.rooms, 'everyone is back in the same room');
  assert.deepStrictEqual(am().reserve.slice().sort(), a.reserve.slice().sort());
});

test('exam duty: changing a room by hand never doubles anyone; other exams are respected', () => {
  const plan = examPlan(9, DATES, 5, 5);
  Exam.makeRoster(plan, { seed: 4 });
  const d = plan.roster.days[DATES[0]].am;
  const [a, b] = [d.rooms[0].t, d.rooms[1].t];
  Exam.setRoom(plan, DATES[0], 'am', 0, b);
  assert.deepStrictEqual([d.rooms[0].t, d.rooms[1].t], [b, a]);
  const res = plan.roster.days[DATES[0]].am.reserve[0];
  Exam.setRoom(plan, DATES[0], 'am', 0, res);
  assert.strictEqual(plan.roster.days[DATES[0]].am.rooms[0].t, res);
  assert.ok(plan.roster.days[DATES[0]].am.reserve.includes(b));
  checkExam(plan);
  // the same teachers also have another exam on the first morning
  const second = examPlan(12, [DATES[0]], 2, 2, { id: 'y', reserve: 1, offDays: 0 });
  const busy = Exam.busyElsewhere([plan, second], 'y');
  Exam.makeRoster(second, { seed: 1, busy });
  const x = second.roster.days[DATES[0]].am;
  x.rooms.map((r) => r.t).concat(x.reserve).forEach((t) => assert.ok(!busy[DATES[0] + '|am'].has(t), t + ' is in both exams'));
  // changing the settings makes the list out of date
  assert.strictEqual(plan.roster.key, Exam.planKey(plan));
  plan.days[0].am = 6;
  assert.notStrictEqual(plan.roster.key, Exam.planKey(plan));
  Exam.forgetTeacher([plan], res);
  assert.ok(!JSON.stringify(plan.roster).includes(`"${res}"`));
});

// ---------- sections with their own timings ----------
const T = require('../src/timing.js');
// UP: 7 periods from 10:00 (common). HS: 8 shorter periods from 09:30.
function twoTimings() {
  const data = P.demoData();
  const mk = (start, len, n, lunchAfter) => {
    const out = [];
    let m = start;
    const s = (x) => String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0');
    for (let p = 0; p < n; p++) { out.push({ start: s(m), end: s(m + len) }); m += len + (p + 1 === lunchAfter ? 60 : 0); }
    return out;
  };
  data.school.periodTimes = mk(600, 45, 7, 4);
  data.school.sectionTimes = { HS: { periods: 8, lunchAfter: 5, periodTimes: mk(570, 40, 8, 5), dayTimes: { 5: mk(540, 35, 8, 5) } } };
  return data;
}
// independent check: no teacher in two lessons whose minutes overlap
function checkRealTime(data) {
  const s = data.school, min = (x) => +x.slice(0, 2) * 60 + +x.slice(3);
  const per = {};
  for (const c of data.classes) (data.timetable.cells[c.id] || []).forEach((row, d) => row.forEach((lid, p) => {
    if (!lid) return;
    const own = s.sectionTimes[c.level], wd = s.workingDays[d];
    const x = (own ? own.dayTimes[wd] || own.periodTimes : s.periodTimes)[p];
    assert.ok(x, `${c.name} has a lesson after its last period`);
    data.lessons.find((l) => l.id === lid).teacherIds.forEach((t) => (per[t + d] = per[t + d] || []).push([min(x.start), min(x.end), lid]));
  }));
  let n = 0;
  for (const v of Object.values(per)) v.forEach((a, i) => v.slice(i + 1).forEach((b) => { if (a[2] !== b[2] && a[0] < b[1] && b[0] < a[1]) n++; }));
  return n;
}

test('one timing for all sections: nothing changes', () => {
  const s = P.defaultSchool();
  s.levels = ['LP', 'UP', 'HS'];
  assert.ok(!T.hasSections(s) && T.gridPeriods(s) === 7 && T.overlap(s, 0, 'LP', 2, 'HS', 2) && !T.overlap(s, 0, 'LP', 2, 'HS', 3));
  assert.strictEqual(Solver.buildInput(P.demoData()).conf, null);
  const old = P.demoData();
  delete old.school.sectionTimes; delete old.school.dayTimes; // data saved by an older version
  assert.strictEqual(Solver.generateTimetable(Solver.buildInput(old), { seed: 1 }).unplacedCount, 0);
});

test('HS and UP with different timings: no teacher in two places by the clock', () => {
  const data = twoTimings();
  // HS classes have 8 periods a day: give them 5 more periods a week
  data.classes.filter((c) => c.level === 'HS').forEach((c) => { data.lessons.filter((l) => l.classId === c.id && !l.classIds).slice(0, 5).forEach((l) => { l.perWeek++; l.maxPerDay = 2; }); });
  data.teachers.forEach((t) => (t.maxPerWeek = 40));
  assert.deepStrictEqual(Solver.precheck(data).filter((m) => m.level === 'error'), []);
  const r = Solver.generateTimetable(Solver.buildInput(data), { seed: 2, timeLimitMs: 8000 });
  console.log(`       ${r.attempts} attempts, ${r.ms} ms, unplaced ${r.unplacedCount}`);
  assert.strictEqual(r.unplacedCount, 0);
  data.timetable.cells = r.cells;
  assert.strictEqual(checkRealTime(data), 0);
  assert.strictEqual(Solver.findClashes(data).list.length, 0);
  assert.ok(data.classes.filter((c) => c.level === 'UP').every((c) => r.cells[c.id].every((row) => row[7] === null)), 'UP has only 7 periods');
  // some teacher really works in both sections, otherwise this proves nothing
  const lv = (l) => data.classes.find((c) => c.id === l.classId).level;
  assert.ok(data.teachers.some((t) => new Set(data.lessons.filter((l) => l.teacherIds.includes(t.id)).map(lv)).size === 2));
  // substitutes are free by the clock too
  for (const t of data.teachers.slice(0, 8)) for (const session of ['full', 'am', 'pm']) {
    const { rows, dayIndex } = Sub.plan(data, '2026-11-27', [{ teacherId: t.id, session }]);
    for (const row of rows) {
      const c = data.classes.find((x) => x.id === row.classId);
      if (!row.subTeacherId) continue;
      for (const k of data.classes) r.cells[k.id][dayIndex].forEach((lid, p) => {
        const l = lid && data.lessons.find((x) => x.id === lid);
        if (l && l.teacherIds.includes(row.subTeacherId)) assert.ok(!T.overlap(data.school, dayIndex, k.level, p, c.level, row.period), 'substitute is in another class');
      });
    }
  }
});

test('different timings: clashes are found by time, not by period number', () => {
  const data = twoTimings();
  const up = data.classes.find((c) => c.level === 'UP'), hs = data.classes.find((c) => c.level === 'HS');
  const a = data.lessons.find((l) => l.classId === up.id && !l.classIds), b = data.lessons.find((l) => l.classId === hs.id && !l.classIds);
  a.teacherIds = b.teacherIds = [data.teachers[0].id];
  const put = (p1, p2) => {
    const row = (p, id) => { const r = Array(8).fill(null); r[p] = id; return [r, Array(8).fill(null), Array(8).fill(null), Array(8).fill(null), Array(8).fill(null)]; };
    data.timetable.cells = { [up.id]: row(p1, a.id), [hs.id]: row(p2, b.id) };
    const n = Solver.findClashes(data).list.length;
    assert.strictEqual(n, checkRealTime(data));
    return n;
  };
  assert.strictEqual(put(0, 1), 1); // 10:00-10:45 and 10:10-10:50
  assert.strictEqual(put(1, 1), 1); // 10:45-11:30 and 10:10-10:50: five minutes
  assert.strictEqual(put(2, 2), 0); // 11:30-12:15 and 10:50-11:30: same number, no clash
  // not available in the first common period = not available in HS periods at that time
  const t = { unavailable: ['0-0'] };
  assert.deepStrictEqual([0, 1, 2].map((p) => T.unavailable(data.school, t, 0, 'HS', p)), [true, true, false]);
  assert.ok(T.unavailable(data.school, { unavailable: [0, 1, 2, 3, 4, 5, 6].map((p) => '0-' + p) }, 0, 'HS', 7), 'whole day off');
  // classes with different timings cannot be combined
  a.classIds = [up.id, hs.id];
  assert.ok(Solver.precheck(data).some((m) => m.key === 'combinedTimes'));
});

console.log(failed ? `\n${failed} test(s) failed` : '\nAll tests passed');
process.exit(failed ? 1 : 0);
