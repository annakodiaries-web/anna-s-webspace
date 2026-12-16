/* What the finished portfolio needs to move: phones that play one loop at a time, the brand phone, the on-site player,
   the camera that flips photos, sparkles, the "play" badge and copy buttons. Inlined into the downloaded site.
   PortfolioSite.init(root) can be called again after the page inside root was rebuilt (the editor does that). */
(function () {
  'use strict';
  var D = document;
  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || D).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var HOVER = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var MOTION = !RM && !(navigator.connection && navigator.connection.saveData);
  var IOK = 'IntersectionObserver' in window;
  var ROOT = null, OPT = {}, LBOPEN = false, cleanups = [], resumers = [], groups = [], bound = false, openLB = function () {};

  /* loops: the file is only requested the first time something asks it to play; a missing file leaves the cover */
  function playV(el) {
    if (!MOTION || LBOPEN || !el || el.dataset.dead || !el.dataset.src) return;
    if (el.getAttribute('src') !== el.dataset.src) {
      if (!el._wired) {
        el._wired = 1;
        el.addEventListener('error', function () { el.dataset.dead = 1; el.parentNode.classList.remove('on'); });
        el.addEventListener('playing', function () { el.parentNode.classList.add('on'); });
      }
      el.src = el.dataset.src;
    }
    var p = el.play(); if (p && p.catch) p.catch(function () {});
  }
  function stopV(el) {
    if (!el || !el.getAttribute('src')) return;
    el.pause(); el.parentNode.classList.remove('on');
    try { el.currentTime = 0; } catch (e) {}
  }
  function desc(el) {
    var d = el.dataset;
    return { id: d.v || '', cover: d.cover || '', full: d.full || '', link: d.link || '', title: d.title || '', label: d.label || '' };
  }
  function playable(v) { return !!v.full; }
  function opens(v) { return !!(v.full || v.link); }
  function linkWord(u) {
    if (/tiktok\./i.test(u)) return 'Watch on TikTok';
    if (/instagram\./i.test(u)) return 'Watch on Instagram';
    if (/youtu\.?be/i.test(u)) return 'Watch on YouTube';
    return 'Open the link';
  }
  function setLive(g, vd) { if (g.live && g.live !== vd) stopV(g.live); g.live = vd; if (vd) playV(vd); }

  /* ---- player ---- */
  function initPlayer() {
    var lb = $('.lb', ROOT); if (!lb) return;
    var lbV = $('video', lb), lbI = $('.lb-still', lb), PL = [], pi = 0;
    function show(i) {
      pi = (i + PL.length) % PL.length; var v = PL[pi];
      if (v.full) {
        lbV.hidden = false; lbI.hidden = true; if (v.cover) lbV.poster = v.cover; else lbV.removeAttribute('poster');
        lbV.src = v.full; var p = lbV.play(); if (p && p.catch) p.catch(function () {});
      } else {
        lbV.pause(); lbV.removeAttribute('src'); lbV.load(); lbV.hidden = true;
        lbI.hidden = !v.cover; if (v.cover) lbI.src = v.cover;
      }
      var b = $('.lb-lbl', lb); b.textContent = v.label ? '[ ' + v.label + ' ]' : ''; b.hidden = !v.label;
      $('.lb-t', lb).textContent = v.title;
      var a = $('.lb-link', lb); a.hidden = !v.link; if (v.link) { a.href = v.link; a.textContent = linkWord(v.link) + ' ↗'; }
      $('.lb-n', lb).textContent = (pi + 1) + ' / ' + PL.length;
      $('.lb-prev', lb).hidden = $('.lb-next', lb).hidden = $('.lb-n', lb).hidden = PL.length < 2;
    }
    openLB = function (list, i) {
      var at = list[i]; list = list.filter(playable); i = list.indexOf(at);
      if (i < 0) return;
      if (!lb.showModal) { window.open(list[i].link || list[i].full, '_blank', 'noopener'); return; }
      PL = list; LBOPEN = true;
      $$('video', ROOT).forEach(function (x) { if (x !== lbV && x.getAttribute('src')) x.pause(); });
      var c = $('.cur', ROOT); if (c) c.classList.remove('on');
      lb.showModal(); show(i);
    };
    lb.addEventListener('close', function () {
      LBOPEN = false; lbV.pause(); lbV.removeAttribute('src'); lbV.load();
      resumers.forEach(function (f) { f(); });
    });
    $('.lb-x', lb).addEventListener('click', function () { lb.close(); });
    $('.lb-prev', lb).addEventListener('click', function () { show(pi - 1); });
    $('.lb-next', lb).addEventListener('click', function () { show(pi + 1); });
    lb.addEventListener('keydown', function (e) {
      if (e.target === lbV) return;
      if (e.key === 'ArrowLeft') show(pi - 1);
      if (e.key === 'ArrowRight') show(pi + 1);
    });
    if (!('closedBy' in HTMLDialogElement.prototype)) lb.addEventListener('click', function (e) {
      if (e.target !== lb) return; var r = lb.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) lb.close();
    });
  }

  /* ---- a set of phones where only one plays at a time ---- */
  function wireVid(a, g, listFn) {
    var vd = $('video.lv', a);
    a.addEventListener('click', function (e) {
      if (OPT.editing || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      var L = listFn(), i = L.indexOf(a), d = L.map(desc);
      if (!playable(d[i])) { if (!d[i].link) e.preventDefault(); return; } /* link only: the browser follows the link */
      e.preventDefault(); openLB(d, i);
    });
    if (HOVER) {
      a.addEventListener('mouseenter', function () { setLive(g, vd); });
      a.addEventListener('mouseleave', function () { if (g.live === vd) setLive(g, null); });
    }
  }
  function initWall(wall) {
    var sec = wall.closest('.sec') || ROOT, items = $$('.vid', wall), more = $('.more', sec), tabs = $$('.tabs .tab', sec);
    var cur = 'all', all = !!OPT.editing, cols = [], nc = 0, SP = [-14, 12, -14];
    var g = { el: wall, live: null, shown: function () { return $$('.vid', wall); } };
    function ncols() { return innerWidth >= 760 ? 3 : 2; }
    function list() { return items.filter(function (a) { return cur === 'all' || (' ' + (a.dataset.cat || '') + ' ').indexOf(' ' + cur + ' ') > -1; }); }
    function render() {
      nc = ncols(); var L = list(), n = all ? L.length : Math.min(L.length, nc === 3 ? 3 : 4);
      setLive(g, null);
      items.forEach(function (a) { if (a.parentNode) a.parentNode.removeChild(a); });
      $$('.col', wall).forEach(function (c) { c.remove(); });
      cols = [];
      var frag = D.createDocumentFragment();
      for (var k = 0; k < nc; k++) { var c = D.createElement('div'); c.className = 'col'; cols.push(c); frag.appendChild(c); }
      L.slice(0, n).forEach(function (a, i) { cols[i % nc].appendChild(a); });
      wall.insertBefore(frag, wall.firstChild);
      if (more) { more.hidden = n >= L.length; more.textContent = 'Show all ' + L.length + ' videos'; }
      g.par();
    }
    g.par = function () {
      if (!cols.length || !MOTION || OPT.editing) return;
      var r = wall.getBoundingClientRect(), vh = innerHeight; if (r.bottom < -100 || r.top > vh + 100) return;
      var p = Math.max(-1.6, Math.min(1.6, (vh / 2 - (r.top + r.height / 2)) / vh)), f = nc === 2 ? .55 : 1;
      cols.forEach(function (c, i) { c.style.transform = 'translate3d(0,' + (p * SP[i % 3] * f).toFixed(1) + 'px,0)'; });
    };
    g.resize = function () { if (ncols() !== nc) render(); };
    items.forEach(function (a) { wireVid(a, g, list); });
    if (more) more.addEventListener('click', function () { all = true; render(); });
    tabs.forEach(function (b) {
      b.addEventListener('click', function () {
        tabs.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        cur = b.dataset.f; all = !!OPT.editing; render();
      });
    });
    render(); groups.push(g);
  }
  function initGroup(box) {
    var items = $$('.vid', box), g = { el: box, live: null, shown: function () { return items; }, par: function () {}, resize: function () {} };
    items.forEach(function (a) { wireVid(a, g, function () { return items; }); });
    groups.push(g);
  }

  /* ---- brands: a row of names/logos + one screen that plays the video made for the chosen one ---- */
  function fit(im) { /* same visual weight for wide and square logos */
    var r = im.naturalWidth / im.naturalHeight || 3, A = innerWidth >= 760 ? 4000 : 2700;
    im.style.height = Math.max(18, Math.min(innerWidth >= 760 ? 40 : 34, Math.sqrt(A / r))).toFixed(0) + 'px';
  }
  function initBx(bx) {
    var logos = $('.logos', bx), card = $('.bx-card', bx), btns = $$('.lgb', logos); if (!card || !btns.length) return;
    var scr = $('.scr', card), vd = $('video.lv', scr), im = $('img.cv', scr), big = $('.big', scr), demo = $('.demo-cover', scr), cap = $('.bx-cap', card);
    var bi = -1, timer = 0, touched = false, seen = !IOK, made = bx.dataset.made || 'made for';
    function has(b) { return !!(b.dataset.cover || b.dataset.loop); }
    function pick(i, user) {
      if (user) { touched = true; clearInterval(timer); }
      if (i === bi || !btns[i]) return; bi = i; var b = btns[i], d = b.dataset, v = has(b);
      btns.forEach(function (x, k) { x.setAttribute('aria-pressed', k === i); });
      stopV(vd); vd.removeAttribute('src'); delete vd.dataset.dead;
      im.hidden = !d.cover; if (d.cover) im.src = d.cover; else im.removeAttribute('src');
      var ad = (d.adj || '').split('|'); /* the cover's own zoom and position, shared by the loop */
      [im, vd].forEach(function (m) {
        m.style.setProperty('--z', ad[1] || 1); m.style.setProperty('--px', (ad[2] || 0) + '%'); m.style.setProperty('--py', (ad[3] || 0) + '%');
        if (ad[4] === '1') m.setAttribute('data-bw', ''); else m.removeAttribute('data-bw');
      });
      vd.hidden = !d.loop; vd.dataset.src = d.loop || '';
      var useDemo = !v && demo && bx.hasAttribute('data-demo');
      if (demo) { demo.hidden = !useDemo; demo.className = 'demo-cover g' + (i % 6 + 1); }
      big.hidden = v || useDemo;
      if (!v) { var lg = $('img', b); big.innerHTML = lg ? '<img src="' + lg.src + '" alt="">' : '<b class="wm">' + esc(d.name || '') + '</b>'; }
      cap.innerHTML = (v || useDemo) ? '<span class="script">' + esc(made) + '</span>' + esc(d.name || '') : esc(d.name || '');
      card.disabled = !OPT.editing && !opens(desc(b));
      card.setAttribute('aria-label', (v ? 'Play the video made for ' : '') + (d.name || ''));
      if (seen && d.loop) playV(vd);
      card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
    }
    btns.forEach(function (b, i) {
      var lg = $('img', b);
      if (lg) { if (lg.complete && lg.naturalWidth) fit(lg); else lg.addEventListener('load', function () { fit(lg); }); }
      b.addEventListener('click', function () { pick(i, true); });
      if (HOVER) b.addEventListener('mouseenter', function () { pick(i, true); });
      b.addEventListener('focusin', function () { if (b.matches(':focus-visible')) pick(i, true); });
    });
    card.addEventListener('click', function () { if (OPT.editing) return; var b = btns[bi], d = b && desc(b); if (!d) return; if (playable(d)) openLB([d], 0); else if (d.link) window.open(d.link, '_blank', 'noopener'); });
    var withV = []; btns.forEach(function (b, i) { if (has(b)) withV.push(i); });
    var start = +bx.dataset.sel || 0;
    pick(withV.length && !bx.dataset.sel ? withV[0] : Math.min(start, btns.length - 1));
    bx.pick = pick;
    if (IOK) {
      var io = new IntersectionObserver(function (es) {
        seen = es[0].isIntersecting; clearInterval(timer);
        if (!seen) { stopV(vd); return; }
        if (btns[bi] && btns[bi].dataset.loop) playV(vd);
        if (MOTION && !touched && !OPT.editing && withV.length > 1) timer = setInterval(function () { if (!LBOPEN) pick(withV[(withV.indexOf(bi) + 1) % withV.length]); }, 4500);
      }, { threshold: .35 });
      io.observe(card);
      cleanups.push(function () { io.disconnect(); clearInterval(timer); });
    }
    resumers.push(function () { if (seen && btns[bi] && btns[bi].dataset.loop) playV(vd); });
  }

  /* ---- camera: photos flip on its screen while the pointer is on it; on touch every tap shows the next one ---- */
  function initCam(cam) {
    var cl = $$('.cam-l', cam), ci = 0, ct = 0; if (cl.length < 2) return;
    var snd = false, actx = null, sb = D.createElement('button');
    function shutter() { /* optional click, off until the visitor turns it on; made in the browser, no audio file */
      if (!snd || !actx) return; var t = actx.currentTime;
      [0, .075].forEach(function (dt, k) {
        var n = actx.sampleRate * .035 | 0, buf = actx.createBuffer(1, n, actx.sampleRate), d = buf.getChannelData(0);
        for (var j = 0; j < n; j++) d[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / n, 3);
        var s = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain();
        s.buffer = buf; f.type = 'bandpass'; f.frequency.value = k ? 2600 : 1700; f.Q.value = .9; g.gain.value = k ? .14 : .2;
        s.connect(f); f.connect(g); g.connect(actx.destination); s.start(t + dt);
      });
    }
    function show(i, quiet) {
      cl.forEach(function (l, k) { l.classList.toggle('on', k === i); }); ci = i;
      if (!quiet && MOTION) { var l = cl[i]; l.classList.remove('snap'); void l.offsetWidth; l.classList.add('snap'); }
      if (!quiet) shutter();
    }
    function next() { show((ci + 1) % cl.length); }
    sb.type = 'button'; sb.className = 'cam-snd'; sb.title = 'Camera sound'; sb.setAttribute('aria-label', 'Camera sound'); sb.setAttribute('aria-pressed', 'false');
    sb.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path class="w" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.7 7.7 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path class="x" d="M16 9.5l5 5M21 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
    if (!OPT.editing) cam.appendChild(sb);
    sb.addEventListener('click', function (e) {
      e.stopPropagation(); snd = !snd;
      if (snd) { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); } catch (err) { snd = false; } }
      sb.setAttribute('aria-pressed', snd); shutter();
    });
    if (OPT.editing) return;
    if (HOVER) {
      cam.addEventListener('mouseenter', function () { if (ct) return; next(); ct = setInterval(next, 1150); });
      cam.addEventListener('mouseleave', function () { clearInterval(ct); ct = 0; show(0, true); });
    } else cam.addEventListener('click', next);
    cam.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } });
    cleanups.push(function () { clearInterval(ct); });
  }

  /* ---- sparkles: small four-point stars at fixed spots (percent of the section), in margins and corners, never on text ---- */
  var SPK = {
    rates: [[2, 10, 20], [30, 3, 14], [50, 4, 18], [97, 30, 22], [1, 58, 16], [98, 74, 14], [33, 97, 18], [66, 95, 22]],
    brands: [[96, 12, 20], [2, 40, 14], [60, 6, 12], [45, 96, 16], [98, 80, 14]],
    videos: [[4, 8, 18], [95, 6, 22], [1, 60, 14], [98, 55, 16], [50, 98, 14], [20, 96, 12]],
    about: [[8, 6, 20], [92, 10, 16], [3, 60, 14], [96, 58, 20], [20, 96, 12], [80, 94, 16]],
    contact: [[72, 24, 18], [97, 36, 20], [90, 62, 14], [96, 90, 16], [3, 60, 12]],
    love: [[3, 14, 18], [96, 10, 22], [50, 5, 12], [1, 62, 14], [98, 58, 16], [46, 96, 18]],
    other: [[3, 12, 16], [96, 9, 20], [2, 66, 14], [97, 62, 16], [48, 97, 14]]
  };
  var RSPK = [[[88, 9, 18], [93, 52, 12], [82, 90, 16]], [[64, 26, 16], [92, 44, 20], [8, 93, 14]], [[90, 36, 16], [86, 88, 14], [8, 93, 12]]];
  function sparkle(host, pts) {
    if (!host) return;
    pts.forEach(function (q, i) {
      var s = D.createElement('i'); s.className = 'spk' + (i % 3 === 1 ? ' b' : i % 3 === 2 ? ' c' : ''); s.setAttribute('aria-hidden', 'true');
      s.style.cssText = 'left:' + q[0] + '%;top:' + q[1] + '%;--s:' + (q[2] || 16) + 'px;--d:-' + ((i * .53) % 3).toFixed(2) + 's;--t:' + (1.8 + (i % 4) * .45).toFixed(2) + 's';
      host.appendChild(s);
    });
  }

  function onScroll() {
    var vh = innerHeight;
    groups.forEach(function (g) {
      g.par();
      if (HOVER || OPT.editing) return;
      /* touch: the one phone nearest the middle of the screen plays */
      var best = null, bd = vh * .3;
      g.shown().forEach(function (a) { var th = $('.th', a); if (!th) return; var q = th.getBoundingClientRect(), d = Math.abs(q.top + q.height / 2 - vh / 2); if (d < bd) { bd = d; best = a; } });
      setLive(g, best ? $('video.lv', best) : null);
    });
    var c = ROOT && $('.cur', ROOT); if (c) c.classList.remove('on');
    rvCheck();
  }
  var pend = [];
  function rvCheck() {
    if (!pend.length) return; var vh = innerHeight, keep = [];
    pend.forEach(function (w) { if (w.getBoundingClientRect().top < vh * .9) w.classList.add('in'); else keep.push(w); });
    pend = keep;
  }
  function bindWindow() {
    if (bound) return; bound = true;
    var tick = false;
    addEventListener('scroll', function () { if (!tick) { tick = true; setTimeout(function () { tick = false; onScroll(); }, 16); } }, { passive: true });
    addEventListener('resize', function () { groups.forEach(function (g) { g.resize(); }); rvCheck(); clampMoved(); });
    /* a round "play" that follows the mouse over anything that plays */
    var cx = 0, cy = 0, tx = 0, ty = 0, run = false;
    function badge() { return ROOT && $('.cur', ROOT); }
    function step() {
      var b = badge(); if (!b) { run = false; return; }
      cx += (tx - cx) * .22; cy += (ty - cy) * .22; b.style.translate = cx.toFixed(1) + 'px ' + cy.toFixed(1) + 'px';
      if (Math.abs(tx - cx) + Math.abs(ty - cy) > .3) requestAnimationFrame(step); else run = false;
    }
    if (HOVER && MOTION) addEventListener('mousemove', function (e) {
      var b = badge(); if (!b) return;
      if (OPT.editing) { b.classList.remove('on'); return; }
      tx = e.clientX; ty = e.clientY;
      var hit = !LBOPEN && e.target.closest && e.target.closest('.vid .th,.bx-card:not(:disabled)');
      if (hit && !ROOT.contains(hit)) hit = null;
      if (hit && !b.classList.contains('on')) { cx = tx; cy = ty; b.style.translate = cx.toFixed(1) + 'px ' + cy.toFixed(1) + 'px'; }
      b.classList.toggle('on', !!hit);
      if (!run) { run = true; requestAnimationFrame(step); }
    }, { passive: true });
  }

  function init(root, opt) {
    cleanups.forEach(function (f) { try { f(); } catch (e) {} });
    cleanups = []; resumers = []; groups = []; pend = []; LBOPEN = false;
    ROOT = root; OPT = opt || {};
    root.classList.toggle('js', !OPT.editing);
    initPlayer();
    $$('.wall', root).forEach(initWall);
    $$('[data-vgroup]', root).forEach(initGroup);
    $$('.bx', root).forEach(initBx);
    $$('.cam', root).forEach(initCam);
    resumers.push(function () { groups.forEach(function (g) { if (g.live) playV(g.live); }); });

    /* brand love: a note's button opens the video it is about (hidden when that video cannot be played here) */
    $$('.note-go', root).forEach(function (b) {
      var el = b.dataset.v && $('[data-v="' + b.dataset.v + '"]:not(.note-go)', root), d = el && desc(el);
      if (!d || !opens(d)) { b.hidden = !OPT.editing; return; }
      b.hidden = false; b.addEventListener('click', function () { if (OPT.editing) return; if (playable(d)) openLB([d], 0); else window.open(d.link, '_blank', 'noopener'); });
    });

    /* hero: the pieces lean a little with the pointer (every layout marks its moving group with data-par) */
    var pars = $$('.hero [data-par]', root), hero = pars.length && pars[0].closest('.hero');
    if (hero && HOVER && MOTION && !OPT.editing) {
      var setPar = function (x, y) { pars.forEach(function (p) { p.style.setProperty('--mx', x); p.style.setProperty('--my', y); }); };
      hero.addEventListener('mousemove', function (e) { var r = hero.getBoundingClientRect(); setPar(((e.clientX - r.left) / r.width - .5).toFixed(3), ((e.clientY - r.top) / r.height - .5).toFixed(3)); }, { passive: true });
      hero.addEventListener('mouseleave', function () { setPar(0, 0); });
    }

    /* a template (styles/<id>.js) has its own way of showing things: it gets the page and a small kit of the shared parts */
    var tid = (root.className.match(/(?:^|\s)tpl-([\w-]+)/) || [])[1], trun = tid && window.PortfolioSite.templates[tid];
    if (!tid) {
      $$('.sec[data-type]', root).forEach(function (s) {
        var t = s.dataset.type; if (t === 'hero') return;
        sparkle(s, SPK[t] || SPK.other);
      });
      $$('.rates', root).forEach(function (r) { $$('.rate', r).forEach(function (c, i) { sparkle(c, c.classList.contains('feat') ? RSPK[1] : RSPK[i % 2 ? 2 : 0]); }); });
    }
    if (trun) { try { trun(root, kit(root)); } catch (e) { if (window.console) console.error(e); } }

    if (MOTION && !OPT.editing && !tid) { /* sections ease in; checked on scroll (not an observer), so nothing can stay hidden */
      pend = $$('main > .sec:not(.hero) > .wrap', root); pend.forEach(function (w) { w.classList.add('rv'); });
      rvCheck(); setTimeout(rvCheck, 400);
      if (IOK) { var rio = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rio.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px' }); pend.forEach(function (w) { rio.observe(w); }); cleanups.push(function () { rio.disconnect(); }); }
      var safety = setTimeout(function () { $$('.rv', root).forEach(function (w) { var r = w.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) w.classList.add('in'); }); }, 1500); cleanups.push(function () { clearTimeout(safety); });
    }

    $$('.copy', root).forEach(function (b) {
      b.addEventListener('click', function () {
        var t = b.dataset.copy, old = b.textContent;
        function ok() { b.textContent = 'Copied'; b.classList.add('done'); setTimeout(function () { b.textContent = old; b.classList.remove('done'); }, 1600); }
        function fallback() {
          var a = D.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0'; D.body.appendChild(a); a.select();
          try { D.execCommand('copy'); ok(); } catch (e) {} D.body.removeChild(a);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, fallback); else fallback();
      });
    });
    bindWindow(); onScroll(); clampMoved(); setTimeout(clampMoved, 600);
  }
  /* pieces the owner moved by hand: on a narrower screen keep them on the page and inside their own section */
  function clampMoved() {
    if (!ROOT) return; var W = Math.min(document.documentElement.clientWidth, ROOT.getBoundingClientRect().right);
    $$('[data-tw]', ROOT).forEach(function (el) {
      el.style.setProperty('--fx', '0px'); el.style.setProperty('--fy', '0px');
      var r = el.getBoundingClientRect(), sec = el.closest('.sec'); if (!sec || !r.width) return; var q = sec.getBoundingClientRect(), fx = 0, fy = 0;
      if (r.width <= W - 12) { if (r.left < 6) fx = 6 - r.left; else if (r.right > W - 6) fx = W - 6 - r.right; }
      if (r.height <= q.height) { if (r.top < q.top) fy = q.top - r.top; else if (r.bottom > q.bottom) fy = q.bottom - r.bottom; }
      if (!fx && !fy) return;
      var z = el.currentCSSZoom || 1; /* lengths on a zoomed element are scaled, so the correction is given in its own pixels */
      el.style.setProperty('--fx', (fx / z).toFixed(1) + 'px'); el.style.setProperty('--fy', (fy / z).toFixed(1) + 'px');
    });
  }
  /* what a template's own script may use: the same loop / player code as everything else, so only one thing plays and the player is shared */
  function kit(root) {
    return {
      $: $, $$: $$, esc: esc, root: root, editing: !!OPT.editing, motion: MOTION, hover: HOVER, reduced: RM,
      play: playV, stop: stopV, desc: desc, playable: playable, opens: opens,
      /* els: elements that carry a video (data-v, data-full, data-link ...); opens the on-page player on els[i] (or follows its link) */
      open: function (els, i) { var d = els.map(desc); if (playable(d[i])) openLB(d, i); else if (d[i] && d[i].link) window.open(d[i].link, '_blank', 'noopener'); },
      lbOpen: function () { return LBOPEN; },
      clean: function (f) { cleanups.push(f); }, resume: function (f) { resumers.push(f); },
      /* a small memory per section that survives the editor rebuilding the page (which folder is open, which video is chosen) */
      ui: function (sec) { var u = OPT.ui || (OPT.ui = {}), id = (sec && sec.dataset && sec.dataset.sid) || '_'; return u[id] || (u[id] = {}); },
      /* cb(true / false) when el comes into or leaves the screen */
      inView: function (el, cb, th) {
        if (!IOK) { cb(true); return; }
        var io = new IntersectionObserver(function (es) { cb(es[es.length - 1].isIntersecting); }, { threshold: th == null ? .25 : th });
        io.observe(el); cleanups.push(function () { io.disconnect(); });
      }
    };
  }
  function stopAll() { $$('video', ROOT || D).forEach(function (v) { if (v.getAttribute('src')) v.pause(); }); }
  window.PortfolioSite = { init: init, stopAll: stopAll, clamp: clampMoved, open: function (l, i) { openLB(l, i); }, templates: (window.PortfolioSite && window.PortfolioSite.templates) || {} };
})();
