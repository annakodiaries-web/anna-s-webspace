/* Name badge, editor side: how its sections are built from the draft. Never part of the download (styles/name-badge.css + .js are). */
(function () {
  'use strict';
  var PT = window.PortfolioTemplates, K = PT.K, esc = K.esc, H = K.H;
  var MAX_TABS = 8, CLIP = 'charm-binder-clip';
  var star = function (cls) { return K.opt('stars') ? '<i class="nb-star ' + cls + '" aria-hidden="true"></i>' : ''; };
  var TAPE = '<i class="nb-tape" aria-hidden="true"></i>';
  var h2 = function (s, x) { return '<h2' + x.E('s/' + s.id + '/head', 'head') + '>' + K.headHTML(s.head) + '</h2>'; };
  var sub = function (s, x) { return (s.sub || x.edit) ? '<p class="nb-scr nb-sub"' + x.E('s/' + s.id + '/sub', '', 'script line') + '>' + esc(s.sub || '') + '</p>' : ''; };

  /* ---------- sample content of this design ---------- */
  var ROWS = [['Location', 'Your city'], ['Languages', 'English'], ['Niches', 'Beauty · Lifestyle · Wellness'], ['Content style', 'Natural · Conversational'], ['Platforms', 'TikTok · Instagram'], ['Turnaround', '5 to 7 days']];
  var BRIEFS = [
    ['Brand name', 'Sample: one product, two ways to use it in a real morning.', '3 UGC videos · 4 product photos · raw footage'],
    ['Brand two', 'Sample: an everyday makeup look, filmed start to finish in natural light.', '3 UGC videos with different hooks · raw footage'],
    ['Brand three', 'Sample: first impressions on camera, then a check-in one week later.', '2 UGC videos · 1 post on my page']];
  var VIDS = { tabs: ['Skincare launch', 'Everyday makeup', 'First impressions'], items: [
    ['Morning skincare routine', 'Brand name', [0]], ['Honest review after two weeks', 'Brand name', [0]], ['Unboxing and first try', 'Brand name', [0]],
    ['Get ready with me: everyday makeup', 'Brand two', [1]], ['Night routine, start to finish', 'Brand two', [1]], ['A day in my life', 'Brand two', [1]],
    ['First impressions on camera', 'Brand three', [2]], ['One week later: the check-in', 'Brand three', [2]], ['What I would tell a friend', 'Brand three', [2]]] };
  var RATES = [
    { id: 'r1', title: 'One UGC video', price: '$100', per: 'per video', feats: ['15 to 60 seconds', 'Concept and script', 'Raw footage included', '1 round of edits'], feat: false, seal: '', pill: 'Admit one brand' },
    { id: 'r2', title: '3-video bundle', price: '$270', per: 'bundle', feats: ['3 videos with different hooks', 'Raw footage included', '2 rounds of edits'], feat: true, seal: 'Best value · save $30', pill: '' },
    { id: 'r3', title: 'Posted on my page', price: '$150', per: 'per post', feats: ['Posted to @yourhandle', 'Product linked', 'Raw footage included'], feat: false, seal: '', pill: 'On my page' }];
  /* fields this design keeps next to the shared ones (made once, never overwritten) */
  var EXTRA = {
    hero: { role: 'UGC creator\nbeauty + lifestyle', idno: 'ID 0001' },
    about: { label: 'creator mode', beads: 'HELLO', ptitle: 'Creator profile' },
    niches: { sub: 'what I film' },
    brands: { pass: 'Partner pass' },
    videos: { unit: 'campaign', bk: ['Brand', 'Concept', 'What I made'] },
    love: { sub: 'kind words, on file', from: 'From' },
    rates: { sub: 'work with me' },
    contact: { hello: 'Hello', hello2: 'my name is' }
  };
  function fill(s) {
    var d = EXTRA[s.type] || {};
    Object.keys(d).forEach(function (k) { if (s[k] === undefined) s[k] = K.clone(d[k]); });
    if (s.type === 'about') {
      if (!Array.isArray(s.rows)) { /* a creator profile the customer already wrote (in a section another template brought) is carried over */
        var old = K.state().sections.filter(function (q) { return q.type === 'profile' && Array.isArray(q.rows) && q.rows.length; })[0];
        s.rows = old ? K.clone(old.rows) : ROWS.map(function (r) { return { k: r[0], v: r[1] }; });
        if (old && old.title) s.ptitle = old.title;
      }
      if (s.sheet === undefined) s.sheet = !K.state().sections.some(function (q) { return q.type === 'profile' && !q.hidden; });
    }
    if (s.type === 'videos') (s.tabs || []).forEach(function (t, i) { brief(t, i); });
    if (s.type === 'rates') (s.items || []).forEach(function (r) { if (r.feat && r.star === undefined) r.star = 'best\nvalue'; });
    return s;
  }
  function brief(t, i) { var b = BRIEFS[i % BRIEFS.length]; if (t.brand === undefined) t.brand = b[0]; if (t.concept === undefined) t.concept = b[1]; if (t.made === undefined) t.made = b[2]; return t; }

  /* ---------- drawn pictures, built from the palette ---------- */
  function hsl(hex) {
    var c = K.rgb(hex).map(function (v) { return v / 255; }), mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]), l = (mx + mn) / 2, d = mx - mn, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0, h = 0;
    if (d) { h = mx === c[0] ? ((c[1] - c[2]) / d) % 6 : mx === c[1] ? (c[2] - c[0]) / d + 2 : (c[0] - c[1]) / d + 4; h *= 60; if (h < 0) h += 360; }
    return [h, s, l];
  }
  function fromHsl(h, s, l) {
    h = ((h % 360) + 360) % 360;
    var c = (1 - Math.abs(2 * l - 1)) * s, q = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2;
    var r = h < 60 ? [c, q, 0] : h < 120 ? [q, c, 0] : h < 180 ? [0, c, q] : h < 240 ? [0, q, c] : h < 300 ? [q, 0, c] : [c, 0, q];
    return K.hex(r.map(function (v) { return (v + m) * 255; }));
  }
  var chroma = function (hex) { var q = hsl(hex); return q[1] > .2 && q[2] > .12 && q[2] < .95 ? q : null; };
  /* the one metallic: a foil tone of the band colour (its hue turned 8 degrees toward orange, 52% saturation, 48% light). With this
     template's butter band that is the gold of the reference; another palette gets the foil of its own band (then paper, soft, accent).
     A palette with no colour in any of those falls back to a plain gold hue (42 degrees), the only fixed number here. */
  function foilHue(c) { var q = chroma(c.band) || chroma(c.paper) || chroma(c.soft) || chroma(c.accent); return q ? q[0] - 7.6 : 42; }
  var STAR_D = 'M51 3 61.5 35.5 97 37 68.5 57.5 80 94 50.5 72.5 19 96 31.5 58 3 39.5 39.5 36.5Z';
  function tapeFlowers(petal, eye) {
    var f = function (x, y) { return [[0, -2.7], [2.6, -.8], [1.6, 2.2], [-1.6, 2.2], [-2.6, -.8]].map(function (p) { return "<circle cx='" + (x + p[0]).toFixed(1) + "' cy='" + (y + p[1]).toFixed(1) + "' r='2.2'/>"; }).join(''); };
    return '<svg ' + K.SVGNS + " width='30' height='26'><g fill='" + petal + "'>" + f(8, 8) + f(23, 19) + "</g><g fill='" + eye + "'><circle cx='8' cy='8' r='1.3'/><circle cx='23' cy='19' r='1.3'/></g></svg>";
  }

  /* ---------- pieces used by more than one section ---------- */
  function sheet(P, title, titlePath, rows, photoId, spec, x) {
    var pic = K.photo(photoId, x, { g: 3 });
    var snap = pic ? '<span class="nb-snap"' + K.img(spec, x) + '><i class="nb-tape nb-snap-tape" aria-hidden="true"></i><span class="nb-snap-in">' + pic + '</span></span>' : '';
    return '<div class="nb-sheet"' + x.M(P + '/@card') + '>' + snap + ((title || x.edit) ? '<h3' + x.E(titlePath, '', 'Title') + '>' + esc(title || '') + '</h3>' : '') +
      '<dl class="nb-rows"' + x.L(P + '/rows', 'row') + '>' + (rows || []).map(function (r, i) {
        return '<div' + x.I(i) + '><dt' + x.E(P + '/rows/' + i + '/k', '', 'Label') + '>' + esc(r.k) + '</dt><dd' + x.E(P + '/rows/' + i + '/v', '', 'Value') + '>' + esc(r.v) + '</dd></div>';
      }).join('') + '</dl></div>';
  }
  /* where the label-maker strips sit around the photo: [side, x in %, y in px, tilt] on a computer and on a phone. Six is the arrangement of the reference. */
  var LX = [4, 0, 11], RX = [2, 8, 15], LR = [-8, 4, -4], RR = [6, -7, 5], MLX = [0, 0, 4], MRX = [0, 2, 9], TONE = ['', ' nb-pinkt', ' nb-inkt', ' nb-pinkt', '', ' nb-inkt'];
  function strip(i) {
    var right = i % 2, k = Math.floor(i / 2), j = k % 3;
    return { right: right, x: (right ? RX : LX)[j], y: right ? 120 + k * 166 : 54 + k * 181, r: (right ? RR : LR)[j], mx: (right ? MRX : MLX)[j], my: right ? 92 + k * 151 : 8 + k * 179 };
  }
  var NUM_R = [-7, 5, -3, 6, -5, 4, -6, 3], TK_R = [-3, 2, -1.5, 2.5, -2, 1.5], TK_M = [[0, 30, 0, -2], [-10, 0, 30, 2], [-8, 16, 14, -1.5]];

  var R = {
    hero: function (s, x) {
      var P = 's/' + s.id, st = K.state(), ph = st.photo, cut = !!(ph && ph.alpha);
      if (x.edit) fill(s);
      var pic = K.photo(ph && ph.id, x, { demo: 'fig', alt: st.name, lazy: false });
      var words = String(s.head.t || '').split(/\s+/), longest = words.reduce(function (m, w) { return Math.max(m, w.length); }, 1), total = String(s.head.t || '').replace(/\s+/g, ' ').length;
      var k = Math.max(.5, Math.min(1, 10.5 / longest, Math.sqrt(26 / Math.max(1, total))));
      var idno = (s.idno || x.edit) ? '<span' + x.E(P + '/idno', '', 'ID 0001') + '>' + esc(s.idno || '') + '</span>' : '';
      var handle = (st.handle || x.edit) ? '<span' + x.E('g/handle', 'rr') + '>' + esc(st.handle) + '</span>' : '';
      var badge = '<div class="nb-hang" data-par' + x.M(P + '/@photo') + '><span class="nb-strap" aria-hidden="true"></span>' + K.stkImg(CLIP, x, 'nb-clip') +
        '<article class="nb-badge' + (pic ? '' : ' nb-nopic') + '"><div class="nb-badge-txt">' + star('nb-s1') +
        '<h1 style="--nb-k:' + k.toFixed(3) + '"' + x.E(P + '/head', 'lines') + '>' + K.linesHTML(s.head) + '</h1>' +
        '<p class="nb-badge-name" style="--n:' + Math.max(8, st.name.trim().length) + '"' + x.E('g/name', 'rr') + '>' + esc(st.name) + '</p>' +
        ((s.role || x.edit) ? '<p class="nb-badge-role"' + x.E(P + '/role', 'multi', 'what you do') + '>' + esc(s.role || '') + '</p>' : '') + '</div>' +
        '<div class="nb-badge-pic">' + (pic ? '<span class="nb-badge-ph' + (cut ? ' nb-cut' : '') + '"' + K.img('hero', x) + '>' + pic + '</span>' : '') +
        (K.opt('stars') ? '<i class="nb-dstar" aria-hidden="true"></i>' : '') + star('nb-s2') + '<i class="nb-bars" aria-hidden="true"></i>' +
        ((idno || handle) ? '<span class="nb-badge-no">' + idno + (idno && handle ? ' &middot; ' : '') + handle + '</span>' : '') + '</div></article></div>';
      return '<div class="nb-hero">' + badge + '<div class="nb-say">' +
        ((s.tag || x.edit) ? '<p class="nb-eyebrow"' + x.E(P + '/tag', '', 'small tag') + '>' + esc(s.tag) + '</p>' : '') +
        '<p class="lede nb-lede"' + x.E(P + '/lede') + '>' + esc(s.lede) + '</p>' +
        '<p class="nb-btns"><a class="nb-btn nb-solid" href="' + K.mailto('Collab with ' + st.name) + '"' + x.E(P + '/b1') + '>' + esc(s.b1) + '</a>' +
        ((s.b2 || x.edit) ? '<a class="nb-btn nb-line" href="' + K.anchor('videos') + '"' + x.E(P + '/b2') + '>' + esc(s.b2) + '</a>' : '') + '</p></div></div>';
    },
    points: function (s, x) {
      var P = 's/' + s.id, n = s.items.length; if (!n && !x.edit) return '';
      return '<div class="wrap nb-why"><div class="nb-why-head">' + h2(s, x) + ((s.sub || x.edit) ? '<p class="nb-caps nb-why-sub"' + x.E(P + '/sub', 'multi', 'small line') + '>' + esc(s.sub) + '</p>' : '') + '</div>' +
        '<ul class="nb-notes' + (n === 4 ? ' nb-c4' : '') + '"' + x.L(P + '/items', 'point') + '>' + s.items.map(function (p, i) {
          var Q = P + '/items/' + i;
          return '<li class="nb-note nb-n' + (i % 4 + 1) + '"' + x.I(i) + x.M(Q + '/@') + '>' + TAPE + '<h3' + x.E(Q + '/t', '', 'Title') + '>' + esc(p.t) + '</h3><p' + x.E(Q + '/d', '', 'Text') + '>' + esc(p.d) + '</p></li>';
        }).join('') + '</ul>' + star('nb-w1') + star('nb-w2') + '</div>';
    },
    about: function (s, x) {
      var P = 's/' + s.id, st = K.state(), ph = s.photos || [];
      if (x.edit) fill(s);
      var main = K.photo(ph[0], x, { demo: 'fig', alt: st.name });
      var beads = String(s.beads || '').replace(/\s+/g, '').slice(0, 8).split('').map(function (c) { return '<i>' + esc(c) + '</i>'; }).join('');
      var pic = main ? '<figure class="nb-about-pic"' + x.M(P + '/@cam') + '>' + K.stkImg(CLIP, x, 'nb-clip2') +
        '<span class="nb-about-ph' + (K.isCut(ph[0]) ? ' nb-cut' : '') + '"' + K.img('cam:' + P + '#0', x) + '>' + main + '</span>' +
        (beads ? '<span class="nb-beads" aria-hidden="true">' + beads + '</span>' : '') +
        ((s.label || x.edit) ? '<span class="nb-mode"' + x.E(P + '/label', '', 'script label') + '>' + esc(s.label || '') + '</span>' : '') + '</figure>' : '';
      var card = s.sheet === false ? '' : sheet(P, s.ptitle, P + '/ptitle', s.rows, ph[1], 'cam:' + P + '#1', x);
      return '<div class="nb-about' + (pic ? '' : ' nb-nopic') + '"><div class="nb-about-txt">' + star('nb-a1') + h2(s, x) +
        '<div class="rich nb-rich"' + x.E(P + '/text', 'paras') + '>' + K.parasHTML(s.text) + '</div>' +
        '<p class="nb-caps nb-handle">' + ((st.handle || x.edit) ? '<span' + x.E('g/handle', 'rr') + '>' + esc(st.handle) + '</span>' : '') + '<span' + x.E('g/email', 'rr') + '>' + esc(st.email) + '</span></p></div>' +
        '<div class="nb-about-right">' + (pic || '<span></span>') + card + '</div></div>';
    },
    profile: function (s, x) {
      var P = 's/' + s.id;
      return '<div class="wrap nb-prof"><div class="nb-prof-txt">' + h2(s, x) + '<div class="rich nb-rich"' + x.E(P + '/text', 'paras') + '>' + K.parasHTML(s.text) + '</div></div>' +
        sheet(P, s.title, P + '/title', s.rows, s.photo, 'one:' + P + '/photo', x) + '</div>';
    },
    niches: function (s, x) {
      var P = 's/' + s.id, st = K.state(), n = s.items.length;
      if (!n && !x.edit) return '';
      if (x.edit) fill(s);
      var pic = K.photo(s.photo, x, { demo: 'fig', alt: st.name }), hh = 500, mh = 430;
      var strips = s.items.map(function (t, i) {
        var q = strip(i); hh = Math.max(hh, q.y + 48); mh = Math.max(mh, q.my + 40);
        return '<span class="nb-dymo nb-' + (q.right ? 'r' : 'l') + TONE[i % 6] + '" style="--x:' + q.x + '%;--y:' + q.y + 'px;--mx:' + q.mx + '%;--my:' + q.my + 'px;--r:' + q.r + 'deg"' + x.I(i) + x.E(P + '/items/' + i, '', 'Niche') + '>' + esc(t) + '</span>';
      }).join('');
      return '<div class="wrap nb-niches"><div class="nb-niches-head">' + h2(s, x) + sub(s, x) + '</div>' +
        '<div class="nb-board" style="--h:' + hh + 'px;--mh:' + mh + 'px"' + x.L(P + '/items', 'niche') + '>' +
        (pic ? '<figure class="nb-lb-photo">' + TAPE + '<span class="nb-lb-ph"' + K.img('one:' + P + '/photo', x) + '>' + pic + '</span></figure>' : '') + strips + '</div></div>';
    },
    brands: function (s, x) {
      var P = 's/' + s.id, items = s.items.map(function (b, i) { return { b: b, i: i }; }).filter(function (q) { return x.edit || q.b.name.trim() || q.b.logo; });
      if (!items.length && !x.edit) return '';
      if (x.edit) fill(s);
      return '<div class="wrap nb-brands">' + ((s.head.t || x.edit) ? h2(s, x) : '') + '<ul class="nb-passes"' + x.L(P + '/items', 'brand') + '>' + items.map(function (q, k) {
        var b = q.b, i = q.i, go = !x.edit && K.isReal(b.video), tag = go ? 'button' : 'div';
        return '<li class="nb-pass-li nb-pp' + (k % 5 + 1) + '"' + x.I(i) + '><i class="nb-pclip" aria-hidden="true"></i><' + tag + ' class="nb-pass"' +
          (go ? ' type="button" aria-label="Play the video made for ' + esc(b.name) + '"' + K.vAttrs(b.video, x, { label: b.name, title: b.video.title || 'Made for ' + b.name }) : '') + '>' +
          ((s.pass || x.edit) ? '<small' + x.E(P + '/pass', 'rr', 'small line') + '>' + esc(s.pass || '') + '</small>' : '') +
          (b.logo ? '<img src="' + x.url(b.logo) + '" alt="' + esc(b.name) + '" draggable="false">' : '<b' + x.E(P + '/items/' + i + '/name', 'rr', 'Brand') + '>' + esc(b.name) + '</b>') +
          '<i class="nb-bars" aria-hidden="true"></i></' + tag + '></li>';
      }).join('') + '</ul></div>';
    },
    videos: function (s, x) {
      var P = 's/' + s.id, vids = K.vids(s, x), tabs = K.tabs(s, x);
      if (!vids.length && !x.edit) return '';
      if (x.edit) fill(s);
      var ids = tabs.map(function (q) { return q.t.id; }), n = tabs.length, first = ids[0], unit = s.unit || 'campaign', bk = s.bk || EXTRA.videos.bk, pid = 'nbp-' + s.id;
      var tabOf = function (v) { var c = K.catsOf(v).filter(function (id) { return ids.indexOf(id) > -1; }); return c.length ? c : ids.slice(0, 1); }; /* a video with no campaign shows in the first one, so it can never go missing */
      var tag = x.edit ? 'div' : 'button';
      var nums = tabs.map(function (q, k) {
        return '<' + tag + ' class="nb-num" role="tab"' + (x.edit ? ' tabindex="0"' : ' type="button" aria-label="' + esc(unit + ' ' + (k + 1) + ': ' + q.t.label) + '"') + ' aria-selected="' + (k === 0) + '" aria-controls="' + pid + '" data-f="' + q.t.id + '" style="--r:' + NUM_R[k % 8] + 'deg"' + x.I(q.i) + '>' + (k + 1) + '</' + tag + '>';
      }).join('');
      var briefs = tabs.map(function (q, k) {
        var t = q.t, Q = P + '/tabs/' + q.i;
        var row = function (j, f, ph) { return (t[f] || x.edit) ? '<div><dt' + x.E(P + '/bk/' + j, 'rr', 'Label') + '>' + esc(bk[j] || '') + '</dt><dd' + x.E(Q + '/' + f, '', ph) + '>' + esc(t[f] || '') + '</dd></div>' : ''; };
        return '<div class="nb-brief" data-f="' + t.id + '"' + (k ? ' hidden' : '') + '><p class="nb-caps nb-brief-t"' + x.E(Q + '/label', '', 'Campaign name') + '>' + esc(t.label) + '</p>' +
          '<dl>' + row(0, 'brand', 'Brand') + row(1, 'concept', 'The idea in one line') + row(2, 'made', 'What you delivered') + '</dl></div>';
      }).join('');
      var shown = 0;
      var phones = vids.map(function (q) {
        var v = q.v, tb = tabOf(v), on = !n || tb.indexOf(first) > -1, k = on ? shown++ : -1;
        var T = K.vidTag(v, q.i, x, P + '/items', { cls: 'nb-ph' + (on ? ' nb-p' + (k % 3 + 1) + (k > 2 ? ' nb-x' : '') + (k ? '' : ' nb-live') : ''),
          attrs: ' data-tab="' + tb.join(' ') + '"' + (on ? '' : ' hidden') + (x.edit ? '' : ' aria-label="Play: ' + esc(v.title) + '"') });
        return T[0] + '<span class="th"><span class="nb-phone"><span class="nb-screen scr">' + K.screen(v, x, q.i) + '</span><i class="nb-notch"></i><i class="nb-play"></i><i class="nb-prog"><i></i></i></span></span>' +
          '<span class="nb-cap"><b' + x.E(P + '/items/' + q.i + '/title', '', 'title') + '>' + esc(v.title) + '</b>' +
          ((v.label || x.edit) ? '<span' + x.E(P + '/items/' + q.i + '/label', '', 'label') + '>' + esc(v.label) + '</span>' : '') + '</span>' + T[1];
      }).join('');
      return '<div class="wrap nb-videos"><div class="nb-camp">' + h2(s, x) +
        ((n > 1 || x.edit) ? '<div class="nb-nums-row"><div class="nb-nums" role="tablist" aria-label="Campaigns"' + x.L(P + '/tabs', 'tab') + '>' + nums + '</div>' +
          (n ? '<p class="nb-scr nb-of"><span' + x.E(P + '/unit', 'rr', 'campaign') + '>' + esc(unit) + '</span> <b class="nb-n">1</b> of ' + n + '</p>' : '') + '</div>' : '') +
        briefs + '<button class="nb-more" type="button" hidden></button></div>' +
        '<div class="nb-phones" id="' + pid + '" data-n="' + Math.min(3, shown) + '"' + x.L(P + '/items', 'vid') + '>' + phones + '</div></div>';
    },
    love: function (s, x) {
      var P = 's/' + s.id, items = s.items.map(function (n, i) { return { n: n, i: i }; }).filter(function (q) { return x.edit || q.n.quote.t.trim(); });
      if (!items.length && !x.edit) return '';
      if (x.edit) fill(s);
      return '<div class="wrap nb-love"><div class="nb-love-head">' + h2(s, x) + sub(s, x) + star('nb-l1') + '</div>' +
        '<div class="nb-cards" data-n="' + items.length + '"' + x.L(P + '/items', 'note') + '>' + items.map(function (q, k) {
          var n = q.n, Q = P + '/items/' + q.i;
          return '<figure class="nb-icard nb-c' + (k % 4 + 1) + '"' + x.I(q.i) + x.M(Q + '/@') + '><figcaption>' +
            ((s.from || x.edit) ? '<small' + x.E(P + '/from', 'rr', 'From') + '>' + esc(s.from || '') + '</small>' : '') +
            (n.logo ? '<img class="note-logo" src="' + x.url(n.logo) + '" alt="' + esc(n.brand) + '" loading="lazy">' : ((n.brand || x.edit) ? '<b' + x.E(Q + '/brand', '', 'Brand') + '>' + esc(n.brand) + '</b>' : '')) + '</figcaption>' +
            '<blockquote><p' + x.E(Q + '/quote', 'quote') + '>' + K.quoteHTML(n.quote) + '</p></blockquote><div class="nb-icard-foot">' +
            ((n.by || x.edit) ? '<span' + x.E(Q + '/by', '', 'by email') + '>' + esc(n.by) + '</span>' : '') +
            (n.vid ? '<button class="note-go" type="button" data-v="' + esc(n.vid) + '" hidden>watch the video</button>' : '') + '</div></figure>';
        }).join('') + '</div></div>';
    },
    rates: function (s, x) {
      var P = 's/' + s.id, st = K.state(), tag = x.edit ? 'div' : 'a', n = s.items.length, k = 0;
      if (!n && !x.edit) return '';
      if (x.edit) fill(s);
      var step = n > 2 ? 15 / (n - 1) : 8;
      var cards = s.items.map(function (r, i) {
        var Q = P + '/items/' + i, cls = r.feat ? ' nb-pink' : (k++ % 2 ? ' nb-dark' : ''), m = TK_M[i % 3];
        var kick = r.feat ? ((r.seal || x.edit) ? '<small' + x.E(Q + '/seal', 'multi', 'small line') + '>' + esc(r.seal) + '</small>' : '')
          : ((r.pill || x.edit) ? '<small' + x.E(Q + '/pill', '', 'small line') + '>' + esc(r.pill) + '</small>' : '');
        return '<li class="nb-tkw" style="--r:' + TK_R[i % 6] + 'deg;--ml:' + (i * step).toFixed(1) + '%;--mt:' + (i ? -11 : 0) + 'px;--pmt:' + (i ? m[0] || -10 : 0) + 'px;--pmr:' + m[1] + 'px;--pml:' + m[2] + 'px;--pr:' + m[3] + 'deg' + (r.feat ? ';z-index:1' : '') + '"' + x.I(i) + x.M(Q + '/@') + '>' +
          '<' + tag + ' class="nb-ticket' + cls + '"' + (x.edit ? '' : ' href="' + K.mailto('UGC package: ' + r.title) + '" aria-label="Email ' + esc(st.name) + ' about: ' + esc(r.title) + '"') + '>' +
          '<div class="nb-tk-main">' + kick + '<h3' + x.E(Q + '/title') + '>' + esc(r.title) + '</h3><ul' + x.E(Q + '/feats', 'list') + '>' + K.listHTML(r.feats) + '</ul></div>' +
          '<div class="nb-tk-stub"><b' + x.E(Q + '/price') + '>' + esc(r.price) + '</b><span' + x.E(Q + '/per') + '>' + esc(r.per) + '</span><i class="nb-bars" aria-hidden="true"></i></div></' + tag + '>' +
          (r.feat && K.opt('stars') && (r.star || x.edit) ? '<span class="nb-seal"><em' + x.E(Q + '/star', 'multi', 'seal') + '>' + esc(r.star || '') + '</em></span>' : '') + '</li>';
      }).join('');
      var ln = s.line && s.line.on ? '<div class="nb-line"><b' + x.E(P + '/line/title') + '>' + esc(s.line.title) + '</b><span' + x.E(P + '/line/text') + '>' + esc(s.line.text) + '</span>' +
        (x.edit ? '<span' + x.E(P + '/line/price') + '>' + esc(s.line.price) + '</span>' : '<a href="' + K.mailto(s.line.title) + '">' + esc(s.line.price) + '</a>') + '</div>' : '';
      var add = ((s.addons || []).length) ? '<ul class="nb-addons"' + x.L(P + '/addons', 'tag') + '>' + s.addons.map(function (a, i) { return '<li' + x.I(i) + x.E(P + '/addons/' + i) + '>' + esc(a) + '</li>'; }).join('') + '</ul>' : '';
      return '<div class="wrap nb-rates"><div class="nb-rates-head">' + h2(s, x) + sub(s, x) +
        ((s.note || x.edit) ? '<p class="nb-rates-note"' + x.E(P + '/note') + '>' + esc(s.note) + '</p>' : '') +
        ((s.go || x.edit) ? '<a class="nb-go" href="' + K.mailto('UGC package') + '"' + x.E(P + '/go', '', 'email link') + '>' + esc(s.go) + '</a>' : '') + ln + add + '</div>' +
        '<div class="nb-tk-col"><ul class="nb-tickets"' + x.L(P + '/items', 'rate') + '>' + cards + '</ul></div></div>';
    },
    contact: function (s, x) {
      var P = 's/' + s.id, st = K.state(), soc = K.socials(x);
      if (x.edit) fill(s);
      var who = st.handle || x.edit ? ['g/handle', st.handle] : ['g/name', st.name];
      return '<div class="wrap nb-contact"><div class="nb-contact-txt">' + h2(s, x) +
        '<p class="nb-btns"><a class="nb-btn nb-solid" href="' + K.mailto('Collab with ' + st.name) + '"' + x.E(P + '/b1') + '>' + esc(s.b1) + '</a>' +
        '<a class="nb-mail" href="' + K.mailto('Collab with ' + st.name) + '"><span' + x.E('g/email', 'rr') + '>' + esc(st.email) + '</span></a></p></div>' +
        '<div class="nb-hello"' + x.M(P + '/@hello') + '><span class="nb-hello-top"><b' + x.E(P + '/hello', '', 'Hello') + '>' + esc(s.hello === undefined ? 'Hello' : s.hello) + '</b>' +
        '<small' + x.E(P + '/hello2', '', 'my name is') + '>' + esc(s.hello2 === undefined ? 'my name is' : s.hello2) + '</small></span>' +
        '<span class="nb-hello-name" style="--n:' + Math.max(11, String(who[1] || '').length) + '"' + x.E(who[0], 'rr') + '>' + esc(who[1]) + '</span></div>' + star('nb-k1') + '</div>' +
        '<div class="nb-foot"><i class="nb-bars nb-wide" aria-hidden="true"></i><p class="foot nb-foot-p"><span><span' + x.E(P + '/foot') + '>' + esc(s.foot) + '</span>' + K.CREDIT + '</span>' +
        (soc.length ? '<span class="nb-socs">' + soc.map(function (q) { return '<a href="' + esc(q.url) + '" target="_blank" rel="noopener" aria-label="' + esc(q.name + ' ' + q.handle) + '"' + q.at + '>' + q.name + '</a>'; }).join('') + '</span>' : '') + '</p></div>';
    }
  };

  function beadsPop(s) {
    K.ed.pop('Letter beads', '<label class="ed-f" style="margin-top:0">Letters on the beads beside the photo (up to 8)<input type="text" maxlength="8" value="' + esc(s.beads || '') + '"></label><p class="ed-hint">Leave it empty to take the beads off.</p>', function (b) {
      b.onchange = function (e) { s.beads = String(e.target.value || '').replace(/\s+/g, '').slice(0, 8); K.ed.commit(); K.ed.paint(); };
    });
  }

  PT.add('name-badge', {
    sections: ['hero', 'points', 'about', 'niches', 'brands', 'videos', 'love', 'rates', 'contact'],
    bg: { hero: 'deep', points: 'page', about: 'deep', profile: 'band', niches: 'soft', brands: 'deep', videos: 'band', love: 'soft', rates: 'page', contact: 'deep' },
    /* the dark band of this design is the accent (maroon), not the text colour */
    deep: function (c) { return c.accent; },
    /* Lora has the 600 the small caps use and a real italic for the index cards; another body font uses what it has */
    fonts: function (t) { return t.body === 'Lora' ? [['Lora', 0, 600], ['Lora', 1, 400], ['Lora', 1, 500]] : []; },
    vars: function (t, d, K2) {
      var c = d.c, hue = foilHue(c), gold = fromHsl(hue, .52, .476), eye = fromHsl(hue, .7, .59);
      var hi = function (bg) { return K2.contrast(c.paper, bg) >= 3 ? c.paper : d.on(bg); }; /* headings on a dark band take the paper colour (butter on maroon) when that reads */
      var sq = chroma(c.soft), pinkd = sq ? fromHsl(sq[0], .49, .584) : K2.mix(c.soft, c.accent, .6), inkd = K2.mix(d.dark, '#000000', .62);
      var starSvg = '<svg ' + K2.SVGNS + " viewBox='0 0 100 100'><path d='" + STAR_D + "' fill='" + gold + "'/></svg>";
      var dots = '<svg ' + K2.SVGNS + " viewBox='0 0 100 100'><defs><pattern id='d' width='14' height='14' patternUnits='userSpaceOnUse' patternTransform='rotate(18)'><rect width='14' height='14' fill='" + c.bg + "'/><circle cx='4' cy='4' r='2.3' fill='" + c.accent + "'/><circle cx='11' cy='11' r='2.3' fill='" + c.accent + "'/></pattern></defs><path d='" + STAR_D + "' fill='url(#d)' stroke='" + c.bg + "' stroke-width='5' stroke-linejoin='round'/></svg>";
      return {
        '--nb-star': K2.svgUrl(starSvg), '--nb-dstar': K2.svgUrl(dots), '--nb-flowers': K2.svgUrl(tapeFlowers(d.on(c.accent), eye)), '--nb-on-gold': d.on(gold),
        '--nb-hi-deep': hi(d.deep), '--nb-hi-acc': hi(c.accent),
        '--nb-pinkd': pinkd, '--nb-on-pinkd': d.on(pinkd), '--nb-inkd': inkd, '--nb-on-inkd': d.on(inkd),
        '--nb-rule': sq ? fromHsl(sq[0], .47, .49) : c.accent,
        '--nb-light': d.light, '--nb-white': K2.mix('#ffffff', d.light, .6), '--nb-metal': K2.mix(d.light, d.dark, .76)
      };
    },
    options: [{ k: 'stars', label: 'Gold stars, polka-dot star and the star seal', def: true }],
    sample: {
      hero: { head: H('Creative\nPortfolio', '') },
      points: { head: H('Why work with me?', ''), sub: 'My creative approach\nPersonality + storytelling + clean visuals' },
      about: { head: H("Hey, I'm your name", 'your name') },
      niches: { head: H('Content niches', '') },
      brands: { head: H('worked with', '') },
      videos: { head: H('Featured campaigns', ''), nav: 'Campaigns', vids: VIDS },
      love: { head: H('Notes from brands', ''), nav: '' },
      rates: { head: H('Rates', ''), go: 'Email about a package', items: RATES, addons: [], line: { on: false, title: 'Gifted or custom', text: 'Product-for-content collabs · Long-term deals · Tell me what you need', price: "Let's talk" } },
      contact: { head: H("Let's make something good.", '') }
    },
    R: R,
    nav: function (items, x) {
      var st = K.state(), first = st.sections.filter(function (q) { return !q.hidden; })[0], dk = first && first.bg === 'deep' && !first.bgx;
      return '<header class="bar' + (dk ? ' nb-bar-dk' : '') + '"><div class="wrap"><a class="logo" href="#top"' + x.E('g/name', 'logo') + '>' + K.logoHTML(st.name) + '</a><nav aria-label="Sections">' +
        items.map(function (q) { return '<a href="' + q.href + '"' + x.E(q.path) + '>' + esc(q.label) + '</a>'; }).join('') +
        ((st.navCta || x.edit) ? '<a href="' + K.anchor('contact') + '"' + x.E('g/navCta', 'rr', 'Contact') + '>' + esc(st.navCta || '') + '</a>' : '') + '</nav></div></header>';
    },
    ensure: function (st) {
      if (st.navCta === undefined) st.navCta = 'Contact';
      st.sections.forEach(function (s) {
        if (s.type === 'videos' && !(s.tabs || []).length) s.tabs = [{ id: K.uid('t'), label: s.all || 'Campaign' }];
        fill(s);
      });
    },
    /* campaigns */
    needCat: true, catWord: 'In these campaigns', max: { tab: MAX_TABS }, addLabel: { tab: 'campaign', vid: 'video to this campaign', point: 'note', niche: 'label', note: 'card', rate: 'coupon', row: 'line', brand: 'pass' },
    names: [['.nb-num', 'Campaign'], ['.nb-ph', 'Video'], ['.nb-icard', 'Index card'], ['.nb-tkw', 'Coupon'], ['.nb-pass-li', 'Partner pass'], ['.nb-note', 'Sticky note'], ['.nb-dymo', 'Label'], ['.nb-hang', 'Badge'],
      ['.nb-hello', 'Name sticker'], ['.nb-sheet', 'Profile sheet'], ['.nb-rows>div', 'Line'], ['.nb-about-pic,.nb-about-ph,.nb-snap,.nb-lb-ph,.nb-badge-ph', 'Photo'], ['.nb-addons li', 'Add-on']],
    newItem: function (lt, s, K2, ui) {
      if (lt === 'tab') return brief({ id: K.uid('t'), label: 'New campaign' }, (s.tabs || []).length);
      if (lt === 'vid') { var v = K.vid('New video', 'Brand name', ''), open = ui.open && s.tabs.some(function (t) { return t.id === ui.open; }) ? ui.open : (s.tabs[0] || {}).id; K.setCats(v, [open]); return v; }
      return null;
    },
    secOpts: function (s) {
      if (s.type === 'hero') return '<button type="button" class="ed-btn" data-a="photo">Badge photo: add, zoom, cut out</button><p class="ed-hint">Everything on the badge is typed on the page: the title, your name, the two small lines and the ID number. Drag the badge to hang it somewhere else.</p>';
      if (s.type === 'about') return '<button type="button" class="ed-btn" data-a="cam">Photos</button><p class="ed-hint">The first photo hangs from the clip. The second one is the small snapshot taped to the profile sheet.</p>' +
        '<label class="ed-tog"><input type="checkbox" data-sf="sheet"' + (s.sheet === false ? '' : ' checked') + '> Show the creator profile sheet</label>' +
        '<button type="button" class="ed-btn" data-a="t:beads">Letter beads…</button>';
      if (s.type === 'niches') return '<button type="button" class="ed-btn" data-a="t:photo">Photo in the middle…</button><p class="ed-hint">Each label is one niche. Tap a label to rename, reorder or remove it.</p>';
      if (s.type === 'profile') return '<button type="button" class="ed-btn" data-a="t:photo">Snapshot on the sheet…</button>';
      if (s.type === 'rates') return '<label class="ed-tog"><input type="checkbox" data-t="line"' + (s.line && s.line.on ? ' checked' : '') + '> Extra line under the note (gifted / custom)</label>' +
        '<p class="ed-hint">The coupon marked as featured (the star in its tools) is the pink one with the gold seal. Up to 6 coupons step down the page.</p>';
      if (s.type === 'videos') return '<p class="ed-lab">Campaigns</p><p class="ed-hint">Each number is one campaign (a video category) with its own short brief: tap a number, then type the name, brand, concept and what you made. ' +
        'Tap a number for its tools (reorder, delete). Up to ' + MAX_TABS + ' campaigns. Tap a video, then Video, to choose its campaigns.</p>' +
        '<p class="ed-hint">A visitor sees the first three videos of a campaign as phones; a click opens the player with all of them. On a phone screen all of them are in a swipe row.</p>';
      return '';
    },
    secAct: function (a, s) {
      if (a === 'beads') { beadsPop(s); return; }
      K.ed.closePop();
      if (a === 'photo') K.ed.openPhoto('one:s/' + s.id + '/photo');
    },
    edCss: '.ed-on.tpl-name-badge .bar{top:auto}' +
      '.ed-on .nb-notes+.ed-add,.ed-on .nb-cards+.ed-add,.ed-on .nb-tickets+.ed-add,.ed-on .nb-board+.ed-add,.ed-on .nb-phones+.ed-add{display:flex;width:max-content;margin:22px auto 0;position:relative;z-index:6}' +
      '.ed-on .nb-phones+.ed-add{grid-column:2;margin-top:56px}' +
      '.ed-on .nb-nums>.ed-add{margin:0 0 0 4px}.ed-on .nb-passes>.ed-add{align-self:center;margin:0 0 0 14px}.ed-on .nb-addons>.ed-add{margin:0}' +
      '.ed-on .nb-rows+.ed-add{display:flex;width:max-content;margin:12px 0 0}' +
      '.ed-on .nb-num{cursor:pointer}.ed-on .nb-hang{cursor:grab}' +
      '.ed-on.tpl-name-badge .hero>.ed-secbar{bottom:auto;top:8px}'
  });
})();
