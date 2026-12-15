'use strict';
/* global SamayamExam, PR, t, io, D, S, VIEWS, ACTIONS, CHANGES, $, esc, clone, dayIdx, fmtDate, todayStr, tch, tName, cls,
   sortByName, lcIds, save, clearForm, announce, confirmDlg, render, setView, schoolHeader, printDoc, SamayamSub */
/* Samayam UI - Exam Duty page: exam dates and rooms, teachers and exam wing,
 * duty list, sudden leave, printing. The rules are in exam.js. */

const EX = SamayamExam;
S.ex = { id: null, date: null };
const EX_SESS = { am: 'Forenoon', pm: 'Afternoon' };
const exSess = (s) => t(EX_SESS[s]);
const exPlan = () => D.exams.find((p) => p.id === S.ex.id) || D.exams[D.exams.length - 1] || null;
const exBusy = (p) => EX.busyElsewhere(D.exams, p.id);
const exDateS = (ds) => fmtDate(ds, true);
const exInt = (v, max) => Math.min(max, Math.max(0, Math.floor(+v || 0)));
function exRoom(p, i) {
  const n = String(p.roomNames || '').split(/[,\n]/).map((x) => x.trim()).filter(Boolean)[i];
  return !n ? `${t('Room')} ${i + 1}` : /^\d+$/.test(n) ? `${t('Room')} ${n}` : n;
}
const exTimeOf = (p, s) => String((s === 'am' ? p.amTime : p.pmTime) || '').trim();
const exSessT = (p, s) => exSess(s) + (exTimeOf(p, s) ? ` (${exTimeOf(p, s)})` : '');

// Teachers who teach in the chosen sections (everyone if nothing is allotted yet)
function exTeachersOf(levels) {
  const cids = new Set(D.classes.filter((c) => levels.includes(c.level)).map((c) => c.id));
  const ids = new Set(D.classes.filter((c) => cids.has(c.id) && c.classTeacherId).map((c) => c.classTeacherId));
  D.lessons.forEach((l) => { if (lcIds(l).some((c) => cids.has(c))) (l.teacherIds || []).forEach((x) => ids.add(x)); });
  const list = D.teachers.filter((x) => ids.has(x.id));
  return list.length ? list : D.teachers.slice();
}
// A new member starts with the choices made for that teacher in the last exam
function exMember(tid) {
  for (let i = D.exams.length - 1; i >= 0; i--) {
    const m = D.exams[i].members.find((x) => x.t === tid);
    if (m) return { t: tid, role: m.role, sess: m.sess, off: m.off === 'none' ? 'none' : 'auto' };
  }
  return { t: tid, role: 'duty', sess: 'both', off: 'auto' };
}

function exNewForm(open) {
  const lv = D.school.levels.map((k) => `<label class="check"><input type="checkbox" id="exn_lv_${k}" ${D.school.levels.length === 1 ? 'checked' : ''}> ${esc(t(PR.LEVELS[k].label))}</label>`).join('');
  return `<section class="card" aria-labelledby="exNew"><details id="exNewD" ${open ? 'open' : ''}><summary><h2 id="exNew" style="display:inline">${esc(t('New exam'))}</h2></summary>
    <p class="muted">${esc(t('If LP, UP, HS or HSS teachers do not take duty for each other, make a separate exam for each section.'))}</p>
    <form data-submit="exCreate" data-keep="newExam">
      <div class="grid3">
        <label>${esc(t('Exam name'))}<input id="exn_name" placeholder="${esc(t('e.g. Onam exam – UP'))}" autocomplete="off"></label>
        <label>${esc(t('First exam date'))}<input type="date" id="exn_from"></label>
        <label>${esc(t('Last exam date'))}<input type="date" id="exn_to"></label>
        <label>${esc(t('Rooms in the forenoon'))}<input type="number" id="exn_am" min="0" max="200" value="0"></label>
        <label>${esc(t('Rooms in the afternoon'))}<input type="number" id="exn_pm" min="0" max="200" value="0"></label>
      </div>
      <fieldset><legend>${esc(t('Sections (their teachers are added)'))}</legend>${lv}</fieldset>
      <p class="muted">${esc(t('Holidays are left out. If some days have a different number of rooms, you can change each day after this.'))}</p>
      <button type="submit" class="btn primary">${esc(t('Create exam'))}</button>
    </form></details></section>`;
}

ACTIONS.exCreate = () => {
  const bad = (id, msg) => { announce(t(msg)); $('#' + id).focus(); };
  const name = $('#exn_name').value.trim();
  if (!name) return bad('exn_name', 'Enter a name for the exam.');
  const from = $('#exn_from').value, to = $('#exn_to').value || from;
  if (!from) return bad('exn_from', 'Choose the first exam date.');
  if (to < from) return bad('exn_to', 'The last date is before the first date.');
  const levels = D.school.levels.filter((k) => $('#exn_lv_' + k).checked);
  if (!levels.length) return bad('exn_lv_' + D.school.levels[0], 'Choose at least one section.');
  const am = exInt($('#exn_am').value, 200), pm = exInt($('#exn_pm').value, 200);
  if (!am && !pm) return bad('exn_am', 'Enter the number of rooms.');
  const days = [];
  for (let ds = from, i = 0; ds <= to && i < 90; ds = SamayamSub.addDays(ds, 1), i++) if (dayIdx(ds) >= 0) days.push({ date: ds, am, pm, note: '' });
  if (!days.length) return bad('exn_from', 'All these dates are holidays. Choose other dates, or add the day in Special days.');
  const last = D.exams[D.exams.length - 1] || {};
  const p = {
    id: PR.uid('e'), name, levels, days,
    reserve: last.reserve ?? 3, minReserve: last.minReserve ?? 1, offDays: last.offDays ?? 1,
    amTime: last.amTime || '', pmTime: last.pmTime || '', roomNames: last.roomNames || '',
    members: exTeachersOf(levels).map((x) => exMember(x.id)), roster: null
  };
  D.exams.push(p);
  S.ex = { id: p.id, date: null };
  clearForm('newExam');
  $('#exNewD').open = false;
  save();
  render(false);
  const h = $('#exDates'); if (h) { h.tabIndex = -1; h.focus(); }
  announce(`${name}: ${days.length} ${t('exam days')}, ${p.members.length} ${t('teachers')}. ${t('Check the days and rooms, then the teachers.')}`);
};

function exDaysSection(p) {
  const rows = EX.sortedDays(p).map((d) => {
    const n = (k, label) => `<td><input type="number" min="0" max="200" style="width:90px" id="exd_${d.date}_${k}" data-change="exDay" data-date="${d.date}" data-k="${k}" value="${d[k]}" aria-label="${esc(exDateS(d.date))}, ${esc(t(label))}"></td>`;
    return `<tr><th scope="row">${esc(exDateS(d.date))}</th>${n('am', 'Rooms in the forenoon')}${n('pm', 'Rooms in the afternoon')}
      <td><input id="exd_${d.date}_note" data-change="exDay" data-date="${d.date}" data-k="note" value="${esc(d.note)}" aria-label="${esc(exDateS(d.date))}, ${esc(t('Exam or note'))}"></td>
      <td><button type="button" class="btn small danger" data-act="exDelDay" data-date="${d.date}" aria-label="${esc(t('Remove'))} ${esc(exDateS(d.date))}">${esc(t('Remove'))}</button></td></tr>`;
  }).join('');
  const num = (k, label, max) => `<label>${esc(t(label))}<input type="number" min="0" max="${max}" id="exs_${k}" data-change="exSet" data-k="${k}" value="${esc(p[k])}"></label>`;
  const txt = (k, label, ph) => `<label>${esc(t(label))}<input id="exs_${k}" data-change="exSet" data-k="${k}" value="${esc(p[k])}" placeholder="${esc(ph)}" autocomplete="off"></label>`;
  return `<section class="card" aria-labelledby="exDates"><h2 id="exDates">1. ${esc(t('Exam days and rooms'))}</h2>
    <p class="muted">${esc(t('Enter 0 rooms if there is no exam at that time.'))}</p>
    <div class="tablewrap"><table class="data"><caption class="sr-only">${esc(t('Exam days and rooms'))}</caption>
      <thead><tr><th scope="col">${esc(t('Date'))}</th><th scope="col">${esc(t('Rooms in the forenoon'))}</th><th scope="col">${esc(t('Rooms in the afternoon'))}</th><th scope="col">${esc(t('Exam or note'))}</th><th scope="col"><span class="sr-only">${esc(t('Actions'))}</span></th></tr></thead>
      <tbody>${rows}</tbody></table></div>
    <div class="row"><label>${esc(t('Add a date'))}<input type="date" id="exd_new"></label><button type="button" class="btn" data-act="exAddDay">${esc(t('Add'))}</button></div>
    <div data-help="exam.reserve"><div class="grid3" style="margin-top:14px">
      ${num('reserve', 'Reserve teachers each forenoon / afternoon', 50)}
      ${num('minReserve', 'Reserve must not go below', 50)}
      ${num('offDays', 'Off days for each teacher', 10)}
      ${txt('amTime', 'Forenoon time (optional)', '10:00–12:15')}
      ${txt('pmTime', 'Afternoon time (optional)', '1:30–3:45')}
      ${txt('name', 'Exam name', '')}
    </div>
    <label>${esc(t('Room names, separated by commas (optional)'))}<input id="exs_roomNames" data-change="exSet" data-k="roomNames" value="${esc(p.roomNames)}" placeholder="5A, 5B, 6A, ${esc(t('Hall'))}" autocomplete="off"></label></div>
  </section>`;
}

const EX_ROLES = { duty: 'Room duty', wing: 'Exam wing', leader: 'Exam wing leader' };
function exTeachersSection(p) {
  const opt = (v, cur, label) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${esc(label)}</option>`;
  const st = EX.stats(p);
  const ms = sortByName(p.members.map((m) => ({ m, name: tName(m.t) })));
  const rows = ms.map(({ m, name }) => {
    const sel = (k, label, opts, dis) => `<td><select id="exm_${m.t}_${k}" data-change="exMem" data-t="${m.t}" data-k="${k}" aria-label="${esc(t(label))}, ${esc(name)}" ${dis ? 'disabled' : ''}>${opts}</select></td>`;
    const w = EX.isWing(m);
    const days = EX.sortedDays(p);
    const offs = opt('auto', m.off, t('Automatic')) + opt('none', m.off, t('No off needed (e.g. daily wages)')) + days.map((d) => opt(d.date, m.off, exDateS(d.date))).join('');
    return `<tr><th scope="row">${esc(name)}</th>
      ${sel('role', 'Work', Object.entries(EX_ROLES).map(([k, v]) => opt(k, m.role, t(v))).join(''))}
      ${sel('sess', 'Duty time', opt('both', m.sess, t('Forenoon and afternoon')) + opt('am', m.sess, t('Forenoon only')) + opt('pm', m.sess, t('Afternoon only')), w)}
      ${sel('off', 'Off day', offs, w)}
      <td><button type="button" class="btn small danger" data-act="exDelMem" data-t="${m.t}" aria-label="${esc(t('Remove'))} ${esc(name)}">${esc(t('Remove'))}</button></td></tr>`;
  }).join('');
  const others = sortByName(D.teachers.filter((x) => !p.members.some((m) => m.t === x.id)));
  const wing = p.members.filter(EX.isWing), lead = wing.find((m) => m.role === 'leader');
  return `<section class="card" aria-labelledby="exTeach"><details id="exTeachD" ${p.roster ? '' : 'open'}><summary><h2 id="exTeach" style="display:inline">2. ${esc(t('Teachers and exam wing'))}</h2> (${p.members.length})</summary>
    <p class="muted">${esc(t('Exam wing: the team that counts and sorts question papers for each room and quickly brings any missing paper, map or sheet. They have no room duty. They are used for a room only when the reserves are finished.'))}</p>
    <p>${esc(t('Exam wing'))}: <strong>${wing.length}</strong>${wing.length ? ` – ${esc(wing.map((m) => tName(m.t)).join(', '))}. ${esc(t('Leader'))}: ${esc(lead ? tName(lead.t) : t('Not set'))}` : ''}</p>
    ${rows ? `<div class="tablewrap"><table class="data"><caption class="sr-only">${esc(t('Teachers and exam wing'))}</caption><thead><tr><th scope="col">${esc(t('Name'))}</th><th scope="col">${esc(t('Work'))}</th><th scope="col">${esc(t('Duty time'))}</th><th scope="col">${esc(t('Off day'))}</th><th scope="col"><span class="sr-only">${esc(t('Actions'))}</span></th></tr></thead><tbody>${rows}</tbody></table></div>`
      : `<p class="msg warn">${esc(t('No teachers in this exam yet.'))} <button type="button" class="btn small" data-nav="teachers">${esc(t('Teachers'))}</button></p>`}
    ${others.length ? `<div class="row"><label>${esc(t('Add teacher'))}<select id="exm_new">${others.map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select></label><button type="button" class="btn" data-act="exAddMem">${esc(t('Add'))}</button></div>` : ''}
  </details></section>`;
}

const exWhere = (x) => `${exDateS(x.date)} ${exSess(x.sess)}`;
function exCheckText(c) {
  if (c.key === 'noDays') return t('Enter the number of rooms for at least one day.');
  if (c.key === 'noTeachers') return t('Add teachers for room duty.');
  return `${exWhere(c)}: ${c.need} ${t('rooms')}, ${t('but only')} ${c.have} ${t('teachers can come')}.`;
}
const exErrors = (p) => EX.precheck(p, exBusy(p)).filter((c) => c.level === 'error');

function exMakeSection(p) {
  const checks = EX.precheck(p, exBusy(p));
  const team = p.members.filter((m) => !EX.isWing(m)).length;
  const total = p.days.reduce((a, d) => a + +d.am + +d.pm, 0);
  const stale = p.roster && p.roster.key !== EX.planKey(p);
  let notes = '';
  if (p.roster) {
    const r = EX.review(p);
    const li = [];
    if (r.empty.length) li.push(['err', `${t('No teacher for duty')}: ${r.empty.map((x) => `${exWhere(x)} ${exRoom(p, x.room)}`).join('; ')}.`]);
    if (r.byWing.length) li.push(['warn', `${t('Exam wing members are in rooms, because the reserves are finished')}: ${r.byWing.map((x) => `${exWhere(x)} ${exRoom(p, x.room)} – ${tName(x.t)}`).join('; ')}.`]);
    if (r.noOff.length) li.push(['warn', `${t('No off day was possible for')}: ${r.noOff.map(tName).join(', ')}. ${t('To give them one, reduce “Reserve must not go below”, reduce rooms or add teachers. If they do not need it, choose “No off needed”.')}`]);
    if (r.lowReserve.length) li.push(['warn', `${t('Fewer reserves than wanted')}: ${r.lowReserve.map((x) => `${exWhere(x)} (${x.n})`).join('; ')}.`]);
    if (!li.length) li.push(['ok', t('Every room has a teacher, and the reserves and off days are complete.')]);
    notes = li.map(([k, x]) => `<p class="msg ${k}">${esc(x)}</p>`).join('') + `<p>${esc(t('Room duties for each teacher'))}: <strong>${r.min === r.max ? r.min : `${r.min}–${r.max}`}</strong></p>`;
  }
  return `<section class="card" aria-labelledby="exMake"><h2 id="exMake">3. ${esc(t('Duty list'))}</h2>
    <p>${total} ${esc(t('room duties'))}, ${team} ${esc(t('teachers for room duty'))}${team && total ? ` – ${esc(t('about'))} ${Math.round((total / team) * 10) / 10} ${esc(t('each'))}` : ''}.</p>
    ${checks.map((c) => `<p class="msg ${c.level === 'error' ? 'err' : 'warn'}">${esc(exCheckText(c))}</p>`).join('')}
    <p><button type="button" class="btn primary" id="exMakeBtn" data-act="exMake">${esc(p.roster ? t('Make the duty list again') : t('Make duty list'))}</button></p>
    ${stale ? `<p class="msg warn">${esc(t('Days, rooms or teachers were changed after this list was made. Make the list again to use the changes.'))}</p>` : ''}
    ${notes}
  </section>`;
}

const EX_KIND = { reserve: 'Reserve', free: 'No duty at this time', wing: 'Exam wing', leader: 'Exam wing leader', other: 'Usually not at this time', off: 'Off day' };
function exDaySection(p) {
  const dates = Object.keys(p.roster.days).sort();
  if (!dates.includes(S.ex.date)) S.ex.date = dates.find((d) => d >= todayStr()) || dates[0];
  const ds = S.ex.date, day = p.roster.days[ds], busy = exBusy(p);
  const ss = EX.SESS.filter((s) => day[s].rooms.length);
  const cand = {};
  ss.forEach((s) => (cand[s] = EX.candidates(p, ds, s, busy, true)));
  const cell = (s, i) => {
    const slot = day[s].rooms[i];
    if (!slot) return '<td>—</td>';
    const o = (id, sel) => `<option value="${id}" ${sel ? 'selected' : ''}>${esc(tName(id))}</option>`;
    const groups = Object.keys(EX_KIND).map((k) => {
      const c = cand[s].filter((x) => x.kind === k);
      return c.length ? `<optgroup label="${esc(t(EX_KIND[k]))}">${c.map((x) => o(x.t)).join('')}</optgroup>` : '';
    }).join('');
    const swap = day[s].rooms.filter((r) => r.t && r !== slot);
    return `<td class="${slot.t ? '' : 'uncovered'}"><select id="exr_${s}_${i}" data-change="exRoomT" data-s="${s}" data-i="${i}" aria-label="${esc(exRoom(p, i))}, ${esc(exSess(s))}">
        <option value="" ${slot.t ? '' : 'selected'}>⚠ ${esc(t('No teacher for duty'))}</option>${slot.t ? o(slot.t, true) : ''}${groups}
        ${swap.length ? `<optgroup label="${esc(t('Change places with'))}">${swap.map((r) => o(r.t)).join('')}</optgroup>` : ''}</select>
      ${slot.orig ? `<div class="muted">${esc(t('In place of'))} ${esc(tName(slot.orig))}${slot.via === 'wing' || slot.via === 'leader' ? ` (${esc(t('from exam wing'))})` : ''}</div>` : ''}</td>`;
  };
  const n = Math.max(...ss.map((s) => day[s].rooms.length));
  let rows = '';
  for (let i = 0; i < n; i++) rows += `<tr><th scope="row">${esc(exRoom(p, i))}</th>${ss.map((s) => cell(s, i)).join('')}</tr>`;
  const abs = p.roster.absent.filter((a) => a.date === ds);
  const note = (p.days.find((d) => d.date === ds) || {}).note;
  return `<section class="card" aria-labelledby="exDayH"><h2 id="exDayH">4. ${esc(t('Duty of each day'))}</h2>
    <div class="row"><label>${esc(t('Date'))}<select id="ex_date" data-change="exDate">${dates.map((d) => `<option value="${d}" ${d === ds ? 'selected' : ''}>${esc(fmtDate(d))}${d === todayStr() ? ' – ' + esc(t('Today')) : ''}</option>`).join('')}</select></label></div>
    ${note ? `<p>📝 ${esc(note)}</p>` : ''}
    <div data-help="exam.leave"><h3 id="exAbsH">${esc(t('Sudden leave'))}</h3>
      <div class="row">
        <label>${esc(t('Teacher'))}<select id="exa_t">${sortByName(p.members.map((m) => ({ id: m.t, name: tName(m.t) }))).map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select></label>
        <label>${esc(t('Leave type'))}<select id="exa_s"><option value="full">${esc(t('Full day'))}</option><option value="am">${esc(t('Forenoon'))}</option><option value="pm">${esc(t('Afternoon'))}</option></select></label>
        <button type="button" class="btn" data-act="exAbsent">${esc(t('Mark leave and find a replacement'))}</button>
      </div>
      ${abs.length ? `<ul class="list-plain">${abs.map((a) => `<li>${esc(tName(a.t))} – ${esc(exSess(a.sess))} <button type="button" class="btn small" data-act="exBack" data-t="${a.t}" data-s="${a.sess}" aria-label="${esc(t('Cancel leave'))}: ${esc(tName(a.t))}, ${esc(exSess(a.sess))}">${esc(t('Cancel leave'))}</button></li>`).join('')}</ul>` : ''}
    </div>
    <div class="tablewrap"><table class="data"><caption>${esc(fmtDate(ds))}</caption>
      <thead><tr><th scope="col">${esc(t('Room'))}</th>${ss.map((s) => `<th scope="col">${esc(exSessT(p, s))}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>
    ${exSideLists(p, ds).map(([k, v]) => `<p><strong>${esc(k)}:</strong> ${esc(v)}</p>`).join('')}
    <div class="toolbar" data-help="exam.print">
      <button type="button" class="btn primary" data-act="exShare">💬 ${esc(t('Share on WhatsApp'))}</button>
      <button type="button" class="btn" data-act="exCopy">📋 ${esc(t('Copy text'))}</button>
      <button type="button" class="btn" data-act="exPdf" data-what="day">📄 ${esc(t('PDF: this day'))}</button>
      <button type="button" class="btn" data-act="exPdf" data-what="all">📄 ${esc(t('PDF: all days'))}</button>
      <button type="button" class="btn" data-act="exPdf" data-what="chart">📄 ${esc(t('PDF: teacher chart'))}</button>
      <button type="button" class="btn" data-act="exExcel">📊 Excel</button>
    </div>
  </section>`;
}
// Reserve, off, wing and leave of one day, as [label, names]
function exSideLists(p, ds) {
  const day = p.roster.days[ds];
  const names = (ids) => ids.map(tName).sort((a, b) => a.localeCompare(b)).join(', ') || '—';
  const out = EX.SESS.filter((s) => day[s].rooms.length).map((s) => [`${t('Reserve')} (${exSess(s)})`, names(day[s].reserve)]);
  const wing = p.members.filter(EX.isWing);
  if (wing.length) out.push([t('Exam wing'), wing.map((m) => tName(m.t) + (m.role === 'leader' ? ` (${t('Leader')})` : '')).join(', ')]);
  out.push([t('Off day'), names(day.off)]);
  const abs = p.roster.absent.filter((a) => a.date === ds);
  if (abs.length) out.push([t('Absent'), abs.map((a) => `${tName(a.t)} (${exSess(a.sess)})`).join(', ')]);
  return out;
}
// What one teacher does in one session
function exDoes(p, date, s, tid) {
  const d = p.roster.days[date], m = p.members.find((x) => x.t === tid);
  if (!d[s].rooms.length) return '';
  if (p.roster.absent.some((a) => a.date === date && a.sess === s && a.t === tid)) return t('Absent');
  const i = d[s].rooms.findIndex((r) => r.t === tid);
  if (i >= 0) return exRoom(p, i);
  if (d[s].reserve.includes(tid)) return t('Reserve');
  if (d.off.includes(tid)) return t('Off');
  return m && EX.isWing(m) ? t('Exam wing') : '—';
}
function exChart(p, print) {
  const dates = Object.keys(p.roster.days).sort(), st = EX.stats(p);
  const ms = sortByName(p.members.map((m) => ({ id: m.t, name: tName(m.t) })));
  const th = (x) => `<th${print ? '' : ' scope="col"'}>${esc(x)}</th>`;
  return `<table ${print ? '' : 'class="data"'}><thead><tr>${th(t('Name'))}${dates.map((d) => th(exDateS(d))).join('')}${th(t('Room duties'))}${th(t('Reserve'))}</tr></thead><tbody>${ms.map((x) => `<tr><th${print ? '' : ' scope="row"'}>${esc(x.name)}</th>${dates.map((d) => {
    const v = EX.SESS.map((s) => [s, exDoes(p, d, s, x.id)]).filter((y) => y[1]);
    return `<td>${v.length === 2 && v[0][1] === v[1][1] && !/\d/.test(v[0][1]) ? esc(v[0][1]) : v.map(([s, y]) => `<small>${esc(exSess(s))}:</small> ${esc(y)}`).join('<br>')}</td>`;
  }).join('')}<td>${st[x.id].duty}</td><td>${st[x.id].reserve}</td></tr>`).join('')}</tbody></table>`;
}

VIEWS.exam = () => {
  const p = exPlan();
  const pick = D.exams.length > 1 ? `<label>${esc(t('Exam'))}<select id="ex_pick" data-change="exPick">${D.exams.map((x) => `<option value="${x.id}" ${x === p ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>` : '';
  return `<h1>${esc(t('Exam Duty'))}${p ? ' – ' + esc(p.name) : ''}</h1>
  ${p ? '' : `<p class="lead">${esc(t('Give the exam dates and the number of rooms. The app decides who is in which room, who is in reserve and who is off, with equal duties for all.'))}</p>`}
  ${p ? `<div class="toolbar" data-help="exam.more">${pick}<button type="button" class="btn danger" data-act="exDelete">${esc(t('Delete this exam'))}</button></div>
    ${exDaysSection(p)}${exTeachersSection(p)}${exMakeSection(p)}
    ${p.roster ? exDaySection(p) + `<section class="card" aria-labelledby="exChartH"><details id="exChartD"><summary><h2 id="exChartH" style="display:inline">5. ${esc(t('Teacher chart'))}</h2></summary><div class="tablewrap">${exChart(p)}</div></details></section>` : ''}` : ''}
  ${exNewForm(!p)}`;
};

// ---------- changes ----------
CHANGES.exPick = (el) => { S.ex = { id: el.value, date: null }; render(false); announce(exPlan().name); };
CHANGES.exDate = (el) => { S.ex.date = el.value; render(false); announce(fmtDate(el.value)); };
CHANGES.exDay = (el) => {
  const d = exPlan().days.find((x) => x.date === el.dataset.date);
  if (!d) return;
  d[el.dataset.k] = el.dataset.k === 'note' ? el.value.trim() : exInt(el.value, 200);
  save();
  render(false);
};
ACTIONS.exAddDay = () => {
  const ds = $('#exd_new').value, p = exPlan();
  if (!ds) { announce(t('Choose a date first.')); $('#exd_new').focus(); return; }
  if (p.days.some((d) => d.date === ds)) { announce(t('This date is already in the list.')); return; }
  const l = EX.sortedDays(p).pop() || { am: 0, pm: 0 };
  p.days.push({ date: ds, am: l.am, pm: l.pm, note: '' });
  save();
  render(false);
  $(`#exd_${ds}_am`).focus();
  announce(`${fmtDate(ds)} ${t('added.')}`);
};
ACTIONS.exDelDay = (el) => {
  const p = exPlan();
  p.days = p.days.filter((d) => d.date !== el.dataset.date);
  p.members.forEach((m) => { if (m.off === el.dataset.date) m.off = 'auto'; });
  save();
  render(false);
  $('#exd_new').focus();
  announce(`${fmtDate(el.dataset.date)} ${t('removed.')}`);
};
CHANGES.exSet = (el) => {
  const p = exPlan(), k = el.dataset.k;
  if (k === 'name' && !el.value.trim()) { render(false); return; }
  p[k] = el.type === 'number' ? exInt(el.value, +el.max) : el.value.trim();
  save();
  render(false);
};
CHANGES.exMem = (el) => {
  const p = exPlan(), m = p.members.find((x) => x.t === el.dataset.t);
  if (!m) return;
  if (el.dataset.k === 'role' && el.value === 'leader') p.members.forEach((x) => { if (x.role === 'leader') x.role = 'wing'; });
  m[el.dataset.k] = el.value;
  save();
  render(false);
  announce(t('Saved.'));
};
ACTIONS.exAddMem = () => {
  const id = $('#exm_new').value;
  exPlan().members.push(exMember(id));
  save();
  render(false);
  const n = $('#exm_new'); if (n) n.focus();
  announce(`${tName(id)} ${t('added.')}`);
};
ACTIONS.exDelMem = (el) => {
  const id = el.dataset.t, p = exPlan();
  EX.forgetTeacher([p], id);
  save();
  render(false);
  const n = $('#exm_new'); if (n) n.focus();
  announce(`${tName(id)} ${t('removed.')}`);
};
ACTIONS.exDelete = async () => {
  const p = exPlan();
  if (!(await confirmDlg(`${t('Delete this exam and its duty list?')} ${p.name}`, t('Delete')))) return;
  D.exams = D.exams.filter((x) => x !== p);
  S.ex = { id: null, date: null };
  save();
  render(true);
  announce(`${p.name} ${t('deleted.')}`);
};

// ---------- duty list ----------
ACTIONS.exMake = async () => {
  const p = exPlan();
  const err = exErrors(p);
  if (err.length) { announce(exCheckText(err[0])); return; }
  if (p.roster && !(await confirmDlg(t('Make the whole list again? Changes made by hand and marked leaves will be lost.'), t('Make again')))) return;
  EX.makeRoster(p, { busy: exBusy(p), seed: Date.now() % 1000003 });
  save();
  render(false);
  const h = $('#exMake'); h.tabIndex = -1; h.focus();
  const r = EX.review(p);
  announce(`${t('Duty list ready.')} ${r.empty.length ? `${r.empty.length} ${t('rooms have no teacher.')}` : t('Every room has a teacher.')} ${r.noOff.length ? `${r.noOff.length} ${t('teachers did not get an off day.')}` : ''}`);
};
CHANGES.exRoomT = (el) => {
  const p = exPlan(), s = el.dataset.s, i = +el.dataset.i;
  EX.setRoom(p, S.ex.date, s, i, el.value || null, exBusy(p));
  save();
  render(false);
  announce(`${exRoom(p, i)}, ${exSess(s)}: ${el.value ? tName(el.value) : t('No teacher for duty')}.`);
};
ACTIONS.exAbsent = () => {
  const p = exPlan(), tid = $('#exa_t').value, v = $('#exa_s').value, ds = S.ex.date;
  if (!tid) return;
  const L = [];
  for (const s of v === 'full' ? EX.SESS : [v]) {
    const r = EX.markAbsent(p, ds, s, tid, exBusy(p));
    if (!r) continue;
    if (r.room < 0) L.push(`${exSess(s)}: ${t('no room duty, so no replacement is needed')}`);
    else L.push(`${exSess(s)}, ${exRoom(p, r.room)}: ${r.sub ? `${tName(r.sub)} (${t(EX_KIND[r.via])})` : t('No teacher for duty')}`);
  }
  if (!L.length) { announce(t('Already marked, or there is no exam at that time.')); return; }
  save();
  render(false);
  $('#exa_t').focus();
  announce(`${tName(tid)} ${t('On leave')}. ${L.join('. ')}.`);
};
ACTIONS.exBack = (el) => {
  const p = exPlan();
  EX.undoAbsent(p, S.ex.date, el.dataset.s, el.dataset.t, exBusy(p));
  save();
  render(false);
  $('#exa_t').focus();
  announce(`${t('Leave cancelled')}: ${tName(el.dataset.t)}, ${exSess(el.dataset.s)}.`);
};

// ---------- sharing and printing ----------
function exText(p, ds) {
  const day = p.roster.days[ds], L = [`*${p.name} – ${fmtDate(ds)}*`, D.school.name];
  for (const s of EX.SESS) {
    if (!day[s].rooms.length) continue;
    L.push('', `*${exSessT(p, s)}*`);
    day[s].rooms.forEach((r, i) => L.push(`${exRoom(p, i)}: ${r.t ? tName(r.t) : '⚠ ' + t('No teacher for duty')}`));
  }
  L.push('');
  exSideLists(p, ds).forEach(([k, v]) => L.push(`*${k}:* ${v}`));
  return L.join('\n');
}
ACTIONS.exCopy = async () => { await io.copyText(exText(exPlan(), S.ex.date)); announce(t('Copied.') + ' ' + t('Paste it in WhatsApp or anywhere.')); };
ACTIONS.exShare = async () => {
  const text = exText(exPlan(), S.ex.date);
  await io.copyText(text);
  await io.shareWhatsApp(text);
  announce(t('Opening WhatsApp. The message is also copied, so you can paste it.'));
};
const EX_FOOT = () => `<div class="foot"><span>${esc(t('Prepared by'))}: ____________</span><span>${esc(t('Headmaster / Principal'))}: ____________</span></div>`;
function exDayPrint(p, ds) {
  const day = p.roster.days[ds], ss = EX.SESS.filter((s) => day[s].rooms.length);
  const n = Math.max(...ss.map((s) => day[s].rooms.length));
  const note = (p.days.find((d) => d.date === ds) || {}).note;
  let rows = '';
  for (let i = 0; i < n; i++) {
    rows += `<tr><th>${esc(exRoom(p, i))}</th>${ss.map((s) => {
      const r = day[s].rooms[i];
      return r ? `<td class="l">${r.t ? esc(tName(r.t)) : `<span class="warn">${esc(t('No teacher for duty'))}</span>`}</td><td style="width:90px"></td>` : '<td>—</td><td></td>';
    }).join('')}</tr>`;
  }
  return `<div class="page">${schoolHeader(`${p.name} – ${t('Exam Duty')} – ${fmtDate(ds)}${note ? ' – ' + note : ''}`)}
    <table><thead><tr><th>${esc(t('Room'))}</th>${ss.map((s) => `<th>${esc(exSessT(p, s))}</th><th>${esc(t('Signature'))}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>
    ${exSideLists(p, ds).map(([k, v]) => `<p><b>${esc(k)}:</b> ${esc(v)}</p>`).join('')}${EX_FOOT()}</div>`;
}
function exPrintHtml(p, what) {
  if (what === 'chart') return `<div class="page">${schoolHeader(`${p.name} – ${t('Teacher chart')}`)}${exChart(p, true)}${EX_FOOT()}</div>`;
  return (what === 'day' ? [S.ex.date] : Object.keys(p.roster.days).sort()).map((d) => exDayPrint(p, d)).join('');
}
const exFile = (p) => p.name.replace(/[\\/:*?"<>|]/g, '-');
ACTIONS.exPdf = async (el) => {
  const p = exPlan(), what = el.dataset.what;
  const name = `${exFile(p)}_${what === 'day' ? S.ex.date : what === 'all' ? 'Duty' : 'Chart'}.pdf`;
  if (await io.savePdf({ html: printDoc(p.name, exPrintHtml(p, what)), fileName: name, landscape: what === 'chart' })) announce(t('PDF saved.'));
};
function exSheets(p) {
  const dates = Object.keys(p.roster.days).sort(), st = EX.stats(p);
  const ms = sortByName(p.members.map((m) => ({ id: m.t, name: tName(m.t) })));
  const chart = [[t('Name')].concat(dates.flatMap((d) => EX.SESS.filter((s) => p.roster.days[d][s].rooms.length).map((s) => `${exDateS(d)} ${exSess(s)}`)), [t('Room duties'), t('Reserve')])];
  ms.forEach((x) => chart.push([x.name].concat(dates.flatMap((d) => EX.SESS.filter((s) => p.roster.days[d][s].rooms.length).map((s) => exDoes(p, d, s, x.id))), [st[x.id].duty, st[x.id].reserve])));
  return [{ name: t('Teacher chart'), rows: chart, firstColWidth: 26 }].concat(dates.map((ds) => {
    const day = p.roster.days[ds], ss = EX.SESS.filter((s) => day[s].rooms.length);
    const rows = [[t('Room')].concat(ss.map((s) => exSessT(p, s)))];
    for (let i = 0; i < Math.max(...ss.map((s) => day[s].rooms.length)); i++) rows.push([exRoom(p, i)].concat(ss.map((s) => (day[s].rooms[i] ? (day[s].rooms[i].t ? tName(day[s].rooms[i].t) : t('No teacher for duty')) : ''))));
    rows.push([]);
    exSideLists(p, ds).forEach((r) => rows.push(r));
    return { name: ds, rows, firstColWidth: 24, colWidth: 30 };
  }));
}
ACTIONS.exExcel = async () => {
  const p = exPlan();
  if (await io.exportExcel({ fileName: `${exFile(p)}_Duty.xlsx`, sheets: exSheets(p) })) announce(t('Excel file saved.'));
};

// For the Today page: exams that have duty today
function examToday() {
  const ds = todayStr();
  return D.exams.filter((p) => p.roster && p.roster.days[ds]).map((p) => ({ p, empty: EX.review(p).empty.filter((x) => x.date === ds).length }));
}
ACTIONS.goExam = (el) => { S.ex = { id: el.dataset.id, date: todayStr() }; setView('exam'); S.ex.date = todayStr(); render(false); const h = $('#exDayH'); if (h) { h.tabIndex = -1; h.scrollIntoView({ block: 'start' }); h.focus(); } };
