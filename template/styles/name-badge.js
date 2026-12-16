/* Name badge: "Featured campaigns". The numbered round stickers are the video categories. A number shows that campaign's brief and its
   videos: the first three as stepped phones (all of them in a swipe row on a phone screen). One phone plays its loop; a click opens the
   player with every video of the campaign, so more than three are never lost. */
(window.PortfolioSite = window.PortfolioSite || { templates: {} }).templates['name-badge'] = function (root, K) {
  var $ = K.$, $$ = K.$$;

  $$('.nb-videos', root).forEach(function (box) {
    var sec = box.closest('.sec'), ui = K.ui(sec), phones = $('.nb-phones', box);
    if (!phones) return;
    var nums = $$('.nb-num', box), briefs = $$('.nb-brief', box), vids = $$('.nb-ph', phones), nEl = $('.nb-n', box), more = $('.nb-more', box), row = $('.nb-nums', box);
    var cur = -1, live = null, seen = false, list = [], swapT = 0;
    function ofTab(id) { return vids.filter(function (v) { return (' ' + (v.dataset.tab || '') + ' ').indexOf(' ' + id + ' ') > -1; }); }
    /* only one phone moves: it shows the play badge and the progress line, and its loop runs while the section is on screen */
    function setLive(v) {
      live = v || null;
      vids.forEach(function (q) {
        var on = q === live, vd = $('video.lv', q);
        q.classList.toggle('nb-live', on);
        if (vd) { if (on && seen) K.play(vd); else K.stop(vd); }
      });
    }
    function place() {
      vids.forEach(function (v) { v.hidden = list.indexOf(v) < 0; v.classList.remove('nb-p1', 'nb-p2', 'nb-p3', 'nb-x'); });
      list.forEach(function (v, k) { v.classList.add('nb-p' + (k % 3 + 1)); if (k > 2) v.classList.add('nb-x'); });
      phones.setAttribute('data-n', Math.min(3, list.length));
      if (more) { var extra = list.length - 3; more.hidden = K.editing || extra < 1; more.textContent = '+ ' + extra + ' more in the player'; }
      phones.scrollLeft = 0;
      setLive(list[0]);
    }
    function show(i, quiet) {
      i = nums.length ? Math.max(0, Math.min(nums.length - 1, +i || 0)) : 0;
      var id = nums[i] ? nums[i].getAttribute('data-f') : null, changed = cur !== i;
      clearTimeout(swapT);
      list = id == null ? vids.slice() : ofTab(id);
      nums.forEach(function (b, k) { b.setAttribute('aria-selected', String(k === i)); if (b.tagName === 'BUTTON') b.tabIndex = k === i ? 0 : -1; });
      briefs.forEach(function (b) { b.hidden = b.getAttribute('data-f') !== id; });
      if (nEl) nEl.textContent = i + 1;
      cur = i; ui.open = id;
      if (quiet || K.reduced || !changed) { phones.classList.remove('nb-swap'); place(); return; }
      setLive(null); phones.classList.add('nb-swap'); /* the screens and captions fade out, swap, fade in */
      swapT = setTimeout(function () { place(); phones.classList.remove('nb-swap'); }, 200);
    }
    if (row) {
      row.addEventListener('click', function (e) { var b = e.target.closest('.nb-num'); if (b) show(nums.indexOf(b)); });
      row.addEventListener('keydown', function (e) {
        var b = e.target.closest('.nb-num'); if (!b || e.target !== b) return;
        var k = nums.indexOf(b), n;
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); n = (k + (e.key === 'ArrowRight' ? 1 : nums.length - 1)) % nums.length; show(n); nums[n].focus(); }
        else if ((e.key === 'Enter' || e.key === ' ') && b.tagName !== 'BUTTON') { e.preventDefault(); show(k); }
      });
    }
    vids.forEach(function (v) {
      if (K.hover) v.addEventListener('mouseenter', function () { if (!v.hidden && v !== live && !phones.classList.contains('nb-swap')) setLive(v); });
      v.addEventListener('click', function (e) {
        if (K.editing || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        e.preventDefault();
        if (!K.hover && v !== live) { setLive(v); return; } /* touch: the first tap chooses a phone, a tap on the playing one opens the player */
        K.open(list, list.indexOf(v));
      });
    });
    if (more) more.addEventListener('click', function () { if (!K.editing && list.length > 3) K.open(list, 3); });
    K.inView(phones, function (on) { seen = on; var vd = live && $('video.lv', live); if (vd) { if (on) K.play(vd); else K.stop(vd); } }, .15);
    K.resume(function () { var vd = live && seen && $('video.lv', live); if (vd) K.play(vd); });
    K.clean(function () { clearTimeout(swapT); });
    if (K.editing) phones.classList.add('nb-all');

    /* come back to the campaign that was showing (the editor rebuilds the page after every change), without the fade */
    var start = 0;
    if (ui.open) nums.forEach(function (b, k) { if (b.getAttribute('data-f') === ui.open) start = k; });
    show(start, true);
    sec.tplShow = function (i) { show(i); }; /* the same call in every template: show the i-th campaign */
  });

  /* a partner pass opens the video made for that brand */
  $$('.nb-pass[data-v]', root).forEach(function (b) {
    b.addEventListener('click', function (e) { if (K.editing) return; e.preventDefault(); K.open([b], 0); });
  });
};
