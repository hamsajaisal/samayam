/* Samayam - period timings (no UI in this file).
 *
 * Normally the whole school has one set of timings: school.periodTimes, and
 * school.dayTimes for days such as Friday. A section (LP, UP, HS, HSS) can have
 * its own in school.sectionTimes[level] = { periods, lunchAfter, periodTimes,
 * dayTimes }. Then "period 4" is not the same time everywhere, so whether a
 * teacher is busy is decided by the real time, not by the period number.
 *
 * A timing group is '' (the common timings) or the level of a section with its
 * own timings. d is the timetable day (index into school.workingDays).
 * Where a time is not filled in, the period numbers are compared instead.
 */
(function (root) {
  'use strict';

  function groupOf(school, level) {
    return level && school.levels.length > 1 && school.levels.includes(level) && school.sectionTimes && school.sectionTimes[level] ? level : '';
  }
  const ownGroups = (school) => school.levels.filter((l) => groupOf(school, l));
  const hasSections = (school) => ownGroups(school).length > 0;
  // [{ g, levels }] - the groups in use, the common one first
  function groups(school) {
    const own = ownGroups(school);
    const common = school.levels.filter((l) => !own.includes(l));
    return (common.length || !own.length ? [{ g: '', levels: common }] : []).concat(own.map((l) => ({ g: l, levels: [l] })));
  }
  const ofGroup = (school, level) => { const g = groupOf(school, level); return g ? school.sectionTimes[g] : null; };
  // Periods a day for classes of this level
  function periodsOf(school, level) {
    const s = ofGroup(school, level);
    return s ? +s.periods || school.periodsPerDay : school.periodsPerDay;
  }
  // Columns the timetable needs: the section with most periods
  function gridPeriods(school) {
    return Math.max(+school.periodsPerDay, ...ownGroups(school).map((l) => periodsOf(school, l)));
  }
  // Periods in the day of one teacher: the shortest day among their sections
  function teacherPeriods(data, tid) {
    const s = data.school;
    if (!hasSections(s)) return s.periodsPerDay;
    const ids = new Set();
    for (const l of data.lessons) if ((l.teacherIds || []).includes(tid)) (l.classIds && l.classIds.length ? l.classIds : [l.classId]).forEach((c) => ids.add(c));
    const ps = data.classes.filter((c) => ids.has(c.id)).map((c) => periodsOf(s, c.level));
    return ps.length ? Math.min(...ps) : gridPeriods(s);
  }
  function lunchOf(school, level) {
    const P = periodsOf(school, level), s = ofGroup(school, level) || school;
    return Math.min(P, Math.max(1, +s.lunchAfter || Math.ceil(P / 2)));
  }
  function timesOf(school, d, level) {
    const s = ofGroup(school, level) || school;
    const wd = d == null || d < 0 ? null : school.workingDays[d];
    return (wd != null && s.dayTimes && s.dayTimes[wd]) || s.periodTimes || [];
  }
  const toMin = (x) => { if (!x) return null; const [h, m] = String(x).split(':').map(Number); return h * 60 + m; };
  // [start, end] in minutes, or null when not filled in
  function span(school, d, level, p) {
    const x = timesOf(school, d, level)[p];
    const a = toMin(x && x.start), b = toMin(x && x.end);
    return a == null || b == null || b <= a ? null : [a, b];
  }
  // Are period p1 of one level and p2 of another going on at the same time?
  function overlap(school, d, l1, p1, l2, p2) {
    if (groupOf(school, l1) === groupOf(school, l2)) return p1 === p2;
    const a = span(school, d, l1, p1), b = span(school, d, l2, p2);
    return a && b ? a[0] < b[1] && b[0] < a[1] : p1 === p2;
  }
  // Can classes of these levels be combined in period p?
  function sameTime(school, d, levels, p) {
    if (levels.some((l) => p >= periodsOf(school, l))) return false;
    const gs = [...new Set(levels.map((l) => groupOf(school, l)))];
    if (gs.length < 2) return true;
    const s = gs.map((g) => span(school, d, g, p));
    return s.every((x) => !x === !s[0] && (!x || (x[0] === s[0][0] && x[1] === s[0][1])));
  }
  // "Not available" boxes of a teacher use the common period numbers.
  function unavailable(school, teacher, d, level, p) {
    const un = teacher.unavailable || [];
    if (!un.length) return false;
    if (!groupOf(school, level)) return un.includes(d + '-' + p);
    let all = true, hit = false;
    for (let q = 0; q < school.periodsPerDay; q++) {
      if (!un.includes(d + '-' + q)) { all = false; continue; }
      if (overlap(school, d, '', q, level, p)) hit = true;
    }
    return hit || all; // a whole day off also covers periods outside the common timings
  }
  // Sections (and the common timings) with an empty or wrong time: [{ g, d }]
  function incomplete(school) {
    const out = [];
    for (const { g } of hasSections(school) ? groups(school) : []) {
      for (let d = 0; d < school.workingDays.length; d++) {
        let bad = false;
        for (let p = 0; p < periodsOf(school, g); p++) if (!span(school, d, g, p)) bad = true;
        if (bad) { out.push({ g, d }); break; }
      }
    }
    return out;
  }

  // Clean up a profile that is about to be saved: no timings for sections the
  // school does not have, no extra periods or days. If every remaining section
  // has its own timings, the first one's become the common timings.
  function tidy(s) {
    const cutDays = (o, n) => {
      o.periodTimes = (o.periodTimes || []).slice(0, n);
      o.dayTimes = o.dayTimes || {};
      for (const wd of Object.keys(o.dayTimes)) {
        if (!s.workingDays.includes(+wd)) delete o.dayTimes[wd];
        else o.dayTimes[wd] = o.dayTimes[wd].slice(0, n);
      }
    };
    s.sectionTimes = s.sectionTimes || {};
    for (const l of Object.keys(s.sectionTimes)) if (!s.levels.includes(l)) delete s.sectionTimes[l];
    if (s.levels.every((l) => s.sectionTimes[l])) {
      const x = s.sectionTimes[s.levels[0]];
      Object.assign(s, { periodsPerDay: +x.periods, lunchAfter: +x.lunchAfter, periodTimes: x.periodTimes, dayTimes: x.dayTimes });
      delete s.sectionTimes[s.levels[0]];
    }
    cutDays(s, s.periodsPerDay);
    for (const x of Object.values(s.sectionTimes)) cutDays(x, +x.periods);
    return s;
  }

  const api = { tidy, groupOf, groups, hasSections, periodsOf, gridPeriods, teacherPeriods, lunchOf, timesOf, span, overlap, sameTime, unavailable, incomplete, toMin };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SamayamTiming = api;
})(typeof self !== 'undefined' ? self : this);
