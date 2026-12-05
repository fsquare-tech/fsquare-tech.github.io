/* F Square Tech: site interactions (no dependencies) */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var C = window.FSQ_CONFIG || {};
  var ARW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var waLink = function (t) { return 'https://wa.me/' + C.whatsapp + (t ? '?text=' + encodeURIComponent(t) : ''); };

  /* Theme */
  function setTheme(t) { root.setAttribute('data-theme', t); try { localStorage.setItem('fsq-theme', t); } catch (e) {} }
  $$('.theme').forEach(function (b) {
    b.addEventListener('click', function (e) {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      if (!d.startViewTransition || calm) { setTheme(next); return; }
      var x = e.clientX, y = e.clientY, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      d.startViewTransition(function () { setTheme(next); }).ready.then(function () {
        root.animate({ clipPath: ['circle(0 at ' + x + 'px ' + y + 'px)', 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)'] }, { duration: 520, easing: 'cubic-bezier(.2,.9,.25,1)', pseudoElement: '::view-transition-new(root)' });
      }).catch(function () {});
    });
  });

  /* Menu */
  var burger = $('.burger');
  function menu(o) { root.classList.toggle('menu-open', o); if (burger) { burger.setAttribute('aria-expanded', String(o)); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); } }
  if (burger) burger.addEventListener('click', function () { menu(!root.classList.contains('menu-open')); });
  $$('.mob a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });

  /* Scribbles */
  $$('.scribble').forEach(function (s) { s.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M3 9C38 3 70 12 104 7s64-5 93 1"/></svg>'); setTimeout(function () { s.classList.add('on'); }, 350); });

  /* Reveal */
  if ('IntersectionObserver' in window && !calm) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .1, rootMargin: '0px 0px -5% 0px' });
    $$('[data-r]').forEach(function (el) { io.observe(el); });
  } else { $$('[data-r]').forEach(function (el) { el.classList.add('in'); }); }

  /* Scroll-driven bits */
  var hdr = $('.hdr'), bar = $('.progress'), sayEl = $('[data-say-words]'), lastY = 0, tick = false, sayWords = [];
  if (sayEl) {
    var hot = { messy: 1, tuesday: 1, 'tuesday.': 1 };
    sayEl.innerHTML = sayEl.textContent.split(' ').map(function (w) { return '<span' + (hot[w.toLowerCase().replace(',', '')] ? ' data-hot' : '') + '>' + esc(w) + '</span>'; }).join(' ');
    sayWords = $$('span', sayEl);
  }
  function onScroll() {
    tick = false;
    var y = scrollY, h = root.scrollHeight - innerHeight;
    if (hdr) { hdr.classList.toggle('solid', y > 12); hdr.classList.toggle('away', y > 520 && y > lastY + 2 && !root.classList.contains('menu-open')); if (y < lastY - 2) hdr.classList.remove('away'); }
    if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    if (sayEl) {
      var r = sayEl.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * .82 - r.top) / (r.height + innerHeight * .3))), n = calm ? sayWords.length : Math.round(p * sayWords.length);
      sayWords.forEach(function (s, i) { s.classList.toggle('lit', i < n); s.classList.toggle('hot', i < n && s.hasAttribute('data-hot')); });
    }
    $$('.step').forEach(function (s) { s.classList.toggle('on', s.getBoundingClientRect().top < innerHeight * .62); });
    lastY = y;
  }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll); onScroll();

  /* Portrait tilt */
  if (fine && !calm) $$('[data-tilt]').forEach(function (w) {
    var f = $('.me__frame', w); if (!f) return;
    f.style.transition = 'transform .25s ease-out';
    w.addEventListener('pointermove', function (e) { var r = w.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; f.style.transform = 'perspective(900px) rotateY(' + (x * 7) + 'deg) rotateX(' + (-y * 7) + 'deg)'; });
    w.addEventListener('pointerleave', function () { f.style.transform = ''; });
  });

  /* Hero: hand over your jobs */
  (function () {
    var wrap = $('[data-jobs]'); if (!wrap) return;
    var tally = $('[data-tally]'), box = $('[data-tally-box]'), cta = $('[data-jobs-cta]'), wa = $('[data-jobs-wa]'), shown = 0, raf;
    function roll(to) { cancelAnimationFrame(raf); var from = shown, t0 = performance.now(); (function s(t) { var p = calm ? 1 : Math.min(1, (t - t0) / 420); shown = Math.round(from + (to - from) * p); tally.textContent = shown; if (p < 1) raf = requestAnimationFrame(s); })(t0); box.classList.add('bump'); setTimeout(function () { box.classList.remove('bump'); }, 240); }
    function sync() {
      var on = $$('.job[aria-pressed="true"]', wrap), h = on.reduce(function (a, b) { return a + (+b.dataset.h); }, 0), names = on.map(function (b) { return b.dataset.t; });
      roll(h);
      if (on.length) { cta.innerHTML = 'Hand me ' + (on.length === 1 ? 'this job' : 'these ' + on.length + ' jobs') + ' ' + ARW; cta.href = 'contact.html?mode=inquiry&jobs=' + encodeURIComponent(names.join('|')); wa.href = waLink('Hi Jesuferanmi, I want these jobs off my plate: ' + names.join(', ') + '.'); }
      else { cta.innerHTML = 'Book a call ' + ARW; cta.href = 'contact.html?mode=book'; wa.href = waLink(); }
    }
    wrap.addEventListener('click', function (e) {
      var b = e.target.closest('.job'); if (!b) return;
      var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on));
      if (on && !calm && box.animate) {
        var a = b.getBoundingClientRect(), z = box.getBoundingClientRect(), f = d.createElement('div'); f.className = 'fly'; f.textContent = '+' + b.dataset.h + 'h'; f.style.left = a.left + 'px'; f.style.top = a.top + 'px'; d.body.appendChild(f);
        f.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: 'translate(' + ((z.left - a.left) * .55) + 'px,' + ((z.top - a.top) * .4 - 60) + 'px) rotate(-10deg)', opacity: 1, offset: .55 }, { transform: 'translate(' + (z.left + 20 - a.left) + 'px,' + (z.top + 10 - a.top) + 'px) scale(.5)', opacity: .2 }], { duration: 620, easing: 'cubic-bezier(.4,.1,.3,1)' }).onfinish = function () { f.remove(); sync(); };
      } else sync();
    });
  })();

  /* Tools strip */
  (function () {
    var row = $('[data-tools]'), say = $('[data-tools-say]'); if (!row) return;
    row.addEventListener('click', function (e) { var b = e.target.closest('.tool'); if (!b) return; $$('.tool', row).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); say.textContent = b.dataset.say; say.classList.remove('swap'); void say.offsetWidth; say.classList.add('swap'); });
  })();

  /* A Monday, two ways */
  (function () {
    var day = $('[data-day]'), flip = $('[data-flip]'); if (!day) return;
    var D = {
      before: { end: 'You get home late, and tomorrow starts the same way.', rows: [['9:00', 'Forty-one unread emails. Half of them ask the same three things.', 'Inbox'], ['10:00', 'Copying Friday’s leads into the CRM, one at a time.', 'Admin'], ['11:00', 'A customer wants to know where their order is. You go and check.', 'Support'], ['12:30', 'Lunch at your desk with the invoice sheet open.', 'Finance'], ['14:00', 'Pulling numbers from four tools for the weekly report.', 'Reporting'], ['15:30', 'Two good leads have gone cold. Nobody followed up.', 'Lost'], ['17:00', 'The work you actually planned for today finally begins.', 'Late']] },
      after: { end: 'You close the laptop on time, and the follow-ups keep going without you.', rows: [['9:00', 'Your inbox is sorted, and routine questions were answered overnight.', 'Done'], ['10:00', 'New leads are in the CRM, scored, and have a personal reply.', 'Done'], ['11:00', 'Order questions are handled on WhatsApp. You only see the unusual ones.', 'Done'], ['12:30', 'Lunch, somewhere that isn’t your desk.', 'Yours'], ['14:00', 'The weekly report arrived at 8am. It takes five minutes to read.', 'Done'], ['15:30', 'Two sales calls, booked by your follow-up sequence.', 'Yours'], ['17:00', 'You finish the work that moves the business forward.', 'Yours']] }
    };
    var pill = $('i', flip), touched = false;
    function draw(v) {
      day.classList.toggle('after', v === 'after');
      day.innerHTML = D[v].rows.map(function (r, i) { return '<div class="hr txt" style="--i:' + i + '"><b>' + r[0] + '</b><p>' + r[1] + '</p><em>' + r[2] + '</em></div>'; }).join('');
      $('[data-day-end]').textContent = D[v].end;
      $$('button', flip).forEach(function (b) { var on = b.dataset.v === v; b.setAttribute('aria-pressed', String(on)); if (on) { pill.style.width = b.offsetWidth + 'px'; pill.style.transform = 'translateX(' + b.offsetLeft + 'px)'; pill.style.left = '0'; } });
    }
    flip.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { touched = true; draw(b.dataset.v); } });
    draw('before'); addEventListener('load', function () { draw(day.classList.contains('after') ? 'after' : 'before'); });
    if ('IntersectionObserver' in window && !calm) { var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { o.disconnect(); setTimeout(function () { if (!touched) draw('after'); }, 2600); } }, { threshold: .45 }); o.observe(day); }
  })();

  /* Pain picker */
  (function () {
    var list = $('[data-pains]'), fix = $('[data-fix]'); if (!list) return;
    var P = [
      ['Leads go cold before anyone replies', 'lead-to-client', 'A pipeline that never forgets', 'Every lead is captured, checked, scored and answered within minutes, then followed up until they reply.', ['n8n', 'HubSpot', 'OpenAI', 'Gmail']],
      ['The same customer questions, all day', 'whatsapp-rag-agent', 'An assistant that knows your business', 'Customers get answers from your own documents on WhatsApp at any hour, and a person steps in when it matters.', ['WhatsApp', 'OpenAI', 'Pinecone', 'Airtable']],
      ['Invoices swallow my Fridays', 'invoice-guardrail', 'Billing that checks its own work', 'Invoices are generated, compared with your records and sent, and anything that doesn’t match is stopped.', ['n8n', 'Google Sheets', 'Gmail']],
      ['I can’t see how the business is doing', 'ai-ops-manager', 'A morning briefing, written for you', 'Sales, support, invoices and tasks are pulled into one short report, with urgent problems flagged first.', ['n8n', 'Gemini', 'Slack']],
      ['Onboarding a client takes forever', 'onboarding-tiers', 'Onboarding that sets itself up', 'Folders, records, welcome emails and team alerts are created the moment a client signs up.', ['Zapier', 'Airtable', 'Slack', 'Drive']],
      ['Quotes get sent and then forgotten', 'deal-pipeline', 'Follow-ups tied to every deal stage', 'When a deal moves, the right next step happens by itself, from a gentle reminder to a welcome pack.', ['Zapier', 'Gmail', 'Asana']]
    ];
    var pr = window.FSQ_PROJECTS || [];
    list.innerHTML = P.map(function (p, i) { return '<button class="pain" type="button" role="tab" aria-selected="' + (i === 0) + '" tabindex="' + (i ? -1 : 0) + '" data-i="' + i + '">' + p[0] + '</button>'; }).join('');
    function show(i) {
      var p = P[i], j = pr.filter(function (x) { return x.id === p[1]; })[0] || {};
      $$('.pain', list).forEach(function (b, k) { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      fix.innerHTML = '<div class="swap"><div class="fix__img"><img src="' + j.img + '" alt="' + esc(j.title || '') + '" loading="lazy"></div><div class="fix__b"><h3>' + p[2] + '</h3><p>' + p[3] + '</p><ul>' + p[4].map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul><a class="link" href="work.html#' + p[1] + '">See how I built it ' + ARW + '</a></div></div>';
    }
    list.addEventListener('click', function (e) { var b = e.target.closest('.pain'); if (b) show(+b.dataset.i); });
    list.addEventListener('keydown', function (e) { var k = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0; if (!k) return; e.preventDefault(); var c = $$('.pain', list).indexOf(d.activeElement), n = (c + k + P.length) % P.length; show(n); $$('.pain', list)[n].focus(); });
    show(0);
  })();

  /* Case studies */
  var PR = window.FSQ_PROJECTS || [];
  function card(p) {
    var n = PR.indexOf(p) + 1;
    return '<button class="case" type="button" data-case="' + p.id + '" data-cat="' + p.cat + '"><span class="case__img"><img src="' + p.img + '" alt="" loading="lazy" width="800" height="500"><span class="case__no">Job ' + (n < 10 ? '0' : '') + n + '</span></span><span class="case__b"><span class="case__k">' + p.platforms.join(' + ') + ' · ' + p.catLabel + '</span><h3>' + p.title + '</h3><p>' + p.summary + '</p><span class="case__m"><b>' + p.metric.v + '</b>' + p.metric.l + '</span></span></button>';
  }
  var dr, cur, last;
  function buildDrawer() {
    dr = d.createElement('div'); dr.className = 'dr'; dr.setAttribute('role', 'dialog'); dr.setAttribute('aria-modal', 'true'); dr.setAttribute('aria-labelledby', 'dr-t');
    dr.innerHTML = '<div class="dr__bg" data-x></div><div class="dr__p" tabindex="-1"><div class="dr__bar"><span data-n></span><span><button class="ico" type="button" data-go="-1" aria-label="Previous job" style="display:inline-grid"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M15 5l-7 7 7 7"/></svg></button><button class="ico" type="button" data-go="1" aria-label="Next job" style="display:inline-grid"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M9 5l7 7-7 7"/></svg></button><button class="ico" type="button" data-x aria-label="Close" style="display:inline-grid"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M5 5l14 14M19 5L5 19"/></svg></button></span></div><div class="dr__c" data-c></div></div>';
    d.body.appendChild(dr);
    var zoom = d.createElement('div'); zoom.className = 'zoom'; zoom.innerHTML = '<img alt="">'; d.body.appendChild(zoom); zoom.addEventListener('click', function () { zoom.classList.remove('open'); });
    dr.addEventListener('click', function (e) {
      if (e.target.closest('[data-x]')) return closeCase();
      var g = e.target.closest('[data-go]'); if (g) { var i = PR.indexOf(cur); return fill(PR[(i + (+g.dataset.go) + PR.length) % PR.length]); }
      var t = e.target.closest('.tab'); if (t) return tab(t.getAttribute('aria-controls'));
      if (e.target.closest('[data-run]')) { tab('pn-how'); return run(); }
      var im = e.target.closest('figure img'); if (im) { $('img', zoom).src = im.src; $('img', zoom).alt = im.alt; zoom.classList.add('open'); }
    });
    d.addEventListener('keydown', function (e) {
      if (!dr.classList.contains('open')) return;
      if (e.key === 'Escape') { if (zoom.classList.contains('open')) zoom.classList.remove('open'); else closeCase(); }
      if (e.key === 'Tab') { var f = $$('button, a[href]', dr).filter(function (x) { return x.offsetParent; }); if (!f.length) return; if (e.shiftKey && d.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && d.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
    });
  }
  function tab(id) { $$('.tab', dr).forEach(function (t) { t.setAttribute('aria-selected', String(t.getAttribute('aria-controls') === id)); }); $$('.pane', dr).forEach(function (p) { p.hidden = p.id !== id; }); }
  var runT = [];
  function run() {
    runT.forEach(clearTimeout); runT = [];
    var li = $$('.runs li', dr), btns = $$('[data-run]', dr), gap = calm ? 0 : 720;
    li.forEach(function (l) { l.classList.remove('hit', 'done'); });
    btns.forEach(function (b) { b.textContent = 'Running…'; });
    li.forEach(function (l, i) { runT.push(setTimeout(function () { if (li[i - 1]) { li[i - 1].classList.remove('hit'); li[i - 1].classList.add('done'); } l.classList.add('hit'); l.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); }, i * gap)); });
    runT.push(setTimeout(function () { li.forEach(function (l) { l.classList.remove('hit'); l.classList.add('done'); }); btns.forEach(function (b) { b.textContent = 'Run it again'; }); }, li.length * gap));
  }
  function fill(p) {
    runT.forEach(clearTimeout); cur = p;
    $('[data-n]', dr).textContent = 'Job ' + (PR.indexOf(p) + 1) + ' of ' + PR.length;
    $('[data-c]', dr).innerHTML = '<span class="case__k">' + p.platforms.join(' + ') + ' · ' + p.catLabel + '</span><h2 id="dr-t">' + p.title + '</h2><p class="lead">' + p.summary + '</p><div class="facts">' + p.impact.map(function (f) { return '<div class="fact"><b>' + f.v + '</b><span>' + f.l + '</span></div>'; }).join('') + '</div><figure><img src="' + p.img + '" alt="Workflow screenshot: ' + esc(p.title) + '"></figure><button class="btn" type="button" data-run>Run this workflow</button><div class="tabs" role="tablist"><button class="tab" type="button" role="tab" aria-selected="true" aria-controls="pn-over">The problem</button><button class="tab" type="button" role="tab" aria-selected="false" aria-controls="pn-how">How it runs</button><button class="tab" type="button" role="tab" aria-selected="false" aria-controls="pn-tools">Tools</button></div><div class="pane" id="pn-over" role="tabpanel"><p>' + p.problem + '</p><h3 style="margin:22px 0 10px">What I built</h3><p>' + p.solution + '</p></div><div class="pane" id="pn-how" role="tabpanel" hidden><ol class="runs">' + p.steps.map(function (s) { return '<li><div><b>' + s.t + '</b><span>' + s.d + '</span></div></li>'; }).join('') + '</ol></div><div class="pane" id="pn-tools" role="tabpanel" hidden><div class="stack">' + p.stack.map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div></div><p class="fine">' + (p.note ? p.note + ' ' : '') + 'Figures marked “est.” are estimates based on typical volumes.</p><div class="dr__cta"><p>Want one of these?</p><div class="btns"><a class="btn" href="contact.html?mode=inquiry&ref=' + p.id + '">Tell me about yours</a><a class="btn btn--wa" target="_blank" rel="noopener" href="' + waLink('Hi Jesuferanmi, I saw "' + p.title + '" on your site. Could you build something like it for me?') + '">WhatsApp me</a></div></div>';
    $('.dr__p', dr).scrollTop = 0;
    try { history.replaceState(null, '', '#' + p.id); } catch (e) {}
  }
  function openCase(id) { var p = PR.filter(function (x) { return x.id === id; })[0]; if (!p) return; if (!dr) buildDrawer(); last = d.activeElement; fill(p); dr.classList.add('open'); root.style.overflow = 'hidden'; setTimeout(function () { $('.dr__p', dr).focus(); }, 40); }
  function closeCase() { runT.forEach(clearTimeout); dr.classList.remove('open'); root.style.overflow = ''; try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} if (last && last.focus) last.focus(); }

  var railMoved = false;
  d.addEventListener('click', function (e) { var c = e.target.closest('.case'); if (c && !railMoved) openCase(c.dataset.case); });
  (function () {
    var rail = $('[data-rail]');
    if (rail) {
      rail.innerHTML = PR.filter(function (p) { return p.featured; }).map(card).join('');
      var down = false, sx = 0, sl = 0;
      rail.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; railMoved = false; sx = e.clientX; sl = rail.scrollLeft; });
      addEventListener('pointermove', function (e) { if (!down) return; var dx = e.clientX - sx; if (Math.abs(dx) > 6) { railMoved = true; rail.classList.add('drag'); } if (railMoved) rail.scrollLeft = sl - dx; });
      addEventListener('pointerup', function () { if (!down) return; down = false; rail.classList.remove('drag'); setTimeout(function () { railMoved = false; }, 30); });
      rail.addEventListener('dragstart', function (e) { e.preventDefault(); });
    }
    var grid = $('[data-grid]'), fw = $('[data-filters]');
    if (grid) {
      grid.innerHTML = PR.map(card).join('');
      var cats = window.FSQ_CATEGORIES || [];
      fw.innerHTML = cats.map(function (c, i) { var n = c.key === 'all' ? PR.length : PR.filter(function (p) { return p.cat === c.key; }).length; return '<button class="chip" type="button" aria-pressed="' + (i === 0) + '" data-f="' + c.key + '">' + c.label + '<small>' + n + '</small></button>'; }).join('') + ['n8n', 'Zapier'].map(function (x) { return '<button class="chip" type="button" aria-pressed="false" data-f="p:' + x + '">' + x + '<small>' + PR.filter(function (p) { return p.platforms.indexOf(x) > -1; }).length + '</small></button>'; }).join('');
      fw.addEventListener('click', function (e) {
        var b = e.target.closest('.chip'); if (!b) return; var f = b.dataset.f;
        $$('.chip', fw).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        $$('.case', grid).forEach(function (c) { var p = PR.filter(function (x) { return x.id === c.dataset.case; })[0]; c.hidden = !(f === 'all' || (f.indexOf('p:') === 0 ? p.platforms.indexOf(f.slice(2)) > -1 : p.cat === f)); c.classList.remove('swap'); void c.offsetWidth; c.classList.add('swap'); });
      });
    }
    var id = decodeURIComponent(location.hash.slice(1));
    if (id && PR.some(function (p) { return p.id === id; })) setTimeout(function () { openCase(id); }, 250);
  })();

  /* Blueprints */
  (function () {
    var list = $('[data-bp-list]'), view = $('[data-bp-view]'), B = window.FSQ_BLUEPRINTS; if (!list || !B) return;
    var T = [];
    list.innerHTML = B.map(function (b, i) { return '<button class="bp__i" type="button" role="tab" aria-selected="' + (i === 0) + '" data-i="' + i + '">' + b.t + '<small>' + b.k + '</small></button>'; }).join('');
    function show(i) {
      T.forEach(clearTimeout); var b = B[i];
      $$('.bp__i', list).forEach(function (x, k) { x.setAttribute('aria-selected', String(k === i)); });
      view.innerHTML = '<div class="swap"><h3>' + b.t + '</h3><p class="muted">' + b.d + '</p><div class="nodes">' + b.n.map(function (n, k) { return (k ? '<span class="wire"></span>' : '') + '<div class="node">' + n[0] + '<small>' + n[1] + '</small></div>'; }).join('') + '</div><div class="log" data-log aria-live="polite"><p>Press run to watch one job move through.</p></div><div class="btns"><button class="btn" type="button" data-bp-run>Run blueprint</button><a class="btn btn--line" href="contact.html?mode=inquiry&blueprint=' + encodeURIComponent(b.t) + '">Build this for me</a></div></div>';
      $('[data-bp-run]', view).addEventListener('click', function () {
        T.forEach(clearTimeout); T = []; var nd = $$('.node', view), wi = $$('.wire', view), log = $('[data-log]', view), gap = calm ? 0 : 620; log.innerHTML = '';
        nd.forEach(function (x) { x.classList.remove('hit'); }); wi.forEach(function (x) { x.classList.remove('hit'); });
        b.n.forEach(function (n, k) { T.push(setTimeout(function () { nd[k].classList.add('hit'); if (wi[k - 1]) wi[k - 1].classList.add('hit'); var p = d.createElement('p'); p.innerHTML = '<b>Step ' + (k + 1) + '</b> ' + n[0] + ' (' + n[1] + ')'; log.appendChild(p); while (log.children.length > 4) log.removeChild(log.firstChild); }, k * gap)); });
      });
    }
    list.addEventListener('click', function (e) { var b = e.target.closest('.bp__i'); if (b) show(+b.dataset.i); });
    show(0);
  })();

  /* Calculator */
  (function () {
    var c = $('[data-calc]'); if (!c) return;
    function up() {
      var v = function (k) { return +$('[data-c="' + k + '"]', c).value; }, p = v('p'), h = v('h'), s = v('s');
      $('[data-o="p"]', c).textContent = p; $('[data-o="h"]', c).textContent = h + 'h'; $('[data-o="s"]', c).textContent = s + '%';
      var y = Math.round(p * h * (s / 100) * 48), w = Math.round(y / 40);
      $('[data-c-out]', c).textContent = y.toLocaleString('en-US');
      $('[data-c-say]', c).textContent = 'That’s about ' + w + ' full working week' + (w === 1 ? '' : 's') + ' your team could spend on something better.';
    }
    c.addEventListener('input', up); up();
  })();

  /* Services */
  (function () {
    var w = $('[data-svcs]');
    if (w) {
      function tog(s, o) { s.classList.toggle('open', o); $('button', s).setAttribute('aria-expanded', String(o)); }
      w.addEventListener('click', function (e) { var b = e.target.closest('.svc > button'); if (!b) return; var s = b.parentNode, o = !s.classList.contains('open'); $$('.svc', w).forEach(function (x) { tog(x, false); }); tog(s, o); });
      var t = location.hash && $(location.hash.replace(/[^#\w-]/g, ''), w); if (t && t.classList.contains('svc')) { $$('.svc', w).forEach(function (x) { tog(x, false); }); tog(t, true); }
    }
    var f = $('[data-picker]'); if (!f) return;
    var why = { z: 'You’ll be live fast, and your team can look after it without help.', m: 'You get visual control over branches and data, at a sensible running cost for busy workflows.', n: 'You get the most flexibility, with strong AI tooling and the option to host it yourself.' }, name = { z: 'Zapier', m: 'Make', n: 'n8n' };
    function up() {
      var s = { z: 1, m: 1, n: 1 }; ['c', 'w', 'p'].forEach(function (k) { var x = $('input[name="' + k + '"]:checked', f); s[x.value] += 3; });
      var top = ['n', 'm', 'z'].sort(function (a, b) { return s[b] - s[a]; })[0];
      $('[data-v-name]', f).textContent = name[top]; $('[data-v-why]', f).textContent = why[top];
      $$('[data-b]', f).forEach(function (b) { b.style.transform = 'scaleX(' + (s[b.dataset.b] / 10) + ')'; });
    }
    f.addEventListener('change', up); f.addEventListener('submit', function (e) { e.preventDefault(); }); up();
  })();

  /* About toolbox */
  (function () {
    var f = $('[data-box-f]'), b = $('[data-box]'); if (!f) return;
    f.addEventListener('click', function (e) { var c = e.target.closest('.chip'); if (!c) return; var k = c.dataset.f; $$('.chip', f).forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); }); $$('span', b).forEach(function (s) { var on = s.dataset.g.split(' ').indexOf(k) > -1; s.classList.toggle('lit', k !== 'all' && on); s.classList.toggle('dim', k !== 'all' && !on); }); });
  })();

  /* Blog index */
  (function () {
    var q = $('[data-blog-q]'), list = $('[data-blog-list]'); if (!q) return;
    var cat = 'all', cw = $('[data-blog-cats]'), n = $('[data-blog-count]');
    function up() { var t = q.value.trim().toLowerCase(), c = 0; $$('.pc', list).forEach(function (p) { var ok = (cat === 'all' || p.dataset.cat === cat) && (!t || p.dataset.q.indexOf(t) > -1); p.hidden = !ok; if (ok) c++; }); n.textContent = c === 0 ? 'Nothing matches that yet. Try another word, or ask me on WhatsApp.' : c + (c === 1 ? ' article' : ' articles'); }
    q.addEventListener('input', up); cw.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; cat = b.dataset.blogcat; $$('.chip', cw).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); up(); }); up();
  })();

  /* Article */
  (function () {
    var pr = $('[data-prose]'), toc = $('[data-toc]');
    var copy = $('[data-copy-link]'); if (copy) copy.addEventListener('click', function () { var done = function () { copy.textContent = 'Link copied'; setTimeout(function () { copy.textContent = 'Copy link'; }, 2000); }; if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, done); else done(); });
    if (!pr || !toc) return;
    var hs = $$('h2', pr);
    hs.forEach(function (h, i) { h.id = 's' + (i + 1); toc.insertAdjacentHTML('beforeend', '<a href="#' + h.id + '">' + esc(h.textContent) + '</a>'); });
    if ('IntersectionObserver' in window) { var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) $$('a', toc).forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); }); }); }, { rootMargin: '-20% 0px -70% 0px' }); hs.forEach(function (h) { o.observe(h); }); }
  })();

  /* Footer */
  (function () {
    var f = $('[data-ask]'); if (f) f.addEventListener('submit', function (e) { e.preventDefault(); var v = $('input', f).value.trim(); window.open(waLink(v ? 'Hi Jesuferanmi, the job I never want to do again is: ' + v : 'Hi Jesuferanmi, I’d like to automate part of my business.'), '_blank', 'noopener'); });
    var top = $('[data-top]'); if (top) top.addEventListener('click', function () { scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); });
    var a = $('[data-clock]'), b = $('[data-clockn]'), t0 = Date.now();
    if (a) setInterval(function () { var s = Math.floor((Date.now() - t0) / 1000), m = Math.floor(s / 60); a.textContent = m ? m + (m === 1 ? ' minute ' : ' minutes ') + (s % 60) + ' seconds' : s + (s === 1 ? ' second' : ' seconds'); b.textContent = Math.floor(s / 4); }, 1000);
    var wa = $('.wa'); if (wa && !calm) { setTimeout(function () { wa.classList.add('peek'); }, 5000); setTimeout(function () { wa.classList.remove('peek'); }, 9500); }
  })();
})();
