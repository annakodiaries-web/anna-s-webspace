/* Dark coquette, editor side: how its sections are built from the draft. Never part of the download (styles/dark-coquette.css + .js are). */
(function () {
  'use strict';
  var PT = window.PortfolioTemplates, K = PT.K, esc = K.esc, H = K.H;
  var MAX_TABS = 8;
  var deco = function (id, cls, x) { return K.opt('deco') ? K.stkImg(id, x, 'dc-stk ' + cls) : ''; };
  var len = function (t) { return Math.max(1, String(t || '').trim().length); };
  var BOW = '<svg class="dc-bowm" viewBox="0 0 40 24" aria-hidden="true"><path d="M19 11C14 3 5 1 3 5s1 12 7 13c4 .5 7-2 9-7zM21 11c5-8 14-10 16-6s-1 12-7 13c-4 .5-7-2-9-7z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M18 14c-2 2-4 5-5 9M22 14c2 2 4 5 5 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="20" cy="11.5" r="2.4" fill="currentColor"/></svg>';
  var HEART = '<svg width="16" height="14" viewBox="0 0 40 36" aria-hidden="true"><path d="' + K.HEART + '" fill="currentColor"/></svg>';
  /* the rough edge of the torn paper under the hero photo */
  var TORN = '<svg class="dc-defs" width="0" height="0" aria-hidden="true"><defs><filter id="dc-torn" x="-6%" y="-6%" width="112%" height="112%"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="13" xChannelSelector="R" yChannelSelector="G"/></filter></defs></svg>';

  /* ---------- the drawn pieces, rebuilt from the palette ---------- */
  function laceSvg(fill) {
    var c = function (x, y, r, f) { return "<circle cx='" + x + "' cy='" + y + "' r='" + r + "' fill='" + f + "'/>"; }, m = '', i;
    var out = [[61.5, 18.6], [57.7, 26.3], [51.9, 32.7], [44.6, 37.3], [36.3, 39.7], [27.7, 39.7], [19.4, 37.3], [12.1, 32.7], [6.3, 26.3], [2.5, 18.6]];
    var eye = [[54.8, 14.7], [52.1, 21.1], [47.7, 26.5], [41.9, 30.3], [35.3, 32.3], [28.3, 32.2], [21.7, 30.1], [16, 26.2], [11.6, 20.8]];
    m += "<rect width='64' height='46' fill='#000'/><rect width='64' height='10' fill='#fff'/>" + c(32, 9, 29.5, '#fff');
    out.forEach(function (p) { m += c(p[0], p[1], 3.1, '#fff'); });
    for (i = 0; i < 8; i++) m += c(4 + i * 8, 5.2, 1.7, '#000');
    eye.forEach(function (p) { m += c(p[0], p[1], 2.3, '#000'); });
    [-56, -28, 0, 28, 56].forEach(function (a) { m += "<ellipse cx='32' cy='22.5' rx='2.5' ry='6.2' fill='#000' transform='rotate(" + a + " 32 11)'/>"; });
    m += c(32, 12.2, 1.6, '#000') + c(1.5, 15, 1.5, '#000') + c(1.5, 21, 1.1, '#000') + c(62.5, 15, 1.5, '#000') + c(62.5, 21, 1.1, '#000');
    return "<svg " + K.SVGNS + " width='64' height='46' viewBox='0 0 64 46'><defs><mask id='m' maskUnits='userSpaceOnUse' x='0' y='0' width='64' height='46'>" + m + "</mask></defs><rect width='64' height='46' fill='" + fill + "' mask='url(#m)'/></svg>";
  }
  /* lace doily: a mat with a scalloped, eyeleted edge. Dotted strokes draw the rows of circles. */
  function doilySvg() {
    var dot = function (x, y, w, h, sw, gap, col) { return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' fill='none' stroke='" + col + "' stroke-width='" + sw + "' stroke-linecap='round' stroke-dasharray='0 " + gap + "'/>"; };
    var slit = function (tr, n) { return "<line x1='0' y1='0' x2='" + ((n - 1) * 24.7).toFixed(1) + "' y2='0' stroke='#000' stroke-width='4' stroke-linecap='round' stroke-dasharray='0 24.7' transform='" + tr + "'/>"; };
    return "<svg " + K.SVGNS + " viewBox='0 0 400 500' preserveAspectRatio='none'><defs><mask id='m' maskUnits='userSpaceOnUse' x='0' y='0' width='400' height='500'><rect width='400' height='500' fill='#000'/><rect x='15' y='15' width='370' height='470' fill='#fff'/>" +
      dot(15, 15, 370, 470, 27, 24.706, '#fff') + dot(15, 15, 370, 470, 7.2, 24.706, '#000') + dot(37.5, 37.5, 325, 425, 3, 9.036, '#000') +
      slit('translate(27.3 23) scale(1 2.3)', 15) + slit('translate(27.3 477) scale(1 2.3)', 15) + slit('translate(23 27.4) rotate(90) scale(1 2.3)', 19) + slit('translate(377 27.4) rotate(90) scale(1 2.3)', 19) +
      "</mask></defs><rect width='400' height='500' fill='#fff' mask='url(#m)'/></svg>";
  }
  function linenSvg(col) {
    var r = K.rgb(col).map(function (v) { return (v / 255).toFixed(2); });
    return "<svg " + K.SVGNS + " width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9 .35' numOctaves='2' seed='4'/><feColorMatrix values='0 0 0 0 " + r[0] + "  0 0 0 0 " + r[1] + "  0 0 0 0 " + r[2] + "  0 0 0 .5 -.18'/></filter><rect width='240' height='240' filter='url(#n)'/></svg>";
  }

  /* ---------- sample content of this design ---------- */
  var SUBS = { about: 'Who is behind the camera', niches: 'Content niches', brands: "I've worked with", videos: 'Pick a campaign', love: 'Kind words from brands', rates: 'Starting prices' };
  var KICK = 'Open for gifted and paid work';
  var ROWS = [['Location', 'Your city'], ['Languages', 'English'], ['Niches', 'Beauty · Lifestyle · Wellness'], ['Content style', 'Natural · Conversational'], ['Platforms', 'TikTok · Instagram'], ['Turnaround', '5 to 7 days']];
  var BRIEFS = [
    ['Sample product launch', 'Sample: introduce a new product through everyday routine videos.', 'Sample: one product, two ways to use it.', 'Concept · Hook · Script · Filming · Editing', '3 UGC videos · 4 product photos'],
    ['Sample everyday makeup', 'Sample: show a five-minute look for busy mornings.', 'Sample: get ready with me, start to finish.', 'Concept · Script · Filming · Editing', '2 UGC videos · 1 posted review'],
    ['Sample two-week test', 'Sample: an honest before and after told over two weeks.', 'Sample: day one, day seven, day fourteen.', 'Hook · Filming · Editing', '3 UGC videos · raw footage'],
    ['Sample campaign', 'Sample: what the brand wanted from this campaign.', 'Sample: the idea behind the videos.', 'Concept · Script · Filming · Editing', '2 UGC videos']];
  function mkBrief(i) { var b = BRIEFS[Math.min(i, 3)]; return { title: b[0], rows: [['Campaign goal', b[1]], ['Concept', b[2]], ['My role', b[3]], ['Deliverables', b[4]]].map(function (r) { return { k: r[0], v: r[1] }; }) }; }
  var VIDS = { tabs: ['Brand name', 'Brand two', 'Brand three'], items: [
    ['Morning skincare routine', 'Brand name', [0]], ['Unboxing and first try', 'Brand name', [0]], ['Get ready with me: everyday makeup', 'Brand two', [1]],
    ['Night routine, start to finish', 'Brand two', [1]], ['Honest review after two weeks', 'Brand three', [2]], ['A day in my life', 'Brand three', [2]]] };
  var RATES = [
    { id: 'r1', title: 'One UGC video', price: '$100', per: 'per video', feats: ['15 to 60 seconds', 'Concept and script', 'Raw footage included', '1 round of edits'], feat: false, seal: '', pill: '' },
    { id: 'r2', title: '3-video bundle', price: '$270', per: 'bundle', feats: ['3 videos with different hooks', 'Raw footage included', '2 rounds of edits'], feat: true, seal: 'best value', pill: 'save $30' },
    { id: 'r3', title: 'Posted on my page', price: '$150', per: 'per post', feats: ['Posted to @yourhandle', 'Product linked', 'Raw footage included'], feat: false, seal: '', pill: '' }];
  var KINDS = { 'Brand name': 'skincare', 'Brand two': 'makeup', 'Brand three': 'haircare', 'Brand four': 'wellness', 'Brand five': 'lifestyle' };
  /* extra fields this design keeps on the customer's sections (added, never overwritten) */
  function fill(s, st) {
    if (SUBS[s.type] != null && s.sub == null) s.sub = SUBS[s.type];
    if (s.type === 'contact' && s.kick == null) s.kick = KICK;
    if (s.type === 'about') {
      if (s.rtitle == null) s.rtitle = 'About me';
      if (!s.rows) { var p = (st.sections || []).filter(function (q) { return q.type === 'profile' && (q.rows || []).length; })[0]; s.rows = (p ? p.rows.map(function (r) { return [r.k, r.v]; }) : ROWS).map(function (r) { return { k: r[0], v: r[1] }; }); }
      if (!s.photos) s.photos = [];
    }
    if (s.type === 'videos') {
      if (!(s.tabs || []).length) s.tabs = [{ id: K.uid('t'), label: 'Brand name' }];
      s.tabs.forEach(function (t, i) { if (!t.brief) t.brief = mkBrief(i); if (!t.brief.rows) t.brief.rows = []; });
    }
    if (s.type === 'brands') (s.items || []).forEach(function (b) { if (b.sub == null) b.sub = KINDS[b.name] || ''; });
  }
  function hd(s, x, cls, n) {
    var P = 's/' + s.id;
    return '<div class="dc-h' + (cls ? ' ' + cls : '') + '"><h2' + (n ? ' style="--n:' + len(s.head.t) + '"' : '') + x.E(P + '/head', 'head') + '>' + K.headHTML(s.head) + '</h2>' +
      ((s.sub || x.edit) ? '<p class="dc-sub"' + x.E(P + '/sub', '', 'small line') + '>' + esc(s.sub || '') + '</p>' : '') + '</div>';
  }
  var btn = function (cls, href, attrs, text) { return '<a class="dc-btn' + (cls ? ' ' + cls : '') + '" href="' + href + '"' + attrs + '>' + esc(text) + '</a>'; };

  var R = {
    hero: function (s, x) {
      var P = 's/' + s.id, st = K.state(), ph = st.photo, cut = !!(ph && ph.alpha);
      var pic = K.photo(ph && ph.id, x, { demo: 'fig', alt: st.name, lazy: false });
      var lines = String(s.head.t || '').split('\n').filter(function (l) { return l.trim(); }), n = Math.max.apply(null, lines.map(len).concat([4]));
      var photo = pic ? '<div class="dc-hphoto' + (cut ? ' dc-cut' : '') + '" data-par' + x.M(P + '/@photo') + '><span class="dc-doily"></span><figure class="dc-torn"' + K.img('hero', x) + '><span class="dc-win">' + pic + '</span></figure>' +
        deco('charm-safety-pin-heart', 'dc-s-pin', x) + deco('charm-pearl-string', 'dc-s-pearls', x) + '</div>' : '';
      var ribbon = '<div class="dc-ribbon" aria-hidden="true">' + deco('charm-heart-locket', 'dc-hg1', x) + deco('charm-clover', 'dc-hg2', x) + deco('charm-key', 'dc-hg3', x) + deco('bow-satin-pink', 'dc-knot', x) + '</div>';
      return '<div class="wrap dc-hero' + (photo ? '' : ' dc-nophoto') + '">' + TORN + photo +
        '<div class="dc-hright"><div class="dc-htitle"><h1 style="--n:' + n + ';--l:' + Math.max(2, lines.length) + '"' + x.E(P + '/head', 'lines') + '>' + K.linesHTML(s.head) + '</h1></div>' +
        '<div class="dc-hcopy">' + ((s.tag || x.edit) ? '<p class="dc-kick"' + x.E(P + '/tag', '', 'small tag') + '>' + esc(s.tag) + '</p>' : '') +
        '<p class="lede dc-lede"' + x.E(P + '/lede') + '>' + esc(s.lede) + '</p>' +
        '<p class="dc-btns">' + btn('', K.mailto('Collab with ' + st.name), x.E(P + '/b1'), s.b1) + ((s.b2 || x.edit) ? btn('dc-ghost', K.anchor('videos'), x.E(P + '/b2'), s.b2) : '') + '</p></div></div>' + ribbon +
        (photo && (st.name || x.edit) ? '<p class="dc-hname" style="--n:' + Math.max(9, len(st.name)) + '"' + (x.edit ? '' : ' aria-hidden="true"') + x.E('g/name', 'rr', 'your name') + '>' + esc(st.name) + '</p>' : '') + '</div>';
    },
    about: function (s, x) {
      var P = 's/' + s.id, st = K.state();
      if (x.edit) fill(s, st);
      var ph = s.photos || [], rows = s.rows || [];
      var strip = [0, 1, 2].map(function (n) {
        var pic = K.photo(ph[n], x, { g: n, alt: n ? '' : st.name });
        return pic ? '<figure class="dc-sf dc-sf' + (n + 1) + '"' + K.img('cam:' + P + '#' + n, x) + '><span class="dc-win">' + pic + '</span></figure>' : '';
      }).join('');
      var pol = K.photo(ph[3], x, { g: 3 });
      var card = (rows.length || s.rtitle || x.edit) ? '<div class="dc-receipt">' + ((s.rtitle || x.edit) ? '<p class="dc-r-title"' + x.E(P + '/rtitle', '', 'title') + '>' + esc(s.rtitle || '') + '</p>' : '') +
        ((st.handle || x.edit) ? '<p class="dc-r-handle"' + x.E('g/handle', 'rr') + '>' + esc(st.handle) + '</p>' : '') +
        '<dl' + x.L(P + '/rows', 'row') + '>' + rows.map(function (r, i) { return '<div' + x.I(i) + '><dt' + x.E(P + '/rows/' + i + '/k', '', 'Label') + '>' + esc(r.k) + '</dt><dd' + x.E(P + '/rows/' + i + '/v', '', 'Value') + '>' + esc(r.v) + '</dd></div>'; }).join('') + '</dl>' +
        '<p class="dc-r-end">' + HEART + '</p></div>' : '';
      var side = (card || pol) ? '<div class="dc-rwrap' + (card ? '' : ' dc-nocard') + '"' + x.M(P + '/@card') + '>' + card +
        (pol ? '<figure class="dc-pol"' + K.img('cam:' + P + '#3', x) + '><span class="dc-win">' + pol + '</span></figure>' : '') +
        (card ? deco('bow-plaid-cocoa', 'dc-s-bow', x) + deco('charm-safety-pin-star', 'dc-s-pin2', x) : '') + '</div>' : '';
      return '<div class="dc-split dc-about"><div class="dc-ab-l' + (strip ? '' : ' dc-nostrip') + '">' + (strip ? '<div class="dc-strip"' + x.M(P + '/@cam') + '>' + strip + '</div>' : '') +
        '<div class="dc-ab-copy">' + hd(s, x, 'dc-h-name', 1) + '<div class="rich dc-rich"' + x.E(P + '/text', 'paras') + '>' + K.parasHTML(s.text) + '</div>' +
        '<p class="dc-handle">' + ((st.handle || x.edit) ? '<span' + x.E('g/handle', 'rr') + '>' + esc(st.handle) + '</span>' : '') + '<span' + x.E('g/email', 'rr') + '>' + esc(st.email) + '</span></p>' +
        deco('charm-key', 'dc-s-key', x) + '</div></div><div class="dc-ab-r dc-dots">' + side + '</div></div>';
    },
    niches: function (s, x) {
      var P = 's/' + s.id, st = K.state();
      if (!s.items.length && !x.edit) return '';
      if (x.edit) fill(s, st);
      var pic = K.photo(s.photo, x, { demo: 'fig', alt: st.name });
      var num = function (i) { return (i < 9 ? '0' : '') + (i + 1); };
      return '<div class="wrap dc-niche' + (pic ? '' : ' dc-nophoto') + '"><div class="dc-niche-copy">' + hd(s, x) +
        '<ol class="dc-nl"' + x.L(P + '/items', 'niche') + '>' + s.items.map(function (n, i) { return '<li' + x.I(i) + '><i>N&ordm; ' + num(i) + '</i><b' + x.E(P + '/items/' + i, '', 'Niche') + '>' + esc(n) + '</b>' + BOW + '</li>'; }).join('') + '</ol></div>' +
        (pic ? '<div class="dc-nphoto"' + x.M(P + '/@photo') + '><span class="dc-doily"></span><figure' + K.img('one:' + P + '/photo', x) + '><span class="dc-win">' + pic + '</span></figure>' +
          deco('charm-pearl-string', 'dc-s-pearls2', x) + deco('charm-heart-locket', 'dc-s-locket', x) + '</div>' : '') + '</div>';
    },
    brands: function (s, x) {
      var P = 's/' + s.id, st = K.state(), items = s.items.map(function (b, i) { return { b: b, i: i }; }).filter(function (q) { return x.edit || q.b.name.trim() || q.b.logo; });
      if (!items.length && !x.edit) return '';
      if (x.edit) fill(s, st);
      var F = [0, .2622, .5245, .7902, 1], Y = [30, 136, 4, 124, 22], ROT = [-7, 4, -2, 6, -5], LOOK = ['dk', 'pk', 'wh', 'dk', 'pk'], rowsN = Math.ceil(Math.max(1, items.length) / 5);
      return '<div class="wrap dc-brands">' + hd(s, x) + '<ul class="dc-labels" style="--rows:' + (rowsN - 1) + '"' + x.L(P + '/items', 'brand') + '>' + items.map(function (q, k) {
        var b = q.b, i = q.i, m = k % 5, go = !x.edit && K.isReal(b.video), tag = go ? 'button' : 'span';
        return '<li class="dc-lab dc-l' + (m + 1) + ' dc-' + (b.logo ? 'wh' : LOOK[m]) + '" style="--f:' + F[m] + ';--y:' + (Y[m] + Math.floor(k / 5) * 236) + 'px;--r:' + ROT[m] + 'deg;--n:' + len(b.name) + '"' + x.I(i) + '>' +
          '<' + tag + ' class="dc-lab-in"' + (go ? ' type="button" aria-label="Play the video made for ' + esc(b.name) + '"' + K.vAttrs(b.video, x, { label: b.name, title: b.video.title || 'Made for ' + b.name }) : '') + '>' +
          (b.logo ? '<img src="' + x.url(b.logo) + '" alt="' + esc(b.name) + '" draggable="false">' : '<b' + x.E(P + '/items/' + i + '/name', 'rr', 'Brand') + '>' + esc(b.name) + '</b>') +
          ((b.sub || x.edit) ? '<i' + x.E(P + '/items/' + i + '/sub', '', 'category') + '>' + esc(b.sub || '') + '</i>' : '') + '</' + tag + '>' +
          (m === 0 ? deco('charm-safety-pin-heart', 'dc-s-lpin', x) : m === 2 ? deco('charm-safety-pin-star', 'dc-s-lpin', x) : '') + '</li>';
      }).join('') + '</ul></div>';
    },
    videos: function (s, x) {
      var P = 's/' + s.id, st = K.state(), vids = K.vids(s, x);
      if (!vids.length && !x.edit) return '';
      if (x.edit) fill(s, st);
      var tabs = K.tabs(s, x);
      if (!tabs.length && (s.tabs || []).length) tabs = [{ t: s.tabs[0], i: 0 }];
      var ids = tabs.map(function (q) { return q.t.id; }); if (!ids.length) ids = ['all'];
      /* a video with no tab (or only tabs that are not shown) sits in the first one, so it can never go missing */
      var foldOf = function (v) { var c = K.catsOf(v).filter(function (id) { return ids.indexOf(id) > -1; }); return c.length ? c : ids.slice(0, 1); };
      var tag = x.edit ? 'div' : 'button', wid = 'dcw-' + s.id;
      var tabsH = tabs.map(function (q, k) {
        return '<' + tag + ' class="dc-tab" role="tab" id="' + wid + '-t' + k + '" aria-selected="' + (k === 0) + '" aria-controls="' + wid + '-p' + k + '" data-f="' + q.t.id + '"' + (x.edit ? ' tabindex="0"' : ' type="button"' + (k ? ' tabindex="-1"' : '')) + x.I(q.i) + '>' +
          '<span' + x.E(P + '/tabs/' + q.i + '/label', '', 'Tab') + '>' + esc(q.t.label || s.all || 'Videos') + '</span></' + tag + '>';
      }).join('');
      var briefs = tabs.map(function (q, k) {
        var b = q.t.brief || { title: '', rows: [] }, B = P + '/tabs/' + q.i + '/brief';
        return '<div class="dc-brief" role="tabpanel" id="' + wid + '-p' + k + '" aria-labelledby="' + wid + '-t' + k + '" data-f="' + q.t.id + '"' + (k ? ' hidden' : '') + '>' +
          ((b.title || x.edit) ? '<p class="dc-b-title"' + x.E(B + '/title', '', 'Campaign title') + '>' + esc(b.title || '') + '</p>' : '') +
          '<dl' + x.L(B + '/rows', 'row') + '>' + (b.rows || []).map(function (r, j) { return '<div' + x.I(j) + '><dt' + x.E(B + '/rows/' + j + '/k', '', 'Label') + '>' + esc(r.k) + '</dt><dd' + x.E(B + '/rows/' + j + '/v', '', 'Value') + '>' + esc(r.v) + '</dd></div>'; }).join('') + '</dl></div>';
      }).join('');
      var seen = 0;
      var phones = vids.map(function (q) {
        var v = q.v, f = foldOf(v), k = f.indexOf(ids[0]) > -1 ? seen++ : -1, role = k === 0 ? ' dc-pa' : k === 1 ? ' dc-pb' : '';
        var T = K.vidTag(v, q.i, x, P + '/items', { cls: 'dc-phone' + role, attrs: ' data-fold="' + f.join(' ') + '"' + (role ? '' : ' hidden') + (x.edit ? '' : ' aria-label="Play: ' + esc(v.title) + '"') });
        return T[0] + '<span class="th"><span class="dc-ph-body"><span class="dc-screen scr">' + K.screen(v, x, q.i) + '</span><span class="dc-play" aria-hidden="true"></span><span class="dc-bar" aria-hidden="true"><i></i></span></span></span>' +
          '<span class="dc-cap"><b' + x.E(P + '/items/' + q.i + '/title', '', 'title') + '>' + esc(v.title) + '</b>' +
          ((v.label || x.edit) ? '<span' + x.E(P + '/items/' + q.i + '/label', '', 'label') + '>' + esc(v.label) + '</span>' : '') + '</span>' + T[1];
      }).join('');
      var allTag = x.edit ? 'div' : 'button';
      return '<div class="dc-split dc-works" data-first="' + ids[0] + '"><div class="dc-wk-l">' + hd(s, x, 'dc-h-wk', 1) +
        '<div class="dc-bwrap"' + x.M(P + '/@brief') + '>' + (tabs.length ? '<div class="dc-tabs" role="tablist" aria-label="Campaigns"' + x.L(P + '/tabs', 'tab') + '>' + tabsH + '</div>' + briefs : '') + deco('charm-heart-paperclip', 'dc-s-clip', x) + '</div></div>' +
        '<div class="dc-wk-r dc-dots"><div class="dc-phones"' + x.L(P + '/items', 'vid') + '>' + phones + (x.edit ? '<p class="dc-hint" hidden>No video in this tab yet. Add one with &ldquo;+ video to this tab&rdquo;.</p>' : '') + deco('charm-cherries', 'dc-s-cherry', x) + '</div>' +
        '<p class="dc-all"><' + allTag + ' class="dc-btn dc-dk dc-seeall"' + (x.edit ? ' role="button" tabindex="0"' : ' type="button"') + '><span' + x.E(P + '/all', 'rr', 'See all videos') + '>' + esc(s.all || (x.edit ? '' : 'See all videos')) + '</span></' + allTag + '></p></div></div>';
    },
    love: function (s, x) {
      var P = 's/' + s.id, st = K.state(), items = s.items.map(function (n, i) { return { n: n, i: i }; }).filter(function (q) { return x.edit || q.n.quote.t.trim(); });
      if (!items.length && !x.edit) return '';
      if (x.edit) fill(s, st);
      var LOOK = ['wh', 'dk', 'dk', 'pk'];
      var note = function (q, k) {
        var n = q.n, Q = P + '/items/' + q.i;
        return '<figure class="dc-note dc-' + LOOK[k % 4] + ' dc-n' + (k % 4 + 1) + (k === 0 ? ' dc-first' : '') + (k === items.length - 1 ? ' dc-last' : '') + '" style="--o:' + k + '"' + x.I(q.i) + x.M(Q + '/@') + '><blockquote><p' + x.E(Q + '/quote', 'quote') + '>' + K.quoteHTML(n.quote) + '</p></blockquote><figcaption>' +
          (n.logo ? '<img class="note-logo" src="' + x.url(n.logo) + '" alt="' + esc(n.brand) + '" loading="lazy">' : ((n.brand || x.edit) ? '<span class="dc-sig"' + x.E(Q + '/brand', '', 'Brand') + '>' + esc(n.brand) + '</span>' : '')) +
          ((n.by || x.edit) ? '<small' + x.E(Q + '/by', '', 'by email') + '>' + esc(n.by) + '</small>' : '') +
          (n.vid ? '<button class="note-go" type="button" data-v="' + esc(n.vid) + '" hidden>watch the video</button>' : '') + '</figcaption></figure>';
      };
      var col = function (m) { return '<div class="dc-ncol">' + items.map(function (q, k) { return k % 2 === m ? note(q, k) : ''; }).join('') + '</div>'; };
      return '<div class="wrap dc-love">' + hd(s, x) + '<div class="dc-notes' + (items.length > 2 ? ' dc-many' : '') + '"' + x.L(P + '/items', 'note') + '>' + col(0) + col(1) + deco('bow-satin-cocoa', 'dc-s-bow2', x) + '</div></div>';
    },
    rates: function (s, x) {
      var P = 's/' + s.id, st = K.state(), tag = x.edit ? 'div' : 'a', n = s.items.length;
      if (!n && !x.edit) return '';
      if (x.edit) fill(s, st);
      var HANG = [[-3, 58], [1.5, 22], [3.5, 96], [-2, 40]], per = n <= 4 ? 4 : n <= 6 ? 3 : 4, rows = [];
      s.items.forEach(function (r, i) { if (i % per === 0) rows.push([]); rows[rows.length - 1].push({ r: r, i: i }); });
      if (!rows.length) rows.push([]);
      var card = function (q, k) {
        var r = q.r, i = q.i, Q = P + '/items/' + i, h = HANG[k % 4];
        return '<' + tag + ' class="dc-tag' + (r.feat ? ' dc-feat' : '') + '" style="--r:' + h[0] + 'deg;--s:' + h[1] + 'px;--k:' + i + '"' + (x.edit ? '' : ' href="' + K.mailto('UGC package: ' + r.title) + '" aria-label="Email ' + esc(st.name) + ' about: ' + esc(r.title) + '"') + x.I(i) + x.M(Q + '/@') + '>' +
          '<span class="dc-string"></span><span class="dc-tag-p"><i class="dc-hole"></i><h3' + x.E(Q + '/title') + '>' + esc(r.title) + '</h3>' +
          '<span class="dc-price" style="--n:' + Math.max(4, len(r.price)) + '"' + x.E(Q + '/price') + '>' + esc(r.price) + '</span><span class="dc-per"' + x.E(Q + '/per') + '>' + esc(r.per) + '</span>' +
          '<ul' + x.E(Q + '/feats', 'list') + '>' + K.listHTML(r.feats) + '</ul>' +
          (((r.feat && (r.seal || x.edit)) || r.pill || x.edit) ? '<span class="dc-best">' + (r.feat && (r.seal || x.edit) ? '<span class="dc-best-s"' + x.E(Q + '/seal', 'multi', 'badge') + '>' + esc(r.seal) + '</span>' : '') +
            ((r.pill || x.edit) ? '<i' + x.E(Q + '/pill', '', '+ tag') + '>' + esc(r.pill) + '</i>' : '') + '</span>' : '') +
          '<span class="dc-go"' + x.E(P + '/go', 'rr') + '>' + esc(s.go) + '</span></span>' + (r.feat ? deco('seal-bow-pink', 'dc-s-seal', x) : '') + '</' + tag + '>';
      };
      var ln = s.line && s.line.on ? '<p class="dc-line"><b' + x.E(P + '/line/title') + '>' + esc(s.line.title) + '</b><span' + x.E(P + '/line/text') + '>' + esc(s.line.text) + '</span>' +
        (x.edit ? '<span class="dc-line-go"' + x.E(P + '/line/price') + '>' + esc(s.line.price) + '</span>' : '<a class="dc-line-go" href="' + K.mailto(s.line.title) + '">' + esc(s.line.price) + '</a>') + '</p>' : '';
      var add = (s.addons || []).length ? '<div class="dc-addons"' + x.L(P + '/addons', 'tag') + '>' + s.addons.map(function (a, i) { return '<span class="dc-add"' + x.I(i) + x.E(P + '/addons/' + i) + '>' + esc(a) + '</span>'; }).join('') + '</div>' : '';
      return '<div class="wrap">' + hd(s, x) + '</div><div class="wrap dc-tags"' + x.L(P + '/items', 'rate') + '>' +
        rows.map(function (row) { return '<div class="dc-trow dc-c' + row.length + '"><i class="dc-rib" aria-hidden="true"></i>' + row.map(card).join('') + '</div>'; }).join('') + '</div>' +
        '<div class="wrap dc-rates-foot">' + ((s.note || x.edit) ? '<p class="dc-rnote"' + x.E(P + '/note') + '>' + esc(s.note) + '</p>' : '') + ln + add + '</div>';
    },
    contact: function (s, x) {
      var P = 's/' + s.id, st = K.state(), soc = K.socials(x);
      if (x.edit) fill(s, st);
      return '<div class="wrap dc-ct">' + ((s.kick || x.edit) ? '<p class="dc-kick"' + x.E(P + '/kick', '', 'small line') + '>' + esc(s.kick || '') + '</p>' : '') +
        '<h2' + x.E(P + '/head', 'head') + '>' + K.headHTML(s.head) + '</h2>' +
        '<p class="dc-mail"><span' + x.E('g/email', 'rr') + '>' + esc(st.email) + '</span>' + ((st.handle || x.edit) ? '<span' + x.E('g/handle', 'rr') + '>' + esc(st.handle) + '</span>' : '') + '</p>' +
        '<p class="dc-btns">' + btn('dc-dk', K.mailto('Collab with ' + st.name), x.E(P + '/b1'), s.b1) + '</p>' +
        deco('seal-heart-cream', 'dc-s-seal2', x) + deco('bow-satin-cocoa', 'dc-s-bow3', x) + deco('charm-key', 'dc-s-key2', x) + '</div>' +
        '<div class="dc-foot"><div class="wrap"><p class="dc-fl"><span' + x.E(P + '/foot') + '>' + esc(s.foot) + '</span>' + K.CREDIT + '</p>' +
        (soc.length ? '<p class="dc-socs">' + soc.map(function (q) { return '<a href="' + esc(q.url) + '" target="_blank" rel="noopener"' + q.at + ' aria-label="' + esc(q.name + ' ' + q.handle) + '">' + q.name + '</a>'; }).join('<i aria-hidden="true">&middot;</i>') + '</p>' : '') + '</div></div>';
    }
  };

  PT.add('dark-coquette', {
    sections: ['hero', 'about', 'niches', 'brands', 'videos', 'love', 'rates', 'contact'],
    bg: { hero: 'deep', about: 'page', niches: 'deep', brands: 'page', videos: 'deep', love: 'page', rates: 'deep', contact: 'band' },
    vars: function (t, d, K2) {
      var c = d.c, deep = d.deep, onDeep = d.on(deep), cream = K2.lum(c.bg) >= K2.lum(deep) ? c.bg : deep, onBand = d.on(c.band);
      var lite = function (bg) { var k = [c.bg, c.paper, c.soft].filter(function (q) { return K2.contrast(q, bg) >= 4.5; })[0]; return k || d.on(bg); };
      return {
        '--dc-lace': K2.svgUrl(laceSvg(cream)), '--dc-lace-m': K2.svgUrl(laceSvg('#fff')), '--dc-doily': K2.svgUrl(doilySvg()), '--dc-linen': K2.svgUrl(linenSvg(onDeep)),
        '--dc-cream': cream, '--dc-pk': K2.contrast(c.soft, deep) >= 3 ? c.soft : onDeep, '--dc-oob': lite(onBand), '--dc-acc-soft': d.acc(c.soft)
      };
    },
    options: [{ k: 'deco', label: 'Charms, pearls, bows and wax seals', def: true }],
    sample: {
      hero: { head: H('Creative\nPortfolio', 'Portfolio') },
      about: { head: H('your name', ''), sub: SUBS.about, nav: '' },
      niches: { head: H('What I create', ''), sub: SUBS.niches },
      brands: { head: H('Brands', ''), sub: SUBS.brands, nav: 'Brands' },
      videos: { head: H('Featured works', ''), sub: SUBS.videos, nav: 'Work', all: 'See all videos', vids: VIDS },
      love: { head: H('Brand love', ''), sub: SUBS.love, nav: '' },
      rates: { head: H('Work with me', ''), sub: SUBS.rates, go: 'Email about this', items: RATES, addons: [], line: { on: false, title: 'Gifted or custom', text: 'Product-for-content collabs · Long-term deals · Tell me what you need', price: "Let's talk" } },
      contact: { head: H("Let's make something good.", ''), kick: KICK }
    },
    R: R,
    nav: function (items, x) {
      var st = K.state();
      return '<header class="bar"><div class="wrap"><a class="logo" href="#top"' + x.E('g/name', 'logo') + '>' + K.logoHTML(st.name) + '</a><nav aria-label="Sections">' +
        items.map(function (q) { return '<a href="' + q.href + '"' + x.E(q.path) + '>' + esc(q.label) + '</a>'; }).join('') +
        '<a href="' + K.anchor('contact') + '"><span' + x.E('g/navCta', 'rr') + '>' + esc(st.navCta || 'Contact') + '</span></a></nav></div></header>';
    },
    ensure: function (st) {
      if (!st.navCta) st.navCta = 'Contact';
      st.sections.forEach(function (s) { fill(s, st); });
    },
    needCat: true, catWord: 'In these campaign tabs', max: { tab: MAX_TABS },
    addLabel: { tab: 'tab', vid: 'video to this tab', rate: 'price tag', brand: 'brand label', row: 'row' },
    names: [['.dc-tab', 'Campaign tab'], ['.dc-phone', 'Phone'], ['.dc-note', 'Note'], ['.dc-tag', 'Price tag'], ['.dc-hphoto,.dc-nphoto,.dc-strip,.dc-sf,.dc-pol', 'Photo'], ['.dc-rwrap', 'About me receipt'], ['.dc-bwrap', 'Campaign brief'],
      ['.dc-lab', 'Brand label'], ['.dc-nl li', 'Niche'], ['.dc-receipt dl>div,.dc-brief dl>div', 'Row'], ['.dc-add', 'Add-on'], ['.dc-btn', 'Button']],
    newItem: function (lt, s, K2, ui) {
      if (lt === 'tab') return { id: K.uid('t'), label: 'New brand', brief: mkBrief(3) };
      if (lt === 'vid') { var v = K.vid('New video', 'Brand name', ''), on = ui.tab && (s.tabs || []).some(function (t) { return t.id === ui.tab; }) ? ui.tab : ((s.tabs || [])[0] || {}).id; if (on) K.setCats(v, [on]); return v; }
      if (lt === 'brand') return { id: K.uid('b'), name: 'Brand name', sub: '', logo: '', video: K.vid('Made for Brand name', 'Brand name') };
      return null;
    },
    secOpts: function (s) {
      if (s.type === 'hero') return '<button type="button" class="ed-btn" data-a="photo">Photo: zoom, move, cut-out</button><p class="ed-hint">The big script name across the photo is your name: type on it, or in the top bar.</p>';
      if (s.type === 'about') return '<button type="button" class="ed-btn" data-a="cam">Photos</button><p class="ed-hint">Photos 1 to 3 make the strip on the left, photo 4 is the polaroid on the receipt. Tap a row of the receipt for its tools; &ldquo;+ row&rdquo; adds one.</p>';
      if (s.type === 'niches') return '<button type="button" class="ed-btn" data-a="t:photo">Photo in the lace frame&hellip;</button>';
      if (s.type === 'videos') return '<p class="ed-lab">Campaign tabs</p><p class="ed-hint">Each tab is one of your video categories and has its own brief sheet: click a tab, then type on the sheet. A visitor sees the first two videos of the tab as phones; a click on a phone, or on the button under them, opens the player with every video of that tab. While you edit, the other videos of the tab show as small phones under the two big ones so you can still reach them. Up to ' + MAX_TABS + ' tabs. Tap a video, then Video, to choose its tabs.</p>';
      if (s.type === 'rates') return '<p class="ed-hint">Tap a price tag, then &#9733;, to make it the big pink one with the script line and the wax seal.</p>';
      return '';
    },
    secAct: function (a, s) { K.ed.closePop(); if (a === 'photo') K.ed.openPhoto('one:s/' + s.id + '/photo'); },
    edCss: '.ed-on.tpl-dark-coquette .bar{top:auto}.ed-on.tpl-dark-coquette .hero>.ed-secbar{bottom:8px}' +
      '.ed-on .dc-hname{pointer-events:auto}' +
      '.ed-on .dc-tabs>.ed-add{margin:0 0 4px 4px;min-height:26px;padding:2px 8px;font-size:11px;align-self:center}' +
      '.ed-on .dc-brief dl+.ed-add,.ed-on .dc-receipt dl+.ed-add{display:flex;width:max-content;margin:10px auto 0;min-height:26px;padding:2px 10px;font-size:11px}' +
      '.ed-on .dc-phones+.ed-add{display:flex;width:max-content;margin:18px 0 0}.ed-on .dc-all{margin-top:-34px}' +
      '.ed-on .dc-phones{flex-wrap:wrap}.ed-on .dc-phone.dc-mini{width:88px;margin-top:14px;order:5}.ed-on .dc-phone.dc-mini .dc-ph-body{padding:11px 4px 5px;border-radius:14px}' +
      '.ed-on .dc-phone.dc-mini .dc-ph-body::before{top:4px;width:20px;height:3px;margin-left:-10px}.ed-on .dc-phone.dc-mini .dc-ph-body::after{display:none}.ed-on .dc-phone.dc-mini .dc-screen{border-radius:4px 4px 10px 10px}' +
      '.ed-on .dc-phone.dc-mini .dc-cap{margin:6px 0 0;padding:4px 5px;font-size:8px;letter-spacing:.02em;rotate:none}.ed-on .dc-phone.dc-mini .dc-cap b{font-size:8px}' +
      '.ed-on .dc-hint{flex:1 1 100%}' +
      '.ed-on .dc-labels>.ed-add{position:absolute;right:0;bottom:-44px;margin:0}' +
      '.ed-on .dc-nl+.ed-add{display:flex;width:max-content;margin:44px 0 0}' +
      '.ed-on .dc-notes+.ed-add,.ed-on .dc-tags+.ed-add{display:flex;width:max-content;margin:30px auto 0;position:relative;z-index:7}' +
      '.ed-on .dc-addons>.ed-add{margin:0}' +
      '.ed-on .dc-lab-in{cursor:default}.ed-on .dc-seeall{cursor:default}' +
      '@media(max-width:760px){.ed-on .dc-labels>.ed-add{position:static;margin:8px auto 0}.ed-on .dc-phone.dc-mini{width:22%}}'
  });
})();
