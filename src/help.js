/* Samayam - Ctrl+F1 help: which part of the user guide belongs to which part
 * of the screen. Each entry: [part of the keyboard guide, part of the mouse
 * guide]. Parts are found by number ("9.3", "12") or, for parts without a
 * number, "section>word|word" (see SamayamMD.helpSection). The two guides in
 * each language use the same numbers, so one map serves all four guides.
 * test/test.js checks that every entry is found in all four guides. */
(function (root) {
  'use strict';
  const MAP = {
    // whole pages
    dashboard: ['12', '12'],
    now: ['11', '11'],
    substitution: ['10', '10'],
    timetable: ['9', '9'],
    allocation: ['8', '8'],
    teachers: ['7', '7'],
    school: ['6', '6'],
    reports: ['13', '13'],
    data: ['14', '14'],
    settings: ['15', '15'],
    whatsnew: ['15', '15>About'],
    guide: ['3>Reading this guide|ഈ ഗൈഡ് ആപ്പിനുള്ളിൽ', '3>Reading this guide|ഈ ഗൈഡ് ആപ്പിനുള്ളിൽ'],
    // School Profile
    'school.basic': ['6.1', '6.1'],
    'school.times': ['6.2', '6.2'],
    'school.sections': ['6.2>Sections with different timings|സമയം വ്യത്യാസമുള്ള വിഭാഗങ്ങൾ', '6.2>Sections with different timings|സമയം വ്യത്യാസമുള്ള വിഭാഗങ്ങൾ'],
    'school.daytimes': ['6.2>One day with different timings|ഒരു ദിവസം മാത്രം സമയം', '6.2>One day with different timings|ഒരു ദിവസം മാത്രം സമയം'],
    'school.classes': ['6.3', '6.3'],
    'school.special': ['6.4', '6.4'],
    // Teachers
    'teachers.import': ['7.1', '7.1'],
    'teachers.add': ['7.2', '7.2'],
    'teachers.table': ['7.3', '7.3'],
    'teachers.edit': ['7.4', '7.4'],
    // Classes & Subjects
    'alloc.auto': ['8.1', '8.1'],
    'alloc.summary': ['8.2', '8.2'],
    'alloc.class': ['8.3', '8.3'],
    'alloc.std': ['8.4', '8.4'],
    'alloc.combined': ['8.5', '8.5'],
    'alloc.subjects': ['8.6', '8.6'],
    // Timetable
    'tt.generate': ['9.2', '9.2'],
    'tt.grid': ['9.3', '9.3'],
    'tt.edit': ['9.4', '9.4'],
    'tt.list': ['9.5', '9.7'],
    'tt.view': ['9.6', '9.6'],
    'tt.versions': ['9.7', '9.8'],
    'tt.print': ['9.8', '9.9'],
    // Leave & Substitution
    'sub.date': ['10.1', '10.1'],
    'sub.absent': ['10.2', '10.2'],
    'sub.result': ['10.3', '10.3'],
    'sub.share': ['10.4', '10.4'],
    // Exam Duty
    exam: ['20', '19'],
    'exam.new': ['20.1', '19.1'],
    'exam.days': ['20.2', '19.2'],
    'exam.reserve': ['20.2>Reserve, off days|റിസർവ്, ഓഫ്', '19.2>Reserve, off days|റിസർവ്, ഓഫ്'],
    'exam.teachers': ['20.3', '19.3'],
    'exam.make': ['20.4', '19.4'],
    'exam.messages': ['20.4>Messages after|സന്ദേശങ്ങൾ', '19.4>Messages after|സന്ദേശങ്ങൾ'],
    'exam.day': ['20.5', '19.5'],
    'exam.leave': ['20.6', '19.6'],
    'exam.print': ['20.7', '19.7'],
    'exam.chart': ['20.8', '19.8'],
    'exam.more': ['20.9', '19.9'],
    // Import / Export
    'data.excel': ['14>Excel', '14>Excel'],
    'data.backup': ['14>Backup', '14>Backup'],
    'data.demo': ['14>Demo', '14>Demo'],
    // Settings
    'settings.keys': ['18', '17'],
    'settings.updates': ['15>Updates', '15>Updates'],
    'settings.about': ['15', '15>About']
  };
  // Headings (h2 ids) on the pages -> help key, for whatever follows that heading.
  const H2 = {
    basicH: 'school.basic', timesH: 'school.times', clsH: 'school.classes', spH: 'school.special',
    atH: 'teachers.add',
    alH: 'alloc.class', sgH: 'alloc.std', cbH: 'alloc.combined', sbH: 'alloc.subjects',
    absH: 'sub.absent', subRes: 'sub.result',
    exNew: 'exam.new', exDates: 'exam.days', exTeach: 'exam.teachers', exMake: 'exam.make', exDayH: 'exam.day', exChartH: 'exam.chart',
    d1: 'data.excel', d2: 'data.backup', d3: 'data.demo',
    kbH: 'settings.keys', updH: 'settings.updates', abH: 'settings.about'
  };
  function ref(key, kind) {
    const e = MAP[key];
    return e ? e[kind === 'visual' ? 1 : 0] : null;
  }
  const api = { MAP, H2, ref };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SamayamHelp = api;
})(typeof self !== 'undefined' ? self : this);
