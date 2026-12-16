/* Navy editorial, editor side: how its sections are built from the draft. Never part of the download (styles/navy-editorial.css + .js are). */
(function () {
  'use strict';
  var PT = window.PortfolioTemplates, K = PT.K, esc = K.esc, H = K.H;
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };

  /* ---------- drawn decoration: the 36-point burst, the 16-ray spark, three dots ---------- */
  var BP = (function () { var a = []; for (var k = 0; k < 36; k++) { var r = k % 2 ? 33 : 48, t = k * Math.PI / 18; a.push((50 + r * Math.sin(t)).toFixed(1) + ',' + (50 - r * Math.cos(t)).toFixed(1)); } return a.join(' '); })();
  var burst = function (cls) { return K.opt('deco') ? '<svg class="nv-burst ' + (cls || '') + '" viewBox="0 0 100 100" aria-hidden="true"><polygon points="' + BP + '"/><circle class="nv-eye" cx="50" cy="50" r="7"/></svg>' : ''; };
  var spark = function (cls) { return K.opt('deco') ? '<svg class="nv-spark ' + (cls || '') + '" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4v92M4 50h92M18 18l64 64M82 18L18 82M32 8l36 84M68 8L32 92M8 32l84 36M8 68l84-36"/></svg>' : ''; };
  var DOTS = '<span class="nv-dots" aria-hidden="true"><i></i><i></i><i></i></span>';
  var GLYPH = {
    youtube: '<rect x="2.5" y="5" width="19" height="14" rx="4"/><path class="nv-f" d="M10 9.3v5.4l4.8-2.7z"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="nv-f" cx="16.8" cy="7.2" r=".9"/>',
    tiktok: '<path d="M10 17V5.5c2 2.6 4.3 3 6.5 3.3"/><circle cx="7.5" cy="17" r="2.7"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3.8 7l8.2 6 8.2-6"/>'
  };
  var glyph = function (k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + GLYPH[k] + '</svg>'; };

  /* ---------- the section chrome: thin rule + three dots + "0n / name" (the number is a CSS counter, so it always follows the page) ---------- */
  var IDX = { about: 'About', brands: 'Brands', niches: 'Niches', services: 'Services', videos: 'Videos', rates: 'Rates', contact: 'Contact' };
  function idx(s, x) {
    var P = 's/' + s.id;
    if (s.type === 'love') return '<span class="nv-idx"><span' + x.E(P + '/head', 'head') + '>' + K.headHTML(s.head) + '</span></span>'; /* this section has no big heading: its heading is its name on the rule */
    if (x.edit && s.idx == null) s.idx = IDX[s.type] || '';
    return '<span class="nv-idx"><span' + x.E(P + '/idx', '', 'name') + '>' + esc(s.idx != null ? s.idx : (IDX[s.type] || '')) + '</span></span>';
  }
  var rule = function (s, x) { return '<div class="nv-rule">' + DOTS + idx(s, x) + '</div>'; };
  var hd = function (s, x, cls, after) { return '<div class="nv-hd' + (cls ? ' ' + cls : '') + '"><h2 class="nv-caps"' + x.E('s/' + s.id + '/head', 'head') + '>' + K.headHTML(s.head) + '</h2>' + (after || '') + '</div>'; };
  /* one or two words in the signature script; --n (its length) lets the CSS keep long ones inside their spot */
  function script(path, text, x, cls, kind, ph, tag, more) {
    if (!text && !x.edit) return '';
    tag = tag || 'span';
    return '<' + tag + ' class="nv-script ' + cls + '" data-nvn style="--n:' + Math.max(1, String(text || '').length) + '"' + (more || '') + x.E(path, kind || '', ph || 'script') + '>' + esc(text || '') + '</' + tag + '>';
  }
  var own = function (s, k, def, x) { if (x.edit && s[k] == null) s[k] = def; return s[k] != null ? s[k] : ''; }; /* a field only this design has: made the first time the section is drawn in the editor */

  var VIDS = { tabs: ['Brand work', 'Skincare', 'Lifestyle'], items: [
    ['Morning skincare routine', 'Brand name', [0, 1]], ['Get ready with me: everyday makeup', 'Brand two', [0]], ['Honest review after two weeks', '', [1]],
    ['Unboxing and first try', 'Brand three', [0]], ['Night routine, start to finish', '', [1]], ['A day in my life', '', [2]]] };
  var RATES = [
    { id: 'r1', title: 'One UGC video', price: '$100', per: 'per video', feats: ['15 to 60 seconds', 'Concept and script', 'Raw footage included', '1 round of edits'], feat: false, seal: '', pill: '' },
    { id: 'r2', title: '3-video bundle', price: '$270', per: 'bundle', feats: ['3 videos with different hooks', 'Raw footage included', '2 rounds of edits', 'Best value, save $30'], feat: true, seal: 'best value', pill: '' },
    { id: 'r3', title: 'Posted on my page', price: '$150', per: 'per post', feats: ['Posted to @yourhandle', 'Product linked', 'Raw footage included'], feat: false, seal: '', pill: '' }];
  var LOVE = [
    ['Sample quote: this is going straight into our ads.', 'straight into our ads', 'Brand four'],
    ['Sample quote: your video was exactly what we hoped for, and it arrived early.', 'exactly what we hoped for', 'Brand name'],
    ['Sample quote: the hook felt natural and our whole team loved it.', 'our whole team loved it', 'Brand two'],
    ['Sample quote: thank you for the extra angles. We would love to work with you again.', 'work with you again', 'Brand three']
  ].map(function (n, i) { return { id: 'n' + i, quote: { t: n[0], mark: n[1] }, brand: n[2], logo: '', by: 'by email', vid: '' }; });

  var R = {
    /* the big caps headline is the customer's hero headline (one line on a computer when it is short, stacked lines when it is long);
       the signature across the bust is the hero tag; the tracked lines on the right are this design's own field (kick) */
    hero: function (s, x) {
      var P = 's/' + s.id, st = K.state(), ph = st.photo, cut = !!(ph && ph.alpha);
      var pic = K.photo(ph && ph.id, x, { demo: 'fig', alt: st.name, lazy: false });
      var kick = own(s, 'kick', 'UGC creator\nBeauty + lifestyle', x);
      var lines = String(s.head.t || '').split('\n').map(function (l) { return l.trim(); }).filter(Boolean), tot = lines.join(' ').length;
      var mx = Math.max.apply(null, lines.map(function (l) { return l.length; }).concat([1]));
      var soc = K.socials(x), by = {}; soc.forEach(function (q) { by[q.key] = q; });
      var links = ['youtube', 'instagram', 'tiktok'].filter(function (k) { return by[k]; }).map(function (k) { var q = by[k]; return '<li><a href="' + esc(q.url) + '" target="_blank" rel="noopener" aria-label="' + esc(q.name + ' ' + q.handle) + '"' + q.at + '>' + glyph(k) + '</a></li>'; }).join('') +
        ((st.email || '').trim() ? '<li><a href="' + K.mailto('Collab with ' + st.name) + '" aria-label="Email">' + glyph('mail') + '</a></li>' : '');
      return '<div class="wrap nv-stage' + (tot > 16 ? ' nv-stack' : '') + (pic ? '' : ' nv-nopic') + '" style="--n:' + Math.max(1, tot) + ';--mx:' + mx + ';--hl:' + Math.max(1, lines.length) + '">' +
        ((kick || x.edit) ? '<p class="nv-kick"' + x.E(P + '/kick', 'multi', 'small lines') + '>' + esc(kick) + '</p>' : '') +
        '<div class="nv-intro"><p class="nv-lede"' + x.E(P + '/lede') + '>' + esc(s.lede) + '</p>' +
        '<p class="nv-cta"><a class="nv-btn" href="' + K.mailto('Collab with ' + st.name) + '"' + x.E(P + '/b1') + '>' + esc(s.b1) + '</a>' +
        ((s.b2 || x.edit) ? '<a class="nv-tlink" href="' + K.anchor('videos') + '"' + x.E(P + '/b2') + '>' + esc(s.b2) + '</a>' : '') + '</p></div>' +
        '<div class="nv-hw"><h1' + x.E(P + '/head', 'lines') + '>' + K.linesHTML(s.head) + '</h1>' + burst('nv-hb') + '</div>' +
        '<div class="nv-bw">' + (pic ? '<div class="nv-bust' + (cut || !ph ? ' nv-cut' : '') + '" data-par' + K.img('hero', x) + x.M(P + '/@photo') + '>' + pic + '</div>' : '') +
        script(P + '/tag', s.tag, x, 'nv-sig', 'rr', 'signature') + '</div>' +
        ((st.handle || x.edit) ? '<p class="nv-handle"' + x.E('g/handle', 'rr') + '>' + esc(st.handle) + '</p>' : '') +
        (links ? '<ul class="nv-soc" aria-label="Social links">' + links + '</ul>' : '') + '</div>';
    },
    about: function (s, x) {
      var P = 's/' + s.id, st = K.state(), ph = (s.photos || []).filter(Boolean), n = Math.max(1, ph.length);
      var scr = own(s, 'scr', 'get to know me', x), layers = '';
      for (var i = 0; i < n; i++) {
        var pic = K.photo(ph[i], x, { alt: i ? '' : st.name, g: 1 }); if (!pic) continue;
        layers += '<span class="nv-aph-in' + (K.isCut(ph[i]) ? ' nv-cut' : '') + '"' + (i ? ' hidden' : '') + K.img('cam:' + P + '#' + i, x) + '>' + pic + '</span>';
      }
      var fig = layers ? '<figure class="nv-aph"' + x.M(P + '/@cam') + '>' + layers +
        (ph.length > 1 ? '<button class="nv-flip" type="button" aria-label="Show the next photo">01 / ' + pad(ph.length) + '</button>' : '') +
        script(P + '/scr', scr, x, 'nv-scr-a', '', 'script') + '</figure>' : '';
      return '<div class="wrap">' + rule(s, x) + '<div class="nv-about' + (fig ? '' : ' nv-nopic') + '"><div class="nv-about-txt">' + hd(s, x, '', burst()) +
        '<div class="nv-rich"' + x.E(P + '/text', 'paras') + '>' + K.parasHTML(s.text) + '</div></div>' + fig + '</div></div>';
    },
    /* a small one-ink wordmark row between two thin rules; right under the about it reads as part of it. A brand opens the video made for it. */
    brands: function (s, x) {
      var P = 's/' + s.id, items = s.items.map(function (b, i) { return { b: b, i: i }; }).filter(function (q) { return x.edit || q.b.name.trim() || q.b.logo; });
      if (!items.length && !x.edit) return '';
      return '<div class="wrap">' + rule(s, x) + '<div class="nv-brands">' + ((s.head.t || x.edit) ? '<h3 class="nv-lab"' + x.E(P + '/head', 'head') + '>' + K.headHTML(s.head) + '</h3>' : '') +
        '<ul class="nv-marks"' + x.L(P + '/items', 'brand') + '>' + items.map(function (q) {
          var b = q.b, i = q.i, go = !x.edit && K.isReal(b.video), tag = go ? 'button' : 'span';
          return '<li' + x.I(i) + '><' + tag + ' class="nv-wm nv-w' + (i % 5 + 1) + '"' + (go ? ' type="button" aria-label="Play the video made for ' + esc(b.name) + '"' + K.vAttrs(b.video, x, { label: b.name, title: b.video.title || 'Made for ' + b.name }) : '') + '>' +
            (b.logo ? '<img src="' + x.url(b.logo) + '" alt="' + esc(b.name) + '" draggable="false">' : '<b' + x.E(P + '/items/' + i + '/name', 'rr', 'Brand') + '>' + esc(b.name) + '</b>') + '</' + tag + '></li>';
        }).join('') + '</ul></div></div>';
    },
    niches: function (s, x) {
      var P = 's/' + s.id, st = K.state();
      if (!s.items.length && !x.edit) return '';
      var text = own(s, 'text', 'The things I film again and again. Skincare and beauty first, then the everyday life around them.\nIf your product fits into a real routine, it fits here.', x);
      var free = !s.photo || K.isCut(s.photo), pic = K.photo(s.photo, x, { demo: 'fig', alt: st.name });
      return '<div class="wrap nv-niche' + (pic ? '' : ' nv-nopic') + '"><div class="nv-pcolm"><ul class="nv-pills"' + x.L(P + '/items', 'niche') + '>' +
        s.items.map(function (n, i) { return '<li class="nv-pill"' + x.I(i) + '><span' + x.E(P + '/items/' + i, '', 'Niche') + '>' + esc(n) + '</span></li>'; }).join('') + '</ul></div>' +
        (pic ? '<div class="nv-ncut' + (free ? '' : ' nv-frame') + (s.flip ? ' nv-flipx' : '') + '"' + K.img('one:' + P + '/photo', x) + x.M(P + '/@photo') + '>' + pic + '</div>' : '') +
        '<div class="nv-niche-txt">' + idx(s, x) + '<h2 class="nv-caps"' + x.E(P + '/head', 'head') + '>' + K.headHTML(s.head) + '</h2>' +
        ((text || x.edit) ? '<div class="nv-rich"' + x.E(P + '/text', 'paras') + '>' + K.parasHTML(text) + '</div>' : '') + burst() + '</div></div>';
    },
    /* three photos of unequal size with tracked-caps captions (each service has its own photo) */
    services: function (s, x) {
      var P = 's/' + s.id, st = K.state();
      if (!s.items.length && !x.edit) return '';
      var scr = own(s, 'scr', 'more info in my rate card', x), rates = st.sections.some(function (q) { return q.type === 'rates' && !q.hidden; });
      return '<div class="wrap">' + rule(s, x) + '<div class="nv-svcs"' + x.L(P + '/items', 'svc') + '>' + hd(s, x, '', spark()) +
        s.items.map(function (p, i) {
          var Q = P + '/items/' + i, pic = K.photo(p.photo, x, { alt: p.t, g: i + 2 });
          return '<figure class="nv-svc' + (pic ? '' : ' nv-nopic') + '"' + x.I(i) + x.M(Q + '/@') + '>' + (pic ? '<span class="nv-svc-ph"' + K.img('one:' + Q + '/photo', x) + '>' + pic + '</span>' : '') +
            '<figcaption><b' + x.E(Q + '/t', '', 'Title') + '>' + esc(p.t) + '</b><span' + x.E(Q + '/d', '', 'Text') + '>' + esc(p.d) + '</span></figcaption></figure>';
        }).join('') +
        script(P + '/scr', scr, x, 'nv-more', '', 'script', (!x.edit && rates) ? 'a' : 'span', (!x.edit && rates) ? ' href="' + K.anchor('rates') + '"' : '') + '</div></div>';
    },
    /* "Selected work": a numbered index. Every line is one video and drives the large phone; two smaller still phones show what comes next.
       The customer's tabs are the header row of the index (they narrow the list); a line without a brand label shows its categories on the right. */
    videos: function (s, x) {
      var P = 's/' + s.id, vids = K.vids(s, x), tabs = K.tabs(s, x);
      if (!vids.length && !x.edit) return '';
      var tag = x.edit ? 'div' : 'button', at = x.edit ? ' role="button" tabindex="0"' : ' type="button"', name = {};
      tabs.forEach(function (q) { name[q.t.id] = q.t.label; });
      var n = vids.length;
      var rows = vids.map(function (q, k) {
        var v = q.v, Q = P + '/items/' + q.i, cats = K.catsOf(v).filter(function (c) { return name[c] != null; }), cn = cats.map(function (c) { return name[c]; }).filter(Boolean).join(' · ');
        return '<li class="nv-li" data-cats="' + cats.join(' ') + '"' + x.I(q.i) + '><' + tag + ' class="nv-row' + (k ? '' : ' nv-on') + '"' + at + ' aria-pressed="' + (k === 0) + '">' +
          '<span class="nv-n">' + pad(k + 1) + '</span><span class="nv-t"' + x.E(Q + '/title', 'rr', 'title') + '>' + esc(v.title) + '</span>' +
          '<span class="nv-b">' + ((v.label || x.edit) ? '<span class="nv-bl"' + x.E(Q + '/label', '', '+ brand') + '>' + esc(v.label) + '</span>' : '') + (cn ? '<span class="nv-bc">' + esc(cn) + '</span>' : '') + '</span></' + tag + '></li>';
      }).join('');
      var cats = (tabs.length || x.edit) ? '<div class="nv-cats" role="group" aria-label="Narrow the list by category"' + x.L(P + '/tabs', 'tab') + '>' +
        '<' + tag + ' class="nv-cat nv-on"' + at + ' data-f="all" aria-pressed="true"><span' + x.E(P + '/all', '', 'All') + '>' + esc(s.all || (x.edit ? '' : 'All')) + '</span></' + tag + '>' +
        tabs.map(function (q) { return '<' + tag + ' class="nv-cat"' + at + ' data-f="' + q.t.id + '" aria-pressed="false"' + x.I(q.i) + '><span' + x.E(P + '/tabs/' + q.i + '/label', '', 'Category') + '>' + esc(q.t.label) + '</span></' + tag + '>'; }).join('') + '</div>' : '';
      var phones = vids.map(function (q, k) {
        var v = q.v, slot = k === 0 ? ' nv-main' : n === 2 ? ' nv-b2' : k === 1 ? ' nv-b1' : k === 2 ? ' nv-b2' : '';
        var T = K.vidTag(v, q.i, x, P + '/items', { cls: 'nv-vid' + slot, move: false, attrs: (slot ? '' : ' hidden') + (x.edit ? '' : ' aria-label="Play: ' + esc(v.title) + '"') });
        return T[0] + '<span class="th"><span class="nv-ph"><i class="nv-notch"></i><span class="nv-scr scr">' + K.screen(v, x, q.i) + '</span>' +
          '<span class="nv-play" aria-hidden="true"></span><span class="nv-prog" aria-hidden="true"><i></i></span></span></span>' +
          '<span class="nv-cap" aria-hidden="true"><b>' + pad(k + 1) + '</b><span>' + esc(v.title) + '</span></span>' + T[1];
      }).join('');
      return '<div class="wrap nv-work' + (n > 7 ? ' nv-long' : '') + '"><div class="nv-list">' + idx(s, x) + hd(s, x) + cats +
        '<ol class="nv-index"' + x.L(P + '/items', 'vid') + '>' + rows + '</ol></div>' +
        '<div class="nv-pcol"><div class="nv-phones' + (n < 2 ? ' nv-one' : '') + '">' + phones + '</div></div></div>';
    },
    /* the first quote is the pull quote in huge caps, signed by its brand; the others are ruled columns of unequal width */
    love: function (s, x) {
      var P = 's/' + s.id, items = s.items.map(function (n, i) { return { n: n, i: i }; }).filter(function (q) { return x.edit || q.n.quote.t.trim(); });
      if (!items.length && !x.edit) return '';
      return '<div class="wrap">' + rule(s, x) + '<div class="nv-fb"' + x.L(P + '/items', 'note') + '>' + items.map(function (q, k) {
        var n = q.n, Q = P + '/items/' + q.i, go = n.vid ? '<button class="note-go" type="button" data-v="' + esc(n.vid) + '" hidden>watch the video</button>' : '';
        var by = (n.by || x.edit) ? '<small class="nv-by"' + x.E(Q + '/by', '', 'by email') + '>' + esc(n.by) + '</small>' : '';
        var logo = n.logo ? '<img class="note-logo" src="' + x.url(n.logo) + '" alt="' + esc(n.brand) + '" loading="lazy">' : '';
        if (!k) return '<figure class="nv-pull"' + x.I(q.i) + x.M(Q + '/@') + '><blockquote><p class="nv-q"' + x.E(Q + '/quote', 'quote') + '>' + K.quoteHTML(n.quote) + '</p></blockquote><figcaption>' +
          (logo || script(Q + '/brand', n.brand, x, 'nv-sign', '', 'Brand')) + by + go + '</figcaption></figure>';
        return '<figure class="nv-col"' + x.I(q.i) + x.M(Q + '/@') + '><blockquote><p' + x.E(Q + '/quote', 'quote') + '>' + K.quoteHTML(n.quote) + '</p></blockquote><figcaption>' +
          (logo || ((n.brand || x.edit) ? '<cite' + x.E(Q + '/brand', '', 'Brand') + '>' + esc(n.brand) + '</cite>' : '')) + by + go + '</figcaption></figure>';
      }).join('') + '</div></div>';
    },
    rates: function (s, x) {
      var P = 's/' + s.id, st = K.state(), k = 0, tag = x.edit ? 'div' : 'a', n = s.items.length;
      if (!n && !x.edit) return '';
      var from = own(s, 'from', 'Starting at', x);
      var cols = n > 4 ? 'repeat(3,minmax(0,1fr))' : n < 3 ? 'repeat(' + Math.max(1, n) + ',minmax(0,400px))' : s.items.map(function (r) { return r.feat ? 'minmax(0,1.12fr)' : 'minmax(0,1fr)'; }).join(' ');
      var cards = s.items.map(function (r, i) {
        var Q = P + '/items/' + i, cls = r.feat ? 'nv-feat' : (k++ % 2 ? 'nv-k3' : 'nv-k1');
        return '<' + tag + ' class="nv-card ' + cls + '"' + (x.edit ? '' : ' href="' + K.mailto('UGC package: ' + r.title) + '" aria-label="Email ' + esc(st.name) + ' about: ' + esc(r.title) + '"') + x.I(i) + x.M(Q + '/@') + '>' +
          (r.feat ? script(Q + '/seal', r.seal, x, 'nv-best', 'multi', 'script') : ((r.pill || x.edit) ? '<span class="nv-ptag"' + x.E(Q + '/pill', '', '+ tag') + '>' + esc(r.pill) + '</span>' : '')) +
          '<h3' + x.E(Q + '/title') + '>' + esc(r.title) + '</h3><ul' + x.E(Q + '/feats', 'list') + '>' + K.listHTML(r.feats) + '</ul>' +
          '<p class="nv-from">' + ((from || x.edit) ? '<span' + x.E(P + '/from', 'rr', 'Starting at') + '>' + esc(from) + '</span>' : '') + '<b' + x.E(Q + '/price') + '>' + esc(r.price) + '</b><i' + x.E(Q + '/per') + '>' + esc(r.per) + '</i></p>' +
          ((s.go || x.edit) ? '<span class="nv-mini"' + x.E(P + '/go', 'rr') + '>' + esc(s.go) + '</span>' : '') + '</' + tag + '>';
      }).join('');
      var ln = s.line && s.line.on ? '<p class="nv-line"><b' + x.E(P + '/line/title') + '>' + esc(s.line.title) + '</b><span' + x.E(P + '/line/text') + '>' + esc(s.line.text) + '</span>' +
        (x.edit ? '<span class="nv-tlink"' + x.E(P + '/line/price') + '>' + esc(s.line.price) + '</span>' : '<a class="nv-tlink" href="' + K.mailto(s.line.title) + '">' + esc(s.line.price) + '</a>') + '</p>' : '';
      var add = (s.addons || []).length ? '<div class="nv-addons"' + x.L(P + '/addons', 'tag') + '>' + s.addons.map(function (a, i) { return '<span class="nv-add"' + x.I(i) + x.E(P + '/addons/' + i) + '>' + esc(a) + '</span>'; }).join('') + '</div>' : '';
      return '<div class="wrap">' + rule(s, x) + '<div class="nv-rates-top">' + hd(s, x) + ((s.note || x.edit) ? '<p class="nv-rates-note"' + x.E(P + '/note') + '>' + esc(s.note) + '</p>' : '') + '</div>' +
        '<div class="nv-cards" style="--nv-cols:' + cols + '"' + x.L(P + '/items', 'rate') + '>' + cards + spark('nv-sp1') + burst('nv-sp2') + '</div>' + ln + add + '</div>';
    },
    contact: function (s, x) {
      var P = 's/' + s.id, st = K.state(), scr = own(s, 'scr', 'talk soon', x), mail = (st.email || '').trim();
      return '<div class="wrap nv-contact">' + rule(s, x) + '<div class="nv-gw"><h2 class="nv-caps nv-giant"' + x.E(P + '/head', 'head') + '>' + K.headHTML(s.head) + '</h2>' + script(P + '/scr', scr, x, 'nv-talk', '', 'script') + '</div>' +
        '<div class="nv-crow"><a class="nv-btn" href="' + K.mailto('Collab with ' + st.name) + '"' + x.E(P + '/b1') + '>' + esc(s.b1) + '</a>' +
        ((mail || x.edit) ? (x.edit ? '<span class="nv-tlink"' + x.E('g/email', 'rr') + '>' + esc(st.email) + '</span>' : '<a class="nv-tlink" href="' + K.mailto('Collab with ' + st.name) + '">' + esc(st.email) + '</a>') : '') +
        ((st.handle || x.edit) ? '<span class="nv-handle"' + x.E('g/handle', 'rr') + '>' + esc(st.handle) + '</span>' : '') + '</div>' +
        '<p class="foot nv-foot"><span' + x.E(P + '/foot') + '>' + esc(s.foot) + '</span>' + K.CREDIT + '</p></div>';
    }
  };

  /* the lighter red for script on the dark band: the accent with its lightness raised until it reads on that band (same hue, same saturation) */
  function lighter(K2, col, on) {
    var c = K2.rgb(col).map(function (v) { return v / 255; }), mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]), l = (mx + mn) / 2, d = mx - mn, h = 0, sat = 0;
    if (d) { sat = d / (1 - Math.abs(2 * l - 1)); h = mx === c[0] ? ((c[1] - c[2]) / d) % 6 : mx === c[1] ? (c[2] - c[0]) / d + 2 : (c[0] - c[1]) / d + 4; h *= 60; if (h < 0) h += 360; }
    var mk = function (L) { var C = (1 - Math.abs(2 * L - 1)) * sat, X = C * (1 - Math.abs((h / 60) % 2 - 1)), m = L - C / 2, q = h < 60 ? [C, X, 0] : h < 120 ? [X, C, 0] : h < 180 ? [0, C, X] : h < 240 ? [0, X, C] : h < 300 ? [X, 0, C] : [C, 0, X]; return K2.hex(q.map(function (v) { return (v + m) * 255; })); };
    var up = K2.lum(on) < .5, out = col;
    for (var i = 0; i < 40 && K2.contrast(out, on) < 4.4; i++) { l = up ? Math.min(.97, l + .02) : Math.max(.03, l - .02); out = mk(l); }
    return out;
  }

  PT.add('navy-editorial', {
    sections: ['hero', 'about', 'brands', 'niches', 'services', 'videos', 'love', 'rates', 'contact'],
    bg: { brands: 'page', niches: 'band', videos: 'band', love: 'page', contact: 'deep' },
    theme: { hl: 'plain', tilt: false },
    /* Work Sans has the 600 the labels are set in; the five drawn wordmarks keep their own faces */
    fonts: function (t) { return (t.body === 'Work Sans' ? [['Work Sans', 0, 600]] : []).concat([['Bodoni Moda', 1, 600], ['Space Mono', 0, 700], ['Syne', 0, 800], ['Cormorant Garamond', 0, 600], ['Unbounded', 0, 500]]); },
    vars: function (t, d, K2) { return { '--nv-acc-deep': lighter(K2, d.c.accent, d.deep) }; },
    options: [{ k: 'deco', label: 'Red bursts and sparks', def: true }],
    sample: {
      hero: { head: H('UGC\nPortfolio', ''), tag: 'Creator' },
      about: { head: H('Who am I', ''), nav: '' },
      brands: { head: H("Brands I've worked with", '') },
      niches: { head: H('My niche', '') },
      services: { head: H('Services', '') },
      videos: { head: H('Selected work', 'work'), nav: 'My work', vids: VIDS },
      love: { head: H('Brand feedback', ''), nav: 'Feedback', items: LOVE },
      rates: { head: H('Rate card', ''), nav: '', go: 'Contact me', items: RATES, addons: [], line: { on: false, title: 'Gifted or custom', text: 'Product-for-content collabs · Long-term deals · Tell me what you need', price: "Let's talk" } },
      contact: { head: H("Let's make something good.", '') }
    },
    R: R,
    nav: function (items, x) {
      var st = K.state();
      return '<header class="bar"><div class="wrap">' + DOTS + '<nav aria-label="Sections"><a class="nv-name" href="#top"' + x.E('g/name', 'rr') + '>' + esc(st.name) + '</a>' +
        items.map(function (q) { return '<a href="' + q.href + '"' + x.E(q.path) + '>' + esc(q.label) + '</a>'; }).join('') +
        ((st.navCta || x.edit) ? '<a href="' + K.anchor('contact') + '"' + x.E('g/navCta', 'rr') + '>' + esc(st.navCta || '') + '</a>' : '') + '</nav></div></header>';
    },
    ensure: function (st) {
      if (st.navCta == null) st.navCta = 'Contact';
      st.sections.forEach(function (s) { if (s.type === 'services') (s.items || []).forEach(function (p) { if (p.photo == null) p.photo = ''; }); });
    },
    addLabel: { tab: 'category', vid: 'video', note: 'quote', svc: 'service' },
    names: [['.nv-li,.nv-vid', 'Video'], ['.nv-cat', 'Category'], ['.nv-card', 'Rate card'], ['.nv-pull,.nv-col', 'Quote'], ['.nv-pill', 'Niche'], ['.nv-svc', 'Service'], ['.nv-marks li', 'Brand'],
      ['.nv-bust,.nv-aph,.nv-aph-in,.nv-ncut,.nv-svc-ph', 'Photo'], ['.nv-add', 'Add-on']],
    newItem: function (lt, s, K2, ui) {
      if (lt === 'svc') return { t: 'Service', d: 'What is included.', photo: '' };
      if (lt === 'tab') return { id: K.uid('t'), label: 'New category' };
      if (lt === 'vid') { /* a new line lands in the category the list is narrowed to, and becomes the chosen line */
        var tabs = s.tabs || [], on = ui && ui.cat && tabs.some(function (t) { return t.id === ui.cat; }) ? ui.cat : (tabs[0] || {}).id, v = K.vid('New video', '', '');
        K.setCats(v, on ? [on] : []); if (ui) ui.cur = v.id; return v;
      }
      return null;
    },
    secOpts: function (s) {
      if (s.type === 'hero') return '<button type="button" class="ed-btn" data-a="photo">Photo: zoom, cut-out</button><p class="ed-hint">This layout is made for a cut-out (Remove background): you stand in front of the headline. A normal photo sits in the same round-bottomed shape. The big headline is your hero headline, the signature across the photo is the small tag.</p>';
      if (s.type === 'about') return '<button type="button" class="ed-btn" data-a="cam">Photos</button><p class="ed-hint">With more than one photo a small counter on the photo flips through them.</p>';
      if (s.type === 'niches') return '<button type="button" class="ed-btn" data-a="t:person">Your photo in the band…</button><label class="ed-tog"><input type="checkbox" data-sf="flip"' + (s.flip ? ' checked' : '') + '> Mirror the photo</label><p class="ed-hint">A cut-out (Remove background) stands in the band with your head above its top edge.</p>';
      if (s.type === 'services') return '<p class="ed-hint">Tap a photo to change it. Each service has its own photo; the three sizes repeat.</p>';
      if (s.type === 'videos') return '<p class="ed-hint">Every line is one video: tap a line to put it on the large phone, then tap the phone to add its clip. The small words above the list are your categories; tap a video’s phone, then choose its categories.</p>';
      if (s.type === 'love') return '<p class="ed-hint">The first quote is the big one. Move a quote earlier or later with the arrows.</p>';
      if (s.type === 'rates') return '<label class="ed-tog"><input type="checkbox" data-t="line"' + (s.line && s.line.on ? ' checked' : '') + '> Extra line under the cards (gifted / custom)</label><button type="button" class="ed-btn" data-a="t:addon">Add an add-on under the cards</button><p class="ed-hint">The card with the star is the dark one.</p>';
      return '';
    },
    secAct: function (a, s) {
      K.ed.closePop();
      if (a === 'person') K.ed.openPhoto('one:s/' + s.id + '/photo');
      if (a === 'addon') { s.addons = s.addons || []; s.addons.push('New add-on: +$0'); K.ed.commit(); K.ed.paint(); }
    },
    edCss: '.ed-on.tpl-navy-editorial .bar{top:auto}' +
      '.ed-on .nv-sig,.ed-on .nv-talk{pointer-events:auto}' +
      '.ed-on .nv-pcol{top:76px}' +
      '.ed-on .nv-list>.ed-add{order:6;align-self:flex-start}' +
      '.ed-on .nv-bl:empty{min-width:0}.ed-on .nv-row:not(:hover):not(:focus-within) .nv-bl:empty{display:none}' +
      '.ed-on .nv-row,.ed-on .nv-cat{cursor:pointer}.ed-on .nv-row [data-e],.ed-on .nv-cat [data-e]{cursor:text}' +
      '.ed-on .nv-cats>.ed-add,.ed-on .nv-marks>.ed-add,.ed-on .nv-addons>.ed-add{margin:0;min-height:26px}' +
      '.ed-on .nv-svcs+.ed-add,.ed-on .nv-fb+.ed-add,.ed-on .nv-cards+.ed-add{display:flex;width:max-content;margin:26px auto 0;position:relative;z-index:4}' +
      '.ed-on .nv-pcolm>.ed-add{margin:14px 0 0 28px}' +
      '.ed-on .nv-ptag:empty{opacity:.7}'
  });
})();
