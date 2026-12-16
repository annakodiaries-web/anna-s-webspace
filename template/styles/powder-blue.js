/* Powder blue: the folders are the video categories. Click a folder and it opens like a desktop folder: the scattered folders glide into a
   dock, the person steps aside, and a window grows out of the clicked folder holding that category's videos. One video moves at a time. */
(window.PortfolioSite = window.PortfolioSite || { templates: {} }).templates['powder-blue'] = function (root, K) {
  var $ = K.$, $$ = K.$$;
  function phone() { return matchMedia('(max-width:760px)').matches; }

  $$('.pb-scene', root).forEach(function (scene) {
    var sec = scene.closest('.sec'), ui = K.ui(sec), folds = $('.pb-folds', scene), win = $('.pb-win', scene), body = $('.pb-win-body', scene);
    var winT = $('.pb-win-t', scene), winName = $('.pb-win-name', scene), winCount = $('.pb-win-count', scene), winIc = $('.pb-win-ic', scene);
    var btns = $$('.pb-fold', folds), tiles = $$('.pb-tile', body), open = null, lastBtn = null, live = null, seen = false, closeT = 0;
    if (!btns.length || !win) return;
    function btnOf(id) { return btns.filter(function (b) { return b.dataset.f === id; })[0]; }
    function inFolder(id) { return tiles.filter(function (t) { return (' ' + (t.dataset.fold || '') + ' ').indexOf(' ' + id + ' ') > -1; }); }
    function shown() { return tiles.filter(function (t) { return !t.hidden; }); }
    /* only one tile plays: its loop runs (when it has one) and it shows the progress bar; the others show a play badge */
    function setLive(t) {
      live = t || null;
      tiles.forEach(function (x) {
        var on = x === live, v = $('video.lv', x);
        x.classList.toggle('is-playing', on);
        if (v) { if (on && seen) K.play(v); else K.stop(v); }
      });
    }
    function fill(id) {
      var b = btnOf(id), list = inFolder(id), lab = $('.pb-fold-l', b), ic = $('img.pb-ff', b);
      winName.textContent = lab ? lab.textContent : '';
      winCount.textContent = list.length + (list.length === 1 ? ' video' : ' videos');
      if (winIc && ic) winIc.src = ic.src;
      tiles.forEach(function (t) { t.hidden = list.indexOf(t) < 0; });
      list.forEach(function (t, n) { t.style.setProperty('--n', n); t.classList.toggle('alt', n % 2 === 1); t.style.animationName = 'none'; });
      void body.offsetWidth;
      list.forEach(function (t) { t.style.animationName = ''; });
      body.classList.toggle('many', list.length > 4);
      body.scrollLeft = 0;
      setLive(list[0]);
    }
    function openFolder(id, btn, quiet) {
      var was = !!open; btn = btn || btnOf(id); if (!btn) return;
      clearTimeout(closeT); open = id; ui.open = id; lastBtn = btn;
      btns.forEach(function (b) { b.setAttribute('aria-expanded', String(b.dataset.f === id)); });
      if (quiet) scene.classList.add('no-anim');
      if (!was) { /* the window grows out of the folder that was clicked */
        win.hidden = false;
        var s = scene.getBoundingClientRect(), r = btn.getBoundingClientRect();
        win.style.transformOrigin = (r.left + r.width / 2 - s.left - win.offsetLeft) + 'px ' + (r.top + r.height / 2 - s.top - win.offsetTop) + 'px';
        void win.offsetWidth;
        scene.classList.add('is-open');
      }
      fill(id);
      if (quiet) { void scene.offsetWidth; setTimeout(function () { scene.classList.remove('no-anim'); }, 60); return; }
      if (!K.editing) winT.focus({ preventScroll: true });
      if (phone()) scene.scrollIntoView({ block: 'nearest', behavior: K.reduced ? 'auto' : 'smooth' });
    }
    function closeFolder(quiet) {
      if (!open) return;
      open = null; ui.open = null; setLive(null);
      scene.classList.remove('is-open');
      btns.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
      var done = function () { if (!open) win.hidden = true; };
      if (K.reduced) done(); else closeT = setTimeout(done, 480);
      if (lastBtn && !K.editing && !quiet) lastBtn.focus({ preventScroll: true });
    }
    folds.addEventListener('click', function (e) {
      var b = e.target.closest('.pb-fold'); if (!b) return;
      if (K.editing && e.target.closest('[data-e]')) return; /* typing a folder's name is not a click on it */
      if (b.dataset.f === open) closeFolder(); else openFolder(b.dataset.f, b);
    });
    folds.addEventListener('keydown', function (e) {
      var b = e.target.closest('.pb-fold'); if (!b || b.tagName === 'BUTTON' || e.target !== b) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); }
    });
    $('.pb-win-x', scene).addEventListener('click', function () { closeFolder(); });
    var esc = function (e) { if (e.key === 'Escape' && open && !K.lbOpen() && !K.editing) closeFolder(); };
    document.addEventListener('keydown', esc); K.clean(function () { document.removeEventListener('keydown', esc); clearTimeout(closeT); });

    tiles.forEach(function (t) {
      if (K.hover) t.addEventListener('mouseenter', function () { if (!t.hidden) setLive(t); });
      t.addEventListener('click', function (e) {
        if (K.editing || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        e.preventDefault();
        if (!K.hover && t !== live) { setLive(t); return; } /* touch: the first tap chooses it, the next one opens the player */
        var list = shown(); K.open(list, list.indexOf(t));
      });
    });
    K.inView(scene, function (v) { seen = v; if (live) { var vd = $('video.lv', live); if (vd) { if (v) K.play(vd); else K.stop(vd); } } }, .15);
    K.resume(function () { if (live && seen) { var vd = $('video.lv', live); if (vd) K.play(vd); } });

    /* come back to the folder that was open (the editor rebuilds the page after every change), or open the first one if the owner asked for that */
    var first = ui.open && btnOf(ui.open) ? ui.open : (scene.hasAttribute('data-open1') && ui.open !== null ? btns[0].dataset.f : null);
    if (first) openFolder(first, null, true);
    scene.pbOpen = function (id) { openFolder(id, null); }; scene.pbClose = closeFolder;
    sec.tplShow = function (i) { if (btns[i]) openFolder(btns[i].dataset.f, btns[i]); }; /* the same call in every template: show the i-th folder / tab / frame */
  });

  /* a brand's name or logo opens the video made for it */
  $$('.pb-wm[data-v]', root).forEach(function (b) {
    b.addEventListener('click', function (e) { if (K.editing) return; e.preventDefault(); K.open([b], 0); });
  });
};
