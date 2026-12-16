/* Bordeaux, editor side: how its sections are built from the draft. Never part of the download (styles/bordeaux.css + .js are). */
(function () {
  'use strict';
  var PT = window.PortfolioTemplates, K = PT.K, esc = K.esc, H = K.H;
  var FL = '<i class="bd-fl" aria-hidden="true"></i>';
  /* small words this design adds to a section (created once, then the customer's own) */
  var DEF = {
    hero: { sw: 'Open for\ncollabs', swOn: 'ON' },
    about: { kick: 'About me', badge: 'Based in\nyour city' },
    niches: { kick: 'Content niches' },
    brands: { kick: 'Brands', pre: 'Made for', watch: 'Watch the video', tagl: 'Paid and gifted' },
    love: { kick: 'Brand love', tagl: 'By email' },
    rates: { kick: 'Rates' },
    contact: { cap: 'Nº 08 · Say hello' }
  };
  function fill(s) { var d = DEF[s.type]; if (d) Object.keys(d).forEach(function (k) { if (s[k] === undefined) s[k] = d[k]; }); }
  function kick(s, x) {
    return (s.kick || (x.edit && DEF[s.type] && DEF[s.type].kick)) ? '<p class="bd-kick"' + x.E('s/' + s.id + '/kick', '', 'small label') + '>' + esc(s.kick || '') + '</p>' : '';
  }
  /* the heading: its highlight word is the small script word tucked in, or sits in a disc */
  function h2(s, x) {
    var v = s.hd || (s.type === 'about' ? 'disc' : 'tuck');
    return '<h2 class="bd-h2' + (v === 'disc' ? ' bd-disc' : '') + '"' + x.E('s/' + s.id + '/head', 'head') + '>' + K.headHTML(s.head) + '</h2>';
  }
  function oval(cls, inner, at) { return '<span class="bd-oval bd-o-' + cls + '"' + (at || '') + '>' + FL + inner + '</span>'; }
  function stamp(cls, pic, spec, x, o) {
    o = o || {};
    return '<div class="bd-stampw ' + cls + '"' + (o.at || '') + '><figure class="bd-stamp"><span class="bd-pic' + (o.cut ? ' bd-cut' : '') + '"' + (spec ? K.img(spec, x) : '') + '>' + pic + '</span>' + (o.cap || '') + '</figure></div>';
  }
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };

  /* content niches: where each oval label sits. [size, x, y, tilt, colour, layer] in a 680 px wide box; phone: [size, side, inset, y] in a 350 px one */
  var NPOS = [[46, 0, 10, -8, 'pink', 1], [34, 330, 0, 6, 'blue', 2], [42, 150, 124, 3, 'wine', 3], [28, 500, 126, -11, 'cream', 1], [30, 10, 250, -4, 'pink', 1], [40, 330, 262, 8, 'cream', 4]];
  var NPH = [[34, 'l', 0, 0], [25, 'r', 0, 78], [30, 'l', 6, 138], [22, 'r', 4, 204], [23, 'l', 0, 258], [30, 'r', 16, 300]];
  var wide = function (len) { return len * .62 + 3.95; }; /* an oval's width in em for a label of that many letters */

  var BRANDS = [['Brand name', 'Morning skincare routine'], ['Brand two', 'Get ready with me: everyday makeup'], ['Brand three', 'Unboxing and first try'], ['Brand four', 'Honest review after two weeks'], ['Brand five', 'A day in my life']]
    .map(function (b, i) { return { id: 'b' + i, name: b[0], logo: '', video: K.vid(b[1], b[0]) }; });
  var RATES = [
    { id: 'r1', title: 'One UGC video', price: '$100', per: 'per video', feats: ['15 to 60 seconds', 'Concept and script', 'Raw footage included', '1 round of edits'], feat: false, seal: '', pill: '' },
    { id: 'r2', title: '3-video bundle', price: '$270', per: 'bundle', feats: ['3 videos with different hooks', 'Raw footage included', '2 rounds of edits'], feat: true, seal: 'Best value · save $30', pill: '' },
    { id: 'r3', title: 'Posted on my page', price: '$150', per: 'per post', feats: ['Posted to @yourhandle', 'Product linked', 'Raw footage included'], feat: false, seal: '', pill: '' }];

  var R = {
    hero: function (s, x) {
      var P = 's/' + s.id, st = K.state(), ph = st.photo, more = (st.photoF && st.photoF.more) || [];
      if (x.edit) fill(s);
      var pic = K.photo(ph && ph.id, x, { demo: 'fig', alt: st.name, lazy: false });
      var main = pic ? stamp('bd-hstamp', pic, 'hero', x, { cut: !!(ph && ph.alpha), at: x.M(P + '/@photo') }) : '';
      var extra = [0, 1].map(function (k) { return more[k] && x.url(more[k]) ? stamp('bd-hmore bd-hm' + k, K.photo(more[k], x, {}), 'hero#' + (k + 1), x, { cut: K.isCut(more[k]) }) : ''; }).join('');
      var head = s.head || { t: '' }, lines = String(head.t || '').split('\n').filter(function (l) { return l.trim(); });
      var longest = lines.reduce(function (m, l) { return Math.max(m, l.length); }, 0), size = lines.length > 2 || longest > 30 ? ' bd-tuck-s' : (lines.length > 1 || longest > 20 ? ' bd-tuck-m' : '');
      return '<div class="bd-hero"><div class="wrap bd-stage">' +
        ((s.tag || x.edit) ? oval('cream bd-ov-a', '<b' + x.E(P + '/tag', '', 'small tag') + '>' + esc(s.tag) + '</b>', x.M(P + '/@tag')) : '') +
        main + extra +
        '<div class="bd-h1" style="--n:' + Math.max(7, st.name.trim().length) + '"' + x.M(P + '/@name') + '>' +
        ((head.t || x.edit) ? '<p class="bd-tuck' + size + '"' + x.E(P + '/head', 'lines', 'small script line') + '>' + K.linesHTML(head) + '</p>' : '') +
        '<h1 class="bd-word"' + x.E('g/name', 'rr') + '>' + esc(st.name) + '</h1></div>' +
        ((s.sw || x.edit) ? '<div class="bd-toggle bd-t-hero"' + x.M(P + '/@sw') + '><span' + x.E(P + '/sw', 'multi', 'status') + '>' + esc(s.sw || '') + '</span>' +
          ((s.swOn || x.edit) ? '<i' + x.E(P + '/swOn', '', 'ON') + '>' + esc(s.swOn || '') + '</i>' : '') + '</div>' : '') +
        '</div><div class="bd-strip"><div class="wrap">' +
        ((st.handle || x.edit) ? oval('pink bd-ov-b', '<b' + x.E('g/handle', 'rr') + '>' + esc(st.handle) + '</b>') : '') +
        '<div class="bd-hcopy"><p class="lede bd-lede"' + x.E(P + '/lede') + '>' + esc(s.lede) + '</p>' +
        '<p class="bd-btns"><a class="bd-btn" href="' + K.mailto('Collab with ' + st.name) + '"' + x.E(P + '/b1') + '>' + esc(s.b1) + '</a>' +
        ((s.b2 || x.edit) ? '<a class="bd-btn bd-line" href="' + K.anchor('videos') + '"' + x.E(P + '/b2') + '>' + esc(s.b2) + '</a>' : '') + '</p></div></div></div></div>';
    },

    about: function (s, x) {
      var P = 's/' + s.id, st = K.state(), ph = s.photos || [];
      if (x.edit) fill(s);
      var pic = K.photo(ph[0], x, { demo: 'fig', alt: st.name, lazy: false });
      var arch = (s.badge || x.edit) ? '<span class="bd-arch">' + FL + '<b' + x.E(P + '/badge', 'multi', 'badge') + '>' + esc(s.badge || '') + '</b></span>' : '';
      var two = ph[1] && x.url(ph[1]) ? stamp('bd-punch2', K.photo(ph[1], x, {}), 'cam:' + P + '#1', x) : '';
      var card = pic ? '<div class="bd-punchw"' + x.M(P + '/@cam') + '><figure class="bd-punch"><span class="bd-pic' + (K.isCut(ph[0]) ? ' bd-cut' : '') + '"' + K.img('cam:' + P + '#0', x) + '>' + pic + '</span></figure>' + two + arch + '</div>'
        : (arch ? '<div class="bd-punchw bd-noph">' + arch + '</div>' : '');
      return '<div class="wrap bd-about' + (pic ? '' : ' bd-nopic') + '">' + card + '<div class="bd-about-copy">' + kick(s, x) + h2(s, x) +
        '<div class="rich bd-rich"' + x.E(P + '/text', 'paras') + '>' + K.parasHTML(s.text) + '</div>' +
        '<p class="bd-handle">' + ((st.handle || x.edit) ? '<span' + x.E('g/handle', 'rr') + '>' + esc(st.handle) + '</span><i aria-hidden="true">&middot;</i>' : '') + '<span' + x.E('g/email', 'rr') + '>' + esc(st.email) + '</span></p></div></div>';
    },

    niches: function (s, x) {
      var P = 's/' + s.id, st = K.state(), items = (s.items || []).map(function (t, i) { return { t: t, i: i }; }).filter(function (q) { return x.edit || String(q.t).trim(); });
      if (!items.length && !x.edit) return '';
      if (x.edit) fill(s);
      var n = items.length, rows = Math.ceil(n / 2);
      var ovals = items.map(function (q, k) {
        var d = NPOS[k % 6], m = NPH[k % 6], lap = Math.floor(k / 6), len = Math.max(3, String(q.t).trim().length);
        var fs = Math.max(15, Math.min(d[0], (720 - d[1]) / wide(len))), mfs = Math.max(13, Math.min(m[0], (346 - m[2]) / wide(len)));
        return '<li class="bd-oval bd-o-' + d[4] + ' bd-noval bd-n' + m[1] + '" style="--fs:' + fs.toFixed(1) + ';--x:' + d[1] + ';--y:' + (d[2] + lap * 378) + ';--r:' + d[3] + 'deg;--mfs:' + mfs.toFixed(1) + 'px;--mo:' + m[2] + 'px;--my:' + (m[3] + lap * 366) + 'px;z-index:' + d[5] + '"' + x.I(q.i) + '>' +
          FL + '<b' + x.E(P + '/items/' + q.i, '', 'Niche') + '>' + esc(q.t) + '</b></li>';
      }).join('');
      var pic = s.photo && x.url(s.photo) ? stamp('bd-nstamp', K.photo(s.photo, x, { alt: st.name }), 'one:' + P + '/photo', x, { cut: K.isCut(s.photo) }) : '';
      return '<div class="wrap bd-niches"><div class="bd-niche-copy">' + kick(s, x) + h2(s, x) + pic + '</div>' +
        '<div class="bd-nbox"><ul class="bd-novals" style="--h:' + Math.max(96, rows * 126 - 42) + ';--mh:' + Math.max(70, n * 62) + 'px"' + x.L(P + '/items', 'niche') + '>' + ovals + '</ul></div></div>';
    },

    /* index cards: one tab per brand; the front card shows the brand that is chosen and opens the video made for it */
    brands: function (s, x) {
      var P = 's/' + s.id, items = s.items.map(function (b, i) { return { b: b, i: i }; }).filter(function (q) { return x.edit || q.b.name.trim() || q.b.logo; });
      if (!items.length && !x.edit) return '';
      if (x.edit) fill(s);
      var n = items.length, tag = x.edit ? 'div' : 'button';
      var files = items.map(function (q, k) {
        var j = n - 1 - k, col = j ? ['pink', 'cream', 'wine'][(j - 1) % 3] : 'cream', nm = q.b.name || '';
        return '<div class="bd-file bd-f-' + col + '" style="--i:' + k + ';--t:' + (k % 5) + ';--l:' + Math.max(8, nm.trim().length) + '"' + x.I(q.i) + '>' +
          '<' + tag + ' class="bd-ftab"' + (x.edit ? ' role="button" tabindex="0"' : ' type="button"') + ' data-b="' + k + '" aria-pressed="' + (j === 0) + '"><span' + x.E(P + '/items/' + q.i + '/name', 'rr', 'Brand') + '>' + esc(nm) + '</span></' + tag + '></div>';
      }).join('');
      var bodies = items.map(function (q, k) {
        var b = q.b, v = b.video || {}, Q = P + '/items/' + q.i, real = K.isReal(v), cover = v.cover && x.url(v.cover);
        var th = cover ? '<img src="' + cover + '" alt="" loading="lazy" draggable="false">' : (x.edit ? '<span class="demo-cover still g' + (q.i % 6 + 1) + '"></span>' : '');
        var thumb = !th ? '' : x.edit ? '<div class="vid bd-fthumb" data-vid="' + Q + '/video"><span class="th"><span class="bd-stamp"><span class="bd-pic">' + th + '</span></span></span></div>'
          : '<button class="bd-fthumb" type="button" tabindex="-1" aria-hidden="true"><span class="bd-stamp"><span class="bd-pic">' + th + '</span></span></button>';
        var go = x.edit ? '<span class="bd-fgo"><span' + x.E(P + '/watch', 'rr', 'Watch the video') + '>' + esc(s.watch || '') + '</span></span>'
          : (real && s.watch ? '<button class="bd-fgo" type="button"' + K.vAttrs(v, x, { label: b.name, title: v.title || 'Made for ' + b.name }) + '><span>' + esc(s.watch) + '</span></button>' : '');
        return '<div class="bd-fbody' + (thumb ? '' : ' bd-nothumb') + '" data-b="' + k + '" style="--l:' + Math.max(10, (b.name || '').trim().length) + '"' + (k === n - 1 ? '' : ' hidden') + x.I(q.i) + '>' + thumb + '<div class="bd-ftext">' +
          ((s.pre || x.edit) ? '<p class="bd-fk"' + x.E(P + '/pre', 'rr', 'Made for') + '>' + esc(s.pre || '') + '</p>' : '') +
          (b.logo ? '<img class="bd-flogo" src="' + x.url(b.logo) + '" alt="' + esc(b.name) + '" draggable="false">' : '<p class="bd-fn"' + x.E(Q + '/name', 'rr', 'Brand') + '>' + esc(b.name) + '</p>') +
          ((x.edit || (real && v.title)) ? '<p class="bd-fd"' + x.E(Q + '/video/title', 'rr', 'video title') + '>' + esc(v.title || '') + '</p>' : '') + go + '</div></div>';
      }).join('');
      return '<div class="wrap bd-brands"><div class="bd-files" style="--n:' + Math.max(1, n) + '"' + x.L(P + '/items', 'brand') + '>' + files +
        (n ? '<div class="bd-fpanel">' + bodies + K.stkImg('charm-binder-clip', x, 'bd-clip') + '</div>' : '') + '</div>' +
        '<div class="bd-brand-copy">' + kick(s, x) + h2(s, x) + ((s.tagl || x.edit) ? oval('cream bd-ov-c', '<b' + x.E(P + '/tagl', '', 'small label') + '>' + esc(s.tagl || '') + '</b>') : '') + '</div></div>';
    },

    /* phones on stamp mats; the toggle pills are the categories */
    videos: function (s, x) {
      var P = 's/' + s.id, vids = K.vids(s, x), tabs = K.tabs(s, x);
      if (!vids.length && !x.edit) return '';
      var ids = tabs.map(function (q) { return q.t.id; }), first = ids[0] || '', tag = x.edit ? 'div' : 'button', k0 = 0;
      var foldOf = function (v) { var c = K.catsOf(v).filter(function (id) { return ids.indexOf(id) > -1; }); return c.length ? c : ids.slice(0, 1); }; /* a video without a category shows under the first pill, so it can never go missing */
      var pills = tabs.map(function (q, k) {
        return '<' + tag + ' class="bd-toggle"' + (x.edit ? ' role="button" tabindex="0"' : ' type="button"') + ' data-t="' + q.t.id + '" aria-pressed="' + (k === 0) + '"' + x.I(q.i) + '>' +
          '<span' + x.E(P + '/tabs/' + q.i + '/label', '', 'Category') + '>' + esc(q.t.label) + '</span><i data-on="ON" data-off="OFF" aria-hidden="true"></i></' + tag + '>';
      }).join('');
      var stamps = vids.map(function (q) {
        var v = q.v, f = foldOf(v), on = !first || f.indexOf(first) > -1, k = on ? k0++ : 0, pos = k % 3, row = (k - pos) / 3;
        var T = K.vidTag(v, q.i, x, P + '/items', { cls: 'bd-vs bd-stampw bd-p' + pos + (on && k === 0 ? ' bd-on' : ''), attrs: ' data-fold="' + f.join(' ') + '"' + (on ? '' : ' hidden') +
          ' style="--od:' + (row * 3 + [2, 1, 3][pos]) + ';--om:' + k + ';--row:' + Math.min(1, row) + '"' + (x.edit ? '' : ' aria-label="Play: ' + esc(v.title) + '"') });
        return T[0] + '<span class="bd-stamp"><span class="th"><span class="bd-phone"><span class="bd-screen scr">' + K.screen(v, x, q.i) +
          '<span class="bd-play" aria-hidden="true"></span><span class="bd-prog" aria-hidden="true"><i></i></span></span></span></span>' +
          '<span class="bd-cap"><b' + x.E(P + '/items/' + q.i + '/title', '', 'title') + '>' + esc(v.title) + '</b>' +
          ((v.label || x.edit) ? '<span' + x.E(P + '/items/' + q.i + '/label', '', 'label') + '>' + esc(v.label) + '</span>' : '') + '</span></span>' + T[1];
      }).join('');
      return '<div class="wrap"><div class="bd-vhead">' + h2(s, x) +
        ((tabs.length || x.edit) ? '<div class="bd-toggles" role="group" aria-label="Video category"' + x.L(P + '/tabs', 'tab') + '>' + pills + '</div>' : '') + '</div>' +
        '<div class="bd-stamps"' + x.L(P + '/items', 'vid') + '>' + stamps + '</div>' +
        (x.edit ? '<p class="bd-empty" hidden>No video under this toggle yet. Add one with &ldquo;+ video&rdquo;.</p>' : '') + '</div>';
    },

    /* long double-outlined pills, pink and blue in turn */
    love: function (s, x) {
      var P = 's/' + s.id, items = s.items.map(function (n, i) { return { n: n, i: i }; }).filter(function (q) { return x.edit || q.n.quote.t.trim(); });
      if (!items.length && !x.edit) return '';
      if (x.edit) fill(s);
      var common = String(s.tagl || '').trim().toLowerCase();
      var pills = items.map(function (q, k) {
        var n = q.n, Q = P + '/items/' + q.i, pic = K.photo(n.photo, x, { g: q.i + 1 }), by = String(n.by || '').trim(), same = !by || by.toLowerCase() === common;
        return '<figure class="bd-pill bd-pk-' + (k % 2 ? 'blue' : 'pink') + ' bd-q' + (k % 4 + 1) + (pic ? '' : ' bd-nodisc') + '"' + x.I(q.i) + x.M(Q + '/@') + '>' +
          (n.logo ? '<img class="note-logo" src="' + x.url(n.logo) + '" alt="' + esc(n.brand) + '" loading="lazy">' : '<cite' + x.E(Q + '/brand', '', 'Brand') + '>' + esc(n.brand) + '</cite>') +
          '<blockquote><p' + x.E(Q + '/quote', 'quote') + '>' + K.quoteHTML(n.quote) + '</p>' +
          ((x.edit || !same) ? '<small class="bd-by' + (same ? ' bd-same' : '') + '"' + x.E(Q + '/by', '', 'by email') + '>' + esc(n.by) + '</small>' : '') +
          (n.vid ? '<button class="note-go" type="button" data-v="' + esc(n.vid) + '" hidden>watch the video</button>' : '') + '</blockquote>' +
          (pic ? '<span class="bd-disc"' + K.img('one:' + Q + '/photo', x) + '>' + pic + '</span>' : '') + '</figure>';
      }).join('');
      return '<div class="wrap bd-love"><div class="bd-love-copy">' + kick(s, x) + h2(s, x) +
        ((s.tagl || x.edit) ? oval('wine bd-ov-d', '<b' + x.E(P + '/tagl', 'rr', 'small label') + '>' + esc(s.tagl || '') + '</b>') : '') + '</div>' +
        '<div class="bd-pills"' + x.L(P + '/items', 'note') + '>' + pills + '</div></div>';
    },

    /* cards standing in one long pocket */
    rates: function (s, x) {
      var P = 's/' + s.id, st = K.state(), n = s.items.length, per = n <= 4 ? Math.max(1, n) : 3, kk = 0;
      if (!n && !x.edit) return '';
      if (x.edit) fill(s);
      var slots = s.items.map(function (r, i) {
        var Q = P + '/items/' + i, rot = r.feat ? 0 : (kk++ % 2 ? 2.5 : -2), pl = Math.max(4, String(r.price || '').trim().length);
        var best = r.feat ? ((r.seal || x.edit) ? oval('wine bd-best', '<b' + x.E(Q + '/seal', 'multi', 'badge') + '>' + esc(r.seal) + '</b>') : '')
          : ((r.pill || x.edit) ? oval('pink bd-best bd-best2', '<b' + x.E(Q + '/pill', '', '+ tag') + '>' + esc(r.pill) + '</b>') : '');
        return '<article class="bd-slot' + (r.feat ? ' bd-feat' : '') + (i % per === 0 ? ' bd-rf' : '') + (i % per === per - 1 || i === n - 1 ? ' bd-rl' : '') + (i % 2 ? ' bd-odd' : '') + '" style="--r:' + rot + 'deg;--pl:' + pl + '"' + x.I(i) + x.M(Q + '/@') + '>' +
          '<div class="bd-card"><p class="bd-no">N&ordm; ' + pad(i + 1) + '</p><h3' + x.E(Q + '/title') + '>' + esc(r.title) + '</h3><p class="bd-price"' + x.E(Q + '/price') + '>' + esc(r.price) + '</p>' +
          '<ul' + x.E(Q + '/feats', 'list') + '>' + K.listHTML(r.feats) + '</ul>' + best + '</div>' +
          '<div class="bd-pk"><span' + x.E(Q + '/per') + '>' + esc(r.per) + '</span>' +
          (x.edit ? '<span class="bd-go"' + x.E(P + '/go', 'rr') + '>' + esc(s.go) + '</span>' : '<a class="bd-go" href="' + K.mailto('UGC package: ' + r.title) + '" aria-label="Email ' + esc(st.name) + ' about: ' + esc(r.title) + '">' + esc(s.go) + '</a>') +
          '</div></article>';
      }).join('');
      var ln = s.line && s.line.on ? '<p class="bd-line"><b' + x.E(P + '/line/title') + '>' + esc(s.line.title) + '</b><span' + x.E(P + '/line/text') + '>' + esc(s.line.text) + '</span>' +
        (x.edit ? '<span class="bd-line-go"' + x.E(P + '/line/price') + '>' + esc(s.line.price) + '</span>' : '<a class="bd-line-go" href="' + K.mailto(s.line.title) + '">' + esc(s.line.price) + '</a>') + '</p>' : '';
      var add = ((s.addons || []).length || x.edit) ? '<div class="bd-addons"' + x.L(P + '/addons', 'tag') + '>' + (s.addons || []).map(function (a, i) { return '<span class="bd-add"' + x.I(i) + x.E(P + '/addons/' + i) + '>' + esc(a) + '</span>'; }).join('') + '</div>' : '';
      return '<div class="wrap bd-rate-head">' + kick(s, x) + h2(s, x) + '<div class="bd-rate-side">' + ((s.note || x.edit) ? '<p class="bd-rate-note"' + x.E(P + '/note') + '>' + esc(s.note) + '</p>' : '') + ln + add + '</div></div>' +
        '<div class="wrap bd-slots" style="--per:' + per + '"' + x.L(P + '/items', 'rate') + '>' + slots + '</div>';
    },

    contact: function (s, x) {
      var P = 's/' + s.id, st = K.state(), soc = K.socials(x);
      if (x.edit) fill(s);
      var pic = K.photo(s.photo, x, { demo: 'fig', alt: st.name });
      var ph = pic ? stamp('bd-cstamp', pic, 'one:' + P + '/photo', x, { cut: K.isCut(s.photo), at: x.M(P + '/@photo'), cap: (s.cap || x.edit) ? '<figcaption' + x.E(P + '/cap', '', 'caption') + '>' + esc(s.cap || '') + '</figcaption>' : '' }) : '';
      return '<div class="wrap bd-contact' + (pic ? '' : ' bd-nopic') + '">' + ph + h2(s, x) +
        '<p class="bd-btns"><a class="bd-btn" href="' + K.mailto('Collab with ' + st.name) + '"' + x.E(P + '/b1') + '>' + esc(s.b1) + '</a>' +
        ((st.handle || x.edit) ? oval('pink bd-ov-e', '<b' + x.E('g/handle', 'rr') + '>' + esc(st.handle) + '</b>') : '') + '</p></div>' +
        '<div class="bd-fstrip"><div class="wrap"><p class="foot bd-foot"><span class="bd-foot-l"><span' + x.E(P + '/foot') + '>' + esc(s.foot) + '</span>' + K.CREDIT + '</span>' +
        (soc.length ? '<span class="bd-socs">' + soc.map(function (q) { return '<a href="' + esc(q.url) + '" target="_blank" rel="noopener"' + q.at + '>' + q.name + '</a>'; }).join('<i aria-hidden="true">&middot;</i>') + '</span>' : '') +
        '</p></div></div>';
    }
  };

  PT.add('bordeaux', {
    sections: ['hero', 'about', 'niches', 'brands', 'videos', 'love', 'rates', 'contact'],
    bg: { hero: 'deep', about: 'soft', niches: 'page', brands: 'band', videos: 'deep', love: 'page', rates: 'soft', contact: 'deep' },
    theme: { hl: 'plain' },
    /* the dark band is the burgundy itself */
    deep: function (c) { return c.accent; },
    vars: function (t, d, K2) {
      var c = d.c, onD = K2.contrast(c.bg, d.deep) >= 4.5 ? c.bg : d.on(d.deep); /* cream on burgundy, as long as the page colour reads on it */
      var fl = '<svg ' + K2.SVGNS + " viewBox='0 0 40 40'>" + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return "<ellipse cx='20' cy='9' rx='3.6' ry='8' transform='rotate(" + a + " 20 20)'/>"; }).join('') + '</svg>';
      return { '--bd-flower': K2.svgUrl(fl), '--on-deep': onD, '--on-accent': onD };
    },
    options: [{ k: 'muted', label: 'Muted, warm photos', def: true }],
    sample: {
      hero: { head: H('the portfolio of', '') },
      about: { head: H('Nice to meet you', 'to'), nav: '' },
      niches: { head: H('What I love to film', 'love to') },
      brands: { head: H("Brands I've worked with", "I've"), nav: 'Brands', items: BRANDS },
      videos: { head: H('My latest videos', 'latest'), nav: 'Work' },
      love: { head: H('Kind words from brands', 'words from'), nav: '' },
      rates: { head: H('Work with me', 'with'), items: RATES, addons: [], line: { on: false, title: 'Gifted or custom', text: 'Product-for-content collabs · Long-term deals · Tell me what you need', price: "Let's talk" } },
      contact: { head: H("Let's make something good.", 'something') }
    },
    R: R,
    nav: function (items, x) {
      var st = K.state();
      return '<header class="bar"><div class="wrap"><a class="bd-by" href="#top">' + ((st.bdBy || x.edit) ? '<span' + x.E('g/bdBy', 'rr', 'By') + '>' + esc(st.bdBy || '') + '</span> ' : '') + '<b' + x.E('g/name', 'rr') + '>' + esc(st.name) + '</b></a>' +
        '<nav aria-label="Sections">' + items.map(function (q) { return '<a href="' + q.href + '"' + x.E(q.path) + '>' + esc(q.label) + '</a>'; }).join('') +
        ((st.bdNavC || x.edit) ? '<a href="' + K.anchor('contact') + '"' + x.E('g/bdNavC', 'rr', 'Contact') + '>' + esc(st.bdNavC || '') + '</a>' : '') + '</nav></div></header>';
    },
    ensure: function (st) {
      if (st.bdBy === undefined) st.bdBy = 'By';
      if (st.bdNavC === undefined) st.bdNavC = 'Contact';
      st.sections.forEach(function (s) { fill(s); if (s.type === 'videos' && !(s.tabs || []).length) s.tabs = [{ id: K.uid('t'), label: s.all || 'All' }]; });
    },
    needCat: true, catWord: 'Shown under these toggles', max: { tab: 8 }, addLabel: { tab: 'toggle', vid: 'video', niche: 'label', note: 'brand note', brand: 'brand' },
    names: [['.bd-toggle', 'Toggle'], ['.bd-vs', 'Video'], ['.bd-pill', 'Brand note'], ['.bd-slot', 'Rate card'], ['.bd-file,.bd-fbody', 'Brand'], ['.bd-noval', 'Niche label'], ['.bd-add', 'Add-on'],
      ['.bd-hstamp,.bd-cstamp,.bd-punchw,.bd-pic,.bd-disc', 'Photo'], ['.bd-h1', 'Name'], ['.bd-oval', 'Label'], ['.bd-t-hero', 'Status pill']],
    newItem: function (lt, s, K2, ui) {
      if (lt === 'tab') return { id: K.uid('t'), label: 'New category' };
      if (lt === 'vid' && s && s.type === 'videos') {
        var v = K.vid('New video', 'Brand name', ''), open = ui && ui.tab && (s.tabs || []).some(function (t) { return t.id === ui.tab; }) ? ui.tab : ((s.tabs || [])[0] || {}).id;
        if (open) K.setCats(v, [open]); return v;
      }
      return null;
    },
    secOpts: function (s) {
      if (!R[s.type]) return '';
      if (s.type === 'hero') return '<button type="button" class="ed-btn" data-a="photo">Photo: add, zoom, cut-out</button><p class="ed-hint">The big word is your name. The script line above it is this section’s headline: keep it short.</p>';
      var h = '<p class="ed-lab">Highlight word in the heading</p>' + K.ed.chips('hd', [['tuck', 'Small script, tucked in'], ['disc', 'In a disc']], s.hd || (s.type === 'about' ? 'disc' : 'tuck'));
      if (s.type === 'about') h += '<button type="button" class="ed-btn" data-a="cam">Photos</button><p class="ed-hint">The first photo goes on the punched card; a second one becomes a small stamp on its corner.</p>';
      if (s.type === 'niches') h += '<button type="button" class="ed-btn" data-a="t:photo">Add a stamp photo…</button>';
      if (s.type === 'contact') h += '<button type="button" class="ed-btn" data-a="t:photo">Stamp photo…</button>';
      if (s.type === 'videos') h += '<p class="ed-hint">Each toggle is a category (up to 8). Tap a video, then Video, to choose its toggles. The first video of a category takes the big stamp in the middle.</p>';
      if (s.type === 'brands') h += '<p class="ed-hint">Each tab is a brand. Tap a tab, then Video, to add the video you made for it: its cover becomes the stamp and “Watch the video” opens it.</p>';
      if (s.type === 'love') h += '<p class="ed-hint">Tap a round disc to add a photo. “By …” under a quote only shows when it differs from the oval label under the heading.</p>';
      return h;
    },
    secAct: function (a, s) { K.ed.closePop(); if (a === 'photo') K.ed.openPhoto('one:s/' + s.id + '/photo'); },
    edCss: '.ed-on.tpl-bordeaux .bar{top:auto}' +
      '.ed-on .bd-h1{pointer-events:auto}' +
      '.ed-on .bd-toggles>.ed-add{margin:0;align-self:center}' +
      '.ed-on .bd-stamps+.ed-add{position:absolute;left:40px;bottom:18px;margin:0;z-index:7}' +
      '.ed-on .bd-empty{display:block}' +
      '.ed-on .bd-files>.ed-add{position:absolute;left:0;top:100%;margin:12px 0 0;z-index:7}' +
      '.ed-on .bd-novals+.ed-add{position:relative;z-index:6;margin:34px 0 0}' +
      '.ed-on .bd-pills+.ed-add{grid-column:-2/-1;justify-self:start;margin:0;position:relative;z-index:4}' +
      '.ed-on .bd-slots+.ed-add{position:absolute;left:50%;bottom:2px;translate:-50% 0;margin:0;z-index:7}' +
      '.ed-on .bd-addons>.ed-add{margin:0}' +
      '.ed-on .bd-ftab,.ed-on .bd-toggles .bd-toggle{cursor:pointer}.ed-on .bd-ftab>span,.ed-on .bd-toggle>span{cursor:text}' +
      '.ed-on .bd-slot:hover .bd-best:has(b:empty),.ed-on .bd-best:focus-within{display:inline-flex;opacity:.8}' +
      '.ed-on .bd-pill:hover .bd-same,.ed-on .bd-pill:focus-within .bd-same{display:block}' +
      '.ed-on .bd-disc,.ed-on .bd-pic[data-img]{cursor:pointer}'
  });
})();
