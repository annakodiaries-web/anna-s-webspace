/* Powder blue, editor side: how its sections are built from the draft. Never part of the download (styles/powder-blue.css + .js are). */
(function () {
  'use strict';
  var PT = window.PortfolioTemplates, K = PT.K, esc = K.esc, H = K.H;
  var STR = '<svg class="pb-str" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M50 2 L8 58 M50 2 L92 58"/></svg>';
  var FOLDER_SVG = '<svg viewBox="0 0 96 76" aria-hidden="true"><path class="f2" d="M6 14a6 6 0 0 1 6-6h22l9 9h41a6 6 0 0 1 6 6v6H6z"/><rect class="f1" x="6" y="22" width="84" height="48" rx="7"/></svg>';
  var DEF_ICON = 'folder-blue', MAX_FOLDERS = 8;
  var deco = function (id, cls, x) { return K.opt('deco') ? K.stkImg(id, x, 'pb-stk ' + cls) : ''; };
  var hd = function (s, x, cls, after) { return '<div class="pb-hd' + (cls ? ' ' + cls : '') + '"><h2' + x.E('s/' + s.id + '/head', 'head') + '>' + K.headHTML(s.head) + '</h2>' + (after || '') + '</div>'; };
  function hung(cls, spec, id, x, g, cap) {
    var pic = K.photo(id, x, { g: g }); if (!pic) return '';
    return '<figure class="pb-hung ' + cls + '"><i class="pb-pin"></i>' + STR + '<span class="pb-ph0"' + K.img(spec, x) + '>' + pic + '</span>' + (cap || '') + '</figure>';
  }
  /* where the folders sit: [centre x in %, top in px] on a computer and on a phone. Six is the arrangement of the reference; other counts follow the same zig-zag. */
  var D6 = [[26, 66], [8.5, 238], [24.5, 452], [73.5, 48], [91.5, 214], [76.5, 430]], M6 = [[11, 18], [11, 150], [11, 284], [89, 66], [89, 200], [89, 332]];
  function spots(n) {
    if (n === 6) return { d: D6, m: M6 };
    var L = Math.ceil(n / 2), d = [], m = [];
    for (var i = 0; i < n; i++) {
      var right = i >= L, k = right ? i - L : i, cnt = right ? n - L : L, t = cnt < 2 ? .5 : k / (cnt - 1), odd = k % 2;
      d.push([right ? (odd ? 91.5 : 74.5) : (odd ? 8.5 : 25.5), Math.round((right ? 48 : 66) + t * 386)]);
      m.push([right ? 89 : 11, Math.round((right ? 66 : 18) + t * 266)]);
    }
    return { d: d, m: m };
  }
  var NUMS = [['10+', 'brand partners'], ['100k+', 'total views'], ['2yrs+', 'creating']];
  var VIDS = { tabs: ['Beauty', 'Skincare', 'Lifestyle', 'Travel', 'Wellness', 'Food'], items: [
    ['Morning skincare routine', 'Brand name', [0, 1]], ['Get ready with me: everyday makeup', 'Brand two', [0]], ['Honest review after two weeks', 'Brand three', [0, 1]], ['Unboxing and first try', 'Brand four', [0, 2]],
    ['Night routine, start to finish', 'Brand five', [1, 4]], ['A day in my life', 'Lifestyle', [2]], ['What I packed for a weekend trip', 'Travel', [3, 2]], ['Three days in a new city', 'Travel', [3]],
    ['Sunday reset', 'Brand name', [4, 2]], ['Slow morning, no phone', 'Wellness', [4]], ['What I eat on a filming day', 'Food', [5]], ['Trying a new cafe', 'Brand two', [5, 3]]] };
  var RATES = [
    { id: 'r1', title: 'One UGC video', price: '$100', per: 'per video', feats: ['15 to 60 seconds', 'Concept and script', 'Raw footage included', '1 round of edits'], feat: false, seal: '', pill: '' },
    { id: 'r2', title: 'Posted on my page', price: '$150', per: 'per post', feats: ['Posted to @yourhandle', 'Product linked', 'Raw footage included'], feat: false, seal: '', pill: '' },
    { id: 'r3', title: '3-video bundle', price: '$270', per: 'bundle', feats: ['3 videos with different hooks', 'Raw footage included', '2 rounds of edits'], feat: true, seal: 'Best value · save $30', pill: '' }];

  var R = {
    hero: function (s, x) {
      var P = 's/' + s.id, st = K.state(), F = x.edit ? (st.photoF = st.photoF || {}) : (st.photoF || {}), more = F.more || [];
      var handle = (st.handle || x.edit) ? '<figcaption' + x.E('g/handle', 'rr') + '>' + esc(st.handle) + '</figcaption>' : '';
      var figs = hung('a', 'hero#1', more[0], x, 1) + hung('b', 'hero', st.photo && st.photo.id, x, 0, handle) + hung('c', 'hero#2', more[1], x, 2);
      var hang = figs ? '<div class="pb-hang" data-par' + x.M(P + '/@photo') + '>' + figs + deco('star-gingham-blue', 'h1', x) + (K.opt('deco') ? '<i class="pb-spark s1"></i><i class="pb-spark s2"></i>' : '') + '</div>' : '';
      return '<div class="wrap pb-hero' + (hang ? '' : ' no-hang') + '"><div class="pb-copy">' +
        ((s.tag || x.edit) ? '<p class="pb-tag"' + x.E(P + '/tag', '', 'small tag') + '>' + esc(s.tag) + '</p>' : '') +
        '<div class="pb-h1"><h1' + x.E(P + '/head', 'lines') + '>' + K.linesHTML(s.head) + '</h1>' + (K.opt('deco') ? '<i class="pb-dd" aria-hidden="true"></i>' : '') + '</div>' +
        '<p class="lede pb-lede"' + x.E(P + '/lede') + '>' + esc(s.lede) + '</p>' +
        '<p class="pb-btns"><a class="pb-btn solid" href="' + K.mailto('Collab with ' + st.name) + '"' + x.E(P + '/b1') + '>' + esc(s.b1) + '</a>' +
        ((s.b2 || x.edit) ? '<a class="pb-btn" href="' + K.anchor('videos') + '"' + x.E(P + '/b2') + '>' + esc(s.b2) + '</a>' : '') + '</p></div>' + hang + '</div>';
    },
    about: function (s, x) {
      var P = 's/' + s.id, ph = s.photos || [], st = K.state();
      if (x.edit && !s.nums) s.nums = NUMS.map(function (n) { return { n: n[0], l: n[1] }; });
      var nums = s.nums || [];
      var main = K.photo(ph[0], x, { demo: 'fig', alt: st.name, lazy: false });
      var art = !main && !ph[1] ? '' : '<div class="pb-who-art">' + hung('mini', 'cam:' + P + '#1', ph[1], x, 3) +
        (main ? '<div class="pb-frame"' + K.img('cam:' + P + '#0', x) + x.M(P + '/@cam') + '><div class="pb-frame-bg"></div><div class="pb-frame-line"></div><div class="pb-frame-cut' + (K.isCut(ph[0]) ? ' is-cut' : '') + '">' + main + '</div><div class="pb-frame-line front"></div></div>' : '') +
        deco('star-gingham-blue', 'w1', x) + deco('star-gingham-blue', 'w2', x) + '</div>';
      return '<div class="wrap pb-who"' + (art ? '' : ' style="grid-template-columns:minmax(0,1fr)"') + '><div class="pb-who-copy">' +
        hd(s, x, '', '<span class="pb-qq" aria-hidden="true"><i class="pb-q">?</i><i class="pb-q pb-q2">?</i></span>') +
        '<div class="rich pb-rich"' + x.E(P + '/text', 'paras') + '>' + K.parasHTML(s.text) + '</div>' +
        ((nums.length || x.edit) ? '<ul class="pb-nums"' + x.L(P + '/nums', 'num') + '>' + nums.map(function (n, i) { return '<li' + x.I(i) + '><b' + x.E(P + '/nums/' + i + '/n', '', '0') + '>' + esc(n.n) + '</b><span' + x.E(P + '/nums/' + i + '/l', '', 'label') + '>' + esc(n.l) + '</span></li>'; }).join('') + '</ul>' : '') +
        '</div>' + art + '</div>';
    },
    brands: function (s, x) {
      var P = 's/' + s.id, items = s.items.map(function (b, i) { return { b: b, i: i }; }).filter(function (q) { return x.edit || q.b.name.trim() || q.b.logo; });
      if (!items.length && !x.edit) return '';
      return '<div class="wrap">' + ((s.head.t || x.edit) ? '<p class="pb-marks-h"' + x.E(P + '/head', 'head') + '>' + K.headHTML(s.head) + '</p>' : '') +
        '<ul class="pb-marks"' + x.L(P + '/items', 'brand') + '>' + items.map(function (q) {
          var b = q.b, i = q.i, go = !x.edit && K.isReal(b.video), tag = go ? 'button' : 'span';
          return '<li' + x.I(i) + '><' + tag + ' class="pb-wm w' + (i % 5 + 1) + '"' + (go ? ' type="button" aria-label="Play the video made for ' + esc(b.name) + '"' + K.vAttrs(b.video, x, { label: b.name, title: b.video.title || 'Made for ' + b.name }) : '') + '>' +
            (b.logo ? '<img src="' + x.url(b.logo) + '" alt="' + esc(b.name) + '" draggable="false">' : '<b' + x.E(P + '/items/' + i + '/name', 'rr', 'Brand') + '>' + esc(b.name) + '</b>') + '</' + tag + '></li>';
        }).join('') + '</ul></div>';
    },
    videos: function (s, x) {
      var P = 's/' + s.id, st = K.state(), vids = K.vids(s, x), tabs = K.tabs(s, x);
      if (!vids.length && !x.edit) return '';
      var ids = tabs.map(function (q) { return q.t.id; }), n = tabs.length, sp = spots(n), wid = 'pbw-' + s.id;
      var foldOf = function (v) { var c = K.catsOf(v).filter(function (id) { return ids.indexOf(id) > -1; }); return c.length ? c : ids.slice(0, 1); }; /* a video with no folder shows in the first one, so it can never go missing */
      var tag = x.edit ? 'div' : 'button';
      var folders = tabs.map(function (q, k) {
        var t = q.t, first = vids.filter(function (w) { return foldOf(w.v).indexOf(t.id) > -1; })[0], src = K.stk(t.icon || DEF_ICON, x) || K.stk(DEF_ICON, x);
        var pk = '<span class="pb-pk">' + (first && first.v.cover && x.url(first.v.cover) ? '<img src="' + x.url(first.v.cover) + '" alt="" draggable="false">' : '') + '</span>';
        return '<' + tag + ' class="pb-fold"' + (x.edit ? ' role="button" tabindex="0" data-drag' : ' type="button"') + ' data-f="' + t.id + '" aria-expanded="false" aria-controls="' + wid + '" style="--i:' + k + ';--x:' + sp.d[k][0] + '%;--y:' + sp.d[k][1] + 'px;--mx:' + sp.m[k][0] + '%;--my:' + sp.m[k][1] + 'px"' + x.I(q.i) + x.M(P + '/tabs/' + q.i + '/@') + '>' +
          '<span class="pb-fold-ic">' + (src ? '<img class="pb-fb" src="' + src + '" alt="" draggable="false">' + pk + '<img class="pb-ff" src="' + src + '" alt="" draggable="false">' : FOLDER_SVG + pk) + '</span>' +
          '<span class="pb-fold-l"' + x.E(P + '/tabs/' + q.i + '/label', '', 'Folder') + '>' + esc(t.label) + '</span></' + tag + '>';
      }).join('');
      var tiles = vids.map(function (q) {
        var v = q.v, T = K.vidTag(v, q.i, x, P + '/items', { cls: 'pb-tile', attrs: ' data-fold="' + foldOf(v).join(' ') + '" hidden' + (x.edit ? '' : ' aria-label="Play: ' + esc(v.title) + '"') });
        return T[0] + '<span class="th"><span class="pb-ph"><span class="pb-ph-s scr">' + K.screen(v, x, q.i) + '</span><span class="pb-pb"></span><span class="pb-prog"></span></span></span>' +
          '<span class="pb-tile-t"' + x.E(P + '/items/' + q.i + '/title', '', 'title') + '>' + esc(v.title) + '</span>' +
          ((v.label || x.edit) ? '<span class="pb-tile-b"' + x.E(P + '/items/' + q.i + '/label', '', 'label') + '>' + esc(v.label) + '</span>' : '') + T[1];
      }).join('');
      var cut = K.isCut(s.photo), pic = K.photo(s.photo, x, { demo: 'fig', alt: st.name });
      var stand = '<div class="pb-stand"' + (x.edit ? ' style="pointer-events:auto"' : '') + K.img('one:' + P + '/photo', x) + '><div class="pb-oval">' + (pic && s.photo && !cut ? pic : '') + '</div>' + (pic && (cut || !s.photo) ? '<div class="pb-stand-cut">' + pic + '</div>' : '') + '</div>';
      return '<div class="wrap">' + hd(s, x) +
        '<div class="pb-scene' + (s.shape === 'rounded' ? ' rounded' : '') + '" style="--n:' + Math.max(1, n) + '"' + (s.openFirst ? ' data-open1' : '') + '>' + stand +
        '<div class="pb-folds"' + x.L(P + '/tabs', 'tab') + '>' + folders + '</div>' +
        '<div class="pb-win" id="' + wid + '" role="region" aria-label="Videos in this folder" hidden><header class="pb-win-bar"><img class="pb-win-ic" src="' + (K.stk(DEF_ICON, x) || '') + '" alt="">' +
        '<h3 class="pb-win-t" tabindex="-1"><b class="pb-win-name"></b><span class="pb-win-count"></span></h3>' +
        '<button class="pb-win-x" type="button" aria-label="Close folder"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>' +
        '<div class="pb-win-body"' + x.L(P + '/items', 'vid') + '>' + tiles + '</div></div></div></div>';
    },
    love: function (s, x) {
      var P = 's/' + s.id, items = s.items.map(function (n, i) { return { n: n, i: i }; }).filter(function (q) { return x.edit || q.n.quote.t.trim(); });
      if (!items.length && !x.edit) return '';
      return '<div class="wrap">' + hd(s, x, '', K.opt('deco') ? '<i class="pb-dd heart" aria-hidden="true"></i>' : '') + '<div class="pb-bubbles"' + x.L(P + '/items', 'note') + '>' + items.map(function (q, k) {
        var n = q.n, Q = P + '/items/' + q.i;
        return '<figure class="pb-bub b' + (k % 4 + 1) + '"' + x.I(q.i) + x.M(Q + '/@') + '><blockquote><p' + x.E(Q + '/quote', 'quote') + '>' + K.quoteHTML(n.quote) + '</p></blockquote><figcaption>' +
          (n.logo ? '<img class="note-logo" src="' + x.url(n.logo) + '" alt="' + esc(n.brand) + '" loading="lazy">' : ((n.brand || x.edit) ? '<span class="pb-wmk w' + (q.i % 5 + 1) + '"' + x.E(Q + '/brand', '', 'Brand') + '>' + esc(n.brand) + '</span>' : '')) +
          ((n.by || x.edit) ? '<small' + x.E(Q + '/by', '', 'by email') + '>' + esc(n.by) + '</small>' : '') +
          (n.vid ? '<button class="note-go" type="button" data-v="' + esc(n.vid) + '" hidden>watch the video</button>' : '') + '</figcaption></figure>';
      }).join('') + deco('star-gingham-blue', 'l1', x) + '</div></div>';
    },
    rates: function (s, x) {
      var P = 's/' + s.id, st = K.state(), k = 0, tag = x.edit ? 'div' : 'a';
      if (!s.items.length && !x.edit) return '';
      var cards = s.items.map(function (r, i) {
        var Q = P + '/items/' + i, cls = r.feat ? 'rf' : (k++ % 2 ? 'r2' : 'r1'), minis = r.feat ? 'three' : /post/i.test(r.per + ' ' + r.title) ? 'post' : '';
        return '<' + tag + ' class="pb-rate ' + cls + '"' + (x.edit ? '' : ' href="' + K.mailto('UGC package: ' + r.title) + '" aria-label="Email ' + esc(st.name) + ' about: ' + esc(r.title) + '"') + x.I(i) + x.M(Q + '/@') + '>' +
          (r.feat ? ((r.seal || x.edit) ? '<span class="pb-best"' + x.E(Q + '/seal', 'multi', 'badge') + '>' + esc(r.seal) + '</span>' : '') + deco('star-gingham-blue', 'r1', x)
            : ((r.pill || x.edit) ? '<span class="pb-best alt"' + x.E(Q + '/pill', '', '+ tag') + '>' + esc(r.pill) + '</span>' : '')) +
          '<h3' + x.E(Q + '/title') + '>' + esc(r.title) + '</h3><p class="pb-price"><b' + x.E(Q + '/price') + '>' + esc(r.price) + '</b><span' + x.E(Q + '/per') + '>' + esc(r.per) + '</span></p>' +
          '<ul' + x.E(Q + '/feats', 'list') + '>' + K.listHTML(r.feats) + '</ul><span class="pb-minis ' + minis + '" aria-hidden="true">' + (r.feat ? '<i></i><i></i><i></i>' : '<i></i>') + '</span>' +
          '<span class="pb-btn s' + (r.feat ? ' solid' : '') + '"' + x.E(P + '/go', 'rr') + '>' + esc(s.go) + '</span></' + tag + '>';
      }).join('');
      var ln = s.line && s.line.on ? '<p class="pb-line"><b' + x.E(P + '/line/title') + '>' + esc(s.line.title) + '</b><span' + x.E(P + '/line/text') + '>' + esc(s.line.text) + '</span>' +
        (x.edit ? '<span' + x.E(P + '/line/price') + '>' + esc(s.line.price) + '</span>' : '<a href="' + K.mailto(s.line.title) + '">' + esc(s.line.price) + '</a>') + '</p>' : '';
      var add = ((s.addons || []).length) ? '<div class="pb-addons"' + x.L(P + '/addons', 'tag') + '>' + s.addons.map(function (a, i) { return '<span class="pb-add"' + x.I(i) + x.E(P + '/addons/' + i) + '>' + esc(a) + '</span>'; }).join('') + '</div>' : '';
      return '<div class="wrap"><div class="pb-rates-top">' + hd(s, x) + '<div class="pb-rates-side">' + ((s.note || x.edit) ? '<p class="pb-rates-note"' + x.E(P + '/note') + '>' + esc(s.note) + '</p>' : '') + ln + add + '</div></div>' +
        '<div class="pb-steps"' + x.L(P + '/items', 'rate') + '>' + cards + '</div></div>';
    },
    contact: function (s, x) {
      var P = 's/' + s.id, st = K.state(), soc = K.socials(x);
      return '<div class="wrap pb-contact">' + hd(s, x, 'xl') +
        '<p class="pb-btns"><a class="pb-btn white" href="' + K.mailto('Collab with ' + st.name) + '"' + x.E(P + '/b1') + '>' + esc(s.b1) + '</a>' +
        '<span class="pb-cmail"><span' + x.E('g/email', 'rr') + '>' + esc(st.email) + '</span>' + ((st.handle || x.edit) ? ' &nbsp;&middot;&nbsp; <span' + x.E('g/handle', 'rr') + '>' + esc(st.handle) + '</span>' : '') + '</span></p>' +
        (soc.length ? '<p class="pb-socs">' + soc.map(function (q) { return '<a href="' + esc(q.url) + '" target="_blank" rel="noopener"' + q.at + '><svg aria-hidden="true"><use href="#' + q.icon + '"/></svg>' + q.name + ' ' + esc(q.handle) + '</a>'; }).join('') + '</p>' : '') +
        deco('bow-satin-blue', 'c1', x) +
        '<p class="foot pb-foot"><span' + x.E(P + '/foot') + '>' + esc(s.foot) + '</span>' + K.CREDIT + '</p></div>';
    }
  };

  function iconPop(s, i) {
    var t = s.tabs[i]; if (!t) return;
    K.ed.pickSticker('Folder icon: ' + t.label, 'folder', t.icon || DEF_ICON, function (id, box, act) {
      if (act === 'all') { s.tabs.forEach(function (q) { q.icon = t.icon || DEF_ICON; }); K.ed.commit(); K.ed.paint(); K.ed.closePop(); K.ed.toast('Every folder now uses this icon.'); return; }
      if (!id) return;
      t.icon = id; K.ed.commit(); K.ed.paint(); iconPop(s, i);
    }, '<button type="button" class="ed-btn" data-a="all">Use this icon for every folder</button><p class="ed-hint">The picture that peeks out of a folder is the cover of its first video.</p>');
  }

  PT.add('powder-blue', {
    sections: ['hero', 'about', 'brands', 'videos', 'love', 'rates', 'contact'],
    bg: { hero: 'band', brands: 'page', love: 'band', contact: 'deep' },
    theme: { hl: 'plain' },
    /* the footer navy sits between the text colour and the accent */
    deep: function (c, mix) { return mix(c.ink, c.accent, .75); },
    /* Montserrat has the lighter weights the reference uses for small caps and buttons; another heading font uses its one weight throughout */
    fonts: function (t) { return (t.head === 'Montserrat' ? [['Montserrat', 0, 600], ['Montserrat', 0, 700]] : []).concat([['Archivo Black', 0, 400], ['Fraunces', 1, 600], ['Jost', 0, 300], ['Syne', 0, 800], ['Comfortaa', 0, 700]]); },
    vars: function (t, d, K2) {
      var c = d.c, on = t.head === 'Montserrat', accBand = d.acc(c.band);
      var heart = "<svg " + K2.SVGNS + " viewBox='0 0 40 38'><path d='M20 34C9 26 3 20 3 12.5 3 7.5 7 4 11.5 4c3.4 0 6.5 1.9 8.5 5 2-3.1 5.1-5 8.5-5C33 4 37 7.5 37 12.5 37 20 31 26 20 34z' fill='" + c.paper + "' stroke='" + accBand + "' stroke-width='2.6' stroke-linejoin='round'/></svg>";
      var spark = "<svg " + K2.SVGNS + " viewBox='0 0 40 40'><path d='M20 3c1.5 9.5 7.5 15.5 17 17-9.5 1.5-15.5 7.5-17 17-1.5-9.5-7.5-15.5-17-17 9.5-1.500 15.5-7.5 17-17z' fill='" + c.paper + "' stroke='" + accBand + "' stroke-width='2.4' stroke-linejoin='round'/></svg>";
      var o = { '--pb-heart': K2.svgUrl(heart), '--pb-sparkle': K2.svgUrl(spark), '--pb-tail-dk': K2.contrast(c.band, d.deep) >= 3 ? c.band : d.acc(d.deep) };
      if (on) { o['--pb-w2'] = 700; o['--pb-w3'] = 600; }
      return o;
    },
    options: [{ k: 'deco', label: 'Fabric stars, bow and sparkles', def: true }],
    sample: {
      about: { head: H('Who am I', 'Who') },
      videos: { head: H('Content niche', 'Content'), vids: VIDS },
      love: { head: H('Brand love', 'Brand') },
      rates: { head: H('Work with me', 'Work'), go: 'Email about this', items: RATES, addons: [], line: { on: false, title: 'Gifted or custom', text: 'Product-for-content collabs · Long-term deals · Tell me what you need', price: "Let's talk" } },
      contact: { head: H("Let's make something good.", "Let's make") }
    },
    R: R,
    nav: function (items, x) {
      var st = K.state();
      return '<header class="bar"><div class="wrap"><a class="logo" href="#top"' + x.E('g/name', 'logo') + '>' + K.logoHTML(st.name) + '</a><nav aria-label="Sections">' +
        items.map(function (q) { return '<a href="' + q.href + '"' + x.E(q.path) + '>' + esc(q.label) + '</a>'; }).join('') + '</nav>' +
        '<a class="pb-pill" href="' + K.anchor('contact') + '"><span' + x.E('g/navCta', 'rr') + '>' + esc(st.navCta || 'Contact') + '</span></a></div></header>';
    },
    ensure: function (st) {
      if (!st.navCta) st.navCta = 'Contact';
      st.sections.forEach(function (s) { if (s.type === 'videos' && !(s.tabs || []).length) s.tabs = [{ id: K.uid('t'), label: s.all || 'All' }]; });
    },
    /* folders */
    needCat: true, catWord: 'In these folders', max: { tab: MAX_FOLDERS }, addLabel: { tab: 'folder', vid: 'video to this folder', num: 'number' },
    names: [['.pb-fold', 'Folder'], ['.pb-tile', 'Video'], ['.pb-bub', 'Bubble'], ['.pb-rate', 'Rate card'], ['.pb-frame,.pb-hang,.pb-ph0', 'Photo'], ['.pb-stand', 'Photo'], ['.pb-marks li', 'Brand'], ['.pb-nums li', 'Number'], ['.pb-add', 'Add-on']],
    newItem: function (lt, s, K2, ui) {
      if (lt === 'tab') return { id: K.uid('t'), label: 'New folder', icon: ((s.tabs || [])[0] || {}).icon || DEF_ICON };
      if (lt === 'vid') { var v = K.vid('New video', 'Brand name', ''), open = ui.open && s.tabs.some(function (t) { return t.id === ui.open; }) ? ui.open : (s.tabs[0] || {}).id; K.setCats(v, [open]); return v; }
      return null;
    },
    itemBar: function (lt, s) { return lt === 'tab' && s && s.type === 'videos' ? '<button type="button" data-b="t:icon" title="Choose this folder’s icon">Icon</button>' : ''; },
    itemAct: function (a, c) { if (a === 'icon') iconPop(c.s, c.i); },
    secOpts: function (s) {
      if (s.type === 'hero') return '<button type="button" class="ed-btn" data-a="photo">Photos: add, zoom, move</button><p class="ed-hint">Tap any of the three hanging photos on the page to change it.</p>';
      if (s.type === 'about') return '<button type="button" class="ed-btn" data-a="cam">Photos</button><p class="ed-hint">The big frame takes your first photo; a cut-out (Remove background) stands out of the top of it. The second photo hangs from the pin.</p>';
      if (s.type !== 'videos') return '';
      return '<label class="ed-tog"><input type="checkbox" data-sf="openFirst"' + (s.openFirst ? ' checked' : '') + '> Open the first folder when the page loads</label>' +
        '<p class="ed-hint">Closed, a visitor sees no video until they click a folder.</p>' +
        '<p class="ed-lab">Shape behind you</p>' + K.ed.chips('shape', [['oval', 'Oval'], ['rounded', 'Rounded']], s.shape || 'oval') +
        '<button type="button" class="ed-btn" data-a="t:person">Your photo in the middle…</button>' +
        '<p class="ed-lab">Folders</p><p class="ed-hint">Tap a folder on the page for its tools: rename it, change its icon, drag it to another spot, reorder or delete it. Up to ' + MAX_FOLDERS + ' folders. Tap a video, then Video, to choose its folders.</p>' +
        '<button type="button" class="ed-btn" data-a="t:reset">Folders back to their own spots</button>';
    },
    secAct: function (a, s) {
      K.ed.closePop();
      if (a === 'person') K.ed.openPhoto('one:s/' + s.id + '/photo');
      if (a === 'reset') { (s.tabs || []).forEach(function (t) { delete t.tw; }); K.ed.commit(); K.ed.paint(); }
    },
    edCss: '.ed-on .pb-folds>.ed-add{position:absolute;right:0;top:-40px;margin:0;z-index:7}' +
      '.ed-on .pb-win>.ed-add{position:absolute;right:76px;top:17px;margin:0}' +
      '.ed-on .pb-fold{cursor:grab}.ed-on .pb-fold-l{cursor:text}' +
      '.ed-on .pb-marks>.ed-add{margin:0}.ed-on .pb-who-copy>.ed-add{order:5;justify-self:start;margin-left:0}' +
      '.ed-on .pb-bubbles+.ed-add,.ed-on .pb-steps+.ed-add{display:flex;width:max-content;margin:26px auto 0;position:relative;z-index:4}' +
      '.ed-on .pb-steps+.ed-add{margin-top:66px}' +
      '.ed-on .pb-stand{cursor:pointer}.ed-on .pb-scene.is-open .pb-stand{pointer-events:none!important}' +
      '.ed-on.tpl-powder-blue .hero>.ed-secbar{right:auto;left:8px;bottom:34px}.ed-on.tpl-powder-blue .bar{top:auto}'
  });
})();
