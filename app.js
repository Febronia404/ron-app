(function () {
  'use strict';

  var KEY = 'ron.v1.';
  var mem = {};
  function load(k, def) {
    try { var raw = localStorage.getItem(KEY + k); if (raw !== null) return JSON.parse(raw); } catch (e) {}
    if (Object.prototype.hasOwnProperty.call(mem, k)) return mem[k];
    return def;
  }
  function save(k, v) {
    mem[k] = v;
    try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) {}
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  var PRACTICE_URL = 'https://files.instinct.com/0a6w8fj03exy-ron-study-space';
  var SUBJECTS = ['OOP', 'Machine Learning', 'Computer Vision', 'Computer Architecture',
                  'Computer Networks', 'Information Retrieval & Web Search', 'Scientific Writing'];

  var SEED_EXAMS = [
    { subject: 'Machine Learning', date: '2026-12-30', time: '10:00' },
    { subject: 'Computer Vision', date: '2027-01-02', time: '10:00' },
    { subject: 'OOP', date: '2027-01-04', time: '10:00' },
    { subject: 'Computer Architecture', date: '2027-01-09', time: '10:00' },
    { subject: 'Computer Networks', date: '2027-01-11', time: '10:00' },
    { subject: 'Scientific Writing', date: '2027-01-13', time: '10:00' },
    { subject: 'Information Retrieval & Web Search', date: '2027-01-16', time: '10:00' }
  ];

  var state = {
    tasks: load('tasks', []),
    exams: load('exams', null),
    subjects: load('subjects', null),
    expenses: load('expenses', []),
    ideas: load('ideas', []),
    internships: load('internships', [])
  };

  if (state.exams === null) {
    state.exams = SEED_EXAMS.map(function (e) { return { id: uid(), subject: e.subject, date: e.date, time: e.time }; });
    save('exams', state.exams);
  }
  if (state.subjects === null) {
    state.subjects = SUBJECTS.map(function (n) { return { id: uid(), name: n, pct: 0 }; });
    save('subjects', state.subjects);
  } else {
    var migrated = false;
    state.subjects.forEach(function (s) {
      if (s.name === 'Information Retrieval') { s.name = 'Information Retrieval & Web Search'; migrated = true; }
      if (!s.id) { s.id = uid(); migrated = true; }
      /* an old percentage above zero carries over as solved out of 100 */
      if (typeof s.total !== 'number' && typeof s.solved !== 'number') {
        if (typeof s.pct === 'number' && s.pct > 0) { s.total = 100; s.solved = Math.round(s.pct); }
        else { s.total = null; s.solved = 0; }
        migrated = true;
      }
      if (typeof s.total !== 'number') s.total = null;
      if (typeof s.solved !== 'number') s.solved = 0;
    });
    if (migrated) save('subjects', state.subjects);
  }

  /* Tasks that ship with the app live in data/seed-tasks.js. Each one is dropped
     into her list once: the ids already applied are kept in ron.v1.seededTasks, so
     nothing is duplicated, and a seeded task she deletes or edits never comes back.
     They are ordinary tasks afterwards (tick, edit, delete, move to another day). */
  var seedTasks = (typeof SEED_TASKS !== 'undefined' && Array.isArray(SEED_TASKS)) ? SEED_TASKS : [];
  if (seedTasks.length) {
    var seededIds = load('seededTasks', []);
    if (!Array.isArray(seededIds)) seededIds = [];
    var haveIds = {};
    state.tasks.forEach(function (t) { haveIds[t.id] = true; });
    var seededAny = false;
    seedTasks.forEach(function (s) {
      if (!s || !s.id || seededIds.indexOf(s.id) !== -1) return;
      if (!haveIds[s.id]) {
        state.tasks.push({ id: s.id, text: s.text, done: false, date: s.date, ts: Date.now() });
        haveIds[s.id] = true;
        seededAny = true;
      }
      seededIds.push(s.id);
    });
    if (seededAny) save('tasks', state.tasks);
    save('seededTasks', seededIds);
  }

  var MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function parseLocal(ds, ts) {
    var p = ds.split('-'), t = (ts || '00:00').split(':');
    return new Date(+p[0], +p[1] - 1, +p[2], +t[0], +t[1], 0, 0);
  }
  function fmtTime(t) {
    var p = (t || '00:00').split(':'), h = +p[0], ap = h >= 12 ? 'PM' : 'AM', hh = h % 12;
    if (hh === 0) hh = 12;
    return hh + ':' + p[1] + ' ' + ap;
  }
  function daysUntil(ds) {
    var n = new Date(), a = new Date(n.getFullYear(), n.getMonth(), n.getDate()), p = ds.split('-');
    return Math.round((new Date(+p[0], +p[1] - 1, +p[2]) - a) / 86400000);
  }
  var REMIND_OPTIONS = [
    { value: '0', label: 'No reminder' }, { value: '1', label: '1 day before' },
    { value: '2', label: '2 days before' }, { value: '3', label: '3 days before' },
    { value: '7', label: '1 week before' }
  ];
  function remindLabel(d) { return d === 1 ? '1 day before' : d === 7 ? '1 week before' : d + ' days before'; }
  function fmtDT(ts) {
    var d = new Date(ts);
    return d.getDate() + ' ' + MON[d.getMonth()] + ', ' + fmtTime(pad(d.getHours()) + ':' + pad(d.getMinutes()));
  }
  function money(n) { return (Math.round(n * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' EGP'; }

  /* ---------- inline editor ---------- */
  function inlineEdit(host, fields, onSave) {
    host.textContent = '';
    host.classList.add('editing');
    var box = document.createElement('div');
    box.className = 'edit-box';
    var inputs = {};
    fields.forEach(function (f) {
      var inp;
      if (f.type === 'select') {
        inp = document.createElement('select');
        (f.options || []).forEach(function (o) {
          var op = document.createElement('option');
          op.value = o.value; op.textContent = o.label;
          inp.appendChild(op);
        });
        inp.value = f.value;
      } else {
        inp = document.createElement('input');
        inp.type = f.type || 'text';
        inp.value = f.value;
        inp.placeholder = f.placeholder || '';
        if (f.type === 'number') { inp.inputMode = 'decimal'; inp.step = '0.01'; inp.min = '0'; }
      }
      if (f.aria) inp.setAttribute('aria-label', f.aria);
      inputs[f.key] = inp;
      box.appendChild(inp);
    });
    var row = document.createElement('div');
    row.className = 'edit-actions';
    var ok = document.createElement('button');
    ok.type = 'button'; ok.className = 'mini primary'; ok.textContent = 'Save';
    var no = document.createElement('button');
    no.type = 'button'; no.className = 'mini'; no.textContent = 'Cancel';
    row.appendChild(ok); row.appendChild(no);
    box.appendChild(row);
    host.appendChild(box);
    var first = fields[0] && inputs[fields[0].key];
    if (first) { first.focus(); if (first.select) first.select(); }
    ok.addEventListener('click', function () { onSave(inputs); });
    no.addEventListener('click', function () { onSave(null); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); onSave(inputs); }
      if (e.key === 'Escape') { onSave(null); }
    });
  }

  /* ---------- nav ---------- */
  var screens = {};
  Array.prototype.forEach.call(document.querySelectorAll('.screen'), function (s) { screens[s.getAttribute('data-screen')] = s; });
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  function route(name) {
    if (!screens[name]) name = 'home';
    Object.keys(screens).forEach(function (k) { screens[k].classList.toggle('is-active', k === name); });
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-go') === name;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-current', on ? 'page' : 'false');
    });
    if (screens[name]) screens[name].scrollTop = 0;
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      var go = t.getAttribute('data-go');
      if (location.hash !== '#' + go) location.hash = go; else route(go);
    });
  });
  window.addEventListener('hashchange', function () { route(location.hash.replace('#', '')); });

  /* ---------- top bar, greeting ---------- */
  var now = new Date();
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  document.getElementById('todayLabel').textContent = DAYS[now.getDay()] + ', ' + now.getDate() + ' ' + MON[now.getMonth()];
  var h = now.getHours(), greet;
  if (h >= 5 && h < 12) greet = 'Good morning, Rona';
  else if (h >= 12 && h < 17) greet = 'Good afternoon, Rona';
  else if (h >= 17 && h < 22) greet = 'Good evening, Rona';
  else greet = 'Still up, Rona? be gentle';
  document.getElementById('greeting').textContent = greet;

  /* ---------- doll ---------- */
  var dollWrap = document.getElementById('dollWrap');
  var popLayer = document.getElementById('popLayer');
  var GLYPHS = ['\u2665', '\u2661', '\u2726', '\u2665', '\u273F'];
  function tapDoll() {
    dollWrap.classList.remove('bounce');
    void dollWrap.offsetWidth;
    dollWrap.classList.add('bounce');
    setTimeout(function () { dollWrap.classList.remove('bounce'); }, 650);
    var box = dollWrap.getBoundingClientRect(), host = popLayer.getBoundingClientRect();
    for (var i = 0; i < 7; i++) (function (i) {
      var s = document.createElement('span');
      s.className = 'heart-pop';
      s.textContent = GLYPHS[i % GLYPHS.length];
      s.style.left = (box.left - host.left + box.width * (0.15 + Math.random() * 0.7)) + 'px';
      s.style.top = (box.top - host.top + box.height * (0.22 + Math.random() * 0.55)) + 'px';
      s.style.fontSize = (15 + Math.random() * 12).toFixed(0) + 'px';
      s.style.setProperty('--dx', ((Math.random() - 0.5) * 70).toFixed(0) + 'px');
      s.style.setProperty('--rot', ((Math.random() - 0.5) * 40).toFixed(0) + 'deg');
      s.style.animationDelay = (i * 45) + 'ms';
      popLayer.appendChild(s);
      setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 1500 + i * 45);
    })(i);
  }
  dollWrap.addEventListener('click', tapDoll);
  dollWrap.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tapDoll(); }
  });

  /* ---------- tasks ---------- */
  var taskForm = document.getElementById('taskForm');
  var taskInput = document.getElementById('taskInput');
  var taskList = document.getElementById('taskList');
  var tasksCount = document.getElementById('tasksCount');
  var tasksEmpty = document.getElementById('tasksEmpty');
  var dayChips = document.getElementById('dayChips');
  var taskAllBtn = document.getElementById('taskAllBtn');

  /* A task can belong to one day: t.date = 'YYYY-MM-DD'. Tasks saved before
     days existed have no date; they show in All and never inside a day. */
  function dayKey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function todayKey() { return dayKey(new Date()); }
  function dayLabel(ds) {
    var n = daysUntil(ds);
    if (n === 0) return 'Today';
    if (n === 1) return 'Tomorrow';
    if (n === -1) return 'Yesterday';
    var d = parseLocal(ds);
    return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()];
  }
  /* null = the full list (All), otherwise the day being looked at. A day
     remembered from an earlier session opens as today instead of going stale. */
  var taskView = load('taskView', null);
  if (taskView === 'all') taskView = null;
  if (taskView && taskView < todayKey()) taskView = todayKey();
  var weekStart = (function () {
    var base = taskView ? parseLocal(taskView) : new Date();
    var d = new Date(base.getFullYear(), base.getMonth(), base.getDate());
    d.setDate(d.getDate() - d.getDay());
    return d;
  })();

  function setTaskView(v) { taskView = v; save('taskView', v); renderTasks(); }
  function shiftWeek(n) {
    weekStart = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + n * 7);
    renderTasks();
  }

  function renderDayBar() {
    dayChips.textContent = '';
    taskAllBtn.classList.toggle('is-on', !taskView);
    taskAllBtn.setAttribute('aria-pressed', taskView ? 'false' : 'true');
    var tk = todayKey();
    for (var i = 0; i < 7; i++) {
      var d = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + i);
      var key = dayKey(d);
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'day-chip' + (taskView === key ? ' is-on' : '') + (key === tk ? ' is-today' : '');
      chip.setAttribute('aria-pressed', taskView === key ? 'true' : 'false');
      chip.setAttribute('aria-label', DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()]);
      var wd = document.createElement('span');
      wd.className = 'day-wd'; wd.textContent = DAYS[d.getDay()].slice(0, 2);
      var num = document.createElement('b');
      num.className = 'day-num'; num.textContent = String(d.getDate());
      chip.appendChild(wd); chip.appendChild(num);
      chip.addEventListener('click', (function (k) { return function () { setTaskView(k); }; })(key));
      dayChips.appendChild(chip);
    }
  }
  taskAllBtn.addEventListener('click', function () { setTaskView(null); });
  document.getElementById('taskPrevWeek').addEventListener('click', function () { shiftWeek(-1); });
  document.getElementById('taskNextWeek').addEventListener('click', function () { shiftWeek(1); });

  function renderTasks() {
    var isDay = !!taskView;
    var rows = isDay ? state.tasks.filter(function (t) { return t.date === taskView; }) : state.tasks;
    taskList.textContent = '';
    rows.forEach(function (t) {
      var li = document.createElement('li');
      if (t.done) li.className = 'done';
      var btn = document.createElement('button');
      btn.className = 'check'; btn.type = 'button';
      btn.setAttribute('aria-label', t.done ? 'Mark not done' : 'Mark done');
      btn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
      btn.addEventListener('click', function () { t.done = !t.done; save('tasks', state.tasks); renderTasks(); });
      var body = document.createElement('div');
      body.className = 'task-body';
      var span = document.createElement('span');
      span.className = 'item-text'; span.textContent = t.text; span.title = 'Tap to edit';
      span.addEventListener('click', function () {
        inlineEdit(li, [
          { key: 'text', value: t.text, aria: 'Task text' },
          { key: 'date', type: 'date', value: t.date || '', aria: 'Task day' }
        ], function (inp) {
          if (inp) {
            var v = inp.text.value.trim();
            if (v) t.text = v;
            t.date = inp.date.value || null;
            save('tasks', state.tasks);
          }
          renderTasks();
        });
      });
      body.appendChild(span);
      if (!isDay && t.date) {
        var dayTag = document.createElement('span');
        dayTag.className = 'task-day';
        dayTag.textContent = dayLabel(t.date);
        body.appendChild(dayTag);
      }
      if (t.remindAt) {
        var meta = document.createElement('span');
        meta.className = 'task-meta';
        meta.textContent = 'Reminder ' + fmtDT(t.remindAt);
        body.appendChild(meta);
      }
      var bell = document.createElement('button');
      bell.type = 'button';
      bell.className = 'bell' + (t.remindAt ? ' is-on' : '');
      bell.setAttribute('aria-label', t.remindAt ? 'Reminder on, tap to turn off' : 'Remind me about this today');
      bell.title = t.remindAt ? 'Reminder on' : 'Remind me today';
      bell.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 4.2a5 5 0 0 1 5 5v4.1l1.5 2.3H5.5L7 13.3v-4a5 5 0 0 1 5-5.1z"/><path d="M10 19.2h4"/></svg>';
      bell.addEventListener('click', function () {
        if (t.remindAt) {
          t.remindAt = null; t.notified = false; save('tasks', state.tasks); renderTasks(); return;
        }
        requestNotify().then(function () {
          var at = new Date();
          at.setHours(20, 0, 0, 0);
          if (at.getTime() <= Date.now()) at = new Date(Date.now() + 10 * 60000);
          t.remindAt = at.getTime(); t.notified = false;
          save('tasks', state.tasks); renderTasks(); renderRemindBtn();
        });
      });
      var del = document.createElement('button');
      del.className = 'del'; del.type = 'button'; del.textContent = '\u00D7';
      del.setAttribute('aria-label', 'Delete task');
      del.addEventListener('click', function () {
        state.tasks = state.tasks.filter(function (x) { return x.id !== t.id; });
        save('tasks', state.tasks); renderTasks();
      });
      li.appendChild(btn); li.appendChild(body); li.appendChild(bell); li.appendChild(del);
      taskList.appendChild(li);
    });
    var done = rows.filter(function (t) { return t.done; }).length;
    if (isDay) {
      tasksCount.textContent = done + ' of ' + rows.length + ' done \u00B7 ' + dayLabel(taskView);
      taskInput.placeholder = 'Add for ' + dayLabel(taskView);
    } else {
      tasksCount.textContent = done + ' of ' + state.tasks.length + ' done \u00B7 tap a task to edit';
      taskInput.placeholder = 'What needs doing?';
    }
    tasksEmpty.textContent = isDay ? 'Nothing for this day yet. Add one above.' : 'Nothing here yet. Add your first task above.';
    tasksEmpty.hidden = rows.length > 0;
    renderDayBar();
  }
  taskForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = taskInput.value.trim();
    if (!v) return;
    var day = taskView || todayKey();
    state.tasks.unshift({ id: uid(), text: v, done: false, ts: Date.now(), date: day });
    save('tasks', state.tasks); taskInput.value = ''; renderTasks();
  });

  /* ---------- exams ---------- */
  var examForm = document.getElementById('examForm');
  var examSubject = document.getElementById('examSubject');
  var examDate = document.getElementById('examDate');
  var examTime = document.getElementById('examTime');
  var examRemind = document.getElementById('examRemind');
  var examList = document.getElementById('examList');
  var examsEmpty = document.getElementById('examsEmpty');

  SUBJECTS.forEach(function (s) { var o = document.createElement('option'); o.value = s; o.textContent = s; examSubject.appendChild(o); });

  function renderExams() {
    var rows = state.exams.slice().sort(function (a, b) { return parseLocal(a.date, a.time) - parseLocal(b.date, b.time); })
      .filter(function (e) { return daysUntil(e.date) >= 0; });
    examList.textContent = '';
    rows.forEach(function (e) {
      var li = document.createElement('li');
      var badge = document.createElement('div');
      badge.className = 'date-badge';
      var p = e.date.split('-');
      var b = document.createElement('b'); b.textContent = String(+p[2]);
      var s = document.createElement('span'); s.textContent = MONTHS[+p[1] - 1];
      badge.appendChild(b); badge.appendChild(s);
      var body = document.createElement('div');
      body.className = 'exam-body';
      var subj = document.createElement('div');
      subj.className = 'exam-subject'; subj.textContent = e.subject;
      var meta = document.createElement('div');
      meta.className = 'exam-meta';
      meta.textContent = fmtTime(e.time) + (e.remind ? ' \u00B7 reminder ' + remindLabel(e.remind) : '');
      var d = daysUntil(e.date);
      var chip = document.createElement('span');
      chip.className = 'chip' + (d <= 3 ? ' soon' : '');
      chip.textContent = d === 0 ? 'TODAY' : d === 1 ? 'TOMORROW' : 'IN ' + d + ' DAYS';
      body.appendChild(subj); body.appendChild(meta); body.appendChild(chip);
      body.title = 'Tap to edit';
      body.addEventListener('click', function () {
        inlineEdit(li, [
          { key: 'subject', value: e.subject, aria: 'Exam subject' },
          { key: 'date', type: 'date', value: e.date, aria: 'Exam date' },
          { key: 'time', type: 'time', value: e.time, aria: 'Exam time' },
          { key: 'remind', type: 'select', value: String(e.remind || 0), aria: 'Reminder', options: REMIND_OPTIONS }
        ], function (inp) {
          if (inp) {
            e.subject = inp.subject.value.trim() || e.subject;
            e.date = inp.date.value || e.date;
            e.time = inp.time.value || e.time;
            e.remind = parseInt(inp.remind.value, 10) || 0;
            e.notified = false;
            save('exams', state.exams);
          }
          renderExams();
        });
      });
      var del = document.createElement('button');
      del.className = 'del'; del.type = 'button'; del.textContent = '\u00D7';
      del.setAttribute('aria-label', 'Delete exam');
      del.addEventListener('click', function () {
        state.exams = state.exams.filter(function (x) { return x.id !== e.id; });
        save('exams', state.exams); renderExams();
      });
      li.appendChild(badge); li.appendChild(body); li.appendChild(del);
      examList.appendChild(li);
    });
    examsEmpty.hidden = rows.length > 0;
  }
  examForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!examDate.value || !examTime.value) return;
    state.exams.push({
      id: uid(), subject: examSubject.value, date: examDate.value, time: examTime.value,
      remind: parseInt(examRemind.value, 10) || 0, notified: false
    });
    save('exams', state.exams);
    examDate.value = ''; examTime.value = '';
    renderExams();
  });

  /* ---------- subjects ---------- */
  var subjectList = document.getElementById('subjectList');
  var subjectForm = document.getElementById('subjectForm');
  var subjectInput = document.getElementById('subjectInput');

  /* A subject keeps two numbers: a total (how much there is) and how much of it
     is solved. The bar fills from solved over total. Older builds stored a
     single percentage (s.pct); a subject with a percentage above zero becomes
     total 100 and solved equal to that percentage, so her bar looks the same as
     before, and a subject left at 0 starts with no total set. Nothing else on
     the subject is touched and the key stays ron.v1.subjects. */
  function totalOf(s) { return (typeof s.total === 'number' && s.total > 0) ? s.total : null; }
  function solvedOf(s) { return (typeof s.solved === 'number' && s.solved > 0) ? s.solved : 0; }
  function fillPct(s) {
    var t = totalOf(s);
    if (!t) return 0;
    var p = Math.round(solvedOf(s) / t * 100);
    return p > 100 ? 100 : (p < 0 ? 0 : p);
  }
  function stepSolved(s, by) {
    var t = totalOf(s), v = solvedOf(s) + by;
    if (v < 0) v = 0;
    if (t && v > t) v = t;
    s.solved = v;
    save('subjects', state.subjects);
    renderSubjects();
  }

  function renderSubjects() {
    subjectList.textContent = '';
    state.subjects.forEach(function (s) {
      var card = document.createElement('div');
      card.className = 'subject-card';

      var top = document.createElement('div');
      top.className = 'subject-top';
      var name = document.createElement('div');
      name.className = 'subject-name'; name.textContent = s.name; name.title = 'Tap to rename';
      var del = document.createElement('button');
      del.className = 'del tiny'; del.type = 'button'; del.textContent = '\u00D7';
      del.setAttribute('aria-label', 'Remove subject');
      del.addEventListener('click', function () {
        state.subjects = state.subjects.filter(function (x) { return x.id !== s.id; });
        save('subjects', state.subjects); renderSubjects();
      });
      top.appendChild(name); top.appendChild(del);

      var nums = document.createElement('div');
      nums.className = 'subject-nums';
      var t = totalOf(s);
      var totalBox = document.createElement('button');
      totalBox.type = 'button';
      totalBox.className = 'snum' + (t ? '' : ' is-unset');
      totalBox.setAttribute('aria-label', s.name + ' total');
      totalBox.title = 'Tap to change';
      var tl = document.createElement('span');
      tl.className = 'snum-label'; tl.textContent = 'Total';
      var tv = document.createElement('span');
      tv.className = 'snum-val'; tv.textContent = t ? String(t) : 'Set';
      totalBox.appendChild(tl); totalBox.appendChild(tv);
      totalBox.addEventListener('click', function () {
        inlineEdit(card, [{ key: 'total', type: 'number', value: t ? String(t) : '', aria: 'Total' }], function (box) {
          if (box) {
            var v = parseFloat(box.total.value);
            s.total = (isFinite(v) && v > 0) ? Math.round(v) : null;
            if (s.solved > (s.total || Infinity)) s.solved = s.total;
            save('subjects', state.subjects);
          }
          renderSubjects();
        });
      });

      var solvedBox = document.createElement('button');
      solvedBox.type = 'button';
      solvedBox.className = 'snum';
      solvedBox.setAttribute('aria-label', s.name + ' solved');
      solvedBox.title = 'Tap to change';
      var sl = document.createElement('span');
      sl.className = 'snum-label'; sl.textContent = 'Solved';
      var sv = document.createElement('span');
      sv.className = 'snum-val'; sv.textContent = String(solvedOf(s));
      solvedBox.appendChild(sl); solvedBox.appendChild(sv);
      solvedBox.addEventListener('click', function () {
        inlineEdit(card, [{ key: 'solved', type: 'number', value: String(solvedOf(s)), aria: 'Solved' }], function (box) {
          if (box) {
            var v = parseFloat(box.solved.value);
            if (isFinite(v) && v >= 0) {
              var tt = totalOf(s);
              s.solved = Math.round(v);
              if (tt && s.solved > tt) s.solved = tt;
            }
            save('subjects', state.subjects);
          }
          renderSubjects();
        });
      });
      nums.appendChild(totalBox); nums.appendChild(solvedBox);

      var row = document.createElement('div');
      row.className = 'subject-bar-row';
      var minus = document.createElement('button');
      minus.type = 'button'; minus.className = 'step'; minus.textContent = '\u2212';
      minus.setAttribute('aria-label', 'One less solved');
      minus.disabled = solvedOf(s) <= 0;
      minus.addEventListener('click', function () { stepSolved(s, -1); });
      var bar = document.createElement('div');
      bar.className = 'subject-bar';
      var fill = document.createElement('div');
      fill.className = 'subject-fill';
      fill.style.width = fillPct(s) + '%';
      bar.appendChild(fill);
      var plus = document.createElement('button');
      plus.type = 'button'; plus.className = 'step'; plus.textContent = '+';
      plus.setAttribute('aria-label', 'One more solved');
      plus.disabled = !!t && solvedOf(s) >= t;
      plus.addEventListener('click', function () { stepSolved(s, 1); });
      row.appendChild(minus); row.appendChild(bar);
      if (t) {
        var pc = document.createElement('span');
        pc.className = 'subject-pct'; pc.textContent = fillPct(s) + '%';
        row.appendChild(pc);
      }
      row.appendChild(plus);

      card.appendChild(top); card.appendChild(nums); card.appendChild(row);

      if (!t) {
        var hint = document.createElement('p');
        hint.className = 'subject-hint';
        hint.textContent = 'Set a total to see progress.';
        card.appendChild(hint);
      }

      var foot = document.createElement('div');
      foot.className = 'subject-foot';
      var link = document.createElement('a');
      link.className = 'practice';
      link.href = PRACTICE_URL; link.target = '_blank'; link.rel = 'noopener noreferrer';
      link.textContent = 'Practice \u2197';
      foot.appendChild(link);
      card.appendChild(foot);

      name.addEventListener('click', function () {
        inlineEdit(card, [{ key: 'name', value: s.name, aria: 'Subject name' }], function (inp) {
          if (inp) { var v = inp.name.value.trim(); if (v) { s.name = v; save('subjects', state.subjects); } }
          renderSubjects();
        });
      });
      subjectList.appendChild(card);
    });
  }
  if (subjectForm) subjectForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = subjectInput.value.trim();
    if (!v) return;
    state.subjects.push({ id: uid(), name: v, pct: 0 });
    save('subjects', state.subjects); subjectInput.value = ''; renderSubjects();
  });

  /* ---------- expenses ---------- */
  var expenseForm = document.getElementById('expenseForm');
  var expenseAmount = document.getElementById('expenseAmount');
  var expenseNote = document.getElementById('expenseNote');
  var expenseList = document.getElementById('expenseList');
  var expensesEmpty = document.getElementById('expensesEmpty');
  var expenseMonth = document.getElementById('expenseMonth');
  var moneyCard = document.getElementById('moneyCard');
  /* Money is two balances she sets herself: cash and visa (key ron.v1.money).
     Older builds kept a single number under that key; it is read as the cash
     balance, and the key only becomes an object the next time she changes one.
     Every expense carries pay: 'cash' | 'visa' and comes out of that balance only.
     Expenses saved before this change have no pay; they count as cash. */
  var moneyRaw = load('money', null);
  var bal = { cash: null, visa: null };
  if (typeof moneyRaw === 'number') {
    bal.cash = moneyRaw;
  } else if (moneyRaw && typeof moneyRaw === 'object') {
    if (typeof moneyRaw.cash === 'number') bal.cash = moneyRaw.cash;
    if (typeof moneyRaw.visa === 'number') bal.visa = moneyRaw.visa;
  }
  function saveMoney() { save('money', { cash: bal.cash, visa: bal.visa }); }
  function payOf(x) { return x.pay === 'visa' ? 'visa' : 'cash'; }
  function spentOn(kind) {
    return state.expenses.reduce(function (a, b) { return payOf(b) === kind ? a + b.amount : a; }, 0);
  }

  var payToggle = document.getElementById('payToggle');
  var payChoice = 'cash';
  if (payToggle) {
    payToggle.addEventListener('click', function (e) {
      var btn = e.target.closest('.pay-opt');
      if (!btn) return;
      payChoice = btn.getAttribute('data-pay') === 'visa' ? 'visa' : 'cash';
      Array.prototype.forEach.call(payToggle.querySelectorAll('.pay-opt'), function (b) {
        var on = b === btn;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    });
  }

  function monthKey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1); }
  function fmtNum(n) { return (Math.round(n * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }); }
  function fig(label, value, extra) {
    var d = document.createElement('div');
    d.className = 'fig' + (extra ? ' ' + extra : '');
    var l = document.createElement('span');
    l.className = 'fig-label'; l.textContent = label;
    var v = document.createElement('span');
    v.className = 'fig-value'; v.textContent = value;
    d.appendChild(l); d.appendChild(v);
    return d;
  }

  /* One balance box: tap it to change that balance, the way the single number used to work. */
  function balTile(kind) {
    var name = kind === 'visa' ? 'Visa' : 'Cash';
    var set = typeof bal[kind] === 'number';
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'fig bal' + (set ? '' : ' is-unset');
    b.title = 'Tap to change';
    b.setAttribute('aria-label', name + ' balance');
    var l = document.createElement('span');
    l.className = 'fig-label'; l.textContent = name;
    var v = document.createElement('span');
    v.className = 'fig-value';
    v.textContent = set ? fmtNum(bal[kind]) : 'Set';
    var f = document.createElement('span');
    f.className = 'bal-left';
    f.textContent = set ? 'left ' + fmtNum(bal[kind] - spentOn(kind)) : 'tap to set';
    b.appendChild(l); b.appendChild(v); b.appendChild(f);
    b.addEventListener('click', function () {
      inlineEdit(b.parentNode, [{ key: 'amount', type: 'number', value: set ? String(bal[kind]) : '', aria: name + ' balance' }], function (box) {
        if (box) {
          var nv = parseFloat(box.amount.value);
          if (isFinite(nv) && nv >= 0) { bal[kind] = nv; saveMoney(); }
        }
        renderExpenses();
      });
    });
    return b;
  }

  function renderExpenses() {
    var n = new Date(), mk = monthKey(n);
    expenseMonth.textContent = MON[n.getMonth()] + ' ' + n.getFullYear();
    var monthRows = state.expenses.filter(function (x) { return monthKey(new Date(x.ts)) === mk; });
    var spentMonth = monthRows.reduce(function (a, b) { return a + b.amount; }, 0);
    var spentCash = spentOn('cash'), spentVisa = spentOn('visa');
    var spentAll = spentCash + spentVisa;
    var hasCash = typeof bal.cash === 'number', hasVisa = typeof bal.visa === 'number';
    var total = (hasCash ? bal.cash : 0) + (hasVisa ? bal.visa : 0);
    var left = total - (hasCash ? spentCash : 0) - (hasVisa ? spentVisa : 0);

    moneyCard.textContent = '';
    moneyCard.classList.remove('editing');
    var head = document.createElement('div');
    head.className = 'money-top';
    var label = document.createElement('span');
    label.className = 'money-label';
    label.textContent = 'Balances \u00B7 EGP';
    head.appendChild(label);
    moneyCard.appendChild(head);

    if (!hasCash && !hasVisa) {
      var form = document.createElement('form');
      form.className = 'budget-form is-two';
      var inpC = document.createElement('input');
      inpC.type = 'number'; inpC.inputMode = 'decimal'; inpC.min = '0'; inpC.step = '0.01';
      inpC.placeholder = 'Cash';
      inpC.setAttribute('aria-label', 'Cash balance');
      var inpV = document.createElement('input');
      inpV.type = 'number'; inpV.inputMode = 'decimal'; inpV.min = '0'; inpV.step = '0.01';
      inpV.placeholder = 'Visa';
      inpV.setAttribute('aria-label', 'Visa balance');
      var btn = document.createElement('button');
      btn.type = 'submit'; btn.className = 'mini primary'; btn.textContent = 'Set';
      form.appendChild(inpC); form.appendChild(inpV); form.appendChild(btn);
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var c = parseFloat(inpC.value), v = parseFloat(inpV.value), any = false;
        if (isFinite(c) && c >= 0) { bal.cash = c; any = true; }
        if (isFinite(v) && v >= 0) { bal.visa = v; any = true; }
        if (!any) { inpC.focus(); return; }
        saveMoney(); renderExpenses();
      });
      moneyCard.appendChild(form);
      var hint = document.createElement('p');
      hint.className = 'money-hint';
      hint.textContent = 'Set what you have in cash and on visa. Every expense comes out of the one you pick, and you can change either balance any time.';
      moneyCard.appendChild(hint);
    } else {
      var tiles = document.createElement('div');
      tiles.className = 'figures is-two';
      tiles.appendChild(balTile('cash'));
      tiles.appendChild(balTile('visa'));
      moneyCard.appendChild(tiles);

      var figs = document.createElement('div');
      figs.className = 'figures is-two is-totals';
      figs.appendChild(fig('Spent', fmtNum(spentAll), ''));
      figs.appendChild(fig('Left', fmtNum(left), 'left' + (left < 0 ? ' is-over' : (total > 0 && left <= total * 0.2 ? ' is-low' : ''))));
      moneyCard.appendChild(figs);

      var sub = document.createElement('p');
      sub.className = 'money-sub';
      sub.textContent = 'This month: ' + fmtNum(spentMonth) + ' EGP spent \u00B7 ' + monthRows.length +
        (monthRows.length === 1 ? ' expense' : ' expenses');
      moneyCard.appendChild(sub);

      var nh = document.createElement('p');
      nh.className = 'money-hint';
      nh.textContent = (!hasCash || !hasVisa)
        ? 'Tap the ' + (hasCash ? 'visa' : 'cash') + ' box to set that balance too.'
        : 'Tap cash or visa to change that balance.';
      moneyCard.appendChild(nh);
    }

    /* grouped list, newest month first, older months kept */
    expenseList.textContent = '';
    var groups = {};
    state.expenses.forEach(function (x) {
      var k = monthKey(new Date(x.ts));
      if (!groups[k]) groups[k] = [];
      groups[k].push(x);
    });
    Object.keys(groups).sort().reverse().forEach(function (k) {
      var items = groups[k];
      var total = items.reduce(function (a, b) { return a + b.amount; }, 0);
      var parts = k.split('-');
      var wrap = document.createElement('div');
      wrap.className = 'exp-group';
      var gh = document.createElement('div');
      gh.className = 'exp-group-head';
      var t1 = document.createElement('span');
      t1.textContent = (k === mk ? 'This month \u00B7 ' : '') + MON[+parts[1] - 1] + ' ' + parts[0];
      var t2 = document.createElement('span');
      t2.textContent = fmtNum(total) + ' EGP';
      gh.appendChild(t1); gh.appendChild(t2);
      var ul = document.createElement('ul');
      ul.className = 'list';
      items.forEach(function (x) {
        var li = document.createElement('li');
        var body = document.createElement('div');
        body.className = 'item-text'; body.title = 'Tap to edit';
        var note = document.createElement('span');
        note.textContent = x.note || 'Expense';
        var d = new Date(x.ts);
        var when = document.createElement('span');
        when.className = 'expense-date';
        when.textContent = d.getDate() + ' ' + MON[d.getMonth()];
        var paid = payOf(x);
        var pill = document.createElement('span');
        pill.className = 'pay' + (paid === 'visa' ? ' is-visa' : '');
        pill.textContent = paid === 'visa' ? 'Visa' : 'Cash';
        body.appendChild(note); body.appendChild(pill); body.appendChild(when);
        body.addEventListener('click', function () {
          inlineEdit(li, [
            { key: 'amount', type: 'number', value: String(x.amount), aria: 'Amount' },
            { key: 'note', value: x.note, placeholder: 'Note', aria: 'Note' },
            { key: 'pay', type: 'select', value: paid, aria: 'Paid with',
              options: [{ value: 'cash', label: 'Cash' }, { value: 'visa', label: 'Visa' }] }
          ], function (box) {
            if (box) {
              var a = parseFloat(box.amount.value);
              if (isFinite(a) && a > 0) x.amount = a;
              x.note = box.note.value.trim();
              x.pay = box.pay.value === 'visa' ? 'visa' : 'cash';
              save('expenses', state.expenses);
            }
            renderExpenses();
          });
        });
        var amt = document.createElement('span');
        amt.className = 'amount'; amt.textContent = fmtNum(x.amount) + ' EGP';
        var del = document.createElement('button');
        del.className = 'del'; del.type = 'button'; del.textContent = '\u00D7';
        del.setAttribute('aria-label', 'Delete expense');
        del.addEventListener('click', function () {
          state.expenses = state.expenses.filter(function (y) { return y.id !== x.id; });
          save('expenses', state.expenses); renderExpenses();
        });
        li.appendChild(body); li.appendChild(amt); li.appendChild(del);
        ul.appendChild(li);
      });
      wrap.appendChild(gh); wrap.appendChild(ul);
      expenseList.appendChild(wrap);
    });
    expensesEmpty.hidden = state.expenses.length > 0;
  }
  expenseForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var amt = parseFloat(expenseAmount.value);
    if (!isFinite(amt) || amt <= 0) return;
    state.expenses.unshift({ id: uid(), amount: amt, note: expenseNote.value.trim(), pay: payChoice, ts: Date.now() });
    save('expenses', state.expenses);
    expenseAmount.value = ''; expenseNote.value = '';
    renderExpenses();
  });

  /* ---------- ideas ---------- */
  var ideaForm = document.getElementById('ideaForm');
  var ideaInput = document.getElementById('ideaInput');
  var ideaList = document.getElementById('ideaList');
  var ideasEmpty = document.getElementById('ideasEmpty');
  function renderIdeas() {
    ideaList.textContent = '';
    state.ideas.forEach(function (x) {
      var li = document.createElement('li');
      var txt = document.createElement('span');
      txt.className = 'idea-text'; txt.textContent = x.text; txt.title = 'Tap to edit';
      txt.addEventListener('click', function () {
        inlineEdit(li, [{ key: 'text', value: x.text, aria: 'Note text' }], function (inp) {
          if (inp) { var v = inp.text.value.trim(); if (v) { x.text = v; save('ideas', state.ideas); } }
          renderIdeas();
        });
      });
      var t = document.createElement('span');
      t.className = 'idea-time';
      var d = new Date(x.ts);
      t.textContent = d.getDate() + ' ' + MON[d.getMonth()].toUpperCase() + ' \u00B7 ' + fmtTime(pad(d.getHours()) + ':' + pad(d.getMinutes()));
      var del = document.createElement('button');
      del.className = 'del'; del.type = 'button'; del.textContent = '\u00D7';
      del.setAttribute('aria-label', 'Delete note');
      del.addEventListener('click', function () {
        state.ideas = state.ideas.filter(function (y) { return y.id !== x.id; });
        save('ideas', state.ideas); renderIdeas();
      });
      li.appendChild(txt); li.appendChild(t); li.appendChild(del);
      ideaList.appendChild(li);
    });
    ideasEmpty.hidden = state.ideas.length > 0;
  }
  ideaForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = ideaInput.value.trim();
    if (!v) return;
    state.ideas.unshift({ id: uid(), text: v, ts: Date.now() });
    save('ideas', state.ideas); ideaInput.value = ''; renderIdeas();
  });

  /* ---------- reminders ---------- */
  /* Notifications only fire while this page is alive (open, or in the background
     with the phone still running it). Nothing is scheduled by the operating
     system, so a fully closed app stays silent - the UI says so. */
  function canNotify() { return typeof Notification !== 'undefined'; }
  function permission() { return canNotify() ? Notification.permission : 'unsupported'; }
  function requestNotify() {
    if (!canNotify()) return Promise.resolve('unsupported');
    if (Notification.permission !== 'default') return Promise.resolve(Notification.permission);
    try { return Notification.requestPermission(); } catch (e) { return Promise.resolve('denied'); }
  }
  function showNotification(title, body, tag) {
    if (permission() !== 'granted') return;
    var opts = { body: body, icon: 'icon-192.png', badge: 'icon-192.png', tag: tag };
    function plain() { try { new Notification(title, opts); } catch (e) {} }
    if (navigator.serviceWorker && navigator.serviceWorker.ready) {
      navigator.serviceWorker.ready.then(function (reg) {
        if (reg && reg.showNotification) { try { reg.showNotification(title, opts); } catch (e) { plain(); } }
        else plain();
      }).catch(plain);
    } else plain();
  }
  function examRemindAt(e) {
    if (!e.remind) return null;
    var t = parseLocal(e.date, '19:00');
    t.setDate(t.getDate() - e.remind);
    return t.getTime();
  }
  function checkReminders() {
    var now = Date.now(), changedTasks = false, changedExams = false;
    state.tasks.forEach(function (t) {
      if (t.remindAt && !t.done && !t.notified && t.remindAt <= now) {
        showNotification('Task: ' + t.text, 'Still on your list for today.', 'task-' + t.id);
        t.notified = true; changedTasks = true;
      }
    });
    state.exams.forEach(function (e) {
      var at = examRemindAt(e);
      if (at && !e.notified && at <= now && daysUntil(e.date) >= 0) {
        var d = daysUntil(e.date);
        showNotification('Exam ' + (d === 0 ? 'today' : 'in ' + d + (d === 1 ? ' day' : ' days')),
          e.subject + ' \u00B7 ' + fmtTime(e.time), 'exam-' + e.id);
        e.notified = true; changedExams = true;
      }
    });
    if (changedTasks) { save('tasks', state.tasks); renderTasks(); }
    if (changedExams) { save('exams', state.exams); renderExams(); }
  }
  var remindBtn = document.getElementById('remindBtn');
  function renderRemindBtn() {
    var p = permission();
    if (p === 'granted') { remindBtn.textContent = 'On'; remindBtn.disabled = true; remindBtn.classList.add('is-on'); }
    else if (p === 'denied') { remindBtn.textContent = 'Blocked'; remindBtn.disabled = true; }
    else if (p === 'unsupported') { remindBtn.textContent = 'Not supported'; remindBtn.disabled = true; }
    else { remindBtn.textContent = 'Turn on'; remindBtn.disabled = false; }
  }
  remindBtn.addEventListener('click', function () {
    requestNotify().then(function (res) {
      renderRemindBtn();
      if (res === 'granted') showNotification('Reminders are on', 'RON will nudge you while the app is open.', 'welcome');
    });
  });
  setInterval(checkReminders, 30000);
  setTimeout(checkReminders, 2500);

  /* ---------- internships ---------- */
  /* The published opportunities come from data/internships.js:
       const INTERNSHIPS = [{ name, org, note, deadline: 'YYYY-MM-DD', link,
                              mode: 'online'|'offline', place: 'egypt'|'abroad' }]
     Edit that file to change what she sees. On her device she can add her own
     (localStorage "ron.v1.internships", same shape plus an id) and hide any that
     came from the file (localStorage "ron.v1.internHidden", keys "name|deadline").
     Deleting a file entry never edits the file; it only hides it on her phone. */
  var fileInternships = (typeof INTERNSHIPS !== 'undefined' && Array.isArray(INTERNSHIPS)) ? INTERNSHIPS : [];
  var myInternships = load('internships', []);
  var hiddenInternships = load('internHidden', []);

  var internForm = document.getElementById('internForm');
  var internToggle = document.getElementById('internToggle');
  var internName = document.getElementById('internName');
  var internOrg = document.getElementById('internOrg');
  var internNote = document.getElementById('internNote');
  var internDeadline = document.getElementById('internDeadline');
  var internLink = document.getElementById('internLink');
  var internMode = document.getElementById('internMode');
  var internPlace = document.getElementById('internPlace');
  var internList = document.getElementById('internList');
  var internsEmpty = document.getElementById('internsEmpty');
  var internCount = document.getElementById('internCount');

  function fileKey(x) { return (x.name || '') + '|' + (x.deadline || ''); }
  function allInternships() {
    var out = [];
    fileInternships.forEach(function (x) {
      if (hiddenInternships.indexOf(fileKey(x)) === -1) {
        out.push({ id: 'file:' + fileKey(x), fromFile: true, name: x.name, org: x.org, note: x.note, deadline: x.deadline, link: x.link, mode: x.mode, place: x.place });
      }
    });
    myInternships.forEach(function (x) {
      out.push({ id: x.id, fromFile: false, name: x.name, org: x.org, note: x.note, deadline: x.deadline, link: x.link, mode: x.mode, place: x.place });
    });
    return out;
  }

  /* Filter chips: All, then the two tags every entry carries - online/offline
     and Egypt/abroad. One at a time; All shows everything. */
  var internFilter = 'all';
  function matchesFilter(x) {
    if (internFilter === 'all') return true;
    if (internFilter === 'online' || internFilter === 'offline') return x.mode === internFilter;
    return x.place === internFilter;
  }
  var internFilters = document.getElementById('internFilters');
  if (internFilters) {
    internFilters.addEventListener('click', function (e) {
      var btn = e.target.closest('.ifilter');
      if (!btn) return;
      internFilter = btn.getAttribute('data-filter') || 'all';
      Array.prototype.forEach.call(internFilters.querySelectorAll('.ifilter'), function (b) {
        var on = b === btn;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      renderInternships();
    });
  }

  function internRow(x) {
    var d = x.deadline ? daysUntil(x.deadline) : null;
    var li = document.createElement('li');
    if (d !== null && d <= 7) li.className = 'is-urgent';

    var head = document.createElement('div');
    head.className = 'intern-head';
    var titles = document.createElement('div');
    titles.className = 'intern-titles';
    if (!x.fromFile) titles.title = 'Tap to edit';
    var nm = document.createElement('div');
    nm.className = 'intern-name'; nm.textContent = x.name || 'Opportunity';
    titles.appendChild(nm);
    if (x.org) {
      var org = document.createElement('div');
      org.className = 'intern-org'; org.textContent = x.org;
      titles.appendChild(org);
    }
    var del = document.createElement('button');
    del.className = 'del'; del.type = 'button'; del.textContent = '\u00D7';
    del.setAttribute('aria-label', x.fromFile ? 'Hide this opportunity' : 'Delete opportunity');
    del.title = x.fromFile ? 'Hide on this phone' : 'Delete';
    del.addEventListener('click', function () {
      if (x.fromFile) {
        hiddenInternships.push(fileKey(x));
        save('internHidden', hiddenInternships);
      } else {
        myInternships = myInternships.filter(function (y) { return y.id !== x.id; });
        save('internships', myInternships);
      }
      renderInternships();
    });
    head.appendChild(titles); head.appendChild(del);
    li.appendChild(head);

    if (x.note) {
      var note = document.createElement('p');
      note.className = 'intern-note'; note.textContent = x.note;
      li.appendChild(note);
    }

    var foot = document.createElement('div');
    foot.className = 'intern-foot';
    if (x.mode) {
      var mt = document.createElement('span');
      mt.className = 'tag' + (x.mode === 'offline' ? ' is-offline' : '');
      mt.textContent = x.mode === 'offline' ? 'Offline' : 'Online';
      foot.appendChild(mt);
    }
    if (x.place) {
      var pt = document.createElement('span');
      pt.className = 'tag is-place';
      pt.textContent = x.place === 'egypt' ? 'Egypt' : 'Abroad';
      foot.appendChild(pt);
    }
    var chip = document.createElement('span');
    if (d === null) { chip.className = 'chip closed'; chip.textContent = 'NO DEADLINE'; }
    else if (d < 0) { chip.className = 'chip closed'; chip.textContent = 'CLOSED'; }
    else if (d === 0) { chip.className = 'chip urgent'; chip.textContent = 'CLOSES TODAY'; }
    else if (d === 1) { chip.className = 'chip urgent'; chip.textContent = 'CLOSES TOMORROW'; }
    else { chip.className = 'chip' + (d <= 7 ? ' urgent' : ''); chip.textContent = 'CLOSES IN ' + d + ' DAYS'; }
    foot.appendChild(chip);
    if (x.deadline) {
      var when = document.createElement('span');
      when.className = 'intern-when';
      var pp = x.deadline.split('-');
      when.textContent = 'by ' + (+pp[2]) + ' ' + MON[+pp[1] - 1];
      foot.appendChild(when);
    }
    if (x.link) {
      var a = document.createElement('a');
      a.className = 'intern-open';
      a.href = x.link; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.textContent = 'Open \u2197';
      foot.appendChild(a);
    }
    li.appendChild(foot);

    if (!x.fromFile) {
      titles.addEventListener('click', function () {
        inlineEdit(li, [
          { key: 'name', value: x.name || '', aria: 'Opportunity' },
          { key: 'org', value: x.org || '', placeholder: 'Organisation', aria: 'Organisation' },
          { key: 'note', value: x.note || '', placeholder: 'Note', aria: 'Note' },
          { key: 'deadline', type: 'date', value: x.deadline || '', aria: 'Deadline' },
          { key: 'mode', type: 'select', value: x.mode || 'online', aria: 'Online or offline',
            options: [{ value: 'online', label: 'Online' }, { value: 'offline', label: 'Offline' }] },
          { key: 'place', type: 'select', value: x.place || 'egypt', aria: 'Egypt or abroad',
            options: [{ value: 'egypt', label: 'Egypt' }, { value: 'abroad', label: 'Abroad' }] },
          { key: 'link', value: x.link || '', placeholder: 'https://...', aria: 'Link' }
        ], function (box) {
          if (box) {
            var v = box.name.value.trim();
            if (v) x.name = v;
            x.org = box.org.value.trim();
            x.note = box.note.value.trim();
            x.deadline = box.deadline.value || x.deadline;
            x.mode = box.mode.value === 'offline' ? 'offline' : 'online';
            x.place = box.place.value === 'abroad' ? 'abroad' : 'egypt';
            x.link = box.link.value.trim();
            /* the row is a copy of the stored entry, so write the edits back to it */
            var src = myInternships.filter(function (y) { return y.id === x.id; })[0];
            if (src) {
              src.name = x.name; src.org = x.org; src.note = x.note;
              src.deadline = x.deadline; src.link = x.link;
              src.mode = x.mode; src.place = x.place;
            }
            save('internships', myInternships);
          }
          renderInternships();
        });
      });
    }
    return li;
  }

  function renderInternships() {
    var rows = allInternships().filter(matchesFilter).map(function (x) {
      return { x: x, d: x.deadline ? daysUntil(x.deadline) : null };
    });
    var up = rows.filter(function (r) { return r.d !== null && r.d >= 0; }).sort(function (a, b) { return a.d - b.d; });
    var past = rows.filter(function (r) { return r.d !== null && r.d < 0; }).sort(function (a, b) { return b.d - a.d; });
    var none = rows.filter(function (r) { return r.d === null; });
    var ordered = up.concat(past, none);
    internList.textContent = '';
    ordered.forEach(function (r) { internList.appendChild(internRow(r.x)); });
    var head = internFilter === 'all' ? '' : internFilter.charAt(0).toUpperCase() + internFilter.slice(1) + ' \u00B7 ';
    internCount.textContent = head + (up.length ? up.length + ' open \u00B7 nearest deadline first' : 'nearest deadline first');
    internsEmpty.textContent = internFilter === 'all'
      ? 'No opportunities saved yet.'
      : 'Nothing tagged ' + internFilter + ' yet.';
    internsEmpty.hidden = ordered.length > 0;
  }
  internToggle.addEventListener('click', function () {
    var hidden = internForm.classList.toggle('is-hidden');
    internToggle.textContent = hidden ? '+ Add one myself' : '\u00D7 Close';
    if (!hidden) internName.focus();
  });
  internForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = internName.value.trim();
    if (!name || !internDeadline.value) return;
    myInternships.push({
      id: uid(), name: name, org: internOrg.value.trim(), note: internNote.value.trim(),
      deadline: internDeadline.value, link: internLink.value.trim(),
      mode: internMode.value === 'offline' ? 'offline' : 'online',
      place: internPlace.value === 'abroad' ? 'abroad' : 'egypt'
    });
    save('internships', myInternships);
    internForm.reset();
    internForm.classList.add('is-hidden');
    internToggle.textContent = '+ Add one myself';
    renderInternships();
  });

  renderTasks(); renderExams(); renderSubjects(); renderExpenses(); renderIdeas(); renderInternships(); renderRemindBtn();
  route(location.hash.replace('#', '') || 'home');

  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
