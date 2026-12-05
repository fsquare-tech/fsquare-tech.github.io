/* F Square Tech: Book a call + Send an inquiry */
(function () {
  'use strict';
  var C = window.FSQ_CONFIG, d = document;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var qs = new URLSearchParams(location.search);
  var book = $('[data-book]'), inq = $('[data-inq]');
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var emailOK = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); };
  var val = function (f, n) { var e = f.elements[n]; return e ? String(e.value || '').trim() : ''; };
  var all = function (f, n) { return $$('input[name="' + n + '"]:checked', f).map(function (i) { return i.value; }); };
  var mode = 'book';

  /* ---------- stepper ---------- */
  function stepper(form) {
    var st = $$('.st', form), bars = $$('.prog i', form), api = { i: 0 };
    api.go = function (n) {
      api.i = n; st.forEach(function (s, k) { s.classList.toggle('on', k === n); });
      bars.forEach(function (b, k) { b.classList.toggle('on', k <= n); });
      var top = form.getBoundingClientRect().top + scrollY - 96; if (scrollY > top) scrollTo({ top: top, behavior: 'smooth' });
      var h = $('h2', st[n]); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
      sheet();
    };
    api.check = function () {
      var ok = true, first;
      $$('[data-req]', st[api.i]).forEach(function (f) {
        var k = f.dataset.req, good;
        if (k === 'goal') good = all(form, 'goal').length > 0;
        else if (k === 'email') good = emailOK($('input', f).value);
        else { var e = $('input,textarea', f); good = e.value.trim().length >= (k === 'details' ? 10 : 2); }
        f.classList.toggle('bad', !good); if (!good) { ok = false; first = first || f; }
      });
      if (first) { var e = $('input,textarea', first); if (e) e.focus(); }
      return ok;
    };
    form.addEventListener('click', function (e) {
      if (e.target.closest('[data-next]')) { if (api.check() && (!api.gate || api.gate())) api.go(api.i + 1); }
      if (e.target.closest('[data-back]')) api.go(api.i - 1);
    });
    form.addEventListener('input', function (e) { var f = e.target.closest('.bad'); if (f) f.classList.remove('bad'); sheet(); });
    form.addEventListener('change', function (e) { var f = e.target.closest('.bad'); if (f) f.classList.remove('bad'); sheet(); });
    return api;
  }
  var sb = stepper(book), si = stepper(inq);

  /* ---------- modes ---------- */
  function setMode(m) {
    mode = m;
    $$('.mode[data-mode]').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.mode === m)); });
    book.hidden = m !== 'book'; inq.hidden = m !== 'inquiry';
    try { var u = new URL(location.href); u.searchParams.set('mode', m); history.replaceState(null, '', u); } catch (e) {}
    sheet();
  }
  $$('.mode[data-mode]').forEach(function (b) { b.addEventListener('click', function () { setMode(b.dataset.mode); }); });

  /* ---------- time helpers ---------- */
  var zones; try { zones = Intl.supportedValuesOf('timeZone'); } catch (e) { zones = ['UTC', 'America/New_York', 'America/Chicago', 'America/Los_Angeles', 'Europe/London', 'Europe/Paris', 'Africa/Johannesburg', 'Asia/Dubai', 'Asia/Kolkata', 'Asia/Singapore', 'Australia/Sydney']; }
  var guess = 'UTC'; try { guess = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) {}
  if (zones.indexOf(guess) < 0) zones.unshift(guess);
  var tzEl = $('#b-tz');
  tzEl.innerHTML = zones.map(function (z) { return '<option value="' + z + '"' + (z === guess ? ' selected' : '') + '>' + z.replace(/_/g, ' ') + '</option>'; }).join('');
  function offset(ts, tz) {
    var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(new Date(ts)).forEach(function (x) { p[x.type] = +x.value; });
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ts / 1000) * 1000;
  }
  function toUTC(y, m, dd, h, mi, tz) { var g = Date.UTC(y, m, dd, h, mi), t = g - offset(g, tz); return g - offset(t, tz); }
  function todayIn(tz) { var o = offset(Date.now(), tz), x = new Date(Date.now() + o); return { y: x.getUTCFullYear(), m: x.getUTCMonth(), d: x.getUTCDate() }; }
  var fmtT = function (ts, tz) { return new Date(ts).toLocaleTimeString('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' }); };
  var fmtD = function (ts, tz) { return new Date(ts).toLocaleDateString('en-US', { timeZone: tz, weekday: 'long', month: 'long', day: 'numeric' }); };
  var iso = function (y, m, dd) { return y + '-' + String(m + 1).padStart(2, '0') + '-' + String(dd).padStart(2, '0'); };

  /* ---------- calendar ---------- */
  var B = C.booking, t0 = todayIn(tzEl.value), view = { y: t0.y, m: t0.m }, pickD = null, pickT = null;
  var minutes = function () { var r = $('input[name="ctype"]:checked', book); return +r.dataset.min; };
  function drawCal() {
    var tz = tzEl.value, now = todayIn(tz), first = Date.UTC(now.y, now.m, now.d), lastDay = first + B.daysAhead * 864e5;
    $('[data-cal-t]').textContent = new Date(Date.UTC(view.y, view.m, 1)).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', year: 'numeric' });
    var start = new Date(Date.UTC(view.y, view.m, 1)).getUTCDay(), len = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
    var h = ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(function (x) { return '<span aria-hidden="true">' + x + '</span>'; }).join('');
    for (var i = 0; i < start; i++) h += '<span></span>';
    for (var dd = 1; dd <= len; dd++) {
      var u = Date.UTC(view.y, view.m, dd), wd = new Date(u).getUTCDay(), off = u < first || u > lastDay || B.weekdays.indexOf(wd) < 0, k = iso(view.y, view.m, dd);
      h += '<button type="button" data-day="' + dd + '"' + (off ? ' disabled' : '') + ' aria-pressed="' + (pickD === k) + '" aria-label="' + new Date(u).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric' }) + '">' + dd + '</button>';
    }
    $('[data-cal-g]').innerHTML = h;
    $('[data-cal="-1"]').disabled = view.y === now.y && view.m === now.m;
    var lim = new Date(lastDay); $('[data-cal="1"]').disabled = view.y === lim.getUTCFullYear() && view.m === lim.getUTCMonth();
  }
  function genSlots(y, m, dd) {
    var out = [], tz = tzEl.value, min = Date.now() + B.minNoticeHours * 36e5, len = minutes();
    for (var t = B.firstHour * 60; t + len <= B.lastHour * 60; t += B.stepMinutes) { var u = toUTC(y, m, dd, Math.floor(t / 60), t % 60, tz); if (u >= min) out.push(u); }
    return out;
  }
  function drawSlots(list) {
    var w = $('[data-slots]'), tz = tzEl.value;
    w.innerHTML = list.length ? list.map(function (u) { return '<button type="button" data-t="' + u + '" aria-pressed="' + (pickT === u) + '">' + fmtT(u, tz) + '</button>'; }).join('') : '<p>No times left on this day. Please try another.</p>';
  }
  function loadSlots() {
    if (!pickD) return;
    var p = pickD.split('-'), y = +p[0], m = +p[1] - 1, dd = +p[2];
    if (!C.BOOKING_API) return drawSlots(genSlots(y, m, dd));
    $('[data-slots]').innerHTML = '<p>Checking the calendar…</p>';
    fetch(C.BOOKING_API + '?action=slots&date=' + pickD + '&tz=' + encodeURIComponent(tzEl.value) + '&minutes=' + minutes()).then(function (r) { return r.json(); }).then(function (j) { drawSlots((j.slots || []).map(function (s) { return Date.parse(s); })); }).catch(function () { drawSlots(genSlots(y, m, dd)); });
  }
  $('[data-cal-g]').addEventListener('click', function (e) { var b = e.target.closest('[data-day]'); if (!b || b.disabled) return; pickD = iso(view.y, view.m, +b.dataset.day); pickT = null; drawCal(); loadSlots(); sheet(); });
  $('[data-slots]').addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (!b) return; pickT = +b.dataset.t; $$('[data-t]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); $('[data-slot-er]').classList.remove('bad'); sheet(); });
  $$('[data-cal]').forEach(function (b) { b.addEventListener('click', function () { var m = view.m + (+b.dataset.cal); view.y += Math.floor(m / 12); view.m = (m + 12) % 12; drawCal(); }); });
  tzEl.addEventListener('change', function () { pickT = null; drawCal(); loadSlots(); sheet(); });
  $$('input[name="ctype"]', book).forEach(function (r) { r.addEventListener('change', function () { pickT = null; loadSlots(); }); });
  sb.gate = function () { if (sb.i !== 1) return true; if (pickT) return true; $('[data-slot-er]').classList.add('bad'); return false; };
  drawCal();

  /* ---------- confirm booking ---------- */
  function gcal(o) {
    var f = function (t) { return new Date(t).toISOString().replace(/[-:]|\.\d{3}/g, ''); };
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(o.type + ' with F Square Tech') + '&dates=' + f(o.start) + '/' + f(o.end) + '&ctz=' + encodeURIComponent(o.tz) + '&add=' + encodeURIComponent(C.email) + '&details=' + encodeURIComponent('Name: ' + o.name + '\nEmail: ' + o.email + (o.phone ? '\nWhatsApp: ' + o.phone : '') + (o.company ? '\nCompany: ' + o.company : '') + (o.topic ? '\n\nTopic: ' + o.topic : ''));
  }
  book.addEventListener('submit', function (e) {
    e.preventDefault(); if (!sb.check()) return;
    var r = $('input[name="ctype"]:checked', book), o = { type: r.value, minutes: minutes(), start: pickT, end: pickT + minutes() * 6e4, tz: tzEl.value, name: val(book, 'name'), email: val(book, 'email'), phone: val(book, 'phone'), company: val(book, 'company'), topic: val(book, 'topic') };
    var when = fmtD(o.start, o.tz) + ' at ' + fmtT(o.start, o.tz), box = $('[data-book-done]');
    var waT = 'Hi Jesuferanmi, I’m ' + o.name + '. I’d like to book a ' + o.minutes + '-minute ' + o.type.toLowerCase() + ' on ' + when + ' (' + o.tz.replace(/_/g, ' ') + ').' + (o.topic ? ' Topic: ' + o.topic : '');
    function manual() {
      box.innerHTML = '<div class="done__s">ALMOST THERE</div><h2>One tap to lock it in.</h2><p class="muted">Send me the invite for <strong>' + esc(when) + '</strong> and I’ll confirm it with you.</p><div class="btns"><a class="btn" target="_blank" rel="noopener" href="' + esc(gcal(o)) + '">Send Google Calendar invite</a><a class="btn btn--wa" target="_blank" rel="noopener" href="https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(waT) + '">Confirm on WhatsApp</a></div>';
      sb.go(3);
    }
    if (!C.BOOKING_API) return manual();
    var btn = $('[data-confirm]'); btn.disabled = true; btn.textContent = 'Booking…';
    fetch(C.BOOKING_API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'book', type: o.type, minutes: o.minutes, start: new Date(o.start).toISOString(), tz: o.tz, name: o.name, email: o.email, phone: o.phone, company: o.company, topic: o.topic }) }).then(function (x) { return x.json(); }).then(function (j) {
      if (!j.ok) throw new Error('fail');
      box.innerHTML = '<div class="done__s">BOOKED</div><h2>See you ' + esc(when) + '.</h2><p class="muted">A calendar invite is on its way to <strong>' + esc(o.email) + '</strong>.</p>' + (j.meetLink ? '<div class="btns"><a class="btn" target="_blank" rel="noopener" href="' + esc(j.meetLink) + '">Open meeting link</a></div>' : ''); sb.go(3);
    }).catch(function () { manual(); });
  });

  /* ---------- inquiry ---------- */
  var jobs = (qs.get('jobs') || '').split('|').filter(Boolean), ref = qs.get('ref'), blue = qs.get('blueprint'), pkg = qs.get('package');
  var det = $('#i-details'), pr = (window.FSQ_PROJECTS || []).filter(function (p) { return p.id === ref; })[0];
  if (jobs.length) det.value = 'These are the jobs I want off my plate: ' + jobs.join(', ') + '. ';
  else if (pr) det.value = 'I saw "' + pr.title + '" on your site and would like something similar. ';
  else if (blue) det.value = 'I’m interested in the "' + blue + '" blueprint. ';
  if (pkg) { var r = $$('input[name="package"]', inq).filter(function (x) { return x.value === pkg; })[0]; if (r) r.checked = true; }

  function collect() {
    return { goals: all(inq, 'goal').join(', '), package: all(inq, 'package')[0] || '', tools: all(inq, 'tool').concat(val(inq, 'other') ? [val(inq, 'other')] : []).join(', '), platform: all(inq, 'platform')[0] || '', details: val(inq, 'details'), when: all(inq, 'when')[0] || '', team: all(inq, 'team')[0] || '', name: val(inq, 'name'), email: val(inq, 'email'), phone: val(inq, 'phone'), company: val(inq, 'company'), reply: all(inq, 'reply')[0] || 'Email' };
  }
  function text(o) {
    return ['New inquiry for F Square Tech', '', 'Name: ' + o.name, 'Email: ' + o.email, o.phone ? 'Phone: ' + o.phone : null, o.company ? 'Company: ' + o.company : null, 'Reply by: ' + o.reply, '', 'Wants help with: ' + o.goals, o.package ? 'Package: ' + o.package : null, o.tools ? 'Tools: ' + o.tools : null, o.platform ? 'Platform: ' + o.platform : null, o.when ? 'Start: ' + o.when : null, o.team ? 'Team: ' + o.team : null, '', o.details].filter(function (x) { return x !== null; }).join('\n');
  }
  function finished(o, how) {
    var box = $('[data-inq-done]'), first = esc(o.name.split(' ')[0]);
    var wa = 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(text(o)), mail = 'mailto:' + C.email + '?subject=' + encodeURIComponent('Automation inquiry from ' + o.name) + '&body=' + encodeURIComponent(text(o));
    box.innerHTML = how === 'sent' ? '<div class="done__s">RECEIVED</div><h2>Thanks, ' + first + '.</h2><p class="muted">I’ll read this properly and reply by ' + esc(o.reply.toLowerCase()) + ' soon.</p>' : '<div class="done__s">READY</div><h2>Nearly done, ' + first + '.</h2><p class="muted">Your message has opened in ' + (how === 'wa' ? 'WhatsApp' : 'your email app') + '. Press send and it’s with me.</p><div class="btns"><a class="btn btn--wa" target="_blank" rel="noopener" href="' + esc(wa) + '">Open WhatsApp</a><a class="btn btn--line" href="' + esc(mail) + '">Open email</a></div>';
    si.go(4);
    return { wa: wa, mail: mail };
  }
  $$('[data-send]', inq).forEach(function (b) {
    b.addEventListener('click', function () {
      if (!si.check() || inq.elements.site_hp.value) return;
      var o = collect(), how = b.dataset.send;
      var local = function () { var w = 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(text(o)); if (how === 'wa') window.open(w, '_blank', 'noopener'); else location.href = 'mailto:' + C.email + '?subject=' + encodeURIComponent('Automation inquiry from ' + o.name) + '&body=' + encodeURIComponent(text(o)); finished(o, how); };
      if (!C.INQUIRY_ENDPOINT) return local();
      fetch(C.INQUIRY_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(Object.assign({ summary: text(o) }, o)) }).then(function (r) { if (!r.ok) throw 0; finished(o, 'sent'); }).catch(local);
    });
  });

  /* ---------- live job sheet ---------- */
  var prev = {};
  function sheet() {
    var dl = $('[data-sheet]'), rows, note;
    if (mode === 'book') {
      var r = $('input[name="ctype"]:checked', book), tz = tzEl.value;
      rows = [['Call', r.value], ['Length', r.dataset.min + ' minutes'], ['Day', pickT ? fmtD(pickT, tz) : (pickD ? new Date(pickD + 'T12:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric' }) : '')], ['Time', pickT ? fmtT(pickT, tz) : ''], ['Your time zone', tz.replace(/_/g, ' ')], ['Name', val(book, 'name')], ['Company', val(book, 'company')]];
      note = !pickD ? 'pick a day that works for you' : !pickT ? 'now choose a time' : val(book, 'name') ? 'looking forward to it, ' + val(book, 'name').split(' ')[0] : 'good choice. who am I meeting?';
      $('[data-sheet-t]').textContent = 'Your call';
    } else {
      var o = collect(), g = all(inq, 'goal').length;
      rows = [['You want help with', o.goals], ['Package', o.package], ['Tools', o.tools], ['Starting', o.when], ['Team', o.team], ['Name', o.name], ['Company', o.company]];
      note = g === 0 ? 'this fills in as you go' : g < 3 ? 'I can work with that' : g < 6 ? 'that’s a lot of busywork' : 'okay, you really do need this';
      $('[data-sheet-t]').textContent = 'Your job sheet';
    }
    dl.innerHTML = rows.map(function (x) { var fresh = x[1] && prev[x[0]] !== x[1]; return '<dt>' + x[0] + '</dt><dd' + (fresh ? ' class="new"' : '') + '>' + (x[1] ? esc(x[1]) : '&nbsp;') + '</dd>'; }).join('');
    rows.forEach(function (x) { prev[x[0]] = x[1]; });
    $('[data-sheet-note]').textContent = note;
  }

  var m = qs.get('mode') || (jobs.length || ref || blue || pkg ? 'inquiry' : 'book');
  setMode(m === 'inquiry' ? 'inquiry' : 'book');
})();
