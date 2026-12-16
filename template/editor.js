/* Editor for the creator portfolio template. Never part of the downloaded site.
   Parts, in order: 1 data (palettes, fonts, styles, sample content)  2 theme -> CSS variables  3 page HTML from the state
   4 storage, photos, videos, zip + download  5 editor chrome (panels, tap-to-edit, sections, stickers, undo). */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const uid = (p = 'x') => p + Math.random().toString(36).slice(2, 8);
const clone = o => JSON.parse(JSON.stringify(o));
const site = $('#site');

/* =====================================================================================================
   1. DATA
   ===================================================================================================== */
/* palettes: [group, name, background, paper, text, accent, soft tint, band] */
const PALETTES = [
  ['Pinks + reds', 'Cherry milk', '#f5f0e6', '#fffdf3', '#47131c', '#741e31', '#f6bad6', '#fbdce7'],
  ['Pinks + reds', 'Strawberry soda', '#fff0f3', '#fffafb', '#5a1230', '#e0457b', '#ffb3cc', '#ffd9e5'],
  ['Pinks + reds', 'Bubblegum paper', '#efe8dc', '#fbf7ef', '#1c1a19', '#e9559f', '#f9a8d0', '#f6cfe2'],
  ['Pinks + reds', 'Bordeaux', '#f6efe6', '#fffaf3', '#4a1626', '#7c2a40', '#f3c6d3', '#bcd2e4'],
  ['Pinks + reds', 'Maroon butter', '#fbf3d6', '#fffbe9', '#4a1d1a', '#8a3226', '#f3d88a', '#f1c4c9'],
  ['Pinks + reds', 'Cocoa rose', '#f6ece8', '#fffaf7', '#4a2a2a', '#a8565c', '#eebfc0', '#f4dcd9'],
  ['Pinks + reds', 'Air mail red', '#f7f1e6', '#fffdf6', '#4a1a1f', '#d23a3f', '#f7b6c4', '#fbdfe3'],
  ['Blues', 'Powder blue', '#f3f8fd', '#ffffff', '#1f3a5f', '#3d6fa5', '#bcdcf7', '#dcecfa'],
  ['Blues', 'Navy editorial', '#ffffff', '#f6f4ef', '#1b2a4a', '#a3182b', '#dfe5f1', '#eef1f6'],
  ['Blues', 'Blueberry', '#f1f0fa', '#fdfdff', '#232458', '#4a4fc4', '#c3c6f7', '#dfe0fb'],
  ['Blues', 'Blue butter', '#fffbe8', '#fffef6', '#23395b', '#3b6fb5', '#bcd9f5', '#ffe89a'],
  ['Blues', 'Air mail blue', '#f6f2e8', '#fffdf6', '#22325a', '#d24040', '#9fc0e8', '#dbe7f5'],
  ['Greens', 'Matcha cream', '#f4f1e1', '#fffdf4', '#2c3a22', '#5b7a3a', '#cfe0a8', '#e4ecc9'],
  ['Greens', 'Sage coquette', '#f3f2ea', '#fffefa', '#3a4234', '#6f8460', '#f2c9d0', '#dfe6d6'],
  ['Greens', 'Mint soda', '#effaf5', '#fcfffd', '#123c33', '#1f8f72', '#a9e6d2', '#d3f2e7'],
  ['Greens', 'Olive oil', '#f5f2e3', '#fffef5', '#34351c', '#7a7a2a', '#dedc9a', '#ebe9c4'],
  ['Greens', 'Air mail green', '#f6f3e7', '#fffdf6', '#23402f', '#c8443c', '#a9cdb0', '#dcebdc'],
  ['Neutrals + cocoa', 'Mocha', '#f3ebe1', '#fffaf2', '#3b2a20', '#8a5a3c', '#e3c9ae', '#ecdccb'],
  ['Neutrals + cocoa', 'Black + cream', '#f4f0e6', '#fffdf6', '#141414', '#141414', '#e3dccb', '#eae4d6'],
  ['Neutrals + cocoa', 'Stone', '#f2f1ee', '#ffffff', '#2b2b2e', '#6d6f78', '#d9d9de', '#e7e6e2'],
  ['Neutrals + cocoa', 'Oat milk', '#f7f1e7', '#fffcf6', '#4a3b2a', '#b0703c', '#f3d9b0', '#f1e4cf'],
  ['Darks', 'Dark cocoa', '#2f2220', '#f7ecdd', '#f3dcd3', '#ec9fb0', '#f0bfc8', '#e7b0ba'],
  ['Darks', 'Midnight cherry', '#2a0d14', '#fff3ea', '#fbe3e8', '#f39ab8', '#f6bad6', '#4a1826'],
  ['Darks', 'Ink navy', '#131c33', '#f4f1e8', '#e8ecf7', '#9bbcff', '#b9cdf5', '#1e2b4d'],
  ['Darks', 'Black coffee', '#1b1917', '#f2ece2', '#efe7da', '#e3c9a4', '#d9c2a0', '#2a2623'],
  ['Brights', 'Tomato', '#fff5d9', '#fffdf5', '#3b2a1a', '#e2432a', '#ffc2b3', '#ffe3d6'],
  ['Brights', 'Butter toast', '#fff8dc', '#fffdf2', '#4a3410', '#c98a12', '#ffe07a', '#fff0b3'],
  ['Brights', 'Peach fizz', '#fff3ea', '#fffcf7', '#5a2a18', '#e0683a', '#ffc9a8', '#ffe1cf'],
  ['Brights', 'Lilac', '#f6f1fb', '#fffdff', '#33214f', '#7a56c2', '#d9c7f5', '#ebe0fa'],
  ['Brights', 'Sunset coral', '#fff1ee', '#fffaf8', '#4f1d2a', '#f0566b', '#ffc4b8', '#ffe0d9']
].map(p => ({ group: p[0], name: p[1], c: { bg: p[2], paper: p[3], ink: p[4], accent: p[5], soft: p[6], band: p[7] } }));
const ROLES = [['bg', 'Background'], ['paper', 'Paper + cards'], ['ink', 'Text'], ['accent', 'Accent'], ['soft', 'Soft tint'], ['band', 'Band']];

/* fonts (all Google Fonts). head: [name, weight, letter-spacing, size factor, fallback, group] */
const F_HEAD = [
  ['Poppins', 700, '-.045em', 1, 'sans-serif', 'Grotesque'], ['Montserrat', 800, '-.04em', .98, 'sans-serif', 'Grotesque'],
  ['Outfit', 700, '-.035em', 1.04, 'sans-serif', 'Grotesque'], ['Bricolage Grotesque', 700, '-.04em', 1.02, 'sans-serif', 'Grotesque'],
  ['Space Grotesk', 700, '-.045em', 1, 'sans-serif', 'Grotesque'], ['Syne', 700, '-.04em', 1, 'sans-serif', 'Grotesque'],
  ['Unbounded', 600, '-.05em', .86, 'sans-serif', 'Grotesque'], ['Inter Tight', 800, '-.055em', 1, 'sans-serif', 'Grotesque'],
  ['Fredoka', 600, '-.02em', 1.04, 'sans-serif', 'Rounded + puffy'], ['Baloo 2', 700, '-.025em', 1.08, 'sans-serif', 'Rounded + puffy'],
  ['DynaPuff', 600, '-.02em', .98, 'sans-serif', 'Rounded + puffy'], ['Bagel Fat One', 400, '-.01em', 1.02, 'sans-serif', 'Rounded + puffy'], ['Knewave', 400, '0em', 1, 'cursive', 'Rounded + puffy'],
  ['Bebas Neue', 400, '.01em', 1.3, 'sans-serif', 'Condensed caps'], ['Anton', 400, '0em', 1.14, 'sans-serif', 'Condensed caps'],
  ['Oswald', 600, '-.01em', 1.14, 'sans-serif', 'Condensed caps'], ['Antonio', 700, '-.01em', 1.16, 'sans-serif', 'Condensed caps'],
  ['Playfair Display', 700, '-.03em', 1.02, 'serif', 'Serif'], ['DM Serif Display', 400, '-.02em', 1.06, 'serif', 'Serif'],
  ['Instrument Serif', 400, '-.02em', 1.16, 'serif', 'Serif'], ['Fraunces', 700, '-.035em', 1.02, 'serif', 'Serif'],
  ['Cormorant Garamond', 600, '-.02em', 1.16, 'serif', 'Serif'], ['Bodoni Moda', 600, '-.02em', 1.04, 'serif', 'Serif'],
  ['Oranienbaum', 400, '0em', 1.1, 'serif', 'Serif'], ['Gloock', 400, '-.01em', 1.02, 'serif', 'Serif']
].map(f => ({ n: f[0], fam: f[0], w: f[1], tr: f[2], sz: f[3], fb: f[4], group: f[5] }));
/* body: [name, weights it really has out of 400/500/700, fallback, group] */
const F_BODY = [
  ['DM Sans', [400, 500, 700], 'sans-serif', 'Sans'], ['Figtree', [400, 500, 700], 'sans-serif', 'Sans'], ['Inter', [400, 500, 700], 'sans-serif', 'Sans'],
  ['Manrope', [400, 500, 700], 'sans-serif', 'Sans'], ['Work Sans', [400, 500, 700], 'sans-serif', 'Sans'], ['Nunito', [400, 500, 700], 'sans-serif', 'Sans'],
  ['Quicksand', [400, 500, 700], 'sans-serif', 'Sans'], ['Karla', [400, 500, 700], 'sans-serif', 'Sans'], ['Inter Tight', [400, 500, 700], 'sans-serif', 'Sans'],
  ['Lora', [400, 500, 700], 'serif', 'Serif'],
  ['Courier Prime', [400, 700], 'monospace', 'Typewriter'], ['Special Elite', [400], 'monospace', 'Typewriter'], ['DM Mono', [400, 500], 'monospace', 'Typewriter']
].map(f => ({ n: f[0], fam: f[0], ws: f[1], fb: f[2], group: f[3] }));
/* script / accent: [name, family, weight, italic, outline width, size factor, group] */
const F_SCRIPT = [
  ['Pacifico', 'Pacifico', 400, 0, '.13em', 1, 'Bold script'], ['Lobster', 'Lobster', 400, 0, '.11em', 1.04, 'Bold script'],
  ['Yellowtail', 'Yellowtail', 400, 0, '.09em', 1.16, 'Bold script'], ['Kaushan Script', 'Kaushan Script', 400, 0, '.1em', 1.04, 'Bold script'],
  ['Dancing Script', 'Dancing Script', 700, 0, '.08em', 1.14, 'Bold script'], ['Satisfy', 'Satisfy', 400, 0, '.08em', 1.1, 'Bold script'], ['Knewave', 'Knewave', 400, 0, '.08em', 1, 'Bold script'],
  ['Sacramento', 'Sacramento', 400, 0, '.05em', 1.3, 'Signature'], ['Great Vibes', 'Great Vibes', 400, 0, '.05em', 1.26, 'Signature'],
  ['Ms Madi', 'Ms Madi', 400, 0, '.04em', 1.4, 'Signature'], ['Mrs Saint Delafield', 'Mrs Saint Delafield', 400, 0, '.04em', 1.5, 'Signature'], ['Meow Script', 'Meow Script', 400, 0, '.05em', 1.2, 'Signature'], ['Pinyon Script', 'Pinyon Script', 400, 0, '.04em', 1.2, 'Signature'],
  ['Caveat', 'Caveat', 700, 0, '.07em', 1.24, 'Handwriting'], ['Gaegu', 'Gaegu', 700, 0, '.08em', 1.14, 'Handwriting'],
  ['Reenie Beanie', 'Reenie Beanie', 400, 0, '.05em', 1.4, 'Handwriting'], ['Nothing You Could Do', 'Nothing You Could Do', 400, 0, '.05em', 1.08, 'Handwriting'],
  ['Instrument Serif Italic', 'Instrument Serif', 400, 1, '.05em', 1.1, 'Italic serif'], ['Playfair Display Italic', 'Playfair Display', 700, 1, '.05em', 1, 'Italic serif']
].map(f => ({ n: f[0], fam: f[1], w: f[2], ital: f[3], stroke: f[4], sz: f[5], fb: 'cursive', group: f[6] }));
const PAIRINGS = [
  ['Cherry milk', 'Poppins', 'DM Sans', 'Pacifico'], ['Chunky + sweet', 'Montserrat', 'Figtree', 'Sacramento'], ['Puffy zine', 'DynaPuff', 'Inter', 'Reenie Beanie'],
  ['Bubble', 'Bagel Fat One', 'Nunito', 'Caveat'], ['Round + friendly', 'Fredoka', 'Quicksand', 'Gaegu'], ['Butter', 'Baloo 2', 'Nunito', 'Pacifico'],
  ['Poster caps', 'Bebas Neue', 'Work Sans', 'Mrs Saint Delafield'], ['Headline', 'Anton', 'Inter', 'Ms Madi'], ['Tall + tidy', 'Oswald', 'Karla', 'Yellowtail'],
  ['Editorial serif', 'Instrument Serif', 'Inter', 'Instrument Serif Italic'], ['Didone glam', 'Bodoni Moda', 'DM Sans', 'Great Vibes'], ['Soft serif', 'Fraunces', 'Karla', 'Caveat'],
  ['Classic', 'Playfair Display', 'Lora', 'Playfair Display Italic'], ['Typewriter coquette', 'Cormorant Garamond', 'Special Elite', 'Sacramento'],
  ['Receipt', 'DM Serif Display', 'Courier Prime', 'Kaushan Script'], ['Mono modern', 'Space Grotesk', 'DM Mono', 'Nothing You Could Do'], ['Grotesk pop', 'Bricolage Grotesque', 'DM Sans', 'Lobster']
].map(p => ({ name: p[0], head: p[1], body: p[2], script: p[3] }));
const fHead = n => F_HEAD.find(f => f.n === n) || F_HEAD[0];
const fBody = n => F_BODY.find(f => f.n === n) || F_BODY[0];
const fScript = n => F_SCRIPT.find(f => f.n === n) || F_SCRIPT[0];

const OPTS = {
  hcase: [['lower', 'lowercase'], ['none', 'As typed'], ['upper', 'UPPERCASE']],
  hl: [['outline', 'Outlined script'], ['script', 'Script, no outline'], ['marker', 'Highlighter'], ['plain', 'Accent color'], ['duo', 'Big word + small caps']],
  pattern: [['mix', 'Mix'], ['gingham', 'Gingham'], ['stripes', 'Stripes'], ['dots', 'Dots'], ['hearts', 'Hearts'], ['checks', 'Checks'], ['plain', 'Plain']],
  edge: [['lace', 'Lace'], ['scallop', 'Scallop'], ['wave', 'Wave'], ['air', 'Airmail stripe'], ['straight', 'Straight']],
  phone: [['cream', 'Cream'], ['white', 'White'], ['black', 'Black'], ['accent', 'Accent']],
  tape: [['soft', 'Soft tint'], ['accent', 'Accent'], ['band', 'Band'], ['paper', 'Paper'], ['ink', 'Text color']],
  bgPat: [['none', 'None'], ['stripe', 'Pinstripe'], ['polka', 'Polka dots']],
  bgOn: [['band', 'On bands'], ['page', 'On the page'], ['both', 'Both']],
  bandEdge: [['none', 'Plain'], ['air', 'Airmail stripes']],
  hero: [['collage', 'Collage card'], ['badge', 'ID badge on a clip'], ['big', 'Big word behind photo'], ['post', 'Postcard']],
  big: [['ink', 'Text color'], ['accent', 'Accent'], ['soft', 'Soft tint']],
  frame: [['polaroid', 'Taped polaroid'], ['arch', 'Arch'], ['oval', 'Oval'], ['rounded', 'Rounded'], ['stamp', 'Stamp'], ['torn', 'Torn paper'], ['phone', 'Phone']]
};
const BASE_THEME = { style: 'Cherry milk', pal: 'Cherry milk', head: 'Poppins', body: 'DM Sans', script: 'Pacifico', hcase: 'lower', hl: 'outline', pattern: 'mix', edge: 'lace', phone: 'cream', tape: 'soft', bgPat: 'none', bgOn: 'band', bandEdge: 'none', hero: 'collage', big: 'ink', frame: 'polaroid', spark: true, tilt: true, bw: false };
const STYLES = [{ name: 'Cherry milk', note: 'the original' }];
/* templates: each one is its own design, not a recolour. The first is the original look and needs no extra files; every other one lives in
   styles/<id>.css + styles/<id>.js (both are inlined into the download) and styles/<id>.editor.js (editor only: how its sections are built).
   pal = where its colours start: background, paper, text, accent, soft tint, band. Any palette can be put on top afterwards. */
const TEMPLATES = [
  { id: 'cherry', name: 'Cherry milk', note: 'the original' },
  { id: 'powder-blue', name: 'Powder blue', note: 'folders that open', pal: ['#ffffff', '#ffffff', '#1d3a5c', '#2a5886', '#e8f2fb', '#bcdaf4'], head: 'Montserrat', body: 'Figtree', script: 'Sacramento', hcase: 'none', phone: 'white' },
  { id: 'bubblegum-zine', name: 'Bubblegum zine', note: 'film strip', pal: ['#e7e0d2', '#f4efe6', '#1c1a19', '#f48fc0', '#f9bcd9', '#f4efe6'], head: 'Inter Tight', body: 'Inter Tight', script: 'Reenie Beanie', hcase: 'none', phone: 'black' },
  { id: 'dark-coquette', name: 'Dark coquette', note: 'campaign brief', pal: ['#f6efe2', '#fffaf2', '#3a2a27', '#c4848a', '#efc4c5', '#e2aeb0'], head: 'Oranienbaum', body: 'Courier Prime', script: 'Meow Script', hcase: 'upper', phone: 'white' },
  { id: 'name-badge', name: 'Name badge', note: 'numbered campaigns', pal: ['#fbf6e6', '#f1e4a6', '#3a1516', '#4b1d1e', '#eba9b6', '#f1e4a6'], head: 'Gloock', body: 'Lora', script: 'Yellowtail', hcase: 'upper', phone: 'white' },
  { id: 'bordeaux', name: 'Bordeaux', note: 'stamps + toggles', pal: ['#f8f1e5', '#fffaf2', '#3d0f1d', '#5b1a2e', '#f3ccd5', '#b9cfe1'], head: 'Instrument Serif', body: 'DM Sans', script: 'Pinyon Script', hcase: 'none', phone: 'accent' },
  { id: 'navy-editorial', name: 'Navy editorial', note: 'index list', pal: ['#ffffff', '#ffffff', '#1b2a52', '#9b1b2a', '#edf1f6', '#edf1f6'], head: 'Antonio', body: 'Work Sans', script: 'Mrs Saint Delafield', hcase: 'upper', phone: 'black' },
  { id: 'air-mail', name: 'Air mail', note: 'postcard stack', pal: ['#f4ecd8', '#fffdf6', '#1d2742', '#d0362d', '#f3c9cd', '#2b5aa2'], head: 'Fraunces', body: 'DM Mono', script: 'Caveat', hcase: 'none', phone: 'white' }
];
const palOf = a => ({ bg: a[0], paper: a[1], ink: a[2], accent: a[3], soft: a[4], band: a[5] });
TEMPLATES.filter(t => t.pal).reverse().forEach(t => PALETTES.unshift({ group: 'Template colors', name: t.name + ' (template)', c: palOf(t.pal) }));
const TPL = { cherry: { sections: ['hero', 'brands', 'videos', 'love', 'rates', 'about', 'contact'] } }; /* id -> what its .editor.js registered */
const tplMeta = id => TEMPLATES.find(t => t.id === id) || TEMPLATES[0];
function tplOn() { return (state.tpl && state.tpl !== 'cherry' && TPL[state.tpl]) || null; }
function tOpt(k) { const T = tplOn(); if (!T) return undefined; const o = (state.topt || {})[state.tpl] || {}, d = (T.options || []).find(q => q.k === k); return k in o ? o[k] : d ? d.def : undefined; }
const BUST = /[?&]r=(\w+)/.test(location.search) ? '?r=' + RegExp.$1 : '';
const palByName = n => PALETTES.find(p => p.name === n) || PALETTES[0];
function styleTheme(st) {
  const t = Object.assign({}, BASE_THEME, st, { style: st.name });
  t.pal = st.pal || 'Cherry milk'; t.c = clone(palByName(t.pal).c);
  delete t.name; delete t.ref; delete t.note; delete t.heroBg; delete t.contact; delete t.profile;
  return t;
}

/* sample content: neutral, clearly a sample, US English */
const vid = (title, label, cat) => ({ id: uid('v'), title, label, cat: cat || '', cover: '', loop: '', full: '', link: '' });
const H = (t, hl) => ({ t, hl: hl || '' });
const SECTION_TYPES = [
  ['videos', 'Video wall'], ['brands', 'Brands + phone'], ['love', 'Brand love notes'], ['rates', 'Rates'], ['about', 'About with photos'],
  ['niches', 'Content niches'], ['profile', 'Creator profile card'], ['campaign', 'Featured campaign'], ['points', 'Sticky-note points'],
  ['text', 'Text block'], ['photos', 'Photo strip'], ['services', 'Services list'], ['numbers', 'Numbers row'], ['contact', 'Contact footer']
];
/* sample videos as plain data: tab names + [title, label, [tab numbers]] */
const DEF_VIDS = { tabs: ['Brand work', 'Skincare', 'Lifestyle'], items: [['Morning skincare routine', 'Brand name', [0]], ['Get ready with me: everyday makeup', 'Brand two', [0]], ['Honest review after two weeks', 'Skincare', [1]],
  ['Unboxing and first try', 'Brand three', [0]], ['Night routine, start to finish', 'Skincare', [1]], ['A day in my life', 'Lifestyle', [2]]] };
function vidsExpand(c) {
  const tabs = c.tabs.map(l => ({ id: uid('t'), label: l }));
  return { tabs, items: c.items.map(q => { const v = vid(q[0], q[1], ''); setCats(v, (q[2] || []).map(n => tabs[n].id)); return v; }) };
}
function vidsCompact(s) { const ids = (s.tabs || []).map(t => t.id); return { tabs: (s.tabs || []).map(t => t.label), items: (s.items || []).map(v => [v.title, v.label, catsOf(v).map(c => ids.indexOf(c)).filter(n => n >= 0)]) }; }
/* a video can sit under several tabs / folders: cats = all of them, cat = the first (kept for older drafts) */
function catsOf(v) { return v.cats && v.cats.length ? v.cats : v.cat ? [v.cat] : []; }
function setCats(v, a) { a = [...new Set(a.filter(Boolean))]; v.cat = a[0] || ''; if (a.length > 1) v.cats = a; else delete v.cats; }
const typeName = t => t === 'hero' ? 'Hero' : (SECTION_TYPES.find(x => x[0] === t) || [0, t])[1];
function mkSection(type) {
  const s = { id: uid('s'), type, bg: 'page', nav: '', hidden: false };
  if (type === 'hero') Object.assign(s, { tag: 'UGC creator', head: H("Hi brand,\nlet's make your next\nfavorite video.", 'favorite'), lede: "Hi, I'm your name. I make GRWMs, routines and honest product videos for TikTok and Instagram.", b1: 'Email me', b2: 'Watch my videos', to: 'your brand' });
  if (type === 'brands') Object.assign(s, { bg: 'band', nav: '', head: H("Brands I've worked with", 'Brands'), frame: 'phone',
    items: ['Brand name', 'Brand two', 'Brand three', 'Brand four', 'Brand five'].map(n => ({ id: uid('b'), name: n, logo: '', video: vid('Made for ' + n, n) })) });
  if (type === 'videos') Object.assign(s, { nav: 'Videos', head: H('My latest videos', 'videos'), all: 'All' }, vidsExpand(DEF_VIDS));
  if (type === 'love') Object.assign(s, { bg: 'band', nav: 'Brand love', head: H('Brand love', 'love'), items: [
    ['Sample quote: your video was exactly what we hoped for, and it arrived early.', 'exactly what we hoped for', 'Brand name'],
    ['Sample quote: the hook felt natural and our whole team loved it.', 'our whole team loved it', 'Brand two'],
    ['Sample quote: thank you for the extra angles. We would love to work with you again.', 'work with you again', 'Brand three'],
    ['Sample quote: this is going straight into our ads.', 'straight into our ads', 'Brand four']
  ].map(n => ({ id: uid('n'), quote: { t: n[0], mark: n[1] }, brand: n[2], logo: '', by: 'by email', vid: '' })) });
  if (type === 'rates') Object.assign(s, { nav: 'Rates', head: H('Work with me', 'me'), note: 'Starting prices. Happy to build a custom package for your launch.', go: 'Email about this →',
    items: [
      { id: uid('r'), title: 'One UGC video', price: '$100', per: 'per video', feats: ['15 to 60 seconds', 'Concept and script', 'Raw footage included', '1 round of edits'], feat: false, seal: '', pill: '' },
      { id: uid('r'), title: '3-video bundle', price: '$270', per: 'bundle', feats: ['3 videos with different hooks', 'Raw footage included', '2 rounds of edits'], feat: true, seal: 'best value\nsave $30', pill: '' },
      { id: uid('r'), title: 'Posted on my page', price: '$150', per: 'per post', feats: ['Posted to @yourhandle', 'Product linked', 'Raw footage included'], feat: false, seal: '', pill: 'on my page' }
    ],
    line: { on: true, title: 'Gifted or custom', text: 'Product-for-content collabs · Long-term deals · Tell me what you need', price: "Let's talk" },
    addons: ['Paid ad usage, 30 days: +$40', 'Extra hook: +$20', '48-hour rush: +$35'] });
  if (type === 'about') Object.assign(s, { nav: 'About', head: H("Hi, I'm your name", 'your name'), frame: 'strip4', frameF: { cap: 'your name' }, photos: [],
    text: "I make beauty and lifestyle videos that feel like a friend's recommendation, not an ad.\nBased in your city. I film in natural light and I try a product for a week before I talk about it." });
  if (type === 'niches') Object.assign(s, { head: H('Content niches', 'niches'), icon: 'folder', photo: '', items: ['Beauty', 'Skincare', 'Lifestyle', 'Travel', 'Wellness', 'Food'] });
  if (type === 'profile') Object.assign(s, { bg: 'band', head: H('Creator profile', 'profile'), text: 'A quick look at who I am and who watches.', title: 'creator profile', photo: '', frame: 'polaroid',
    rows: [['Location', 'Your city'], ['Languages', 'English'], ['Niches', 'Beauty · Lifestyle · Wellness'], ['Content style', 'Natural · Conversational'], ['Platforms', 'TikTok · Instagram'], ['Turnaround', '5 to 7 days']].map(r => ({ k: r[0], v: r[1] })) });
  if (type === 'campaign') Object.assign(s, { head: H('Featured work', 'work'), frame: 'phone', tab: 'Brand name', title: 'Sample product launch',
    rows: [['Goal', 'Sample: introduce a new product through everyday routine videos.'], ['Concept', 'Sample: one product, two ways to use it.'], ['My role', 'Concept · Hook · Script · Filming · Editing'], ['Deliverables', '3 UGC videos · 4 product photos']].map(r => ({ k: r[0], v: r[1] })),
    items: [vid('Sample campaign video one', 'Brand name'), vid('Sample campaign video two', 'Brand name')] });
  if (type === 'points') Object.assign(s, { head: H('Why work with me', 'me'), sub: 'Personality + storytelling + clean visuals',
    items: [['Reliable', 'On time, every time, with clear updates.'], ['Natural', 'Videos that feel like a real recommendation.'], ['Flexible', 'Beauty, lifestyle and travel in one creator.'], ['Thoughtful', 'I read the brief twice and the ingredient list once.']].map(p => ({ t: p[0], d: p[1] })) });
  if (type === 'text') Object.assign(s, { head: H('A little more', 'more'), text: 'Use this space for anything else a brand should know: how you work, what you love to film, or what makes your videos different.' });
  if (type === 'photos') Object.assign(s, { bg: 'band', head: H('Behind the scenes', 'scenes'), frame: 'polaroid', items: ['shoot day', 'my setup', 'product flat lay', 'golden hour'].map(c => ({ id: uid('p'), photo: '', cap: c })) });
  if (type === 'services') Object.assign(s, { head: H('What I can make', 'make'), items: [['UGC videos', 'Filmed and edited for your ads and product pages.'], ['Product photos', 'Clean, natural-light photos for socials and stores.'], ['Posted reviews', 'An honest review on my own page with your link.']].map(p => ({ t: p[0], d: p[1] })) });
  if (type === 'numbers') Object.assign(s, { head: H('Quick numbers', 'numbers'), items: [['12K', 'TikTok followers'], ['4.8%', 'average engagement'], ['30+', 'videos for brands']].map(p => ({ n: p[0], l: p[1] })) });
  if (type === 'contact') Object.assign(s, { bg: 'deep', look: 'plain', head: H("Let's make something good.", 'good'), b1: 'Email me', foot: '© 2026 your name' });
  return s;
}
function blankState() {
  return {
    v: 2, bgv: 1, fv: 1, name: 'your name', handle: '@yourhandle', email: 'you@email.com',
    socials: { tiktok: 'https://www.tiktok.com/@yourhandle', instagram: 'https://www.instagram.com/yourhandle/', youtube: 'https://www.youtube.com/@yourhandle' },
    photo: null, px: {}, page: {}, tpl: 'cherry', topt: {}, theme: styleTheme(STYLES[0]),
    sections: ['hero', 'brands', 'videos', 'love', 'rates', 'about', 'contact'].map(mkSection), stickers: []
  };
}
let state = blankState();
let FRAMES = [], RASTER = []; /* picture frames + raster stickers made by hand, listed in assets/<x>/manifest.json (may be missing) */
const frameById = id => FRAMES.find(f => 'img:' + f.id === id);
const rasterById = id => RASTER.find(f => f.id === id);

/* =====================================================================================================
   2. THEME -> CSS VARIABLES  (every drawn piece is rebuilt from the six palette colours)
   ===================================================================================================== */
const rgb = h => { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); const n = parseInt(h, 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const hex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v * t + y[i] * (1 - t))); }; /* t = share of a */
const lum = h => { const [r, g, b] = rgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * r + .7152 * g + .0722 * b; };
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const svgUrl = s => 'url("data:image/svg+xml,' + s.replace(/%/g, '%25').replace(/"/g, "'").replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E').replace(/\s+/g, ' ') + '")';
const SVGNS = "xmlns='http://www.w3.org/2000/svg'";
const HEART = 'M20 33C9 25 3 19 3 11.5 3 6.5 7 3 11.5 3c3.4 0 6.5 1.9 8.500 5 2-3.1 5.1-5 8.500-5C33 3 37 6.500 37 11.500 37 19 31 25 20 33z';
const TAPE_D = 'M8 10 L11.5 13.4 L7.2 16.9 L11 20.2 L8.3 23.8 L12 27.3 L7.6 31 L11.2 34.4 L7 38 L11.4 41.6 L8.2 45 L12 48.6 L7.8 52.2 L10 56 L212 56 L208.4 52.5 L212.6 49 L209 45.4 L212.2 42 L208 38.3 L212.8 34.8 L208.6 31 L212 27.6 L208.2 24 L212.6 20.4 L209 17 L212.4 13.5 L210 10 Z';
function tapeSvg(fill, dark) {
  const d = rgb(dark).map(v => (v / 255).toFixed(2));
  return `<svg ${SVGNS} viewBox='0 0 220 66' preserveAspectRatio='none'><defs><filter id='t' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='.42 .018' numOctaves='3' seed='11' result='n'/><feColorMatrix in='n' type='matrix' values='0 0 0 0 ${d[0]}  0 0 0 0 ${d[1]}  0 0 0 0 ${d[2]}  1.5 0 0 0 -.52' result='w'/><feTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2' seed='7' result='g'/><feColorMatrix in='g' type='matrix' values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 -.14' result='gl'/><feMerge result='m'><feMergeNode in='SourceGraphic'/><feMergeNode in='w'/><feMergeNode in='gl'/></feMerge><feComposite in='m' in2='SourceAlpha' operator='in'/></filter><filter id='s' x='-10%' y='-40%' width='120%' height='180%'><feGaussianBlur stdDeviation='1.7'/></filter><linearGradient id='h' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#fff' stop-opacity='.34'/><stop offset='.22' stop-color='#fff' stop-opacity='0'/><stop offset='.8' stop-color='${dark}' stop-opacity='0'/><stop offset='1' stop-color='${dark}' stop-opacity='.13'/></linearGradient></defs><path d='${TAPE_D}' fill='${dark}' fill-opacity='.3' transform='translate(0 2.6)' filter='url(#s)'/><path d='${TAPE_D}' fill='${fill}' fill-opacity='.84' filter='url(#t)'/><path d='${TAPE_D}' fill='url(#h)'/></svg>`;
}
function laceSvg(th, sh, eye) {
  const ring = (xs, y, r) => xs.map(x => `<circle cx='${x}' cy='${y}' r='${r}'/>`).join('');
  const pet = [0, 60, 120, 180, 240, 300].map(a => `<ellipse cx='48' cy='33.6' rx='4.3' ry='7.8' transform='rotate(${a} 48 42.5)'/>`).join('');
  return `<svg ${SVGNS} viewBox='0 0 96 74'><defs><pattern id='n' width='3.2' height='3.2' patternUnits='userSpaceOnUse' patternTransform='rotate(45)'><path d='M0 0H3.2M0 0V3.2' stroke='${th}' stroke-width='.55' fill='none'/></pattern><filter id='s' x='-5%' y='-5%' width='110%' height='125%'><feDropShadow dx='0' dy='1.6' stdDeviation='1.1' flood-color='${sh}' flood-opacity='.55'/></filter></defs><g filter='url(#s)' fill='none' stroke='${th}' stroke-linecap='round' stroke-linejoin='round'><rect x='-2' y='1' width='100' height='13.5' fill='url(#n)' stroke='none' opacity='.9'/><path d='M-2 1.3H98' stroke-width='2.3'/><path d='M-2 14.6H98' stroke-width='1.5'/><g stroke-width='1.1'>${ring([4, 12, 20, 28, 36, 44, 52, 60, 68, 76, 84, 92], 19, 2.5)}</g><path d='M-2 23.4H98' stroke-width='1.4'/><path d='M0 23.4C4 46 24 67 48 67S92 46 96 23.4Z' fill='url(#n)' stroke='none' opacity='.62'/><path d='M0 23.4C4 46 24 67 48 67S92 46 96 23.4' stroke-width='2.1'/><g stroke-width='1'><circle cx='7' cy='42' r='2.3'/><circle cx='15' cy='53.5' r='2.3'/><circle cx='26' cy='62.5' r='2.3'/><circle cx='37' cy='68' r='2.3'/><circle cx='48' cy='70' r='2.3'/><circle cx='59' cy='68' r='2.3'/><circle cx='70' cy='62.5' r='2.3'/><circle cx='81' cy='53.5' r='2.3'/><circle cx='89' cy='42' r='2.3'/></g><path d='M5 27.5c7 2 11 6 13 12M91 27.5c-7 2-11 6-13 12' stroke-width='1.1'/><g fill='${th}' stroke='none' opacity='.96'>${pet}<ellipse cx='24' cy='36.5' rx='9.2' ry='3.7' transform='rotate(28 24 36.5)'/><ellipse cx='72' cy='36.5' rx='9.2' ry='3.7' transform='rotate(-28 72 36.5)'/><circle cx='13.5' cy='29.5' r='2.3'/><circle cx='82.5' cy='29.5' r='2.3'/><circle cx='33' cy='56.5' r='2.2'/><circle cx='63' cy='56.5' r='2.2'/><circle cx='48' cy='60' r='1.8'/></g><circle cx='48' cy='42.5' r='3.4' fill='${eye}' stroke='${th}' stroke-width='1.2'/><path d='M16.5 32.5L31.5 40.5M79.5 32.5L64.5 40.5' stroke='${eye}' stroke-width='.8'/></g></svg>`;
}
/* rate-card tops: a 26 x 78 tile, repeated sideways */
const tile = inner => `<svg ${SVGNS} width='26' height='78' viewBox='0 0 26 78'>${inner}</svg>`;
const PAT = {
  gingham: (a, b) => tile(`<rect width='26' height='78' fill='${a}'/><rect width='13' height='78' fill='${b}' opacity='.6'/><g fill='${b}' opacity='.6'><rect width='26' height='13'/><rect y='26' width='26' height='13'/><rect y='52' width='26' height='13'/></g>`),
  stripes: (a, b) => tile(`<rect width='13' height='78' fill='${b}'/><rect x='13' width='13' height='78' fill='${a}'/>`),
  dots: (a, b) => tile(`<rect width='26' height='78' fill='${a}'/><g fill='${b}'><circle cx='6.5' cy='13' r='3.4'/><circle cx='19.5' cy='39' r='3.4'/><circle cx='6.5' cy='65' r='3.4'/></g>`),
  hearts: (a, b) => tile(`<rect width='26' height='78' fill='${a}'/><g fill='${b}'>${[[1.5, 6], [14.5, 32], [1.5, 58]].map(p => `<path transform='translate(${p[0]} ${p[1]}) scale(.26)' d='${HEART}'/>`).join('')}</g>`),
  checks: (a, b) => tile(`<rect width='26' height='78' fill='${a}'/><g fill='${b}'>${[0, 1, 2, 3, 4, 5].map(i => `<rect x='${i % 2 ? 13 : 0}' y='${i * 13}' width='13' height='13'/>`).join('')}</g>`),
  plain: (a, b) => tile(`<rect width='26' height='78' fill='${b}'/>`)
};
const BOW_SVG = (fill, st) => `<svg ${SVGNS} viewBox='0 0 80 58'><g fill='${fill}' stroke='${st}' stroke-width='2.6' stroke-linejoin='round'><path d='M38 24C28 8 10 4 5 12s2 24 14 26c8 1 15-4 19-14z'/><path d='M42 24C52 8 70 4 75 12s-2 24-14 26c-8 1-15-4-19-14z'/><path d='M36 30c-6 6-11 14-13 24l9-5 3 7c3-8 5-16 6-24z'/><path d='M44 30c6 6 11 14 13 24l-9-5-3 7c-3-8-5-16-6-24z'/><rect x='33' y='18' width='14' height='15' rx='5'/></g></svg>`;
const SEAL_SVG = c => `<svg ${SVGNS} viewBox='0 0 100 100'><g fill='${c}'><circle cx='50' cy='50' r='40'/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<circle cx='${(50 + 39 * Math.sin(i * Math.PI / 6)).toFixed(1)}' cy='${(50 - 39 * Math.cos(i * Math.PI / 6)).toFixed(1)}' r='10'/>`).join('')}</g></svg>`;
const SQUIG = c => `<svg ${SVGNS} viewBox='0 0 150 9' preserveAspectRatio='none'><path d='M2 5.5c9-5 14 4 23 0s14-5 23 0 14 4 23 0 14-5 23 0 14 4 23 0 14-4 29-1' fill='none' stroke='${c}' stroke-width='3.2' stroke-linecap='round'/></svg>`;
const HEART_SVG = (f, s, w) => `<svg ${SVGNS} viewBox='0 0 40 36'><path d='${HEART}' fill='${f}' stroke='${s}' stroke-width='${w}' stroke-linejoin='round'/></svg>`;
const PHONE_PARTS = {
  cream: ['#f8f1e3', '#fffaf0', '#efe5d3', '#e4d9c4', '#3b2a1a'], white: ['#fbfbfa', '#ffffff', '#e9e9ea', '#d9d9dc', '#2b2b2e'], black: ['#1d1d20', '#3a3a3f', '#101012', '#2a2a2e', '#6a6a70']
};
function derive(t) {
  const c = t.c, arr = [c.ink, c.bg, c.paper].sort((a, b) => lum(a) - lum(b));
  const dark = arr[0], light = arr[2];
  const on = x => contrast(x, dark) >= contrast(x, light) ? dark : light;
  const acc = x => { for (const k of [c.accent, c.soft, mix(c.accent, on(x), .5)]) if (contrast(k, x) >= 2.4) return k; return on(x); };
  const T = tplOn(); /* a template may place its dark band somewhere else between the palette's colours */
  return { c, dark, light, on, acc, deep: T && T.deep ? T.deep(c, mix) : c.ink };
}
function fontFamilies(t) {
  /* -> { family: Set of "ital,weight" } for exactly the fonts in use */
  const need = {}, add = (fam, ital, w) => { (need[fam] = need[fam] || new Set()).add(ital + ',' + w); };
  const h = fHead(t.head), b = fBody(t.body), s = fScript(t.script);
  add(h.fam, 0, h.w); b.ws.forEach(w => add(b.fam, 0, w)); add(s.fam, s.ital, s.w);
  const T = tplOn(), ex = T && T.fonts ? (typeof T.fonts === 'function' ? T.fonts(t) : T.fonts) : [];
  (ex || []).forEach(f => add(f[0], f[1] || 0, f[2] || 400)); /* a template's own extra faces: [family, italic 0/1, weight] */
  return need;
}
function fontUrl(need, text) {
  const fams = Object.keys(need).map(fam => {
    const tup = [...need[fam]].map(x => x.split(',').map(Number)).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const anyItal = tup.some(x => x[0]);
    return 'family=' + fam.replace(/ /g, '+') + ':' + (anyItal ? 'ital,wght@' + tup.map(x => x.join(',')).join(';') : 'wght@' + tup.map(x => x[1]).join(';'));
  });
  return 'https://fonts.googleapis.com/css2?' + fams.join('&') + (text ? '&text=' + encodeURIComponent(text) : '') + '&display=swap';
}
function themeCss(t, asset) {
  const d = derive(t), c = d.c, h = fHead(t.head), b = fBody(t.body), s = fScript(t.script);
  const ph = t.phone === 'accent' ? [c.accent, mix(c.accent, '#ffffff', .72), mix(c.accent, '#000000', .86), mix(c.accent, '#000000', .8), d.on(c.accent)] : PHONE_PARTS[t.phone] || PHONE_PARTS.cream;
  const tapeC = t.tape === 'paper' ? mix(c.paper, d.dark, .86) : c[t.tape] || c.soft;
  const onSoft = d.on(c.soft), onPaper = d.on(c.paper), onDeep = d.on(d.deep);
  const pat = t.pattern === 'mix' ? [PAT.gingham(c.paper, c.soft), PAT.stripes(c.band, onSoft), PAT.dots(c.band, d.acc(c.band))]
    : [PAT[t.pattern](c.paper, c.soft), PAT[t.pattern](c.band, onSoft), PAT[t.pattern](c.band, d.acc(c.band))];
  const v = {
    '--bg': c.bg, '--paper': c.paper, '--ink': c.ink, '--accent': c.accent, '--soft': c.soft, '--band': c.band,
    '--deep': d.deep, '--on-deep': onDeep, '--on-paper': onPaper, '--on-soft': onSoft, '--on-band': d.on(c.band),
    '--on-accent': d.on(c.accent), '--acc-paper': d.acc(c.paper), '--acc-band': d.acc(c.band), '--acc-deep': d.acc(d.deep), '--shade': d.dark,
    '--f-head': `'${h.fam}',${h.fb}`, '--f-body': `'${b.fam}',${b.fb}`, '--f-script': `'${s.fam}',${s.fb}`,
    '--h-weight': h.w, '--h-track': h.tr, '--h-size': h.sz, '--h-case': { lower: 'lowercase', none: 'none', upper: 'uppercase' }[t.hcase] || 'none',
    '--hl-case': t.hcase === 'lower' ? 'lowercase' : 'none', '--script-style': s.ital ? 'italic' : 'normal', '--hl-stroke': s.stroke, '--hl-size': s.sz,
    '--tilt': t.tilt ? 1 : 0, '--big-c': t.big === 'accent' ? c.accent : t.big === 'soft' ? c.soft : c.ink,
    '--phone': ph[0], '--phone-hi': ph[1], '--phone-lo': ph[2], '--phone-btn': ph[3], '--phone-dot': ph[4],
    '--tape': svgUrl(tapeSvg(tapeC, d.dark)), '--lace': svgUrl(laceSvg(onDeep, mix(d.deep, '#000000', .5), d.deep)),
    '--wave': svgUrl(`<svg ${SVGNS} viewBox='0 0 72 18' preserveAspectRatio='none'><path d='M0 18V9Q18 -7 36 9T72 9V18z' fill='${d.deep}'/></svg>`),
    '--pat-a': svgUrl(pat[0]), '--pat-b': svgUrl(pat[1]), '--pat-c': svgUrl(pat[2]),
    '--heart': svgUrl(HEART_SVG(c.soft, d.acc(c.paper), 3)), '--heart-b': svgUrl(HEART_SVG(c.paper, onSoft, 3)), '--heart-o': svgUrl(HEART_SVG(c.soft, onSoft, 2.6)),
    '--bow': svgUrl(BOW_SVG(c.paper, onSoft)), '--seal': svgUrl(SEAL_SVG(onSoft)), '--seal-fg': d.on(onSoft),
    '--squig': svgUrl(SQUIG(c.soft)), '--squig-b': svgUrl(SQUIG(c.paper)),
    '--ico-phone': svgUrl(`<svg ${SVGNS} viewBox='0 0 25 30'><rect x='1.2' y='1.2' width='16.6' height='27.6' rx='4.2' fill='${c.paper}' stroke='${onPaper}' stroke-width='2.4'/><rect x='6.5' y='3.6' width='6' height='1.8' rx='.9' fill='${onPaper}'/><path d='M7.6 11.4v7.2l5.4-3.600z' fill='${d.acc(c.paper)}'/></svg>`),
  };
  if (!tplOn()) { v['--dots-hero'] = `url(${asset('assets/dots-hero.webp')})`; v['--dots-heart'] = `url(${asset('assets/dots-heart.webp')})`; } /* dot art belongs to the original look */
  const T = tplOn();
  if (T) { /* sizes follow the chosen font relative to the template's own font, so its type scale stays as designed */
    const m = tplMeta(state.tpl), th = Object.assign({}, m, T.theme || {});
    v['--h-rel'] = +(h.sz / fHead(th.head || t.head).sz).toFixed(3); v['--s-rel'] = +(s.sz / fScript(th.script || t.script).sz).toFixed(3);
    if (T.vars) Object.assign(v, T.vars(t, d, K, asset) || {});
  }
  return '.site{' + Object.keys(v).map(k => k + ':' + v[k]).join(';') + '}';
}
function themeClasses(t) {
  const k = ['site', 'hl-' + t.hl, 'edge-' + t.edge];
  if (!t.spark) k.push('no-spk');
  if (t.bw) k.push('fx-bw');
  if (t.bgPat !== 'none') { k.push('bp-' + t.bgPat); if (t.bgOn !== 'band') k.push('bp-page'); if (t.bgOn !== 'page') k.push('bp-band'); }
  if (t.bandEdge === 'air') k.push('be-air');
  const T = tplOn(); if (T) { k.push('tpl-' + state.tpl); (T.options || []).forEach(o => { if (tOpt(o.k)) k.push('o-' + o.k); }); }
  return k.join(' ');
}

/* =====================================================================================================
   3. PAGE HTML FROM THE STATE
   x = { edit, url(mediaId), asset(path) }. With x.edit the markup carries data-e / data-item hooks for the editor and shows
   drawn stand-ins; without it (download, preview) empty phones, photos and sections are simply left out.
   ===================================================================================================== */
const ICONS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
  '<symbol id="i-tt" viewBox="0 0 24 24"><path fill="currentColor" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></symbol>' +
  '<symbol id="i-ig" viewBox="0 0 24 24"><rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.6" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="4.4" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="17.5" cy="6.5" r="1.4" fill="currentColor"/></symbol>' +
  '<symbol id="i-yt" viewBox="0 0 24 24"><path fill="currentColor" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></symbol>' +
  '</defs></svg>';
const STAR_SVG = c => `<svg class="st-star ${c}" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 0c1.6 11 8 17.6 20 20-12 2.4-18.4 9-20 20-1.6-11-8-17.600-20-20C12 17.6 18.4 11 20 0z" fill="currentColor"/></svg>`;
const FIG = cls => `<svg class="${cls} demo-fig" viewBox="0 0 300 420" aria-hidden="true"><path class="d-hair" d="M62 250c-14-90 22-170 88-170s102 80 88 170c-6 40-30 30-40 6h-96c-10 24-34 34-40-6z"/><circle class="d-hair" cx="150" cy="70" r="40"/><path class="d-top" d="M22 420c0-78 56-118 128-118s128 40 128 118z"/><rect class="d-skin" x="124" y="236" width="52" height="84" rx="24"/><ellipse class="d-skin" cx="150" cy="182" rx="66" ry="76"/><path class="d-hair" d="M82 176c4-56 40-84 72-84 40 0 64 34 66 84-30-6-52-26-64-52-14 28-40 46-74 52z"/><circle class="d-dot" cx="196" cy="118" r="11"/></svg>`;
const CLIP_SVG = '<svg class="clip" viewBox="0 0 74 92" aria-hidden="true"><path d="M27 44V18a10 10 0 0 1 20 0v26" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity=".55"/><path d="M21 46V14a16 16 0 0 1 32 0v32" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M8 44h58l6 40a5 5 0 0 1-5 6H7a5 5 0 0 1-5-6z" fill="currentColor"/><path d="M12 52h50" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/></svg>';
const FOLDER_SVG = '<svg class="folder" viewBox="0 0 96 76" aria-hidden="true"><path class="f2" d="M6 14a6 6 0 0 1 6-6h22l9 9h41a6 6 0 0 1 6 6v6H6z" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><rect class="f1" x="6" y="22" width="84" height="48" rx="7" stroke="currentColor" stroke-width="2.6"/></svg>';
const CHARM_SVG = '<svg class="cam-charm" viewBox="0 0 60 134" aria-hidden="true"><path d="M44 6C18 10 10 34 22 58" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M22 58c-6 10-2 22 6 26" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"/><path class="f1" transform="translate(4 56) scale(.9)" d="M20 33C9 25 3 19 3 11.5 3 6.5 7 3 11.5 3c3.4 0 6.5 1.9 8.5 5 2-3.1 5.1-5 8.5-5C33 3 37 6.5 37 11.5 37 19 31 25 20 33z" stroke="currentColor" stroke-width="2.800" stroke-linejoin="round"/><path class="f2" transform="translate(20 92) scale(.95)" d="M20 0c1.6 11 8 17.600 20 20-12 2.400-18.400 9-20 20-1.600-11-8-17.600-20-20C12 17.600 18.400 11 20 0z" stroke="currentColor" stroke-width="2.600" stroke-linejoin="round"/></svg>';
function postmark(id, words, mid) {
  return `<svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="pm${id}" d="M14 60a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="60" cy="60" r="36" fill="none" stroke="currentColor" stroke-width="1.6"/><text><textPath href="#pm${id}" startOffset="25%" text-anchor="middle">${esc(words)}</textPath></text><text><textPath href="#pm${id}" startOffset="75%" text-anchor="middle">★ ★ ★</textPath></text><text class="big" x="60" y="65" text-anchor="middle">${esc(mid)}</text><path d="M96 44c8-4 12 4 20 0M98 56c8-4 12 4 20 0M96 68c8-4 12 4 20 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
}

const safeUrl = u => { u = String(u || '').trim(); if (!u) return ''; if (/^(https?:|mailto:)/i.test(u)) return u; if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return ''; return 'https://' + u; };
const handleOf = u => { const m = String(u || '').replace(/[?#].*$/, '').replace(/\/+$/, '').split('/').pop() || ''; return m ? (m[0] === '@' ? m : '@' + m) : ''; };
const mailto = subj => 'mailto:' + encodeURIComponent(state.email.trim()).replace(/%40/g, '@') + '?subject=' + encodeURIComponent(subj);
const isReal = v => !!(v && (v.cover || v.loop || v.full || v.link));
const pc = n => (n * 100).toFixed(2) + '%';
/* per-photo adjustments live in state.px[mediaId]: z (zoom), x / y (shift, percent of the frame), bw, ol (sticker outline), orig (photo before the cut-out) */
const pxOf = id => (state.px && state.px[id]) || {};
function PA(id, x) {
  const q = pxOf(id), z = +q.z || 1, px = +q.x || 0, py = +q.y || 0;
  return (x.edit ? ` data-pid="${id}"` : '') + (z !== 1 || px || py ? ` style="--z:${+z.toFixed(3)};--px:${+px.toFixed(2)}%;--py:${+py.toFixed(2)}%"` : '') + (q.bw ? ' data-bw' : '') + (q.ol === false ? ' data-nol' : '');
}
const isCut = id => { const q = pxOf(id); return !!(id && (q.a || q.orig)); }; /* a photo with a see-through background */
function markCut(id, alpha) { if (id && alpha) { state.px = state.px || {}; state.px[id] = Object.assign({}, state.px[id], { a: 1 }); } }
const adjAttr = id => { const q = pxOf(id); return id ? ` data-adj="${id}|${+q.z || 1}|${+q.x || 0}|${+q.y || 0}|${q.bw ? 1 : 0}"` : ''; };
/* moved / resized pieces: a small record { dx, dy (percent of the page width), fs (size factor), al (text align) } kept on the object the piece belongs to */
function twRef(path) {
  const q = path.split('/'); let o, i; if (q[0] === 'g') { o = state; i = 1; } else { o = state.sections.find(z => z.id === q[1]); i = 2; }
  let host = o, key = q.slice(i).join('/');
  for (let k = i; k < q.length - 1; k++) { o = o && o[q[k]]; if (o && typeof o === 'object' && !Array.isArray(o)) { host = o; key = q.slice(k + 1).join('/'); } }
  return [host, key];
}
const twGet = path => { const [h, k] = twRef(path); return (h && h.tw && h.tw[k]) || null; };
function twSet(path, patch) {
  const [h, k] = twRef(path); if (!h) return;
  const t = Object.assign({}, (h.tw && h.tw[k]) || {}, patch);
  ['dx', 'dy'].forEach(q => { if (!t[q] || Math.abs(t[q]) < .01) delete t[q]; else t[q] = +(+t[q]).toFixed(2); });
  if (!t.fs || Math.abs(t.fs - 1) < .005) delete t.fs; if (!t.al) delete t.al;
  h.tw = h.tw || {}; if (Object.keys(t).length) h.tw[k] = t; else delete h.tw[k]; if (!Object.keys(h.tw).length) delete h.tw;
}
const twCss = t => `--dx:${+t.dx || 0};--dy:${+t.dy || 0};--zm:${+t.fs || 1}` + (t.fs ? `;zoom:${t.fs}` : '') + (t.al ? `;text-align:${t.al};margin-inline:${t.al === 'center' ? 'auto' : t.al === 'right' ? 'auto 0' : '0 auto'}` : '');
function twAttr(path, x) { const t = twGet(path); if (!t) return ''; const n = x.tw.length; x.tw.push(`[data-tw="${n}"]{${twCss(t)}}`); return ` data-tw="${n}"`; }
function mkCtx(edit, url, asset) {
  const x = { edit, url, asset, sel: brandSel, tw: [] };
  x.E = edit ? (path, kind, ph) => ` data-e="${path}"` + (kind ? ` data-k="${kind}"` : '') + (ph ? ` data-ph="${esc(ph)}"` : '') + twAttr(path, x) : path => twAttr(path, x);
  x.M = edit ? path => ` data-mv="${path}"` + twAttr(path, x) : path => twAttr(path, x);
  x.L = edit ? (path, lt) => ` data-list="${path}" data-lt="${lt}"` : () => '';
  x.I = edit ? i => ` data-item="${i}"` : () => '';
  return x;
}
/* a section's own background: colour (a palette role or any colour), a pattern or a picture on top; text colours follow by contrast */
const BG_ROLES = [['page', 'Page'], ['paper', 'Paper'], ['soft', 'Soft tint'], ['band', 'Band'], ['accent', 'Accent'], ['deep', 'Dark']];
const BG_PATS = [['style', 'From the style'], ['none', 'None'], ['gingham', 'Gingham'], ['stripes', 'Stripes'], ['dots', 'Dots'], ['hearts', 'Hearts'], ['checks', 'Checks'], ['pinstripe', 'Pinstripe'], ['polka', 'Polka']];
const isHex = v => /^#[0-9a-f]{6}$/i.test(v || '');
const rgba = (h, a) => { const c = rgb(h); return `rgba(${c[0]},${c[1]},${c[2]},${+Math.max(0, Math.min(1, a)).toFixed(3)})`; };
function bgColor(v, d) { const c = d.c; return v === 'paper' ? c.paper : v === 'soft' ? c.soft : v === 'band' ? c.band : v === 'accent' ? c.accent : v === 'deep' ? d.deep : isHex(v) ? v : c.bg; }
function patCss(pat, fg, k, a) {
  const C = m => rgba(fg, a * m), px = n => Math.max(4, Math.round(n * k)) + 'px';
  switch (pat) {
    case 'gingham': return { image: `linear-gradient(90deg,${C(.3)} 50%,transparent 0),linear-gradient(${C(.3)} 50%,transparent 0)`, size: `${px(28)} ${px(28)}` };
    case 'stripes': return { image: `linear-gradient(90deg,${C(.34)} 50%,transparent 0)`, size: `${px(30)} 100%` };
    case 'dots': return { image: `radial-gradient(${C(.7)} 17%,transparent 19%)`, size: `${px(22)} ${px(22)}` };
    case 'polka': return { image: `radial-gradient(${C(.6)} 11%,transparent 12.5%),radial-gradient(${C(.6)} 11%,transparent 12.5%)`, size: `${px(36)} ${px(36)}`, pos: `0 0,${px(18)} ${px(18)}` };
    case 'checks': return { image: `conic-gradient(${C(.3)} 25%,transparent 0 50%,${C(.3)} 0 75%,transparent 0)`, size: `${px(44)} ${px(44)}` };
    case 'pinstripe': return { image: `repeating-linear-gradient(90deg,transparent 0 ${px(24)},${C(.45)} ${px(24)} ${px(26)})` };
    case 'hearts': return { image: "url('data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><path transform="translate(6 8) scale(.5)" d="${HEART}" fill="${fg}" fill-opacity="${+(a * .6).toFixed(3)}"/><path transform="translate(36 38) scale(.5)" d="${HEART}" fill="${fg}" fill-opacity="${+(a * .6).toFixed(3)}"/></svg>`).replace(/'/g, '%27') + "')", size: `${px(60)} ${px(60)}` };
  }
  return { image: 'none' };
}
function bgLayers(b, col, fg, x) {
  const st = []; b = b || {};
  if (b.img && x.url(b.img)) {
    const dim = b.dim == null ? .35 : +b.dim;
    st.push(`background-image:linear-gradient(${rgba(col, dim)},${rgba(col, dim)}),url(${x.url(b.img)})`, b.fit === 'tile' ? `background-size:auto,${Math.round(260 * (+b.ps || 1))}px auto;background-repeat:repeat` : 'background-size:cover;background-repeat:no-repeat', `background-position:center ${b.pos || 'center'}`);
  } else if (b.pat && b.pat !== 'style') {
    const q = patCss(b.pat, fg, +b.ps || 1, b.pa == null ? .5 : +b.pa);
    st.push('background-image:' + q.image, 'background-size:' + (q.size || 'auto'), 'background-position:' + (q.pos || '0 0'), 'background-repeat:repeat');
  }
  return st;
}
function secBg(s, x) {
  const d = derive(state.theme), foot = s.type === 'contact', base = s.bg || (foot ? 'deep' : 'page'), col = bgColor(base, d), fg = d.on(col);
  let cls = '', st = [];
  if (base === 'band') cls = ' band'; else if (base === 'deep') cls = foot ? '' : ' deep';
  else if (base !== 'page' || foot) { cls = ' sbg' + (lum(col) < lum(fg) ? ' dk' : ''); st.push('--sbg:' + col, '--fg:' + fg, '--acc:' + d.acc(col)); }
  st = st.concat(bgLayers(s.bgx, col, fg, x));
  return { cls, css: st, col, kind: isHex(base) ? 'own' : base, dark: lum(col) < lum(fg), style: st.length ? ` style="${st.join(';')}"` : '' };
}
const cardStyle = (v) => v ? ` style="background:${bgColor(v, derive(state.theme))}"` : '';
function hlSplit(t, hl) { const i = hl ? t.indexOf(hl) : -1; return i < 0 ? esc(t) : esc(t.slice(0, i)) + '<em class="hl">' + esc(hl) + '</em>' + esc(t.slice(i + hl.length)); }
const headHTML = h => hlSplit(h.t || '', (h.hl || '').trim());
function linesHTML(h) {
  const hl = (h.hl || '').trim(); let used = false;
  return (h.t || '').split('\n').filter(l => l.trim()).map(l => { const hit = !used && hl && l.includes(hl); if (hit) used = true; return '<span>' + (hit ? hlSplit(l, hl) : esc(l)) + '</span>'; }).join('');
}
function quoteHTML(q) { const t = q.t || '', m = (q.mark || '').trim(), i = m ? t.indexOf(m) : -1; return i < 0 ? esc(t) : esc(t.slice(0, i)) + '<mark>' + esc(m) + '</mark>' + esc(t.slice(i + m.length)); }
const parasHTML = t => String(t || '').split('\n').filter(l => l.trim()).map(p => '<p>' + esc(p) + '</p>').join('');
const listHTML = a => (a || []).map(l => '<li>' + esc(l) + '</li>').join('');
const logoHTML = n => { const w = String(n || '').trim().split(/\s+/); return w.length < 2 ? esc(w[0] || '') : esc(w.slice(0, -1).join(' ')) + ' <i>' + esc(w[w.length - 1]) + '</i>'; };

function ifr(f, inner, x, cls) {
  const w = f.window || { x: .1, y: .1, w: .8, h: .8 }, rx = (f.radius || 0) * 100, ry = rx * (w.w * f.width) / (w.h * f.height);
  return `<span class="ifr" style="--ar:${f.width}/${f.height};--x:${pc(w.x)};--y:${pc(w.y)};--w:${pc(w.w)};--h:${pc(w.h)};--rad:${rx.toFixed(2)}%/${ry.toFixed(2)}%"><span class="ifr-w${f.shape === 'oval' ? ' oval' : ''}${cls ? ' ' + cls : ''}">${inner}</span><img class="ifr-i" src="${x.asset(f.file)}" alt="" draggable="false"></span>`;
}
const PHONE = (inner, cls) => `<span class="ph"><span class="ph-b"><span class="ph-s${cls ? ' ' + cls : ''}">${inner}</span><i class="ph-n"></i></span></span>`;
function screenBox(frame, inner, x) { const f = frameById(frame); return f ? ifr(f, inner, x, 'scr') : PHONE(inner, 'scr'); }
function photoBox(frame, inner, cls, x) {
  const f = frameById(frame);
  if (f) return `<span class="${cls} fr-img${f.width / f.height > 1.15 ? ' wide' : ''}">${ifr(f, inner, x)}</span>`;
  if (frame === 'phone') return `<span class="${cls} fr-phone">${PHONE(inner)}</span>`;
  const fr = OPTS.frame.some(o => o[0] === frame) ? frame : 'polaroid';
  return `<span class="${cls} fr-${fr}">${fr === 'polaroid' ? '<i class="tape"></i>' : ''}<span class="fwin">${inner}</span></span>`;
}
function vAttrs(v, x, o) {
  o = Object.assign({ title: v.title, label: v.label }, o || {});
  let a = ` data-v="${v.id}"`;
  if (v.cover) a += ` data-cover="${x.url(v.cover)}"`;
  if (v.loop) a += ` data-loop="${x.url(v.loop)}"`;
  if (v.full) a += ` data-full="${x.url(v.full)}"`;
  if (safeUrl(v.link)) a += ` data-link="${esc(safeUrl(v.link))}"`;
  return a + ` data-title="${esc(o.title)}" data-label="${esc(o.label)}"`;
}
function scrInner(v, x, i) {
  return (v.cover ? `<img src="${x.url(v.cover)}" alt="" loading="lazy" draggable="false"${PA(v.cover, x)}>` : `<span class="demo-cover g${i % 6 + 1}"></span>`) +
    (v.loop ? `<video class="lv" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true" data-src="${x.url(v.loop)}"${PA(v.cover, x)}></video>` : '');
}
function vidHTML(v, i, x, path, frame, cap) {
  const tag = x.edit ? 'div' : 'a', href = x.edit ? '' : ` href="${esc(safeUrl(v.link) || x.url(v.full) || '#')}" target="_blank" rel="noopener"`;
  return `<${tag} class="vid"${href}${vAttrs(v, x)} data-cat="${esc(catsOf(v).join(' '))}"${x.edit ? ` data-item="${i}" data-vid="${path}/${i}"` : ''}${x.M(`${path}/${i}/@`)}>` +
    `<div class="th">${screenBox(frame, scrInner(v, x, i), x)}<span class="play" aria-hidden="true">play</span></div>` +
    (cap === false ? '' : `<small class="lbl"${x.E(`${path}/${i}/label`, '', 'label')}>${v.label ? (x.edit ? esc(v.label) : '[ ' + esc(v.label) + ' ]') : ''}</small><h3${x.E(`${path}/${i}/title`, '', 'title')}>${esc(v.title)}</h3>`) + `</${tag}>`;
}

/* drawn frames that hold one or several photos. FR_N = how many photos, FR_W = how wide the frame likes to be (narrow / medium / wide) */
const FR_N = { strip4: 4, strip3: 3, booth4: 4, strip2x: 6, 'film-h': 4, 'film-v': 4, instant: 1, stack3: 3, corners: 1 };
const FR_W = { strip4: 'n', strip3: 'n', 'film-v': 'n', booth4: 'm', strip2x: 'm', instant: 'm', stack3: 'm', corners: 'm', 'film-h': 'w' };
const FR_BOOTH = [['strip4', 'Photobooth strip'], ['strip3', 'Strip of three'], ['booth4', 'Photobooth 2 x 2'], ['strip2x', 'Double strip'], ['film-h', 'Film strip'], ['film-v', 'Film strip, tall'], ['instant', 'Instant photo'], ['stack3', 'Stack of three'], ['corners', 'Photo corners']];
const PAPERS = [['white', 'White'], ['cream', 'Cream'], ['black', 'Black'], ['soft', 'Soft tint'], ['accent', 'Accent']];
const SLOT_DEF = { hero: 'polaroid', about: 'strip4', photos: 'polaroid', profile: 'polaroid', niches: 'oval', screen: 'phone' };
/* a frame id that no longer exists (an old draft, a removed picture frame) falls back to the slot's own default */
function normFrame(frame, def) { return FR_N[frame] || frame === 'camera' || frame === 'oval' || frame === 'phone' || OPTS.frame.some(o => o[0] === frame) || frameById(frame) ? frame : def; }
const slotIds = (main, F) => [main || ''].concat((F && F.more) || []);
const slotF = (o, key, x) => x.edit ? (o[key] = o[key] || {}) : (o[key] || {});
function boothHTML(frame, ids, o, x) {
  const n = FR_N[frame], F = o.F || {}, filled = ids.filter(Boolean);
  if (!filled.length && !x.edit && !o.prev) return '';
  const cell = i => {
    let id = ids[i]; if (!id && filled.length && !x.edit) id = filled[i % filled.length]; /* in the finished site an empty box repeats the photos in turn */
    return `<span class="fb-c"${x.edit && o.spec ? ` data-img="${o.spec}#${i}"` : ''}>${id ? `<img src="${x.url(id)}" alt="${i ? '' : esc(o.alt || '')}" draggable="false"${PA(id, x)}>` : `<span class="demo-cover still g${i % 6 + 1}"></span>`}</span>`;
  };
  const cap = keep => o.capPath && (x.edit || (o.cap || '').trim()) ? `<span class="fb-cap"${x.E(o.capPath, '', 'caption')}>${esc(o.cap || '')}</span>` : (keep ? '<span class="fb-cap"></span>' : '');
  const pp = ` pp-${PAPERS.some(q => q[0] === F.paper) ? F.paper : 'white'}${F.bw ? ' bw-all' : ''}`, run = (a, b) => { let h = ''; for (let i = a; i < b; i++) h += cell(i); return h; };
  switch (frame) {
    case 'strip3': case 'strip4': return `<span class="fb fb-strip${pp}"><span class="fb-in">${run(0, n)}${cap(true)}</span></span>`;
    case 'booth4': return `<span class="fb fb-2x2${pp}"><span class="fb-in">${run(0, 4)}${cap(true)}</span></span>`;
    case 'strip2x': return `<span class="fb-duo"><span class="fb fb-strip a${pp}"><span class="fb-in">${run(0, 3)}${cap(true)}</span></span><span class="fb fb-strip b${pp}"><span class="fb-in">${run(3, 6)}<span class="fb-cap"></span></span></span></span>`;
    case 'film-h': case 'film-v': return `<span class="fb fb-film ${frame === 'film-h' ? 'h' : 'v'}${F.bw ? ' bw-all' : ''}"><span class="fb-in">${run(0, n)}</span></span>`;
    case 'instant': return `<span class="fb fb-instant${pp}"><span class="fb-in">${cell(0)}${cap(true)}</span></span>`;
    case 'stack3': return `<span class="fb-stack">${[1, 2, 0].map((i, k) => `<span class="fb fb-instant s${k + 1}${pp}"><span class="fb-in">${cell(i)}${i === 0 ? cap(true) : '<span class="fb-cap"></span>'}</span></span>`).join('')}</span>`;
    case 'corners': return `<span class="fb fb-corners${pp}"><span class="fb-in">${cell(0)}<i class="pc a"></i><i class="pc b"></i><i class="pc c"></i><i class="pc d"></i>${cap(false)}</span></span>`;
  }
  return '';
}
/* one photo slot in whatever frame it has: a drawn multi-photo frame, a plain CSS frame, the oval, a phone or a picture frame from the manifest */
function frameAny(frame, def, ids, o, x, cls) {
  frame = normFrame(frame, def);
  if (FR_N[frame]) { const b = boothHTML(frame, ids, o, x); return b ? `<span class="${cls} fr-booth w-${FR_W[frame]}">${b}</span>` : ''; }
  const id = ids[0]; if (!id && !x.edit && !o.prev) return '';
  const inner = id ? `<img src="${x.url(id)}" alt="${esc(o.alt || '')}" draggable="false"${PA(id, x)}>` : (o.demo || '<span class="demo-cover still g2"></span>');
  if (frame === 'oval') return `<span class="${cls} oval">${inner}</span>`;
  return photoBox(frame === 'camera' ? def : frame, inner, cls, x);
}
function heroPhoto(x, mode) {
  const p = state.photo, alt = esc(state.name), fr = normFrame(state.theme.frame, SLOT_DEF.hero), F = slotF(state, 'photoF', x);
  const framed = () => frameAny(fr, SLOT_DEF.hero, slotIds(p && p.id, F), { spec: 'hero', F, capPath: 'g/photoF/cap', cap: F.cap, alt: state.name, demo: FIG('') }, x, 'hframe');
  if (!p) { if (!x.edit) return ''; return mode === 'badge' ? FIG('') : mode === 'stamp' ? photoBox('stamp', FIG(''), 'hframe', x) : FR_N[fr] ? framed() : FIG('cut'); }
  const img = `<img src="${x.url(p.id)}" alt="${alt}"${PA(p.id, x)}>`, cut = `<img class="cut" src="${x.url(p.id)}" alt="${alt}"${PA(p.id, x)}>`;
  if (mode === 'badge') return p.alpha ? cut : img;
  if (mode === 'stamp') return p.alpha ? photoBox('stamp', '', 'hframe', x) + cut : photoBox('stamp', img, 'hframe', x);
  if (p.alpha) return cut;
  return framed();
}
function socIcons(x) {
  const N = [['tiktok', 'TikTok', 'i-tt'], ['instagram', 'Instagram', 'i-ig'], ['youtube', 'YouTube', 'i-yt']];
  return N.filter(n => x.edit || safeUrl(state.socials[n[0]])).map(n => {
    const u = safeUrl(state.socials[n[0]]), lab = n[1] + ' ' + handleOf(u);
    return `<a href="${esc(u || '#')}" target="_blank" rel="noopener" aria-label="${esc(lab)}" title="${esc(lab)}"${x.edit ? ` data-soc="${n[0]}"${u ? '' : ' class="ed-off"'}` : ''}><svg aria-hidden="true"><use href="#${n[2]}"/></svg></a>`;
  }).join('');
}
const mailRow = x => `<div class="mail"><code${x.E('g/email', 'rr')}>${esc(state.email)}</code><button class="copy" type="button" data-copy="${esc(state.email)}">Copy</button></div>`;
function firstAnchor(type) { const s = state.sections.find(q => q.type === type && !q.hidden); return s ? '#' + s._a : '#top'; }

const R = {
  hero(s, x) {
    const P = 's/' + s.id, v = state.theme.hero;
    const tag = (s.tag || x.edit) ? `<span class="tag"${x.E(P + '/tag', '', 'small tag')}>${esc(s.tag)}</span>` : '';
    const h1 = `<h1${x.E(P + '/head', 'lines')}>${linesHTML(s.head)}</h1>`;
    const lede = `<p class="lede"${x.E(P + '/lede')}>${esc(s.lede)}</p>`;
    const cta = `<div class="cta"><a class="btn" href="${mailto('Collab with ' + state.name)}"${x.E(P + '/b1')}>${esc(s.b1)}</a>` +
      ((s.b2 || x.edit) ? `<a class="btn alt" href="${firstAnchor('videos')}"${x.E(P + '/b2')}>${esc(s.b2)}</a>` : '') + '</div>';
    const soc = `<div class="soc">${socIcons(x)}</div>`;
    const handle = (state.handle || x.edit) ? `<span class="sticker"${x.E('g/handle', 'rr')}>${esc(state.handle)}</span>` : '';
    const im = x.edit ? ' data-img="hero"' : '';
    if (v === 'badge') return `<div class="wrap"><div class="bdg-hang">${CLIP_SVG}<div class="badge"><div class="b-text">${tag}${h1}<i class="barcode"></i></div><div class="b-photo${state.photo && state.photo.alpha ? ' has-cut' : ''}" data-par${im}${x.M(P + '/@photo')}${cardStyle(s.card)}>${heroPhoto(x, 'badge')}</div>${handle}<i class="b-star" style="left:46%;top:14px"></i><i class="b-star" style="left:8px;bottom:10px;width:18px;height:18px"></i></div></div><div class="bdg-under">${lede}${cta}${mailRow(x)}${soc}</div></div>`;
    if (v === 'big') return `<div class="wrap"><div class="bigstage" data-par><div class="bigword" style="--n:${Math.max(4, state.name.trim().length)}"${x.E('g/name', 'rr')}>${esc(state.name)}</div>${STAR_SVG('a')}${STAR_SVG('b')}${STAR_SVG('c')}<div class="bigphoto${state.photo && !state.photo.alpha ? ' framed' : ''}"${im}${x.M(P + '/@photo')}>${heroPhoto(x, 'big')}</div>` +
      ((s.tag || x.edit) ? `<span class="bigtag script"${x.E(P + '/tag', '', 'small tag')}>${esc(s.tag)}</span>` : '') + `${handle}</div><div class="bigunder">${h1}${lede}${cta}${mailRow(x)}${soc}</div></div>`;
    if (v === 'post') return `<div class="wrap"><div class="postcard"><div class="pc-msg">${tag}${h1}${lede}${cta}</div><div class="pc-addr"><div class="pc-stamp${state.photo && state.photo.alpha ? ' has-cut' : ''}" data-par${im}${x.M(P + '/@photo')}>${heroPhoto(x, 'stamp')}${STAR_SVG('a')}${STAR_SVG('b')}<span class="postmark">${postmark('h', 'special delivery', '♡')}</span></div>` +
      `<dl class="pc-lines"><div><dt>to</dt><dd${x.E(P + '/to')}>${esc(s.to || '')}</dd></div><div><dt>from</dt><dd${x.E('g/handle', 'rr')}>${esc(state.handle)}</dd></div></dl>${mailRow(x)}${soc}</div></div></div>`;
    return `<div class="wrap hx2"><div class="htext">${tag}${h1}${lede}${cta}${mailRow(x)}${soc}</div>` +
      `<div class="stage" data-par${im}${x.M(P + '/@photo')}><span class="st-card" aria-hidden="true"${cardStyle(s.card)}></span><i class="art" aria-hidden="true"></i>${STAR_SVG('a')}${STAR_SVG('b')}${STAR_SVG('c')}${heroPhoto(x, 'stage')}${handle}</div></div>`;
  },
  brands(s, x) {
    const P = 's/' + s.id, items = x.edit ? s.items : s.items.filter(b => b.name.trim() || b.logo);
    if (!items.length && !x.edit) return '';
    const tag = x.edit ? 'div' : 'button', f = frameById(s.frame);
    const logos = items.map((b, i) => `<${tag} class="lgb"${x.edit ? ` role="button" tabindex="0" data-item="${i}"` : ' type="button"'} aria-pressed="false" data-name="${esc(b.name)}"${vAttrs(b.video, x, { label: b.name, title: b.video.title || 'Made for ' + b.name })}${adjAttr(b.video.cover)}>` +
      (b.logo ? `<img src="${x.url(b.logo)}" alt="${esc(b.name)}" draggable="false">` : `<b class="wm"${x.E(`${P}/items/${i}/name`, 'rr', 'Brand')}>${esc(b.name)}</b>`) + `</${tag}>`).join('');
    const scr = '<img class="cv" alt="" hidden><video class="lv" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true" hidden></video><span class="demo-cover" hidden></span><span class="big"></span>';
    return `<div class="wrap"><div class="head"><h2 class="orn"${x.E(P + '/head', 'head')}>${headHTML(s.head)}</h2></div>` +
      `<div class="bx"${x.edit ? ` data-demo data-sel="${x.sel[s.id] || 0}"` : ''}><div class="logos"${x.L(P + '/items', 'brand')}>${logos}</div>` +
      `<button class="bx-card${f && f.width / f.height > 1.15 ? ' wide' : ''}" type="button"${x.edit ? ` data-bxvid="${P}"` : ''}${x.M(P + '/@phone')}>${screenBox(s.frame, scr, x)}<span class="bx-cap"></span></button></div></div>`;
  },
  videos(s, x) {
    const P = 's/' + s.id, items = x.edit ? s.items : s.items.filter(isReal);
    if (!items.length && !x.edit) return '';
    const tabs = x.edit ? s.tabs : s.tabs.filter(t => t.label.trim() && items.some(v => catsOf(v).includes(t.id)));
    const tabsHTML = (tabs.length || x.edit) ? `<div class="tabs" role="group" aria-label="Filter videos"${x.L(P + '/tabs', 'tab')}>` +
      (x.edit ? `<div class="tab" role="button" data-f="all" aria-pressed="true"><span${x.E(P + '/all')}>${esc(s.all)}</span></div>` : `<button class="tab" type="button" data-f="all" aria-pressed="true">${esc(s.all || 'All')}</button>`) +
      tabs.map((t, i) => x.edit ? `<div class="tab" role="button" data-f="${t.id}" aria-pressed="false" data-item="${s.tabs.indexOf(t)}"><span${x.E(`${P}/tabs/${s.tabs.indexOf(t)}/label`, '', 'Tab')}>${esc(t.label)}</span></div>` : `<button class="tab" type="button" data-f="${t.id}" aria-pressed="false">${esc(t.label)}</button>`).join('') + '</div>' : '';
    return `<div class="wrap"><div class="head"><h2 class="orn"${x.E(P + '/head', 'head')}>${headHTML(s.head)}</h2></div>${tabsHTML}` +
      `<div class="wall" aria-label="Video list"${x.L(P + '/items', 'vid')}>${items.map((v, i) => vidHTML(v, x.edit ? i : i, x, P + '/items', 'phone')).join('')}</div>` +
      '<button class="btn alt more" type="button" hidden>Show all videos</button></div>';
  },
  love(s, x) {
    const P = 's/' + s.id, items = x.edit ? s.items : s.items.filter(n => n.quote.t.trim());
    if (!items.length && !x.edit) return '';
    return `<div class="wrap"><div class="head"><h2${x.E(P + '/head', 'head')}>${headHTML(s.head)}</h2></div><div class="notes"${x.L(P + '/items', 'note')}>` +
      items.map((n, i) => `<figure class="bnote paper"${x.I(i)}${x.M(`${P}/items/${i}/@`)}><i class="sh"></i><i class="sh r"></i><span class="tape"></span><blockquote><p${x.E(`${P}/items/${i}/quote`, 'quote')}>${quoteHTML(n.quote)}</p></blockquote><figcaption>` +
        (n.logo ? `<img class="note-logo" src="${x.url(n.logo)}" alt="${esc(n.brand)}" loading="lazy">` : ((n.brand || x.edit) ? `<b class="note-name"${x.E(`${P}/items/${i}/brand`, '', 'Brand')}>${esc(n.brand)}</b>` : '')) +
        ((n.by || x.edit) ? `<span${x.E(`${P}/items/${i}/by`, '', 'by email')}>${esc(n.by)}</span>` : '') +
        (n.vid ? `<button class="note-go" type="button" data-v="${esc(n.vid)}" hidden>watch the video</button>` : '') + '</figcaption></figure>').join('') + '</div></div>';
  },
  rates(s, x) {
    const P = 's/' + s.id, items = s.items; let k = 0;
    if (!items.length && !x.edit) return '';
    const tag = x.edit ? 'div' : 'a';
    const cards = items.map((r, i) => {
      const cls = r.feat ? ' feat' : (k++ % 2 ? ' pc' : ''), rot = r.feat ? .8 : (cls ? 2.2 : -2.2), Q = `${P}/items/${i}`;
      return `<${tag} class="rate${cls}" style="--r:${rot}deg"${x.edit ? '' : ` href="${mailto('UGC package: ' + r.title)}" aria-label="Email ${esc(state.name)} about: ${esc(r.title)}"`}${x.I(i)}${x.M(Q + '/@')}>` +
        `<i class="plate" style="--n:${r.feat ? 3 : 1}"></i>${r.feat ? '<i class="bowi"></i>' : '<i class="tape"></i>'}` +
        (r.feat && (r.seal || x.edit) ? `<span class="seal"${x.E(Q + '/seal', 'multi', 'badge')}>${esc(r.seal)}</span>` : '') +
        (!r.feat && (r.pill || x.edit) ? `<span class="pill"${x.E(Q + '/pill', '', '+ tag')}>${esc(r.pill)}</span>` : '') +
        `<h3${x.E(Q + '/title')}>${esc(r.title)}</h3><div class="price"><span${x.E(Q + '/price')}>${esc(r.price)}</span><small${x.E(Q + '/per')}>${esc(r.per)}</small></div>` +
        `<ul${x.E(Q + '/feats', 'list')}>${listHTML(r.feats)}</ul><span class="go"${x.E(P + '/go', 'rr')}>${esc(s.go)}</span><i class="rart"></i></${tag}>`;
    }).join('');
    const ln = s.line && s.line.on ? `<${tag} class="rate-line"${x.edit ? '' : ` href="${mailto(s.line.title)}"`}><h3${x.E(P + '/line/title')}>${esc(s.line.title)}</h3><p${x.E(P + '/line/text')}>${esc(s.line.text)}</p><b${x.E(P + '/line/price')}>${esc(s.line.price)}</b></${tag}>` : '';
    const add = (s.addons.length || x.edit) ? `<div class="addons"${x.L(P + '/addons', 'tag')}>${s.addons.map((a, i) => `<span class="tag"${x.I(i)}${x.E(`${P}/addons/${i}`)}>${esc(a)}</span>`).join('')}</div>` : '';
    return `<div class="wrap rwrap"><div class="rside"><h2${x.E(P + '/head', 'head')}>${headHTML(s.head)}</h2>${(s.note || x.edit) ? `<p class="note"${x.E(P + '/note')}>${esc(s.note)}</p>` : ''}</div>` +
      `<div><div class="rates" style="--cols:${Math.max(1, Math.min(4, items.length))}"${x.L(P + '/items', 'rate')}>${cards}</div>${ln}${add}</div></div>`;
  },
  about(s, x) {
    const P = 's/' + s.id, fr = normFrame(s.frame, SLOT_DEF.about), f = frameById(fr), ph = s.photos || [];
    const h2 = `<h2 class="orn"${x.E(P + '/head', 'head')}>${headHTML(s.head)}</h2>`, txt = `<div class="rich"${x.E(P + '/text', 'paras')}>${parasHTML(s.text)}</div>`;
    if (FR_N[fr]) { /* a strip, film or instant photo beside (or, when it is wide, between) the words */
      const F = slotF(s, 'frameF', x), b = boothHTML(fr, ph, { spec: 'cam:' + P, F, capPath: P + '/frameF/cap', cap: F.cap, alt: state.name }, x);
      const box = b ? `<div class="abooth fr-booth w-${FR_W[fr]}"${x.edit ? ` data-img="cam:${P}"` : ''}${x.M(P + '/@cam')}>${b}</div>` : '';
      return FR_W[fr] === 'w' || !box ? `<div class="wrap about">${h2}${box}${txt}</div>` : `<div class="wrap about side">${box}${h2}${txt}</div>`;
    }
    let layers = ph.map((id, i) => `<img class="cam-l${i ? '' : ' on'}" src="${x.url(id)}" alt="${i ? '' : esc(state.name)}"${i ? ' aria-hidden="true"' : ''} draggable="false"${PA(id, x)}>`).join('');
    if (!ph.length && x.edit) layers = '<span class="cam-l demo on"></span><span class="cam-l demo d2"></span><span class="cam-l demo d3"></span>';
    const at = `${x.edit ? ` data-img="cam:${P}"` : ''}${x.M(P + '/@cam')} role="button" tabindex="0" aria-label="Show the next photo"`;
    const cam = !layers ? '' : f ? `<div class="cam fr-img" style="max-width:${f.width / f.height > 1.15 ? 620 : 380}px"${at}>${ifr(f, layers, x)}</div>`
      : `<div class="cam"${at}>${CHARM_SVG}<span class="cam-body"><span class="cam-scr">${layers}</span><span class="cam-side" aria-hidden="true"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i></span></span></div>`;
    return `<div class="wrap about">${h2}${cam}${txt}</div>`;
  },
  niches(s, x) {
    const P = 's/' + s.id, rs = s.icon && s.icon.indexOf('img:') === 0 ? rasterById(s.icon.slice(4)) : null;
    const ico = rs ? `<img class="folder" src="${x.asset(rs.file)}" alt="" style="height:auto">` : FOLDER_SVG;
    const F = slotF(s, 'photoF', x), pic = frameAny(s.frame, SLOT_DEF.niches, slotIds(s.photo, F), { spec: `one:${P}/photo`, F, capPath: P + '/photoF/cap', cap: F.cap, alt: state.name, demo: FIG('') }, x, 'sframe');
    if (!s.items.length && !x.edit) return '';
    return `<div class="wrap"><div class="head"><h2 class="orn"${x.E(P + '/head', 'head')}>${headHTML(s.head)}</h2></div><div class="nich${s.icon === 'pills' ? ' look-pills' : ''}">` +
      ((pic) ? `<div class="n-photo"${x.edit ? ` data-img="one:${P}/photo"` : ''}>${pic}</div>` : '') +
      `<ul class="n-list"${x.L(P + '/items', 'niche')}>${s.items.map((n, i) => `<li class="n-it"${x.I(i)}>${ico}<span${x.E(`${P}/items/${i}`, '', 'Niche')}>${esc(n)}</span></li>`).join('')}</ul></div></div>`;
  },
  profile(s, x) {
    const P = 's/' + s.id;
    const F = slotF(s, 'photoF', x), pic = frameAny(s.frame, SLOT_DEF.profile, slotIds(s.photo, F), { spec: `one:${P}/photo`, F, capPath: P + '/photoF/cap', cap: F.cap }, x, 'sframe');
    const pol = !pic ? '' : `<div class="prof-pic"${x.edit ? ` data-img="one:${P}/photo"` : ''}>${pic}</div>`;
    return `<div class="wrap prof"><div class="prof-t"><h2${x.E(P + '/head', 'head')}>${headHTML(s.head)}</h2><div class="rich"${x.E(P + '/text', 'paras')}>${parasHTML(s.text)}</div></div>` +
      `<div class="prof-side">${pol}<div class="receipt"${x.M(P + '/@card')}><b class="rc-h"${x.E(P + '/title')}>${esc(s.title)}</b><small class="rc-s"${x.E('g/handle', 'rr')}>${esc(state.handle)}</small>` +
      `<dl class="rc-rows"${x.L(P + '/rows', 'row')}>${s.rows.map((r, i) => `<div class="rc-row"${x.I(i)}><dt${x.E(`${P}/rows/${i}/k`, '', 'Label')}>${esc(r.k)}</dt><dd${x.E(`${P}/rows/${i}/v`, '', 'Value')}>${esc(r.v)}</dd></div>`).join('')}</dl><i class="barcode"></i></div></div></div>`;
  },
  campaign(s, x) {
    const P = 's/' + s.id, items = x.edit ? s.items : s.items.filter(isReal);
    if (!items.length && !x.edit) return '';
    return `<div class="wrap camp"><div class="camp-l"><h2${x.E(P + '/head', 'head')}>${headHTML(s.head)}</h2><div class="brief paper"${x.M(P + '/@brief')}><i class="sh"></i><i class="sh r"></i><span class="brief-tab"${x.E(P + '/tab')}>${esc(s.tab)}</span><h3${x.E(P + '/title')}>${esc(s.title)}</h3>` +
      `<dl${x.L(P + '/rows', 'row')}>${s.rows.map((r, i) => `<div class="rc-row"${x.I(i)}><dt${x.E(`${P}/rows/${i}/k`, '', 'Label')}>${esc(r.k)}</dt><dd${x.E(`${P}/rows/${i}/v`, '', 'Value')}>${esc(r.v)}</dd></div>`).join('')}</dl></div></div>` +
      `<div class="camp-r" data-vgroup${x.L(P + '/items', 'cvid')}>${items.map((v, i) => vidHTML(v, i, x, P + '/items', s.frame, false)).join('')}</div></div>`;
  },
  points(s, x) {
    const P = 's/' + s.id; if (!s.items.length && !x.edit) return '';
    return `<div class="wrap"><div class="pts-head"><h2${x.E(P + '/head', 'head')}>${headHTML(s.head)}</h2>${(s.sub || x.edit) ? `<p class="sub"${x.E(P + '/sub')}>${esc(s.sub)}</p>` : ''}</div>` +
      `<div class="stickies"${x.L(P + '/items', 'point')}>${s.items.map((p, i) => `<div class="sticky"${x.I(i)}${x.M(`${P}/items/${i}/@`)}><i class="tape"></i><b${x.E(`${P}/items/${i}/t`, '', 'Title')}>${esc(p.t)}</b><p${x.E(`${P}/items/${i}/d`, '', 'Text')}>${esc(p.d)}</p></div>`).join('')}</div></div>`;
  },
  text(s, x) {
    const P = 's/' + s.id;
    return `<div class="wrap txt"><h2${x.E(P + '/head', 'head')}>${headHTML(s.head)}</h2><div class="rich"${x.E(P + '/text', 'paras')}>${parasHTML(s.text)}</div></div>`;
  },
  photos(s, x) {
    const P = 's/' + s.id, items = x.edit ? s.items : s.items.filter(p => p.photo), fr = normFrame(s.frame, SLOT_DEF.photos), f = frameById(fr);
    if (!items.length && !x.edit) return '';
    return `<div class="wrap"><div class="head"><h2${x.E(P + '/head', 'head')}>${headHTML(s.head)}</h2></div><div class="strip"${x.L(P + '/items', 'photo')}>` + items.map((p, i) => {
      const pic = p.photo ? `<img src="${x.url(p.photo)}" alt="${esc(p.cap)}" loading="lazy"${PA(p.photo, x)}>` : `<span class="demo-cover still g${i % 6 + 1}"></span>`;
      const cap = (p.cap || x.edit) ? `<figcaption${x.E(`${P}/items/${i}/cap`, '', 'caption')}>${esc(p.cap)}</figcaption>` : '';
      const im = x.edit ? ` data-img="one:${P}/items/${i}/photo"` : '', at = `${x.I(i)}${x.M(`${P}/items/${i}/@`)}`;
      if (FR_N[fr]) { /* the frame's own caption line is the photo's caption (film has none, so it keeps the line under it) */
        const film = fr === 'film-h' || fr === 'film-v', F = slotF(p, 'photoF', x);
        return `<figure class="pol fr-booth w-${FR_W[fr]}"${at}${im}>${boothHTML(fr, slotIds(p.photo, F), { spec: `one:${P}/items/${i}/photo`, F, capPath: film ? '' : `${P}/items/${i}/cap`, cap: p.cap, alt: p.cap }, x)}${film ? cap : ''}</figure>`;
      }
      return f ? `<figure class="pol fr-img"${at}><span${im} style="display:block">${ifr(f, pic, x)}</span>${cap}</figure>`
        : `<figure class="pol paper${fr === 'stamp' ? ' is-stamp' : ''}"${at}><i class="sh"></i><i class="sh r"></i><i class="tape"></i><span class="pic"${im}>${pic}</span>${cap}</figure>`;
    }).join('') + '</div></div>';
  },
  services(s, x) {
    const P = 's/' + s.id; if (!s.items.length && !x.edit) return '';
    return `<div class="wrap"><div class="head"><h2${x.E(P + '/head', 'head')}>${headHTML(s.head)}</h2></div><div class="svcs"${x.L(P + '/items', 'svc')}>` +
      s.items.map((p, i) => `<div class="svc paper"${x.I(i)}${x.M(`${P}/items/${i}/@`)}><i class="sh"></i><i class="sh r"></i><i class="tape"></i><span class="num" aria-hidden="true">0${i + 1}</span><h3${x.E(`${P}/items/${i}/t`, '', 'Title')}>${esc(p.t)}</h3><p${x.E(`${P}/items/${i}/d`, '', 'Text')}>${esc(p.d)}</p></div>`).join('') + '</div></div>';
  },
  numbers(s, x) {
    const P = 's/' + s.id; if (!s.items.length && !x.edit) return '';
    return `<div class="wrap"><div class="head"><h2${x.E(P + '/head', 'head')}>${headHTML(s.head)}</h2></div><div class="nums"${x.L(P + '/items', 'num')}>` +
      s.items.map((p, i) => `<div class="num-it"${x.I(i)}><b${x.E(`${P}/items/${i}/n`, '', '0')}>${esc(p.n)}</b><span${x.E(`${P}/items/${i}/l`, '', 'label')}>${esc(p.l)}</span></div>`).join('') + '</div></div>';
  },
  contact(s, x) {
    const P = 's/' + s.id, N = [['tiktok', 'TikTok', 'i-tt'], ['instagram', 'Instagram', 'i-ig'], ['youtube', 'YouTube', 'i-yt']];
    const h2 = `<h2${x.E(P + '/head', 'head')}>${headHTML(s.head)}</h2>`;
    const cta = `<div class="cta"><a class="btn" href="${mailto('Collab with ' + state.name)}"${x.E(P + '/b1')}>${esc(s.b1)}</a></div>`;
    const soc = '<div class="socials">' + N.filter(n => x.edit || safeUrl(state.socials[n[0]])).map(n => { const u = safeUrl(state.socials[n[0]]); return `<a href="${esc(u || '#')}" target="_blank" rel="noopener"${x.edit ? ` data-soc="${n[0]}"${u ? '' : ' class="ed-off"'}` : ''}><svg aria-hidden="true"><use href="#${n[2]}"/></svg>${n[1]} ${esc(handleOf(u))}</a>`; }).join('') + '</div>';
    const foot = `<p class="foot"><span${x.E(P + '/foot')}>${esc(s.foot)}</span>${CREDIT}</p>`;
    if (s.look === 'env') return `<div class="wrap"><div class="env"><div class="letter">${h2}${cta}${mailRow(x)}</div><i class="env-back"></i><i class="env-front"></i></div>${soc}${foot}</div>`;
    return `<div class="wrap">${h2}${cta}${mailRow(x)}${soc}${foot}</div>`;
  }
};
const CREDIT = '<a class="credit" href="https://dearannako.com/template/" target="_blank" rel="noopener">template by @dear_annako</a>';

/* ---- stickers ---- */
const SK = {
  spark: '<svg viewBox="0 0 44 44"><path class="f1" d="M22 3c1.5 10 7 16 17 19-10 3-15.500 9-17 19-1.500-10-7-16-17-19 10-3 15.500-9 17-19z"/></svg>',
  star: '<svg viewBox="0 0 64 64"><path class="f1" d="M32 5l7.6 17.5 19 1.8-14.4 12.6 4.3 18.600L32 45.800 15.500 55.500l4.300-18.600L5.400 24.300l19-1.800z"/></svg>',
  heart: '<svg viewBox="0 0 64 64"><path class="f1" d="M32 56S6 40 6 22a13 13 0 0 1 26-4 13 13 0 0 1 26 4c0 18-26 34-26 34z"/><path d="M15 20a7 7 0 0 1 7-6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/></svg>',
  bow: '<svg viewBox="0 0 64 64"><g class="f1"><path d="M30 30C20 14 6 16 7 27s15 11 23 5z"/><path d="M34 30c10-16 24-14 23-3s-15 11-23 5z"/><path d="M29 33l-9 22 8-3 3 6 2-24z"/><path d="M35 33l9 22-8-3-3 6-2-24z"/><circle cx="32" cy="31" r="5"/></g></svg>',
  flower: '<svg viewBox="0 0 64 64"><g class="f2"><circle cx="32" cy="15" r="11"/><circle cx="49" cy="28" r="11"/><circle cx="42" cy="48" r="11"/><circle cx="22" cy="48" r="11"/><circle cx="15" cy="28" r="11"/></g><circle class="f1" cx="32" cy="33" r="9"/></svg>',
  key: '<svg viewBox="0 0 64 64"><circle class="f1" cx="20" cy="20" r="12"/><circle class="f2" cx="20" cy="20" r="4.500"/><path class="ln" d="M28.500 28.500L54 54M44 44l6-6M50 50l5-5" style="stroke-width:5"/></svg>',
  butterfly: '<svg viewBox="0 0 64 64"><g class="f1"><path d="M31 30C22 10 4 10 6 22s14 12 25 8z"/><path d="M33 30c9-20 27-20 25-8s-14 12-25 8z"/><path d="M31 33C20 34 10 42 15 50s14-2 16-14z"/><path d="M33 33c11 1 21 9 16 17s-14-2-16-14z"/></g><path class="ln" d="M32 22v28M31 21q-3-8-7-10M33 21q3-8 7-10"/></svg>',
  locket: '<svg viewBox="0 0 64 64"><circle class="ln" cx="32" cy="9" r="5"/><path class="f1" d="M32 58S9 44 9 28a11.500 11.500 0 0 1 23-3.500A11.500 11.500 0 0 1 55 28c0 16-23 30-23 30z"/><path class="f2" d="M32 46s-11-7-11-15a5.500 5.500 0 0 1 11-1.500A5.500 5.500 0 0 1 43 31c0 8-11 15-11 15z"/></svg>',
  pearlbow: '<svg viewBox="0 0 64 64"><g class="f2">' + [[14, 20], [9, 28], [12, 37], [21, 39], [50, 20], [55, 28], [52, 37], [43, 39], [22, 16], [42, 16], [27, 24], [37, 24], [26, 46], [22, 54], [38, 46], [42, 54]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.200"/>`).join('') + '</g><circle class="f1" cx="32" cy="31" r="6.500"/></svg>',
  pin: '<svg viewBox="0 0 64 64"><path class="ln" d="M12 44L46 14a7 7 0 0 1 9 10L24 52" style="stroke-width:3.400"/><circle class="f1" cx="17" cy="48" r="8"/><path class="ln" d="M24 52l22-12"/></svg>',
  clip: '<svg viewBox="0 0 74 92"><path class="ln" d="M21 46V14a16 16 0 0 1 32 0v32" style="stroke-width:4"/><path class="f1" d="M8 44h58l6 40a5 5 0 0 1-5 6H7a5 5 0 0 1-5-6z"/></svg>',
  folder: '<svg viewBox="0 0 96 76"><path class="f2" d="M6 14a6 6 0 0 1 6-6h22l9 9h41a6 6 0 0 1 6 6v6H6z"/><rect class="f1" x="6" y="22" width="84" height="48" rx="7"/></svg>',
  pstamp: '<svg viewBox="0 0 64 78"><path class="f2" style="stroke-dasharray:.1 6.200;stroke-width:5;stroke-linecap:round;stroke:var(--paper)" d="M6 6h52v66H6z"/><rect x="6" y="6" width="52" height="66" style="fill:var(--paper)"/><rect class="f1" x="12" y="12" width="40" height="44" style="stroke-width:1.600"/><path transform="translate(18 20) scale(.7)" d="M20 33C9 25 3 19 3 11.500 3 6.500 7 3 11.500 3c3.400 0 6.500 1.900 8.500 5 2-3.100 5.100-5 8.500-5C33 3 37 6.500 37 11.500 37 19 31 25 20 33z" style="fill:var(--paper)"/><path class="ln" d="M14 64h36" style="stroke-width:2"/></svg>'
};
const STK_GROUPS = [
  ['Shapes', [['svg', 'spark'], ['svg', 'star'], ['svg', 'heart'], ['svg', 'bow'], ['svg', 'flower']]],
  ['Charms', [['svg', 'key'], ['svg', 'butterfly'], ['svg', 'locket'], ['svg', 'pearlbow'], ['svg', 'pin'], ['svg', 'clip'], ['svg', 'folder']]],
  ['Post', [['post', 'special delivery'], ['post', 'with love'], ['post', 'air mail'], ['rect', 'handle with care'], ['rect', 'fragile'], ['date', 'NOV 16'], ['svg', 'pstamp'], ['washi', 'air']]],
  ['Tape', [['tape', ''], ['washi', 'gingham'], ['washi', 'plaid'], ['washi', 'floral']]],
  ['Dot art', [['art', 'heart'], ['art', 'star'], ['art', 'bow'], ['art', 'flower']]],
  ['Labels', [['label', 'open for collabs'], ['label', 'PR friendly'], ['oval', 'new'], ['script', 'hello']]],
  ['Emoji', ['🎀', '✨', '🍓', '💌', '🧴', '📸', '🌷', '🫧', '💄', '🍵', '☁️', '🦋'].map(e => ['emoji', e])]
];
const STK_TEXT = ['label', 'oval', 'script', 'post', 'rect', 'date'];
function stkInner(s, x) {
  switch (s.t) {
    case 'svg': return SK[s.v] || '';
    case 'tape': return '<span class="stk-in"></span>';
    case 'washi': return `<span class="stk-in w-${s.v}"></span>`;
    case 'art': return `<span class="stk-in" style="--m:url(${x.asset('assets/dots-' + s.v + '.webp')})"></span>`;
    case 'img': { const r = rasterById(s.v); return r ? `<img src="${x.asset(r.file)}" alt="" draggable="false">` : ''; }
    case 'post': return postmark(s.id, s.v, '♡');
    case 'date': return postmark(s.id, 'posted with care', s.v);
    case 'rect': return `<svg viewBox="0 0 170 64"><rect x="3" y="3" width="164" height="58" rx="6" fill="none" stroke="currentColor" stroke-width="2.600"/><rect x="9" y="9" width="152" height="46" rx="3" fill="none" stroke="currentColor" stroke-width="1.300"/><text class="big" x="85" y="38" text-anchor="middle" textLength="${Math.min(136, 12 + s.v.length * 9.500)}" lengthAdjust="spacingAndGlyphs">${esc(s.v)}</text></svg>`;
    default: return `<span class="stk-in">${esc(s.v)}</span>`;
  }
}
function stkHTML(s, x) {
  const inner = stkInner(s, x); if (!inner) return '';
  const cls = s.t === 'svg' ? 't-svg' : (s.t === 'post' || s.t === 'date' || s.t === 'rect') ? 't-post' + (s.t === 'rect' ? ' wide' : '') : 't-' + s.t;
  return `<div class="stk ${cls}" style="left:${(+s.x).toFixed(2)}%;top:${(+s.y).toFixed(2)}%;--k:${s.k};--r:${s.r}deg${s.c ? `;--c:var(--${s.c})` : ''}"${x.edit ? ` data-stk="${s.id}"` : ' aria-hidden="true"'}>${inner}</div>`;
}

/* ---- the whole page ---- */
function renderSite(x) {
  const T = tplOn(), TR = (T && T.R) || {};
  const used = {}; state.sections.forEach(s => { const n = (used[s.type] = (used[s.type] || 0) + 1); s._a = s.type === 'hero' ? 'top' : s.type + (n > 1 ? '-' + n : ''); });
  /* a template builds the section types it has its own design for (tv); any other type falls back to the original look in the template's colours */
  const parts = state.sections.filter(s => !s.hidden).map(s => ({ s, tv: !!TR[s.type], html: TR[s.type] ? TR[s.type](s, x, K) : (R[s.type] || (() => ''))(s, x) })).filter(p => p.html);
  const bgs = parts.map(p => secBg(p.s, x));
  const sec = p => {
    const s = p.s, i = parts.indexOf(p), stk = state.stickers.filter(k => k.sec === s.id).map(k => stkHTML(k, x)).join(''), b = bgs[i], cls = (p.tv ? ' tv' : '') + b.cls;
    let style = b.style, at = '';
    if (T) { /* templates draw their own dividers: every section knows its own colour and its neighbours' */
      const pv = bgs[i - 1] || b, nx = bgs[i + 1] || b;
      style = ` style="${b.css.concat(['--sbg:' + b.col, '--pbg:' + pv.col, '--nbg:' + nx.col]).join(';')}"`;
      at = ` data-bg="${b.kind}" data-pbg="${i ? pv.kind : 'none'}" data-nbg="${bgs[i + 1] ? nx.kind : 'none'}"${b.dark ? ' data-dark' : ''}`;
    }
    if (s.type === 'contact') return `<footer class="sec contact${s.look === 'env' && !p.tv ? ' look-env' : ''}${cls}" data-type="contact" id="${s._a}" data-sid="${s.id}"${at}${style}>${p.html}${stk}</footer>`;
    return `<section class="sec ${s.type === 'hero' ? 'hero ' + (p.tv ? 'v-tpl' : 'v-' + state.theme.hero) : 'sec-' + s.type}${cls}" data-type="${s.type}"${s.type === 'hero' ? '' : ` id="${s._a}"`} data-sid="${s.id}"${at}${style}>${p.html}${stk}</section>`;
  };
  const navP = parts.filter(p => p.s.type !== 'hero' && p.s.type !== 'contact' && p.s.nav);
  const nav = navP.map(p => `<a href="#${p.s._a}"${x.E('s/' + p.s.id + '/nav')}>${esc(p.s.nav)}</a>`).join('');
  const main = parts.filter(p => p.s.type !== 'contact'), foot = parts.filter(p => p.s.type === 'contact');
  const bar = T && T.nav ? T.nav(navP.map(p => ({ href: '#' + p.s._a, label: p.s.nav, path: 's/' + p.s.id + '/nav', type: p.s.type })), x, K)
    : `<header class="bar"><div class="wrap"><a class="logo" href="#top"${x.E('g/name', 'logo')}>${logoHTML(state.name)}</a><nav aria-label="Sections">${nav}</nav><a class="btn sm" href="${mailto('Collab with ' + state.name)}">Email me</a></div></header>`;
  return bar +
    ICONS + `<main id="top">${main.map(sec).join('')}</main>${foot.map(sec).join('')}${foot.length ? '' : `<p class="minifoot">${CREDIT}</p>`}` +
    '<div class="cur" aria-hidden="true">play</div>' +
    '<dialog class="lb" closedby="any" aria-label="Video player"><button class="lb-b lb-x" type="button" aria-label="Close">&#10005;</button><div class="lb-in"><div class="lb-scr"><video playsinline controls></video><img class="lb-still" alt="" hidden></div>' +
    '<div class="lb-meta"><small class="lbl lb-lbl"></small><h3 class="lb-t"></h3><div class="lb-row"><a class="btn sm alt lb-link" target="_blank" rel="noopener" hidden></a></div>' +
    '<div class="lb-row"><button class="lb-b lb-prev" type="button" aria-label="Previous video">&#8592;</button><span class="n lb-n"></span><button class="lb-b lb-next" type="button" aria-label="Next video">&#8594;</button></div></div></div></dialog>';
}

/* =====================================================================================================
   4. STORAGE, PHOTOS, VIDEOS, ZIP + DOWNLOAD
   The draft (text + theme) and every photo / cover / loop / clip live in IndexedDB in this browser. Nothing is uploaded.
   ===================================================================================================== */
const DB = 'portfolio-template-v2';
let dbp = null, storeOk = true;
const MEDIA = new Map(); /* id -> { id, blob, kind, ext, url } */
function db() {
  return dbp || (dbp = new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('kv'); r.result.createObjectStore('media'); };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  }));
}
function idb(store, mode, fn) {
  return db().then(d => new Promise((res, rej) => {
    const tx = d.transaction(store, mode), rq = fn(tx.objectStore(store));
    tx.oncomplete = () => res(rq && rq.result); tx.onerror = tx.onabort = () => rej(tx.error);
  }));
}
function mediaUrl(id) { const m = MEDIA.get(id); if (!m) return ''; return m.url || (m.url = URL.createObjectURL(m.blob)); }
const EXT = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/svg+xml': 'svg', 'image/gif': 'gif', 'video/mp4': 'mp4', 'video/webm': 'webm', 'video/quicktime': 'mov' };
async function addMedia(blob, kind, name) {
  const id = uid('m'), ext = EXT[(blob.type || '').split(';')[0]] || (name && /\.([a-z0-9]{2,4})$/i.test(name) ? RegExp.$1.toLowerCase() : 'bin');
  MEDIA.set(id, { id, blob, kind, ext });
  try { await idb('media', 'readwrite', s => s.put({ id, blob, kind, ext }, id)); }
  catch (e) { if (storeOk) { storeOk = false; toast('This browser would not save that file. Download your site before you close the tab.'); } }
  return id;
}
const ser = () => JSON.stringify(state, (k, v) => k[0] === '_' ? undefined : v);
let saveT = 0;
function saveSoon() {
  clearTimeout(saveT); setStatus('Saving…');
  saveT = setTimeout(() => idb('kv', 'readwrite', s => s.put(ser(), 'draft')).then(() => setStatus('Draft saved in this browser'), () => setStatus('Could not save in this browser')), 350);
}
async function loadDraft() {
  try {
    const raw = await idb('kv', 'readonly', s => s.get('draft'));
    const keys = await idb('media', 'readonly', s => s.getAllKeys()), vals = await idb('media', 'readonly', s => s.getAll());
    if (raw) { const st = JSON.parse(raw); if (st && st.v === 2 && Array.isArray(st.sections)) { st.theme = Object.assign({}, BASE_THEME, st.theme); if (st.theme.bgPat === 'grid') st.theme.bgPat = 'none'; st.px = st.px || {}; st.page = st.page || {}; st.tpl = TEMPLATES.some(q => q.id === st.tpl) ? st.tpl : 'cherry'; st.topt = st.topt || {}; if (!st.bgv) { st.sections.forEach(q => { if (q.type === 'contact' && q.bg === 'page') q.bg = 'deep'; }); st.bgv = 1; } if (!st.fv) { st.sections.forEach(q => { if (q.type === 'about' && q.frame === 'camera' && !(q.photos || []).length) { q.frame = 'strip4'; q.frameF = q.frameF || { cap: st.name }; } }); st.fv = 1; } state = st; } }
    const json = raw || '';
    vals.forEach((m, i) => { if (json.includes('"' + keys[i] + '"')) MEDIA.set(keys[i], m); else idb('media', 'readwrite', s => s.delete(keys[i])).catch(() => {}); });
  } catch (e) { storeOk = false; }
}
async function wipeDraft() { try { await idb('kv', 'readwrite', s => s.clear()); await idb('media', 'readwrite', s => s.clear()); } catch (e) {} MEDIA.forEach(m => m.url && URL.revokeObjectURL(m.url)); MEDIA.clear(); }

/* ---- photos: shrink in the browser before storing ---- */
const toBlob = (c, type, q) => new Promise(res => c.toBlob(res, type, q));
async function loadBitmap(file) {
  if (window.createImageBitmap && file.type !== 'image/svg+xml') { try { return await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) {} }
  return new Promise((res, rej) => { const u = URL.createObjectURL(file), im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('That file is not a picture this browser can open.')); im.src = u; });
}
async function prepPhoto(file, max) {
  if (file.type === 'image/svg+xml') return { blob: file, alpha: true };
  const bm = await loadBitmap(file), w0 = bm.width || bm.naturalWidth, h0 = bm.height || bm.naturalHeight, k = Math.min(1, (max || 1400) / Math.max(w0, h0));
  const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w0 * k)); c.height = Math.max(1, Math.round(h0 * k));
  const g = c.getContext('2d'); g.drawImage(bm, 0, 0, c.width, c.height);
  let alpha = false;
  if (!/jpe?g/i.test(file.type)) { /* does it have a see-through background? look at a small copy */
    const s = document.createElement('canvas'); s.width = s.height = 64; const sg = s.getContext('2d', { willReadFrequently: true }); sg.drawImage(c, 0, 0, 64, 64);
    const d = sg.getImageData(0, 0, 64, 64).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] < 128) n++;
    alpha = n > 64 * 64 * .04;
  }
  let blob = await toBlob(c, 'image/webp', .86);
  if (!blob || blob.type !== 'image/webp') blob = alpha ? await toBlob(c, 'image/png') : await toBlob(c, 'image/jpeg', .86);
  return { blob, alpha, w: c.width, h: c.height };
}

/* ---- videos: from one clip make a cover (frame near 0.4 s) and a short silent loop (about 6 s, 360 x 640), in the browser ---- */
const MAX_CLIP = 30 * 1024 * 1024;
const LOOP_MIMES = ['video/mp4;codecs=avc1.42E01E', 'video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
function coverDraw(g, v, W, H) { const vw = v.videoWidth, vh = v.videoHeight; if (!vw || !vh) return; const s = Math.max(W / vw, H / vh), dw = vw * s, dh = vh * s; g.drawImage(v, (W - dw) / 2, (H - dh) / 2, dw, dh); }
function seekTo(v, t) {
  return new Promise(res => {
    if (Math.abs(v.currentTime - t) < .01 && v.readyState >= 2) return res();
    const to = setTimeout(res, 4000); v.addEventListener('seeked', () => { clearTimeout(to); res(); }, { once: true }); v.currentTime = t;
  });
}
function ticker(ms, fn) { /* a worker timer keeps going when the tab is in the background; plain timers are slowed there */
  let w = null, t = 0;
  try { w = new Worker(URL.createObjectURL(new Blob(['var t=setInterval(function(){postMessage(0)},' + ms + ');onmessage=function(){clearInterval(t);close()}'], { type: 'text/javascript' }))); w.onmessage = fn; w.onerror = () => { w = null; t = setInterval(fn, ms); }; }
  catch (e) { t = setInterval(fn, ms); }
  return () => { if (w) { try { w.postMessage(0); } catch (e) {} w.terminate(); } clearInterval(t); };
}
async function recordLoop(v, len, prog) {
  const W = 360, H = 640, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  if (!c.captureStream || !window.MediaRecorder) throw new Error('no-recorder');
  const mime = LOOP_MIMES.find(m => MediaRecorder.isTypeSupported(m)); if (!mime) throw new Error('no-format');
  let stream = c.captureStream(0), track = stream.getVideoTracks()[0];
  const req = track && track.requestFrame ? () => track.requestFrame() : stream.requestFrame ? () => stream.requestFrame() : null;
  if (!req) stream = c.captureStream(24);
  const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 1000000 }), chunks = [];
  rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  const stopped = new Promise((res, rej) => { rec.onstop = res; rec.onerror = () => rej(new Error('recorder')); });
  await seekTo(v, 0); coverDraw(g, v, W, H);
  rec.start(); if (req) req();
  const t0 = performance.now(); let lastT = -1, lastMove = t0, stepping = false, seeking = false;
  try { await v.play(); } catch (e) { stepping = true; }
  await new Promise(res => {
    const stop = ticker(1000 / 24, () => {
      const now = performance.now(), el = (now - t0) / 1000;
      if (!stepping) { if (v.currentTime !== lastT) { lastT = v.currentTime; lastMove = now; } else if (now - lastMove > 1200) { stepping = true; v.pause(); } }
      if (stepping && !seeking) { seeking = true; v.addEventListener('seeked', () => { seeking = false; }, { once: true }); setTimeout(() => { seeking = false; }, 600); v.currentTime = Math.min(Math.max(0, len - .05), el); }
      coverDraw(g, v, W, H); if (req) req();
      if (prog) prog(Math.min(1, el / len));
      if (el >= len || (!stepping && v.ended)) { stop(); res(); }
    });
  });
  v.pause(); rec.stop(); await stopped;
  const blob = new Blob(chunks, { type: mime.split(';')[0] });
  if (blob.size < 3000) throw new Error('empty');
  return blob;
}
async function processVideo(file, prog) {
  const url = URL.createObjectURL(file), v = document.createElement('video');
  v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
  v.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;pointer-events:none'; document.body.appendChild(v);
  try {
    await new Promise((res, rej) => {
      v.addEventListener('loadeddata', res, { once: true });
      v.addEventListener('error', () => rej(new Error('unreadable')), { once: true });
      setTimeout(() => rej(new Error('unreadable')), 20000); v.src = url; v.load();
    });
    const dur = isFinite(v.duration) ? v.duration : 0;
    prog && prog('Making the cover…');
    await seekTo(v, Math.min(.4, dur / 2 || 0));
    const c = document.createElement('canvas'); c.width = 540; c.height = 960; coverDraw(c.getContext('2d'), v, 540, 960);
    let cover = await toBlob(c, 'image/webp', .84); if (!cover || cover.type !== 'image/webp') cover = await toBlob(c, 'image/jpeg', .84);
    let loop = null, why = '';
    try { loop = await recordLoop(v, Math.max(1, Math.min(6, dur || 6)), p => prog && prog('Making the preview loop… ' + Math.round(p * 100) + '%')); } catch (e) { why = e.message || 'failed'; }
    return { cover, loop, why, full: file.size <= MAX_CLIP ? file : null, dur, w: v.videoWidth, h: v.videoHeight };
  } finally { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); URL.revokeObjectURL(url); }
}

/* ---- zip: store-only (no compression; photos and videos are already compressed) with CRC32 ---- */
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(u8) { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
async function makeZip(files) {
  const enc = new TextEncoder(), parts = [], central = []; let off = 0;
  const d = new Date(), time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  for (const f of files) {
    const u8 = f.data instanceof Uint8Array ? f.data : new Uint8Array(await f.data.arrayBuffer()), name = enc.encode(f.name), crc = crc32(u8);
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(10, time, true); lh.setUint16(12, date, true);
    lh.setUint32(14, crc, true); lh.setUint32(18, u8.length, true); lh.setUint32(22, u8.length, true); lh.setUint16(26, name.length, true);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(12, time, true); ch.setUint16(14, date, true);
    ch.setUint32(16, crc, true); ch.setUint32(20, u8.length, true); ch.setUint32(24, u8.length, true); ch.setUint16(28, name.length, true); ch.setUint32(42, off, true);
    parts.push(lh.buffer, name, u8); central.push(ch.buffer, name); off += 30 + name.length + u8.length;
  }
  const cd = central.reduce((n, p) => n + p.byteLength, 0), end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, cd, true); end.setUint32(16, off, true);
  return new Blob([...parts, ...central, end.buffer], { type: 'application/zip' });
}

/* ---- the downloaded site: one index.html (look + runtime inlined, no editor code) + media/ ---- */
const fetchText = u => fetch(u, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(u); return r.text(); });
const viewCtx = (url, asset) => mkCtx(false, url, asset);
function pageStyle(x) {
  const d = derive(state.theme), st = bgLayers(state.page, d.c.bg, d.on(d.c.bg), x);
  if (tplOn()) { const h = state.sections.find(q => !q.hidden); if (h) { const col = bgColor(h.bg || 'page', d); st.push('--hbg:' + col, '--hfg:' + d.on(col), '--hacc:' + d.acc(col)); } } /* the first section's colour, for a template's top bar */
  return st.join(';');
}
async function buildDoc(url, asset) {
  const x = viewCtx(url, asset), body = renderSite(x), vars = themeCss(state.theme, asset), ps = pageStyle(x);
  const T = tplOn(); /* only the template in use travels with the download */
  const [css, js, tcss, tjs] = await Promise.all([fetchText('site.css'), fetchText('site.js'), T ? fetchText('styles/' + state.tpl + '.css') : '', T ? fetchText('styles/' + state.tpl + '.js') : '']);
  const hero = state.sections.find(q => q.type === 'hero') || {}, nm = state.name.trim() || 'Portfolio';
  const title = nm + (hero.tag ? ' | ' + hero.tag : ''), descr = (hero.lede || (hero.head ? hero.head.t.replace(/\n/g, ' ') : '') || title).slice(0, 200);
  const icon = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='16' fill='${state.theme.c.soft}'/><text x='32' y='45' font-family='Arial,sans-serif' font-size='38' font-weight='800' text-anchor='middle' fill='${derive(state.theme).on(state.theme.c.soft)}'>${esc(nm[0].toLowerCase())}</text></svg>`);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(descr)}">
<meta name="theme-color" content="${state.theme.c.bg}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(descr)}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="${icon}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${esc(fontUrl(fontFamilies(state.theme)))}" rel="stylesheet">
<style>
html{scroll-behavior:smooth}body{margin:0}
${css}
${tcss}
${vars}
${x.tw.join('\n')}
</style>
</head>
<body>
<div class="${themeClasses(state.theme)}" id="site"${ps ? ` style="${ps}"` : ''}>${body}</div>
<script>
${(js + '\n' + tjs).replace(/<\/script/gi, '<\\/script')}
PortfolioSite.init(document.getElementById('site'));
</script>
</body>
</html>
`;
}
async function buildExport() {
  const names = new Map(), count = {}, assets = new Map();
  const url = id => { const m = MEDIA.get(id); if (!m) return ''; if (!names.has(id)) { const k = m.kind || 'file'; count[k] = (count[k] || 0) + 1; names.set(id, 'media/' + k + '-' + count[k] + '.' + m.ext); } return names.get(id); };
  const asset = p => { const n = 'media/' + p.split('/').pop(); assets.set(p, n); return n; };
  const doc = await buildDoc(url, asset);
  const files = [{ name: 'index.html', data: new TextEncoder().encode(doc) }];
  names.forEach((n, id) => files.push({ name: n, data: MEDIA.get(id).blob }));
  for (const [p, n] of assets) { try { const r = await fetch(p); if (r.ok) files.push({ name: n, data: await r.blob() }); } catch (e) {} }
  return { blob: await makeZip(files), files: files.map(f => f.name), doc };
}
function leftOut() { /* what the download will skip because it is still a stand-in */
  let v = 0, p = 0;
  state.sections.filter(s => !s.hidden).forEach(s => {
    if (s.type === 'videos' || s.type === 'campaign') v += s.items.filter(i => !isReal(i)).length;
    if (s.type === 'photos') p += s.items.filter(i => !i.photo).length;
    if (s.type === 'about' && !(s.photos || []).length) p++;
  });
  if (!state.photo) p++;
  const sample = [];
  if (/^you@email\.com$/i.test(state.email.trim())) sample.push('the email');
  if (Object.keys(state.socials).some(k => /yourhandle/i.test(state.socials[k]))) sample.push('the social links');
  if (/^your name$/i.test(state.name.trim())) sample.push('the name');
  return { v, p, sample };
}

/* =====================================================================================================
   5. EDITOR CHROME
   One idea throughout: point at something to see what it is, click to select it, and its toolbar appears.
   ===================================================================================================== */
let editing = true, selStk = null, sel = null, openP = '', adj = null, camIdx = 0, drag = null, UI = {}, dragJust = false;
const brandSel = {}, hist = [], fut = [];
let snap = '';
const editCtx = () => mkCtx(true, mediaUrl, p => p);
const PT = (() => { const d = document.createElement('div'); d.setAttribute('contenteditable', 'plaintext-only'); return d.contentEditable === 'plaintext-only'; })();
function setStatus(t) { const el = $('#edSave'); if (el) el.textContent = t; }
let toastT = 0;
function toast(msg) { const t = $('#edToast'); if (!t) return; t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 3800); }
const secById = id => state.sections.find(s => s.id === id);
function ref(path) { const p = path.split('/'); let o; if (p[0] === 'g') { o = state; p.shift(); } else { o = secById(p[1]); p.splice(0, 2); } const last = p.pop(); for (const k of p) o = o[k]; return [o, last]; }
const getP = path => { const [o, k] = ref(path); return o[k]; };
const setP = (path, v) => { const [o, k] = ref(path); o[k] = v; };
const secOfPath = path => path[0] === 's' ? secById(path.split('/')[1]) : null;
const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

function commit(quiet) {
  let now = ser(); if (now === snap) return;
  if (!quiet && !state.ed) { state.ed = 1; now = ser(); } /* ed: the customer has changed something (a template switch then asks first) */
  hist.push(snap); if (hist.length > 80) hist.shift(); fut.length = 0; snap = now; saveSoon(); syncTop(); checklist();
}
function timeTravel(from, to) {
  if (!from.length) return; to.push(snap); snap = from.pop(); state = JSON.parse(snap); selStk = null; sel = null;
  if (adj) { try { adj.info = photoInfo(adj.spec); } catch (e) { adj = null; photoBar.hidden = true; document.body.classList.remove('ed-adjusting'); } }
  applyTheme(); paint(); saveSoon(); syncTop(); refreshPanel(); closePop(); if (adj) drawPhotoBar();
}
function syncTop() { $('#edUndo').disabled = !hist.length; $('#edRedo').disabled = !fut.length; }

function applyTheme() {
  $('#edTheme').textContent = themeCss(state.theme, p => p);
  const u = fontUrl(fontFamilies(state.theme)), l = $('#edFonts'); if (l.getAttribute('href') !== u) l.href = u;
}
function setSw() { site.style.setProperty('--sw', (site.clientWidth / Math.max(1, innerWidth) * 1).toFixed(4) + 'vw'); }
function caretEnd(el) { try { const r = document.createRange(); r.selectNodeContents(el); r.collapse(false); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } catch (e) {} }
function paint() {
  const act = document.activeElement, fp = act && site.contains(act) && act.dataset && act.dataset.e, keep = sel && sel.path;
  hideBars();
  const x = editing ? editCtx() : viewCtx(mediaUrl, p => p);
  site.className = themeClasses(state.theme) + (editing ? ' ed-on' : '');
  site.innerHTML = renderSite(x);
  site.style.cssText = pageStyle(x); setSw();
  $('#edTw').textContent = x.tw.join('\n');
  if (editing) decorate();
  window.PortfolioSite.init(site, { editing, ui: UI });
  if (!editing) return;
  if (fp) { const el = site.querySelector('[data-e="' + fp + '"]'); if (el) { el.focus(); caretEnd(el); } }
  else if (keep) { const el = site.querySelector(`[data-e="${keep}"],[data-mv="${keep}"]`); if (el) select(el, true); }
  if (selStk) selectStk(selStk);
  if (adj) markAdj();
}
const ADD = { vid: 'video', cvid: 'video', tab: 'tab', brand: 'brand', note: 'note', rate: 'rate card', tag: 'add-on', niche: 'niche', row: 'row', point: 'sticky note', photo: 'photo', svc: 'service', num: 'number' };
const INLINE = { tab: 1, brand: 1, tag: 1 };
function decorate() {
  $$('[data-e]', site).forEach(el => { el.contentEditable = (el.dataset.k === 'list' || !PT) ? 'true' : 'plaintext-only'; el.spellcheck = false; });
  const main = state.sections.filter(s => !s.hidden && s.type !== 'contact');
  $$('.sec', site).forEach(sec => {
    const s = secById(sec.dataset.sid); if (!s) return;
    const bar = document.createElement('div'); bar.className = 'ed-secbar'; bar.contentEditable = 'false';
    const fixed = s.type === 'hero' || s.type === 'contact';
    bar.innerHTML = `<span>${esc(typeName(s.type))}</span><button type="button" data-sa="bg">Background</button><button type="button" data-sa="opt">Layout</button>` +
      (fixed ? '' : '<button type="button" data-sa="up" aria-label="Move section up" title="Move up">↑</button><button type="button" data-sa="down" aria-label="Move section down" title="Move down">↓</button><button type="button" data-sa="dup" title="Duplicate this section">Duplicate</button>') +
      (s.type === 'hero' ? '' : '<button type="button" data-sa="hide">Hide</button><button type="button" data-sa="del" aria-label="Delete section" title="Delete">✕</button>');
    sec.appendChild(bar);
    if (s.type !== 'contact') { const plus = document.createElement('button'); plus.type = 'button'; plus.className = 'ed-plus'; plus.dataset.plus = s.id; plus.title = 'Add a section here'; plus.setAttribute('aria-label', 'Add a section here'); plus.textContent = '+'; sec.appendChild(plus); }
  });
  $$('[data-list]', site).forEach(box => {
    const b = document.createElement('button'), lt = box.dataset.lt; b.type = 'button'; b.className = 'ed-add'; b.dataset.add = box.dataset.list; b.dataset.lt = lt; b.textContent = '+ ' + ((tplOn() && (tplOn().addLabel || {})[lt]) || ADD[lt] || 'item');
    if (INLINE[lt]) box.appendChild(b); else box.after(b);
  });
}

/* ---------- reading text back from the page ---------- */
const MULTI = { lines: 1, paras: 1, list: 1, multi: 1 };
function txtOf(el) { /* the text as typed (innerText would hand back the lowercase / uppercase the page shows) */
  let out = ''; const lines = el.dataset.k === 'lines';
  const walk = n => {
    if (n.nodeType === 3) { out += n.data; return; } if (n.nodeType !== 1) return;
    if (n.tagName === 'BR') { out += '\n'; return; }
    const block = /^(P|DIV|LI)$/.test(n.tagName) || (lines && n.tagName === 'SPAN' && n.parentNode === el);
    if (block && out && !out.endsWith('\n')) out += '\n';
    n.childNodes.forEach(walk);
    if (block && !out.endsWith('\n')) out += '\n';
  };
  el.childNodes.forEach(walk); return out.replace(/ /g, ' ');
}
const oneLine = el => txtOf(el).replace(/\s*\n\s*/g, ' ').trim();
const manyLines = el => txtOf(el).split('\n').map(s => s.trim()).filter(Boolean).join('\n');
function readEl(el) {
  const k = el.dataset.k || '', cur = getP(el.dataset.e);
  if (k === 'head' || k === 'lines') { const t = k === 'head' ? oneLine(el) : manyLines(el), em = $('em.hl', el); let hl = em ? em.textContent.trim() : (cur.hl || ''); if (!hl || !t.includes(hl)) hl = ''; return { t, hl }; }
  if (k === 'quote') { const t = oneLine(el), m = $('mark', el); let mark = m ? m.textContent.trim() : (cur.mark || ''); if (!mark || !t.includes(mark)) mark = ''; return { t, mark }; }
  if (k === 'paras' || k === 'multi') return manyLines(el);
  if (k === 'list') { const li = $$('li', el).map(l => l.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean); return li.length ? li : manyLines(el).split('\n').filter(Boolean); }
  return oneLine(el);
}
function fillEl(el) {
  const k = el.dataset.k || '', v = getP(el.dataset.e);
  if (k === 'head') el.innerHTML = headHTML(v); else if (k === 'lines') el.innerHTML = linesHTML(v); else if (k === 'quote') el.innerHTML = quoteHTML(v);
  else if (k === 'paras') el.innerHTML = parasHTML(v); else if (k === 'list') el.innerHTML = listHTML(v); else if (k === 'logo') el.innerHTML = logoHTML(v); else el.textContent = v;
}
let paintT = 0;
function commitText(el) {
  if (!el.isConnected || !el.dataset.e) return;
  let val; try { val = readEl(el); } catch (e) { return; }
  const path = el.dataset.e, k = el.dataset.k || '', same = JSON.stringify(val) === JSON.stringify(getP(path));
  if (!same) { setP(path, val); commit(); }
  if (!same && (k === 'rr' || k === 'logo' || path[0] === 'g')) { clearTimeout(paintT); paintT = setTimeout(paint, 0); }
  else if (k && k !== 'rr') fillEl(el);
}
site.addEventListener('focusin', e => { const el = e.target.closest && e.target.closest('[data-e]'); if (el && editing) select(el); });
site.addEventListener('focusout', e => { const el = e.target.closest && e.target.closest('[data-e]'); if (el && editing) commitText(el); });
site.addEventListener('input', e => { const el = e.target.closest && e.target.closest('[data-e]'); if (el && sel && sel.el === el && (el.dataset.k === 'head' || el.dataset.k === 'lines')) drawBar(); });
site.addEventListener('keydown', e => {
  const el = e.target.closest && e.target.closest('[data-e]'); if (!el || !editing) return;
  if (e.key === 'Enter' && !MULTI[el.dataset.k || '']) { e.preventDefault(); el.blur(); }
  if (e.key === 'Escape') { el.blur(); deselect(); }
  if (e.key === ' ' && el.closest('[role=button]')) e.stopPropagation();
});
site.addEventListener('paste', e => {
  const el = e.target.closest && e.target.closest('[data-e]'); if (!el || el.contentEditable === 'plaintext-only') return;
  e.preventDefault(); const t = (e.clipboardData || window.clipboardData).getData('text/plain'); document.execCommand('insertText', false, t);
});

/* ---------- selection + the one context toolbar (text, items, blocks) ---------- */
const bar = $('#edBar'), stkBar = $('#edStkBar'), hov = $('#edHov'), guide = $('#edGuide');
const NAMES = [['.rate', 'Rate card'], ['.bnote', 'Note'], ['.vid', 'Phone'], ['.bx-card', 'Phone'], ['.sticky', 'Sticky note'], ['.pol', 'Photo'], ['.svc', 'Service'], ['.receipt', 'Profile card'], ['.brief', 'Brief'], ['.cam', 'Camera'],
  ['.stage,.b-photo,.bigphoto,.pc-stamp', 'Photo'], ['.lgb', 'Brand'], ['.tab', 'Tab'], ['.addons .tag', 'Add-on'], ['.n-it', 'Niche'], ['.rc-row', 'Row'], ['.num-it', 'Number'], ['.btn', 'Button'], ['.sticker,.bigtag', 'Label'], ['[data-img]', 'Photo']];
function nameOf(el) {
  if (el.dataset.stk) return 'Sticker';
  if (el.dataset.e && !el.matches('.btn,.sticker,.tag,.bigtag')) return el.dataset.k === 'head' || el.dataset.k === 'lines' || /^H[1-3]$/.test(el.tagName) ? 'Heading' : 'Text';
  const T = tplOn(), n = ((T && T.names) || []).concat(NAMES).find(q => el.matches(q[0])); return n ? n[1] : 'Item';
}
const words = t => [...new Set(t.split(/\s+/).map(w => w.replace(/^[^\w@#$]+|[^\w%+]+$/g, '')).filter(w => w.length > 1))];
function placeBar(b, el, above) {
  if (!el || !el.isConnected) return; const r = el.getBoundingClientRect(), w = b.offsetWidth, h = b.offsetHeight, top = 52, low = innerHeight - h - (adj ? 150 : 84);
  let y = above ? r.top - h - 8 : r.bottom + 8; if (y < top) y = r.bottom + 8; y = Math.max(top, Math.min(low, y));
  b.style.left = Math.max(6, Math.min(innerWidth - w - 6, r.left + r.width / 2 - w / 2)) + 'px'; b.style.top = y + 'px';
}
function select(el, quiet) {
  const t = el.closest('[data-e]'), m = el.closest('[data-mv]'), it = el.closest('[data-item]'), tgt = t || m || it; if (!tgt) return;
  $$('.ed-cur', site).forEach(q => q.classList.remove('ed-cur'));
  sel = { el: tgt, path: t ? t.dataset.e : m ? m.dataset.mv : '', text: !!t, item: it && it.closest('[data-list]') ? it : null };
  if (!t) tgt.classList.add('ed-cur');
  drawBar(); if (!quiet) hov.hidden = true;
}
function deselect() { $$('.ed-cur', site).forEach(q => q.classList.remove('ed-cur')); sel = null; bar.hidden = true; guide.hidden = true; }
function hideBars() { bar.hidden = true; stkBar.hidden = true; hov.hidden = true; guide.hidden = true; $$('.ed-h').forEach(h => { h.hidden = true; }); sel = null; }
function drawBar() {
  if (!sel || !sel.el.isConnected) { bar.hidden = true; return; }
  const el = sel.el, k = el.dataset.k || '', t = sel.path ? twGet(sel.path) || {} : null; let h = `<span class="ed-what">${nameOf(el)}</span>`;
  if (t) {
    const blocky = sel.text && !el.matches('.btn,.sticker,.tag,.pill,.seal,.tab span,.wm,.lbl,.bigtag,code,dt,dd,small,b,span');
    h += '<button type="button" class="ed-mv" data-b="mv" title="Drag to move it">✥ Move</button>' +
      `<button type="button" data-b="s-" aria-label="Smaller" title="Smaller">A−</button><input type="range" data-b="fs" min="0.5" max="2.5" step="0.05" value="${t.fs || 1}" aria-label="Size"><button type="button" data-b="s+" aria-label="Bigger" title="Bigger">A+</button>` +
      (blocky ? ['left', 'center', 'right'].map(a => `<button type="button" data-b="al" data-v="${a}" aria-pressed="${t.al === a}" aria-label="Align ${a}" title="Align ${a}"><i class="ed-al ${a}"></i></button>`).join('') : '') +
      '<button type="button" data-b="rs" title="Back to where and how big it was">Reset</button>';
  }
  if (sel.item) {
    const lt = sel.item.closest('[data-list]').dataset.lt;
    const extra = { vid: '<button type="button" data-b="video">Video</button>', cvid: '<button type="button" data-b="video">Video</button>', brand: '<button type="button" data-b="logo">Logo</button><button type="button" data-b="video">Video</button>',
      note: '<button type="button" data-b="note">Options</button>', rate: '<button type="button" data-b="feat" title="Make this the featured card">★</button>', photo: '<button type="button" data-b="photo">Photo</button>' }[lt] || '';
    const T = tplOn(), more = T && T.itemBar ? T.itemBar(lt, secOfPath(sel.item.closest('[data-list]').dataset.list), K) || '' : ''; /* a template's own buttons: data-b="t:name" */
    h += '<i class="ed-sep"></i><button type="button" data-b="prev" aria-label="Move earlier" title="Move earlier">←</button><button type="button" data-b="next" aria-label="Move later" title="Move later">→</button>' + extra + more + '<button type="button" data-b="del" aria-label="Remove" title="Remove">✕</button>';
  }
  if (sel.text && (k === 'head' || k === 'lines')) { const v = readEl(el); h += '<span class="ed-row"><span>Highlight word</span>' + words(v.t).map(w => `<button type="button" data-b="hl" data-w="${esc(w)}" aria-pressed="${w === v.hl}">${esc(w)}</button>`).join('') + '<button type="button" data-b="hl" data-w="">none</button></span>'; }
  if (sel.text && k === 'quote') h += '<span class="ed-row"><span>Select words, then</span><button type="button" data-b="mark">Highlight them</button><button type="button" data-b="unmark">Clear</button></span>';
  bar.innerHTML = h; bar.hidden = false; placeBar(bar, el, true);
}
function twLive(path) {
  const t = twGet(path) || {};
  $$(`[data-e="${path}"],[data-mv="${path}"]`, site).forEach(el => {
    el.setAttribute('data-tw', 'x'); el.style.setProperty('--dx', +t.dx || 0); el.style.setProperty('--dy', +t.dy || 0); el.style.setProperty('--zm', +t.fs || 1);
    el.style.zoom = t.fs || ''; el.style.textAlign = t.al || ''; el.style.marginInline = t.al ? (t.al === 'center' ? 'auto' : t.al === 'right' ? 'auto 0' : '0 auto') : '';
  });
}
function setTw(patch, final) { if (!sel || !sel.path) return; twSet(sel.path, patch); twLive(sel.path); if (final) window.PortfolioSite.clamp(); placeBar(bar, sel.el, true); if (final) commit(); }
function startMove(e) {
  if (!sel || !sel.path) return; e.preventDefault();
  const el = sel.el, path = sel.path, sec = el.closest('.sec') || site, wrap = el.closest('.wrap') || sec, t0 = Object.assign({ dx: 0, dy: 0 }, twGet(path) || {});
  /* how many pixels one unit moves this element (measured, because size changes scale it) */
  el.style.setProperty('--fx', '0px'); el.style.setProperty('--fy', '0px');
  const a = el.getBoundingClientRect(); el.style.setProperty('--dx', (+t0.dx || 0) + 10); el.setAttribute('data-tw', el.getAttribute('data-tw') || 'x');
  const unit = Math.max(.5, Math.abs(el.getBoundingClientRect().left - a.left) / 10 || site.clientWidth / 100); el.style.setProperty('--dx', +t0.dx || 0);
  const r0 = el.getBoundingClientRect(), sr = sec.getBoundingClientRect(), wr = wrap.getBoundingClientRect(), cs = getComputedStyle(wrap);
  const wl = wr.left + parseFloat(cs.paddingLeft), wrr = wr.right - parseFloat(cs.paddingRight), sx = e.clientX, sy = e.clientY, sy0 = scrollY; let moved = false;
  const clamp = (v, lo, hi) => lo > hi ? v : Math.max(lo, Math.min(hi, v));
  const move = ev => {
    let dx = ev.clientX - sx, dy = ev.clientY - sy + (scrollY - sy0); moved = true;
    dx = clamp(dx, Math.max(4, sr.left) - r0.left, Math.min(innerWidth - 4, sr.right) - r0.right); dy = clamp(dy, sr.top - r0.top, sr.bottom - r0.bottom);
    let gx = null; const cx = r0.left + r0.width / 2 + dx, mid = (wl + wrr) / 2;
    if (!ev.altKey) { if (Math.abs(cx - mid) < 7) { dx += mid - cx; gx = mid; } else if (Math.abs(r0.left + dx - wl) < 7) { dx = wl - r0.left; gx = wl; } else if (Math.abs(r0.right + dx - wrr) < 7) { dx = wrr - r0.right; gx = wrr; } }
    guide.hidden = gx == null; if (gx != null) { const q = sec.getBoundingClientRect(); guide.style.cssText = `left:${gx}px;top:${Math.max(0, q.top)}px;height:${Math.min(innerHeight, q.bottom) - Math.max(0, q.top)}px`; }
    twSet(path, { dx: (+t0.dx || 0) + dx / unit, dy: (+t0.dy || 0) + dy / unit }); twLive(path); placeBar(bar, el, true);
  };
  const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); guide.hidden = true; window.PortfolioSite.clamp(); placeBar(bar, el, true); if (moved) commit(); if (dragJust) setTimeout(() => { dragJust = false; }, 60); };
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
}
bar.addEventListener('pointerdown', e => { if (e.target.closest('[data-b=mv]')) startMove(e); });
site.addEventListener('pointerdown', e => {
  if (!editing || adj || e.button) return; const el = e.target.closest('[data-drag]'); if (!el || !el.dataset.mv || e.target.closest('[data-e]')) return;
  const sx = e.clientX, sy = e.clientY, id = e.pointerId;
  const off = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', off); removeEventListener('pointercancel', off); };
  const mv = ev => { if (ev.pointerId !== id || Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return; off(); select(el); dragJust = true; setTimeout(() => { dragJust = false; }, 700); startMove(e); };
  addEventListener('pointermove', mv); addEventListener('pointerup', off); addEventListener('pointercancel', off);
});
bar.addEventListener('mousedown', e => { if (!e.target.closest('input')) e.preventDefault(); });
bar.addEventListener('input', e => { if (e.target.dataset.b === 'fs') setTw({ fs: +e.target.value }); });
bar.addEventListener('change', e => { if (e.target.dataset.b === 'fs') setTw({ fs: +e.target.value }, true); });
bar.addEventListener('click', e => {
  const b = e.target.closest('[data-b]'); if (!b || !sel) return; const a = b.dataset.b, el = sel.el, t = sel.path ? twGet(sel.path) || {} : {};
  if (a === 's-' || a === 's+') { const fs = Math.max(.5, Math.min(2.5, +((t.fs || 1) + (a === 's+' ? .1 : -.1)).toFixed(2))); setTw({ fs }, true); const sl = $('[data-b=fs]', bar); if (sl) sl.value = fs; return; }
  if (a === 'al') { setTw({ al: t.al === b.dataset.v ? '' : b.dataset.v }, true); drawBar(); return; }
  if (a === 'rs') { setTw({ dx: 0, dy: 0, fs: 1, al: '' }, true); drawBar(); return; }
  if (a === 'hl' || a === 'mark' || a === 'unmark') {
    const path = el.dataset.e, v = readEl(el);
    if (a === 'hl') v.hl = b.dataset.w === v.hl ? '' : b.dataset.w;
    if (a === 'unmark') v.mark = '';
    if (a === 'mark') { const s = getSelection(), q = s && el.contains(s.anchorNode) ? s.toString().replace(/\s+/g, ' ').trim() : ''; if (!q || !v.t.includes(q)) { toast('Select a few words inside the quote first.'); return; } v.mark = q; }
    setP(path, v); commit(); fillEl(el); drawBar(); return;
  }
  if (sel.item && a.indexOf('t:') === 0) { const T = tplOn(), box = sel.item.closest('[data-list]'), path = box.dataset.list; if (T && T.itemAct) T.itemAct(a.slice(2), { lt: box.dataset.lt, path, i: +sel.item.dataset.item, arr: getP(path), s: secOfPath(path), el: sel.item }, K); return; }
  if (sel.item) itemAction(a);
});
function itemAction(a) {
  const it = sel.item, box = it.closest('[data-list]'), path = box.dataset.list, lt = box.dataset.lt, arr = getP(path), i = +it.dataset.item, s = secOfPath(path);
  if (a === 'prev' || a === 'next') {
    const j = i + (a === 'prev' ? -1 : 1); if (j < 0 || j >= arr.length) return; arr.splice(j, 0, arr.splice(i, 1)[0]); if (lt === 'brand') brandSel[s.id] = j; sel = null; commit(); paint();
    const n = $$(`[data-item="${j}"]`, site).find(q => q.closest('[data-list]') && q.closest('[data-list]').dataset.list === path); if (n) select(n); return;
  }
  if (a === 'del') {
    const T = tplOn();
    if (lt === 'tab' && T && T.needCat && arr.length < 2) { toast('Keep at least one folder: your videos live in it.'); return; }
    const gone = arr.splice(i, 1)[0];
    if (lt === 'tab') { /* its videos stay: they keep their other tabs; where a video must be in one to show, it moves to the first that is left */
      let moved = 0; s.items.forEach(v => { const had = catsOf(v); if (!had.includes(gone.id)) return; const left = had.filter(c => c !== gone.id); if (!left.length && T && T.needCat && arr[0]) { left.push(arr[0].id); moved++; } setCats(v, left); });
      if (UI[s.id]) delete UI[s.id].open;
      if (moved) toast(moved + (moved > 1 ? ' videos' : ' video') + ' moved to “' + arr[0].label + '”. Undo brings the folder back.');
    } if (lt === 'brand') brandSel[s.id] = 0; if (s.tw) Object.keys(s.tw).forEach(k => { if (k.indexOf(path.split('/').slice(2).join('/') + '/') === 0) delete s.tw[k]; }); sel = null; commit(); paint(); return;
  }
  if (a === 'feat') { arr.forEach((r, k) => { r.feat = k === i ? !r.feat : false; }); commit(); paint(); return; }
  if (a === 'video') { openVideo(lt === 'brand' ? `${path}/${i}/video` : `${path}/${i}`, lt === 'brand' ? arr[i].name : ''); return; }
  if (a === 'photo') { openPhoto(`one:${path}/${i}/photo`); return; }
  if (a === 'logo') { openLogo(`${path}/${i}/logo`); return; }
  if (a === 'note') openNote(`${path}/${i}`);
}
/* pointing at something shows what it is */
site.addEventListener('mouseover', e => {
  if (!editing || drag) return; const el = e.target.closest('[data-e],[data-item],[data-mv],[data-img],[data-stk]');
  if (!el || (sel && sel.el === el)) { hov.hidden = true; return; }
  const r = el.getBoundingClientRect(); hov.textContent = nameOf(el); hov.hidden = false;
  hov.style.left = Math.max(4, Math.min(innerWidth - 90, r.left)) + 'px'; hov.style.top = Math.max(50, r.top - 20) + 'px';
});
site.addEventListener('mouseleave', () => { hov.hidden = true; });

/* ---------- clicks on the page while editing ---------- */
site.addEventListener('click', e => {
  if (!editing) return; const t = e.target;
  if (t.closest('.ed-secbar,.ed-add,.ed-plus')) return;
  if (t.closest('a[href]')) e.preventDefault();
  const stop = () => { e.preventDefault(); e.stopPropagation(); };
  if (dragJust) { dragJust = false; stop(); return; } /* the click that ends a drag is not a click */
  if (adj) { if (adjBox(t)) { stop(); return; } closePhotoBar(); }
  if (t.closest('[data-stk]')) { stop(); return; }
  if (t.closest('[data-soc]')) { stop(); openLinks(); return; }
  const pick = t.closest('[data-e],[data-item],[data-mv]'); if (pick) select(pick); else deselect();
  if (t.closest('[data-e]')) return;
  const vd = t.closest('.vid'); if (vd && t.closest('.th')) { stop(); openVideo(vd.dataset.vid); return; }
  const bc = t.closest('.bx-card'); if (bc) { stop(); const on = $('.lgb[aria-pressed=true]', bc.closest('.bx')), i = on ? +on.dataset.item : 0, P = bc.dataset.bxvid; brandSel[P.split('/')[1]] = i; openVideo(`${P}/items/${i}/video`, getP(`${P}/items/${i}/name`)); return; }
  const im = t.closest('[data-img]'); if (im) { stop(); openPhoto(im.dataset.img); return; }
  const lg = t.closest('.lgb'); if (lg) brandSel[lg.closest('.sec').dataset.sid] = +lg.dataset.item;
  if (t.closest('.note-go')) stop();
}, true);
site.addEventListener('click', e => {
  if (!editing) return;
  const sa = e.target.closest('[data-sa]'); if (sa) { secAction(sa.closest('.sec').dataset.sid, sa.dataset.sa); return; }
  const pl = e.target.closest('.ed-plus'); if (pl) { openAdd(pl.dataset.plus); return; }
  const ad = e.target.closest('.ed-add'); if (ad) addItem(ad.dataset.add, ad.dataset.lt);
});

/* ---------- sections ---------- */
function moveSec(id, d) {
  const a = state.sections, i = a.findIndex(s => s.id === id), j = i + d;
  if (i < 0 || j < 1 || j >= a.length || a[j].type === 'contact' || a[j].type === 'hero') return;
  a.splice(j, 0, a.splice(i, 1)[0]); commit(); paint(); refreshPanel();
  const el = site.querySelector(`[data-sid="${id}"]`); if (el) el.scrollIntoView({ block: 'center' });
}
function reId(o) { /* fresh ids for a copy, keeping tab links */
  const map = {}; const walk = v => { if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object') { if (typeof v.id === 'string') { const n = uid(v.id[0]); map[v.id] = n; v.id = n; } Object.keys(v).forEach(k => walk(v[k])); } };
  walk(o); const fix = v => { if (Array.isArray(v)) v.forEach(fix); else if (v && typeof v === 'object') Object.keys(v).forEach(k => { if ((k === 'cat' || k === 'vid') && map[v[k]]) v[k] = map[v[k]]; else fix(v[k]); }); }; fix(o); return o;
}
const DEF_BG = { brands: 'band', love: 'band', photos: 'band', profile: 'band' };
function secAction(id, a) {
  const s = secById(id); if (!s) return;
  if (a === 'up') moveSec(id, -1); if (a === 'down') moveSec(id, 1);
  if (a === 'hide') { s.hidden = true; delete s.hidBy; commit(); paint(); refreshPanel(); toast('Section hidden. Bring it back from Sections.'); }
  if (a === 'show') { s.hidden = false; delete s.hidBy; commit(); paint(); refreshPanel(); }
  if (a === 'del') { if (s.type === 'hero') return; state.sections = state.sections.filter(q => q.id !== id); state.stickers = state.stickers.filter(k => k.sec !== id); commit(); paint(); refreshPanel(); closePop(); if (openP === 'bg') closePanel(); toast('Section deleted. Undo brings it back.'); }
  if (a === 'dup') {
    if (s.type === 'hero' || s.type === 'contact') return; const old = s.id, c = reId(clone(JSON.parse(JSON.stringify(s, (k, v) => k[0] === '_' ? undefined : v))));
    state.sections.splice(state.sections.indexOf(s) + 1, 0, c); state.stickers.filter(k => k.sec === old).forEach(k => state.stickers.push(Object.assign({}, k, { id: uid('k'), sec: c.id })));
    commit(); paint(); refreshPanel(); const el = site.querySelector(`[data-sid="${c.id}"]`); if (el) el.scrollIntoView({ block: 'start' });
  }
  if (a === 'opt') openSecOpts(id);
  if (a === 'bg') openBg(id);
}
function addSection(type, afterId) {
  if (type === 'contact' && state.sections.some(s => s.type === 'contact')) { toast('There is already a contact footer.'); return; }
  const s = mkSection(type), a = state.sections; let at = afterId ? a.findIndex(q => q.id === afterId) + 1 : a.findIndex(q => q.type === 'contact');
  if (type === 'contact' || at < 0) a.push(s); else a.splice(Math.max(1, at), 0, s);
  commit(); paint(); refreshPanel();
  const el = site.querySelector(`[data-sid="${s.id}"]`); if (el) el.scrollIntoView({ block: 'start' });
}
function openAdd(afterId) {
  pop('Add a section here', '<div class="ed-chips">' + SECTION_TYPES.filter(t => t[0] !== 'contact' || !state.sections.some(s => s.type === 'contact')).map(t => `<button type="button" class="ed-chip" data-v="${t[0]}">+ ${esc(t[1])}</button>`).join('') + '</div>', b => {
    b.onclick = e => { const c = e.target.closest('.ed-chip'); if (c) { closePop(); addSection(c.dataset.v, afterId); } };
  });
}

/* ---------- items inside sections ---------- */
function newItem(lt, s) {
  const T = tplOn(); if (T && T.newItem) { const r = T.newItem(lt, s, K, (s && UI[s.id]) || {}); if (r != null) return r; }
  switch (lt) {
    case 'vid': return vid('New video', 'Brand name', s.tabs && s.tabs[0] ? s.tabs[0].id : '');
    case 'cvid': return vid('Campaign video', s.tab || '');
    case 'tab': return { id: uid('t'), label: 'New tab' };
    case 'brand': return { id: uid('b'), name: 'Brand name', logo: '', video: vid('Made for Brand name', 'Brand name') };
    case 'note': return { id: uid('n'), quote: { t: 'Sample quote: a kind line from a brand goes here.', mark: 'a kind line' }, brand: 'Brand name', logo: '', by: 'by email', vid: '' };
    case 'rate': return { id: uid('r'), title: 'New package', price: '$0', per: 'per video', feats: ['What is included'], feat: false, seal: '', pill: '' };
    case 'tag': return 'New add-on: +$0';
    case 'niche': return 'New niche';
    case 'row': return { k: 'Label', v: 'Value' };
    case 'point': return { t: 'Title', d: 'A short line.' };
    case 'photo': return { id: uid('p'), photo: '', cap: 'caption' };
    case 'svc': return { t: 'Service', d: 'What is included.' };
    case 'num': return { n: '0', l: 'label' };
  }
  return null;
}
function addItem(path, lt) {
  const T = tplOn(), max = T && T.max && T.max[lt], arr = getP(path);
  if (max && arr.length >= max) { toast('That is the most this layout can hold (' + max + ').'); return; }
  const it = newItem(lt, secOfPath(path)); if (it == null) return; arr.push(it); commit(); paint();
}

/* ---------- popover (one at a time) ---------- */
const popEl = $('#edPop');
function pop(title, html, wire) { $('#edPopT').textContent = title; const b = $('#edPopB'); b.onclick = b.onchange = b.oninput = null; b.innerHTML = html; popEl.hidden = false; b.scrollTop = 0; if (wire) wire(b); }
function closePop() { popEl.hidden = true; $('#edPopB').innerHTML = ''; }
$('#edPopX').addEventListener('click', closePop);
popEl.addEventListener('click', e => { if (e.target === popEl) closePop(); });
function pickFiles(accept, multiple) {
  return new Promise(res => { const inp = $('#edFile'); inp.accept = accept; inp.multiple = !!multiple; inp.value = ''; inp.onchange = () => res([...inp.files]); inp.click(); });
}
const chips = (key, list, cur) => `<div class="ed-chips" data-key="${key}">` + list.map(o => `<button type="button" class="ed-chip" data-v="${esc(o[0])}" aria-pressed="${o[0] === cur}">${o[2] || ''}${esc(o[1])}</button>`).join('') + '</div>';
const GROUP_NAMES = { camera: 'Cameras', device: 'Devices' };
const groupName = g => GROUP_NAMES[g] || String(g || 'More').replace(/[-_]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
function frameGroups(slot) { /* -> [[heading, [[id, label], ...]], ...]; picture frames come from the manifest, one group per "group" value, in its order */
  const simple = { hero: OPTS.frame, photos: [['polaroid', 'Taped polaroid'], ['stamp', 'Stamp']], profile: [['polaroid', 'Taped polaroid'], ['rounded', 'Rounded'], ['stamp', 'Stamp']], niches: [['oval', 'Oval'], ['arch', 'Arch'], ['rounded', 'Rounded'], ['polaroid', 'Taped polaroid'], ['stamp', 'Stamp'], ['torn', 'Torn paper']] }[slot];
  const g = slot === 'screen' ? [['Phone', [['phone', 'Phone']]]] : slot === 'about' ? [['Photobooth + film', FR_BOOTH], ['Camera', [['camera', 'Drawn camera']]]] : [['Simple frames', simple], ['Photobooth + film', FR_BOOTH]];
  const seen = []; FRAMES.forEach(f => { if (!seen.includes(f.group)) seen.push(f.group); });
  seen.forEach(k => g.push([groupName(k), FRAMES.filter(f => f.group === k).map(f => ['img:' + f.id, f.label || f.id])]));
  return g;
}
function framePrev(fid, pid) { /* a small live picture of a frame holding this photo */
  if (fid === 'camera') return '<span class="ed-fp-in ed-fp-ico"><svg viewBox="0 0 64 44" aria-hidden="true"><rect x="2" y="6" width="60" height="36" rx="7" fill="#d9dbe1" stroke="#1f2126" stroke-width="2"/><rect x="8" y="12" width="34" height="24" rx="3" fill="#fff" stroke="#1f2126" stroke-width="2"/><circle cx="52" cy="18" r="5" fill="#fff" stroke="#1f2126" stroke-width="2"/><rect x="42" y="2" width="12" height="5" rx="2" fill="#1f2126"/></svg></span>';
  const x = viewCtx(mediaUrl, q => q), o = { prev: true, F: {}, alt: '' }, f = frameById(fid);
  const w = FR_N[fid] ? FR_W[fid] : f ? (f.width / f.height > 1.15 ? 'w' : f.width / f.height < .8 ? 'n' : 'm') : fid === 'phone' ? 'n' : 'm';
  const h = FR_N[fid] ? boothHTML(fid, Array(FR_N[fid]).fill(pid || ''), o, x) : frameAny(fid, 'polaroid', [pid || ''], o, x, 'sframe');
  return `<span class="site ed-fp-in ed-fp-${w}">${h}</span>`;
}
let frT = null; /* what the Frames panel is choosing for: { photo: spec } or { sec: id } (looked up fresh each time, so undo cannot leave it pointing at old data) */
function frTarget() {
  if (!frT) return null;
  if (frT.photo) { let I; try { I = photoInfo(frT.photo); } catch (e) { return null; } return I.frame ? { slot: I.fslot, get: I.frame[0], set: I.frame[1], pid: () => I.main && I.main(), F: I.F } : null; }
  const q = secById(frT.sec); if (!q) return null;
  if (q.type === 'brands' || q.type === 'campaign') return { slot: 'screen', get: () => q.frame, set: v => { q.frame = v; }, pid: () => { const v = q.type === 'brands' ? (q.items.find(b => b.video.cover) || {}).video : q.items.find(i => i.cover); return v && v.cover; } };
  if (q.type === 'photos') return { slot: 'photos', get: () => q.frame, set: v => { q.frame = v; }, pid: () => (q.items.find(i => i.photo) || {}).photo };
  if (q.type === 'profile' || q.type === 'niches') return { slot: q.type, get: () => q.frame, set: v => { q.frame = v; }, pid: () => q.photo, F: () => (q.photoF = q.photoF || {}) };
  return null;
}
function openFrames(t) {
  frT = t; if (!frTarget()) { frT = null; return; }
  openP = 'frames'; closePop(); $('#edPanelT').textContent = 'Frames'; panelB.innerHTML = PANELS.frames(); panelB.scrollTop = 0; panel.hidden = false;
  document.body.classList.add('ed-panel-open', 'ed-frames'); $$('.ed-dock [data-p]').forEach(b => b.setAttribute('aria-pressed', 'false')); setSw();
}

async function setVideoFrom(path, file) {
  /* the same path the file picker uses: clip -> cover + loop (+ the clip itself when it is small enough) */
  const say = m => { const el = $('#edVMsg'); if (el) el.textContent = m; };
  let r; try { r = await processVideo(file, say); }
  catch (e) { say("This browser can't read that clip. Try an MP4, or use a picture as the cover and add a link."); return { ok: false, why: e.message }; }
  const v = getP(path);
  v.cover = await addMedia(r.cover, 'cover'); v.loop = r.loop ? await addMedia(r.loop, 'loop') : ''; v.full = r.full ? await addMedia(file, 'clip', file.name) : '';
  commit(); paint();
  return { ok: true, loop: !!r.loop, loopType: r.loop ? r.loop.type : '', loopSize: r.loop ? r.loop.size : 0, why: r.why, full: !!r.full, coverSize: r.cover.size, coverType: r.cover.type, dur: r.dur };
}
function openVideo(path, name) {
  const s = secOfPath(path);
  const status = o => !isReal(o) ? 'Nothing here yet.' : [o.cover ? 'Cover: yes' : 'Cover: no', o.loop ? 'Preview loop: yes' : 'Preview loop: no', o.full ? 'Plays on your page: yes' : (o.link ? 'Opens your link' : 'No clip or link to open yet')].join(' · ');
  const draw = note => {
    const o = getP(path), tabs = s && s.type === 'videos' && path.includes('/items/') ? s.tabs : null;
    pop(name ? 'Video for ' + name : 'Video', `<div class="ed-vrow"><div class="ed-vprev">${o.cover ? `<img src="${mediaUrl(o.cover)}" alt="">` : ''}</div><div class="ed-col">
      <button type="button" class="ed-btn ed-go" data-a="clip">Pick a clip from your device</button>
      <button type="button" class="ed-btn" data-a="cover">Use a picture as the cover</button>
      ${o.cover ? '<button type="button" class="ed-btn" data-a="adj">Zoom or move the cover</button>' : ''}
      <p class="ed-hint" id="edVMsg">${esc(note || status(o))}</p></div></div>
      <label class="ed-f">Link to the post (TikTok, Instagram, YouTube)<input type="url" inputmode="url" data-f="link" value="${esc(o.link)}" placeholder="https://www.tiktok.com/@you/video/123"></label>
      ${tabs && tabs.length ? `<p class="ed-lab">${esc((tplOn() && tplOn().catWord) || 'Shows under these tabs')}</p><div class="ed-cats">${tabs.map(t => `<label class="ed-tog"><input type="checkbox" data-cat="${t.id}"${catsOf(o).includes(t.id) ? ' checked' : ''}> ${esc(t.label)}</label>`).join('')}</div>` : ''}
      <p class="ed-hint">From your clip the editor makes a cover and a short silent preview loop, right here in your browser. Nothing is uploaded. Clips up to 30 MB are also saved with your site, so visitors can watch them on your page; bigger clips keep the cover and loop and open your link instead. MP4 plays everywhere; .mov files may not play in Chrome.</p>
      ${isReal(o) ? '<button type="button" class="ed-btn ed-warn" data-a="clear">Remove this video’s files</button>' : ''}`, b => {
      b.onclick = async e => {
        const a = e.target.closest('[data-a]'); if (!a) return; const o2 = getP(path);
        if (a.dataset.a === 'adj') { closePop(); openPhoto('cover:' + path); return; }
        if (a.dataset.a === 'clip') {
          const [f] = await pickFiles('video/*'); if (!f) return;
          $$('button', b).forEach(x => { x.disabled = true; });
          const r = await setVideoFrom(path, f); if (!r.ok) { $$('button', b).forEach(x => { x.disabled = false; }); return; }
          lsSet('tpl-video', '1'); checklist();
          draw(!r.loop ? 'The cover is in. This browser could not make the preview loop, so the phone shows the cover.' + (r.full ? '' : ' The clip is over 30 MB: add a link so it has something to open.')
            : r.full ? 'Done: cover, preview loop, and the clip plays on your page.' : 'Cover and preview loop are in. The clip is over 30 MB, so it is not saved with your site: add a link for it to open.');
        }
        if (a.dataset.a === 'cover') { const [f] = await pickFiles('image/*'); if (!f) return; try { const p = await prepPhoto(f, 1100); o2.cover = await addMedia(p.blob, 'cover'); commit(); paint(); draw(); } catch (err) { toast(err.message); } }
        if (a.dataset.a === 'clear') { o2.cover = o2.loop = o2.full = ''; commit(); paint(); draw(); }
      };
      b.onchange = e => {
        if (e.target.dataset.cat) { /* one or more tabs / folders */
          const ids = $$('[data-cat]', b).filter(c => c.checked).map(c => c.dataset.cat), T = tplOn();
          if (!ids.length && T && T.needCat) { e.target.checked = true; toast('A video needs at least one folder, or it would not show on your page.'); return; }
          setCats(getP(path), ids); commit(); paint(); return;
        }
        const f = e.target.dataset.f; if (!f) return; getP(path)[f] = e.target.value.trim(); commit(); paint();
      };
    });
  };
  draw();
}
function openNote(path) {
  const n = getP(path), vids = [];
  state.sections.forEach(s => { if (s.type === 'videos' || s.type === 'campaign') s.items.forEach(v => vids.push([v.id, v.title])); if (s.type === 'brands') s.items.forEach(b => vids.push([b.video.id, 'Brand: ' + b.name])); });
  pop('Note', `<label class="ed-f">“watch the video” button opens<select data-f="vid"><option value="">No button</option>${vids.map(v => `<option value="${v[0]}"${v[0] === n.vid ? ' selected' : ''}>${esc(v[1])}</option>`).join('')}</select></label>
    <p class="ed-hint">The button only shows on your site when that video has a clip or a link.</p>
    <button type="button" class="ed-btn" data-a="logo">${n.logo ? 'Change the brand logo' : 'Use a logo instead of the brand name'}</button>${n.logo ? '<button type="button" class="ed-btn ed-warn" data-a="nologo">Remove the logo</button>' : ''}`, b => {
    b.onchange = e => { if (e.target.dataset.f === 'vid') { n.vid = e.target.value; commit(); paint(); } };
    b.onclick = async e => { const a = e.target.closest('[data-a]'); if (!a) return; if (a.dataset.a === 'nologo') { n.logo = ''; commit(); paint(); openNote(path); } if (a.dataset.a === 'logo') { const [f] = await pickFiles('image/*'); if (!f) return; try { const p = await prepPhoto(f, 600); n.logo = await addMedia(p.blob, 'logo'); commit(); paint(); openNote(path); } catch (err) { toast(err.message); } } };
  });
}
function openLogo(path) {
  const cur = getP(path);
  pop('Brand logo', `<button type="button" class="ed-btn ed-go" data-a="pick">${cur ? 'Change it' : 'Choose a logo picture'}</button>${cur ? '<button type="button" class="ed-btn ed-warn" data-a="rm">Remove it</button>' : ''}<p class="ed-hint">A logo with a see-through background looks best. Without a logo the brand name shows as text.</p>`, b => {
    b.onclick = async e => {
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'rm') { setP(path, ''); commit(); paint(); closePop(); }
      if (a.dataset.a === 'pick') { const [f] = await pickFiles('image/*'); if (!f) return; try { const r = await prepPhoto(f, 600); setP(path, await addMedia(r.blob, 'logo')); commit(); paint(); closePop(); } catch (err) { toast(err.message); } }
    };
  });
}
function openLinks() {
  const F = [['email', 'Email', 'email'], ['handle', 'Handle shown on the page', 'text'], ['tiktok', 'TikTok link', 'url'], ['instagram', 'Instagram link', 'url'], ['youtube', 'YouTube link', 'url']];
  pop('Your details + links', `<label class="ed-f">Name<input type="text" data-f="name" value="${esc(state.name)}"></label>` + F.map(f => `<label class="ed-f">${f[1]}<input type="${f[2]}" data-f="${f[0]}" value="${esc(f[0] in state.socials ? state.socials[f[0]] : state[f[0]])}"></label>`).join('') +
    '<p class="ed-hint">Leave a social link empty to hide its icon. The email is used by every “Email me” button.</p>', b => {
    b.onchange = e => { const f = e.target.dataset.f; if (!f) return; const v = e.target.value.trim(); if (f in state.socials) state.socials[f] = v; else state[f] = v; commit(); paint(); };
  });
}
function openSecOpts(id) {
  const s = secById(id), t = state.theme; let h = '';
  if (s.type !== 'hero' && s.type !== 'contact') h += `<label class="ed-f" style="margin-top:0">Name in the top menu (empty = not in the menu)<input type="text" data-f="nav" value="${esc(s.nav)}" maxlength="24"></label>`;
  const T = tplOn(), tv = !!(T && T.R && T.R[s.type]);
  if (tv) h += (T.secOpts && T.secOpts(s, K)) || (s.type === 'hero' ? '<button type="button" class="ed-btn" data-a="photo">Photo: zoom, cut-out</button>' : '');
  else if (s.type === 'hero') h += '<p class="ed-lab">Layout</p>' + chips('hero', OPTS.hero, t.hero) + (t.hero === 'big' ? '<p class="ed-lab">Big word color</p>' + chips('big', OPTS.big, t.big) : '') + '<button type="button" class="ed-btn" data-a="photo">Photo: zoom, frame, cut-out</button>';
  if (tv) { /* nothing from the original layout applies */ }
  else if (s.type === 'brands' || s.type === 'campaign') h += '<button type="button" class="ed-btn" data-a="fr">Video plays in: phone, camera\u2026</button>';
  if (!tv && s.type === 'about') h += '<button type="button" class="ed-btn" data-a="cam">Photos + frame</button>';
  if (!tv && (s.type === 'photos' || s.type === 'profile' || s.type === 'niches')) h += '<button type="button" class="ed-btn" data-a="fr">Photo frame\u2026</button>';
  if (!tv && s.type === 'niches') h += '<p class="ed-lab">Icons</p>' + chips('icon', [['folder', 'Drawn folders'], ['pills', 'Pills']].concat(RASTER.filter(r => r.group === 'folder').map(r => ['img:' + r.id, r.label || r.id, `<img src="${esc(r.file)}" alt="">`])), s.icon);
  if (!tv && s.type === 'contact') h += '<p class="ed-lab">Look</p>' + chips('look', [['plain', 'Simple'], ['env', 'Letter in an envelope']], s.look);
  if (!tv && s.type === 'rates') h += `<label class="ed-tog"><input type="checkbox" data-t="line"${s.line && s.line.on ? ' checked' : ''}> Extra line under the cards (gifted / custom)</label>`;
  h += '<button type="button" class="ed-btn" data-a="bg">Background…</button>';
  pop(typeName(s.type) + ' layout', h, b => {
    b.onclick = e => {
      const c = e.target.closest('.ed-chip'), a = e.target.closest('[data-a]');
      if (c) { const k = c.parentNode.dataset.key; if (k === 'hero' || k === 'big') { t[k] = c.dataset.v; applyTheme(); } else s[k] = c.dataset.v; commit(); paint(); openSecOpts(id); }
      if (a && a.dataset.a.indexOf('t:') === 0) { if (T && T.secAct) T.secAct(a.dataset.a.slice(2), s, K); return; } /* a template's own buttons */
      if (a) { closePop(); if (a.dataset.a === 'photo') openPhoto('hero'); if (a.dataset.a === 'cam') openPhoto('cam:s/' + id); if (a.dataset.a === 'bg') openBg(id); if (a.dataset.a === 'fr') openFrames({ sec: id }); }
    };
    b.onchange = e => { if (e.target.dataset.sf) { s[e.target.dataset.sf] = e.target.checked; commit(); paint(); } if (e.target.dataset.t === 'line') { s.line.on = e.target.checked; commit(); paint(); } if (e.target.dataset.f === 'nav') { s.nav = e.target.value.trim(); commit(); paint(); } };
  });
}

/* ---------- photo toolbar: replace, zoom, move, frame, cut-out, black + white ---------- */
const photoBar = $('#edPhotoBar');
const tvType = type => { const T = tplOn(); return !!(T && T.R && T.R[type]); }; /* this section type is drawn by the template, so the original frames do not apply */
function photoInfo(spec) {
  const m = spec.match(/^(.*)#(\d+)$/), base = m ? m[1] : spec, cell = m ? +m[2] : 0;
  const kind = base.split(':')[0], path = base.slice(kind.length + 1), s = path ? secOfPath(path) : null;
  const more = (o, key) => ({ get: () => ((o[key + 'F'] || {}).more || [])[cell - 1], set: (id, alpha) => { markCut(id, alpha); const F = o[key + 'F'] = o[key + 'F'] || {}; F.more = F.more || []; F.more[cell - 1] = id || ''; while (F.more.length && !F.more[F.more.length - 1]) F.more.pop(); for (let i = 0; i < F.more.length; i++) F.more[i] = F.more[i] || ''; } });
  if (kind === 'hero') {
    const I = { kind, fslot: 'hero', title: cell ? 'Hero photo ' + (cell + 1) : 'Hero photo', frame: tvType('hero') ? null : [() => state.theme.frame, v => { state.theme.frame = v; }], F: () => (state.photoF = state.photoF || {}), main: () => state.photo && state.photo.id, max: 1400, cut: !cell };
    return Object.assign(I, cell ? more(state, 'photo') : { get: () => state.photo && state.photo.id, set: (id, alpha) => { state.photo = id ? { id, alpha: !!alpha } : null; }, alpha: () => !!(state.photo && state.photo.alpha) });
  }
  if (kind === 'cam') return { kind, fslot: 'about', title: 'About photos', multi: s.photos, get: () => s.photos[camIdx], set: (id, alpha) => { markCut(id, alpha); if (id) s.photos[camIdx] = id; else { s.photos.splice(camIdx, 1); camIdx = Math.max(0, camIdx - 1); } }, frame: tvType('about') ? null : [() => s.frame, v => { s.frame = v; }], F: () => (s.frameF = s.frameF || {}), main: () => s.photos[0], cut: true, max: 1200 };
  if (kind === 'cover') return { kind, title: 'Video cover', get: () => getP(path).cover, set: id => { getP(path).cover = id || ''; }, max: 1100, mk: 'cover' };
  const [o, k] = ref(path), slot = s && !tvType(s.type) && (s.type === 'photos' || s.type === 'profile' || s.type === 'niches') ? s.type : '';
  const I = { kind, fslot: slot, title: cell ? 'Photo ' + (cell + 1) : 'Photo', frame: slot ? [() => s.frame, v => { s.frame = v; }] : null, F: () => (o[k + 'F'] = o[k + 'F'] || {}), main: () => o[k], max: 1200, cut: !cell };
  return Object.assign(I, cell ? more(o, k) : { get: () => getP(path), set: (id, alpha) => { markCut(id, alpha); setP(path, id || ''); } });
}
function adjEls() {
  if (!adj || !adj.info.get()) return []; const id = adj.info.get(), els = $$(`[data-pid="${id}"]`, site);
  $$('.bx', site).forEach(bx => { const on = $('.lgb[aria-pressed=true]', bx); if (on && (on.dataset.adj || '').split('|')[0] === id) els.push(...$$('.bx-card img.cv,.bx-card video.lv', bx)); });
  return els;
}
function adjBox(t) { if (!adj) return null; const c = t.closest('[data-img],.vid .th,.bx-card'); return c && adjEls().some(el => c.contains(el)) ? c : null; }
function markAdj() {
  $$('.ed-adj', site).forEach(q => q.classList.remove('ed-adj'));
  if (!adj) return; const id = adj.info.get();
  if (adj.info.kind === 'cam') { const cam = site.querySelector(`[data-img="${adj.spec}"]`); if (cam) $$('.cam-l', cam).forEach((l, i) => l.classList.toggle('on', i === Math.min(camIdx, adj.info.multi.length - 1) || (!adj.info.multi.length && i === 0))); }
  adjEls().forEach(el => { const c = el.closest('[data-img],.vid .th,.bx-card'); if (c) c.classList.add('ed-adj'); });
  if (!id) { const c = site.querySelector(`[data-img="${adj.spec}"]`); if (c) c.classList.add('ed-adj'); }
}
function pxLive(id) {
  const q = pxOf(id);
  $$('.lgb[data-adj]', site).forEach(b => { if (b.dataset.adj.split('|')[0] === id) b.dataset.adj = [id, +q.z || 1, +q.x || 0, +q.y || 0, q.bw ? 1 : 0].join('|'); });
  adjEls().forEach(el => {
    el.style.setProperty('--z', +q.z || 1); el.style.setProperty('--px', (+q.x || 0) + '%'); el.style.setProperty('--py', (+q.y || 0) + '%');
    el.toggleAttribute('data-bw', !!q.bw); el.toggleAttribute('data-nol', q.ol === false);
  });
  const sl = $('[data-pa=z]', photoBar); if (sl) sl.value = +q.z || 1;
}
function setPx(patch, final) {
  if (!adj) return; const id = adj.info.get(); if (!id) return; state.px = state.px || {};
  const q = Object.assign({}, state.px[id] || {}, patch);
  if (q.z != null) q.z = Math.max(.5, Math.min(4, +(+q.z).toFixed(3))); ['x', 'y'].forEach(k => { if (q[k] != null) q[k] = Math.max(-200, Math.min(200, +(+q[k]).toFixed(2))); });
  state.px[id] = q; pxLive(id); if (final) commit();
}
function openPhoto(spec) {
  const m = spec.match(/^(cam:.*)#(\d+)$/), was = adj && adj.spec;
  if (m) spec = m[1];
  adj = { spec, info: photoInfo(spec) };
  if (adj.info.kind === 'cam') camIdx = m ? Math.min(+m[2], adj.info.multi.length) : (was === spec ? camIdx : 0); else camIdx = 0;
  closePop(); if (openP && (openP !== 'frames' || matchMedia('(max-width:899px)').matches)) closePanel();
  drawPhotoBar(); markAdj();
}
function closePhotoBar() { if (openP === 'frames' && frT && frT.photo) closePanel(); adj = null; photoBar.hidden = true; document.body.classList.remove('ed-adjusting'); $$('.ed-adj', site).forEach(q => q.classList.remove('ed-adj')); }
function drawPhotoBar(note) {
  if (!adj) return; const I = adj.info, id = I.get(), q = id ? pxOf(id) : {}, isCut = id && (I.alpha ? I.alpha() : !!(q.orig || q.a)), big = I.kind === 'hero' && state.theme.hero === 'big';
  let h = `<div class="ed-prow"><b>${I.title}</b>` + (I.multi ? `<button type="button" data-pa="prev" aria-label="Previous photo"${camIdx <= 0 ? ' disabled' : ''}>‹</button><span>${I.multi.length ? camIdx + 1 : 0} / ${I.multi.length}</span><button type="button" data-pa="nextp" aria-label="Next photo"${camIdx >= I.multi.length - 1 ? ' disabled' : ''}>›</button><button type="button" data-pa="add"${I.multi.length >= 6 ? ' disabled' : ''}>+ Add photos</button>` : '') +
    `<button type="button" class="ed-pdone" data-pa="done">Done</button></div>`;
  if (!id) h += `<div class="ed-prow"><button type="button" class="ed-pgo" data-pa="pick">${I.multi ? 'Add photos' : 'Choose a photo'}</button>${I.frame ? '<button type="button" data-pa="frames">Frame</button>' : ''}</div>`;
  else h += `<div class="ed-prow"><button type="button" data-pa="pick">Replace</button><button type="button" data-pa="z-" aria-label="Zoom out" title="Zoom out">−</button><input type="range" data-pa="z" min="0.5" max="4" step="0.01" value="${+q.z || 1}" aria-label="Zoom"><button type="button" data-pa="z+" aria-label="Zoom in" title="Zoom in">+</button>` +
    `<button type="button" data-pa="fit" title="Show the whole photo">Fit</button><button type="button" data-pa="fill" title="Fill the frame">Fill</button></div><div class="ed-prow">` +
    (I.frame ? '<button type="button" data-pa="frames">Frame</button>' : '') +
    (I.cut ? (q.orig ? '<button type="button" data-pa="uncut">Undo cut-out</button>' : `<button type="button" data-pa="cut"${isCut ? ' disabled title="This photo already has a see-through background"' : ''}>Remove background</button>`) : '') +
    (I.kind === 'hero' && isCut ? `<button type="button" data-pa="ol" aria-pressed="${q.ol !== false}">Sticker outline</button>` : '') +
    `<button type="button" data-pa="bw" aria-pressed="${!!q.bw}">B&amp;W</button><button type="button" class="ed-pwarn" data-pa="rm">Remove</button></div>`;
  const multiFr = I.frame && FR_N[normFrame(I.frame[0](), SLOT_DEF[I.fslot])] > 1;
  const hint = note || (!id && multiFr ? 'Tap any empty box in the frame to give it its own photo. Boxes you leave empty repeat your photos on the finished site.' : '') || (id ? (big && !isCut ? 'This layout is made for a cut-out: tap Remove background so you stand in front of the big word.' : I.kind === 'hero' && isCut ? 'Drag yourself on the page to move, pinch or scroll to zoom.' : 'Drag the photo on the page to move it. Pinch or scroll on it to zoom.') : '');
  h += `<p class="ed-phint" id="edPMsg">${esc(hint)}</p>`;
  photoBar.innerHTML = h; photoBar.hidden = false; document.body.classList.add('ed-adjusting');
}
async function addPhotos(I, multi, files) {
  const fs = files || await pickFiles('image/*', multi); if (!fs.length) return;
  for (const f of (I.multi ? fs.slice(0, 6 - I.multi.length) : fs.slice(0, 1))) {
    try {
      const r = await prepPhoto(f, I.max), nid = await addMedia(r.blob, I.mk || 'photo');
      if (I.multi) { I.multi.push(nid); markCut(nid, r.alpha); camIdx = I.multi.length - 1; } else I.set(nid, r.alpha);
    } catch (err) { toast(err.message); }
  }
  commit(); paint(); drawPhotoBar(); checklist();
}
function fitZoom(el, contain) { /* zoom that shows the whole photo, relative to "fill" */
  const w = el.naturalWidth || el.videoWidth, h = el.naturalHeight || el.videoHeight, W = el.offsetWidth, H = el.offsetHeight; if (!w || !h || !W || !H || !contain) return 1;
  return Math.max(.5, Math.min(1, Math.min(W / w, H / h) / Math.max(W / w, H / h)));
}
photoBar.addEventListener('input', e => { if (e.target.dataset.pa === 'z') setPx({ z: +e.target.value }); });
photoBar.addEventListener('change', e => { if (e.target.dataset.pa === 'z') setPx({ z: +e.target.value }, true); });
photoBar.addEventListener('click', async e => {
  if (!adj) return; const c = e.target.closest('.ed-chip'), b = e.target.closest('[data-pa]'), I = adj.info, id = I.get(), q = id ? pxOf(id) : {};
  if (!b) return; const a = b.dataset.pa;
  if (a === 'done') return closePhotoBar();
  if (a === 'frames') { if (openP === 'frames') closePanel(); else openFrames({ photo: adj.spec }); return; }
  if (a === 'pick') return addPhotos(I, !!I.multi && !id);
  if (a === 'add') return addPhotos(I, true);
  if (a === 'prev' || a === 'nextp') { camIdx = Math.max(0, Math.min(I.multi.length - 1, camIdx + (a === 'prev' ? -1 : 1))); markAdj(); return drawPhotoBar(); }
  if (!id) return;
  if (a === 'z-' || a === 'z+') return setPx({ z: (+q.z || 1) * (a === 'z+' ? 1.1 : 1 / 1.1) }, true);
  if (a === 'fill') return setPx({ z: 1, x: 0, y: 0 }, true);
  if (a === 'fit') { const el = adjEls()[0]; return setPx({ z: el && !el.classList.contains('cut') ? fitZoom(el, true) : 1, x: 0, y: 0 }, true); }
  if (a === 'bw') { setPx({ bw: !q.bw }, true); return drawPhotoBar(); }
  if (a === 'ol') { setPx({ ol: q.ol === false }, true); return drawPhotoBar(); }
  if (a === 'rm') { I.set(null); commit(); paint(); if (I.multi && I.multi.length) drawPhotoBar(); else if (I.kind === 'cover') closePhotoBar(); else drawPhotoBar(); return; }
  if (a === 'cut') return runCut();
  if (a === 'cancel') return cancelCut();
  if (a === 'uncut') { const o = q.orig; if (o && MEDIA.has(o)) { I.set(o, false); commit(); paint(); drawPhotoBar('The original photo is back.'); } }
});
/* drag the photo to move it, wheel or pinch to zoom, while its toolbar is open */
const ptrs = new Map(); let pan = null;
site.addEventListener('pointerdown', e => {
  if (!adj || !editing || e.button) return; const box = adjBox(e.target); if (!box) return;
  e.preventDefault(); e.stopPropagation(); const el = adjEls()[0], q = pxOf(adj.info.get());
  ptrs.set(e.pointerId, [e.clientX, e.clientY]); try { box.setPointerCapture(e.pointerId); } catch (err) {}
  const pts = [...ptrs.values()];
  pan = { w: el.offsetWidth || 1, h: el.offsetHeight || 1, x0: +q.x || 0, y0: +q.y || 0, z0: +q.z || 1, sx: e.clientX, sy: e.clientY, d0: pts.length > 1 ? Math.hypot(pts[0][0] - pts[1][0], pts[0][1] - pts[1][1]) : 0, moved: false };
}, true);
addEventListener('pointermove', e => {
  if (!pan || !ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, [e.clientX, e.clientY]); const pts = [...ptrs.values()];
  if (pts.length > 1 && pan.d0) { pan.moved = true; setPx({ z: pan.z0 * Math.hypot(pts[0][0] - pts[1][0], pts[0][1] - pts[1][1]) / pan.d0 }); return; }
  const dx = e.clientX - pan.sx, dy = e.clientY - pan.sy; if (!pan.moved && Math.hypot(dx, dy) < 3) return; pan.moved = true;
  setPx({ x: pan.x0 + dx / pan.w * 100, y: pan.y0 + dy / pan.h * 100 });
});
const panEnd = e => { if (!ptrs.has(e.pointerId)) return; ptrs.delete(e.pointerId); if (!ptrs.size && pan) { if (pan.moved) commit(); pan = null; } };
addEventListener('pointerup', panEnd); addEventListener('pointercancel', panEnd);
let wheelT = 0;
site.addEventListener('wheel', e => {
  if (!adj || !adjBox(e.target)) return; e.preventDefault();
  setPx({ z: (+pxOf(adj.info.get()).z || 1) * Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0018)) }); clearTimeout(wheelT); wheelT = setTimeout(commit, 350);
}, { passive: false });

/* ---------- remove background, on this device ----------
   Loaded only when the button is first used: Transformers.js (Apache-2.0, with ONNX Runtime Web, MIT) from jsDelivr and the MODNet portrait
   matting model (Apache-2.0, Xenova/modnet, 24.7 MB) from the Hugging Face hub. Chosen after trying it against ORMBG and BiRefNet-lite on three portraits.
   The photo itself never leaves the browser. Runs in a worker so the page stays usable and Cancel really stops it. */
const CUT = { lib: 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1', model: 'Xenova/modnet', dtype: 'fp32', device: 'wasm', mb: 29, side: 1024 };
let cutW = null, cutStop = null;
function cutWorker() {
  if (cutW) return cutW;
  const src = `import { pipeline, RawImage, env } from '${CUT.lib}';
env.allowLocalModels = false;
let seg = null, key = '';
self.onmessage = async e => { const m = e.data; try {
  const k = m.model + '|' + m.dtype + '|' + m.device;
  if (!seg || key !== k) { seg = await pipeline('background-removal', m.model, { dtype: m.dtype, device: m.device, progress_callback: p => { if (p.status === 'progress') self.postMessage({ t: 'prog', file: p.file, loaded: p.loaded, total: p.total }); } }); key = k; }
  self.postMessage({ t: 'stage' });
  const img = new RawImage(new Uint8ClampedArray(m.rgba), m.w, m.h, 4).rgb();
  const out = await seg(img), o = Array.isArray(out) ? out[0] : out, n = o.width * o.height, c = o.channels, a = new Uint8ClampedArray(n);
  for (let i = 0; i < n; i++) a[i] = o.data[i * c + c - 1];
  self.postMessage({ t: 'done', a: a.buffer, w: o.width, h: o.height }, [a.buffer]);
} catch (err) { self.postMessage({ t: 'err', m: String(err && err.message || err) }); } };`;
  cutW = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })), { type: 'module' });
  return cutW;
}
function cutMask(canvas, opt, onProg) {
  return new Promise((res, rej) => {
    const w = cutWorker(), files = {}, g = canvas.getContext('2d', { willReadFrequently: true }), d = g.getImageData(0, 0, canvas.width, canvas.height);
    cutStop = () => { try { w.terminate(); } catch (e) {} cutW = null; rej(new Error('cancelled')); };
    w.onerror = ev => { cutW = null; rej(new Error(ev.message || 'The cut-out tool could not start.')); };
    w.onmessage = ev => {
      const m = ev.data;
      if (m.t === 'prog') { files[m.file] = [m.loaded, m.total]; let a = 0, b = 0; Object.keys(files).forEach(k => { a += files[k][0]; b += files[k][1]; }); onProg && onProg('dl', a, b); }
      if (m.t === 'stage') onProg && onProg('cut');
      if (m.t === 'done') res({ a: new Uint8ClampedArray(m.a), w: m.w, h: m.h });
      if (m.t === 'err') { try { w.terminate(); } catch (e) {} cutW = null; rej(new Error(m.m)); }
    };
    w.postMessage({ rgba: d.data.buffer, w: canvas.width, h: canvas.height, model: opt.model, dtype: opt.dtype, device: opt.device }, [d.data.buffer]);
  });
}
async function cutOutBlob(blob, opt, onProg) {
  opt = Object.assign({ model: CUT.model, dtype: CUT.dtype, device: 'wasm', side: CUT.side }, opt || {});
  const bm = await loadBitmap(blob), W = bm.width || bm.naturalWidth, H = bm.height || bm.naturalHeight;
  const full = document.createElement('canvas'); full.width = W; full.height = H; const fg = full.getContext('2d', { willReadFrequently: true }); fg.drawImage(bm, 0, 0);
  /* 1. the mask is worked out on a smaller copy */
  const k = Math.min(1, opt.side / Math.max(W, H)), work = document.createElement('canvas'); work.width = Math.round(W * k); work.height = Math.round(H * k); work.getContext('2d').drawImage(bm, 0, 0, work.width, work.height);
  const t0 = performance.now(), m = await cutMask(work, opt, onProg), tMask = performance.now() - t0;
  /* 2. bring the mask to the stored size */
  const mc = document.createElement('canvas'); mc.width = m.w; mc.height = m.h; const mg = mc.getContext('2d'), mi = mg.createImageData(m.w, m.h);
  for (let i = 0; i < m.a.length; i++) { mi.data[i * 4] = mi.data[i * 4 + 1] = mi.data[i * 4 + 2] = m.a[i]; mi.data[i * 4 + 3] = 255; } mg.putImageData(mi, 0, 0);
  const up = document.createElement('canvas'); up.width = W; up.height = H; const ug = up.getContext('2d', { willReadFrequently: true }); ug.imageSmoothingQuality = 'high'; ug.drawImage(mc, 0, 0, W, H);
  const A = ug.getImageData(0, 0, W, H).data, img = fg.getImageData(0, 0, W, H), D = img.data;
  /* 3. tidy the edge: drop faint haze, keep soft hair, then replace the colour of half-see-through edge pixels with colour bled out from
        the solid inside, so no rim of the old background shows on light or dark pages */
  const lo = 24, hi = 232; let minX = W, minY = H, maxX = -1, maxY = -1;
  for (let i = 0, p = 0; i < W * H; i++, p += 4) { let a = (A[p] - lo) / (hi - lo); a = a < 0 ? 0 : a > 1 ? 1 : a; D[p + 3] = Math.round(a * 255); }
  const solid = document.createElement('canvas'); solid.width = W; solid.height = H; const sg = solid.getContext('2d', { willReadFrequently: true }), si = sg.createImageData(W, H);
  for (let p = 0; p < D.length; p += 4) { if (D[p + 3] > 242) { si.data[p] = D[p]; si.data[p + 1] = D[p + 1]; si.data[p + 2] = D[p + 2]; si.data[p + 3] = 255; } } sg.putImageData(si, 0, 0);
  const bleed = document.createElement('canvas'); bleed.width = W; bleed.height = H; const bg = bleed.getContext('2d', { willReadFrequently: true });
  [Math.max(2, W / 260), Math.max(4, W / 110)].forEach(r => { bg.filter = `blur(${r.toFixed(1)}px)`; bg.globalCompositeOperation = 'destination-over'; bg.drawImage(solid, 0, 0); }); bg.filter = 'none';
  const B = bg.getImageData(0, 0, W, H).data;
  for (let y = 0, p = 0; y < H; y++) for (let x = 0; x < W; x++, p += 4) {
    const a = D[p + 3]; if (a > 10) { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
    if (a > 0 && a < 243 && B[p + 3] > 40) { const t = 1 - a / 255; D[p] += (B[p] - D[p]) * t; D[p + 1] += (B[p + 1] - D[p + 1]) * t; D[p + 2] += (B[p + 2] - D[p + 2]) * t; }
  }
  if (maxX < 0) throw new Error('nothing');
  fg.putImageData(img, 0, 0);
  /* 4. trim the empty margins, 5. store as WebP with alpha */
  minX = Math.max(0, minX - 2); minY = Math.max(0, minY - 2); maxX = Math.min(W - 1, maxX + 2); maxY = Math.min(H - 1, maxY + 2);
  const out = document.createElement('canvas'); out.width = maxX - minX + 1; out.height = maxY - minY + 1; out.getContext('2d').drawImage(full, minX, minY, out.width, out.height, 0, 0, out.width, out.height);
  let res = await toBlob(out, 'image/webp', .9); if (!res || res.type !== 'image/webp') res = await toBlob(out, 'image/png');
  return { blob: res, w: out.width, h: out.height, maskMs: Math.round(tMask), model: opt.model, device: opt.device };
}
function cancelCut() { if (cutStop) cutStop(); }
async function runCut() {
  if (!adj) return; const I = adj.info, id = I.get(), m = MEDIA.get(id); if (!m) return;
  const say = (t, cancel) => { photoBar.innerHTML = `<div class="ed-prow"><b>Remove background</b>${cancel ? '<button type="button" class="ed-pdone" data-pa="cancel">Cancel</button>' : ''}</div><p class="ed-phint" id="edPMsg">${esc(t)}</p><div class="ed-pbar"><i id="edPBar"></i></div>`; };
  say('Getting the cut-out tool ready…', true);
  const prog = (stage, a, b) => { const msg = $('#edPMsg'), barEl = $('#edPBar'); if (!msg) return; if (stage === 'dl') { msg.textContent = `Downloading the cut-out tool, about ${CUT.mb} MB, one time… ${b ? Math.round(a / b * 100) : 0}%`; if (barEl) barEl.style.width = (b ? a / b * 100 : 0) + '%'; } else { msg.textContent = 'Cutting out… this can take a little while on a phone.'; if (barEl) barEl.style.width = '100%'; } };
  let r = null, err = null;
  try { r = await cutOutBlob(m.blob, { device: CUT.device || 'wasm' }, prog); }
  catch (e1) {
    err = e1;
    if (e1.message !== 'cancelled' && e1.message !== 'nothing' && CUT.device && CUT.device !== 'wasm') { /* the faster graphics path failed: try the plain one once */
      if (cutW) { try { cutW.terminate(); } catch (e) {} cutW = null; }
      try { r = await cutOutBlob(m.blob, { device: 'wasm' }, prog); err = null; } catch (e2) { err = e2; }
    }
  }
  cutStop = null;
  if (!adj) return;
  if (err || !r) {
    if (err && err.message === 'cancelled') return drawPhotoBar('Cancelled. Nothing was changed.');
    return drawPhotoBar(err && err.message === 'nothing' ? 'The tool could not find a person in this photo. Try a photo where you stand out from the background.' : 'The cut-out did not work on this device (it may be out of memory or offline). On an iPhone you can do it in Photos instead: press and hold on yourself, choose Share, then Save Image, and add that picture here.');
  }
  const nid = await addMedia(r.blob, 'photo'); state.px = state.px || {}; state.px[nid] = { orig: id };
  I.set(nid, true); commit(); paint(); drawPhotoBar('Done. Not happy with it? Undo cut-out brings the original back.');
  return r;
}

/* ---------- a section's background (and the page's) ---------- */
function openBg(id) {
  openP = 'bg'; frT = null; document.body.classList.remove('ed-frames'); closePop(); panel.dataset.bg = id; $('#edPanelT').textContent = 'Background: ' + (id === 'page' ? 'whole page' : typeName(secById(id).type));
  panelB.innerHTML = PANELS.bg(); panelB.scrollTop = 0; panel.hidden = false; document.body.classList.add('ed-panel-open'); setSw();
  $$('.ed-dock [data-p]').forEach(b => b.setAttribute('aria-pressed', 'false'));
}
function bgTarget() { const id = panel.dataset.bg; return id === 'page' ? { page: true, b: (state.page = state.page || {}) } : { s: secById(id), b: null }; }
function bgLive() { /* repaint only the colours of the edited section while a slider moves */
  const T = bgTarget(), x = editCtx();
  if (T.page) { site.style.cssText = pageStyle(x); setSw(); return; }
  const el = site.querySelector(`[data-sid="${T.s.id}"]`); if (!el) return; const q = secBg(T.s, x);
  ['band', 'deep', 'sbg', 'dk'].forEach(c => el.classList.toggle(c, (' ' + q.cls + ' ').includes(' ' + c + ' ')));
  const keep = ['--pbg', '--nbg'].map(k => [k, el.style.getPropertyValue(k)]);
  el.style.cssText = q.style ? q.style.slice(8, -1) : '';
  if (tplOn()) { el.style.setProperty('--sbg', q.col); keep.forEach(k => { if (k[1]) el.style.setProperty(k[0], k[1]); }); }
}
function bgSet(fn, final) { const T = bgTarget(); if (!T.page && !T.s) return; if (!T.page) T.s.bgx = T.s.bgx || {}; fn(T.page ? T.b : T.s.bgx, T.s); if (!T.page && !Object.keys(T.s.bgx).length) delete T.s.bgx; bgLive(); if (final) { commit(); refreshPanel(); } }

/* ---------- stickers: tap to add, drag, corner handles to resize + rotate ---------- */
const stkById = id => state.stickers.find(k => k.id === id);
function addSticker(t, v) {
  const mid = innerHeight / 2, secs = $$('.sec', site);
  const host = secs.find(el => { const r = el.getBoundingClientRect(); return r.top <= mid && r.bottom >= mid; }) || secs[0]; if (!host) return;
  const r = host.getBoundingClientRect();
  const s = { id: uid('k'), sec: host.dataset.sid, t, v, x: 50 + (Math.random() * 30 - 15), y: Math.max(4, Math.min(96, (mid - r.top) / r.height * 100)), r: Math.round(Math.random() * 16 - 8), k: 1, c: (t === 'post' || t === 'rect' || t === 'date') ? 'accent' : 'soft' };
  state.stickers.push(s); commit(); paint(); selectStk(s.id);
  if (matchMedia('(max-width:899px)').matches) closePanel();
}
function placeHandles(el) {
  const r = el.getBoundingClientRect(), hs = $('#edHs'), hr = $('#edHr');
  hs.hidden = hr.hidden = false; hs.style.left = (r.right - 2) + 'px'; hs.style.top = (r.bottom - 2) + 'px'; hr.style.left = (r.left + r.width / 2 - 9) + 'px'; hr.style.top = (r.top - 30) + 'px';
}
function selectStk(id) {
  $$('.stk.ed-sel', site).forEach(x => x.classList.remove('ed-sel'));
  const s = id && stkById(id), el = s && site.querySelector(`[data-stk="${id}"]`);
  selStk = el ? id : null; if (!el) { stkBar.hidden = true; $$('.ed-h').forEach(h => { h.hidden = true; }); return; }
  el.classList.add('ed-sel'); deselect();
  stkBar.innerHTML = '<span class="ed-what">Sticker</span><button type="button" data-ka="rl" aria-label="Rotate left" title="Rotate left">⟲</button><button type="button" data-ka="rr" aria-label="Rotate right" title="Rotate right">⟳</button><button type="button" data-ka="sm" aria-label="Smaller" title="Smaller">−</button><button type="button" data-ka="lg" aria-label="Bigger" title="Bigger">+</button>' +
    (s.t === 'emoji' || s.t === 'img' || s.t === 'tape' ? '' : '<button type="button" data-ka="col" title="Change color">Color</button>') + (STK_TEXT.includes(s.t) ? '<button type="button" data-ka="txt">Text</button>' : '') + '<button type="button" data-ka="del" aria-label="Delete sticker" title="Delete">✕</button>';
  stkBar.hidden = false; placeBar(stkBar, el, false); placeHandles(el);
}
function stkLive(s) { const el = site.querySelector(`[data-stk="${s.id}"]`); if (!el) return; el.style.left = s.x + '%'; el.style.top = s.y + '%'; el.style.setProperty('--k', s.k); el.style.setProperty('--r', s.r + 'deg'); placeHandles(el); }
stkBar.addEventListener('click', e => {
  const b = e.target.closest('[data-ka]'), s = selStk && stkById(selStk); if (!b || !s) return; const a = b.dataset.ka, C = ['soft', 'accent', 'band', 'paper', 'ink'];
  if (a === 'rl') s.r -= 8; if (a === 'rr') s.r += 8;
  if (a === 'sm') s.k = Math.max(.3, +(s.k - .15).toFixed(2)); if (a === 'lg') s.k = Math.min(5, +(s.k + .15).toFixed(2));
  if (a === 'col') s.c = C[(C.indexOf(s.c) + 1) % C.length];
  if (a === 'del') { state.stickers = state.stickers.filter(k => k !== s); selStk = null; commit(); paint(); return; }
  if (a === 'txt') { pop('Sticker text', `<label class="ed-f">Text<input type="text" data-f="v" value="${esc(s.v)}" maxlength="40"></label>`, bx => { const i = $('input', bx); i.focus(); i.onchange = () => { s.v = i.value.trim() || s.v; commit(); paint(); closePop(); }; }); return; }
  commit(); paint();
});
$$('.ed-h').forEach(h => h.addEventListener('pointerdown', e => {
  const s = selStk && stkById(selStk), el = s && site.querySelector(`[data-stk="${s.id}"]`); if (!el) return; e.preventDefault();
  const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, rot = h.id === 'edHr';
  const a0 = Math.atan2(e.clientY - cy, e.clientX - cx), d0 = Math.hypot(e.clientX - cx, e.clientY - cy) || 1, k0 = s.k, r0 = s.r; stkBar.hidden = true;
  const move = ev => { if (rot) { let d = r0 + (Math.atan2(ev.clientY - cy, ev.clientX - cx) - a0) * 180 / Math.PI; if (!ev.altKey && Math.abs(d % 45) < 4) d -= d % 45; s.r = Math.round(d); } else s.k = Math.max(.3, Math.min(5, +(k0 * Math.hypot(ev.clientX - cx, ev.clientY - cy) / d0).toFixed(2))); stkLive(s); };
  const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); commit(); selectStk(s.id); };
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
}));
site.addEventListener('pointerdown', e => {
  if (!editing) return; const el = e.target.closest('[data-stk]');
  if (!el) { if (selStk) selectStk(null); return; }
  e.preventDefault(); const s = stkById(el.dataset.stk); if (!s) return; selectStk(s.id);
  const r = el.closest('.sec').getBoundingClientRect();
  drag = { el, s, id: e.pointerId, sx: e.clientX, sy: e.clientY, x0: +s.x, y0: +s.y, w: r.width, h: r.height, moved: false };
  try { el.setPointerCapture(e.pointerId); } catch (err) {}
});
site.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
  if (!drag.moved && Math.hypot(dx, dy) < 4) return; drag.moved = true; stkBar.hidden = true; $$('.ed-h').forEach(h => { h.hidden = true; });
  drag.s.x = drag.x0 + dx / drag.w * 100; drag.s.y = drag.y0 + dy / drag.h * 100;
  drag.el.style.left = drag.s.x + '%'; drag.el.style.top = drag.s.y + '%';
});
function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null;
  if (!d.moved) return;
  const r = d.el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const host = $$('.sec', site).find(el => { const q = el.getBoundingClientRect(); return cy >= q.top && cy <= q.bottom; });
  if (host && host.dataset.sid !== d.s.sec) { const q = host.getBoundingClientRect(); d.s.sec = host.dataset.sid; d.s.x = (cx - q.left) / q.width * 100; d.s.y = (cy - q.top) / q.height * 100; }
  d.s.x = Math.max(-4, Math.min(104, d.s.x)); commit(); paint();
}
site.addEventListener('pointerup', endDrag); site.addEventListener('pointercancel', endDrag);

/* ---------- panels (bottom dock) ---------- */
const panel = $('#edPanel'), panelB = $('#edPanelB');
const TITLES = { styles: 'Templates', colors: 'Colors', fonts: 'Fonts', details: 'Details', sections: 'Sections', stickers: 'Stickers' };
let pvLoaded = false;
function loadPreviewFonts() {
  /* each font option is shown in its own typeface: one small request with only the letters needed, under a "pv " alias so it never mixes with the page's fonts */
  if (pvLoaded) return; pvLoaded = true;
  const need = {}, add = (fam, i, w) => { (need[fam] = need[fam] || new Set()).add(i + ',' + w); };
  F_HEAD.forEach(f => add(f.fam, 0, f.w)); F_BODY.forEach(f => add(f.fam, 0, 400)); F_SCRIPT.forEach(f => add(f.fam, f.ital, f.w));
  const text = [...new Set((F_HEAD.concat(F_BODY, F_SCRIPT).map(f => f.n).join('') + STYLES.map(s => s.name).join('') + PAIRINGS.map(p => p.name).join('') + 'Aa hello+').split(''))].join('');
  fetch(fontUrl(need, text)).then(r => r.ok ? r.text() : '').then(css => { if (!css) return; const st = document.createElement('style'); st.textContent = css.replace(/font-family:\s*'([^']+)'/g, "font-family:'pv $1'"); document.head.appendChild(st); }).catch(() => {});
}
const pv = f => `font-family:'pv ${f.fam}',${f.fb};font-weight:${f.w || 400}${f.ital ? ';font-style:italic' : ''}`;
function grouped(list, fn) { let g = '', h = ''; list.forEach((it, i) => { if (it.group !== g) { g = it.group; h += `<p class="ed-lab">${esc(g)}</p>`; } h += fn(it, i); }); return h; }
const range = (k, label, min, max, step, v) => `<label class="ed-range">${label}<input type="range" data-bg="${k}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
const PANELS = {
  styles() {
    return '<p class="ed-hint">Each template is its own design. Your text, photos and videos stay when you switch; the layout and colors change.</p><div class="ed-tpls">' + TEMPLATES.map(t =>
      `<button type="button" class="ed-tpl" data-tpl="${t.id}" aria-pressed="${state.tpl === t.id}"><span class="ed-tpl-i"><img src="styles/thumbs/${t.id}.jpg" alt="" loading="lazy"></span><span class="ed-sn"><b>${esc(t.name)}</b>${t.note ? `<small>${esc(t.note)}</small>` : ''}</span></button>`).join('') + '</div>' + tplOptsHTML() +
      '<p class="ed-hint">Colors and Fonts change any template’s palette and typefaces; its layout stays.</p>';
  },
  colors() {
    const t = state.theme;
    return grouped(PALETTES, p => `<button type="button" class="ed-pal" data-pal="${esc(p.name)}" aria-pressed="${t.pal === p.name}"><span>${['bg', 'band', 'soft', 'accent', 'ink'].map(k => `<i style="background:${p.c[k]}"></i>`).join('')}</span>${esc(p.name)}</button>`) +
      '<p class="ed-lab">Pick your own</p><div class="ed-own">' + ROLES.map(r => `<label><input type="color" data-role="${r[0]}" value="${t.c[r[0]]}">${r[1]}</label>`).join('') + '</div><p class="ed-hint">Text on dark bands, shadows, tape, card patterns and the lace are worked out from these six.</p>' +
      '<button type="button" class="ed-btn" data-a="pagebg">Page background: pattern or picture…</button>';
  },
  fonts() {
    loadPreviewFonts(); const t = state.theme;
    return '<p class="ed-lab">Ready-made pairings</p><div class="ed-pairs">' + PAIRINGS.map((p, i) => `<button type="button" class="ed-pair" data-pair="${i}" aria-pressed="${t.head === p.head && t.body === p.body && t.script === p.script}"><b style="${pv(fHead(p.head))}">${esc(p.name)}</b><i style="${pv(fScript(p.script))}">hello</i></button>`).join('') + '</div>' +
      '<p class="ed-lab ed-big">Heading font</p>' + grouped(F_HEAD, f => `<button type="button" class="ed-font" data-font="head" data-v="${esc(f.n)}" aria-pressed="${t.head === f.n}" style="${pv(f)}">${esc(f.n)}</button>`) +
      '<p class="ed-lab ed-big">Body font</p>' + grouped(F_BODY, f => `<button type="button" class="ed-font" data-font="body" data-v="${esc(f.n)}" aria-pressed="${t.body === f.n}" style="${pv(f)}">${esc(f.n)}</button>`) +
      '<p class="ed-lab ed-big">Script / accent font</p>' + grouped(F_SCRIPT, f => `<button type="button" class="ed-font" data-font="script" data-v="${esc(f.n)}" aria-pressed="${t.script === f.n}" style="${pv(f)}">${esc(f.n)}</button>`) +
      '<p class="ed-lab ed-big">Heading letters</p>' + chips('hcase', OPTS.hcase, t.hcase) + (tplOn() ? '' : '<p class="ed-lab">Highlight word</p>' + chips('hl', OPTS.hl, t.hl)) +
      '<p class="ed-hint">Tap any text on the page to make it bigger or smaller, align it or move it. Tap a heading to choose its highlight word.</p>';
  },
  details() {
    const t = state.theme;
    if (tplOn()) return tplOptsHTML() + `<label class="ed-tog"><input type="checkbox" data-t="bw"${t.bw ? ' checked' : ''}> All photos black + white</label>` +
      '<button type="button" class="ed-btn" data-a="heroph">Hero photo\u2026</button><button type="button" class="ed-btn" data-a="links">Your email + social links</button>' +
      '<p class="ed-hint">Every section has its own Layout and Background buttons on the page. For one section’s own color, pattern or picture, use Background on that section.</p>';
    return '<p class="ed-lab">Hero layout</p>' + chips('hero', OPTS.hero, t.hero) + (t.hero === 'big' ? '<p class="ed-lab">Big word color</p>' + chips('big', OPTS.big, t.big) : '') +
      '<button type="button" class="ed-btn" data-a="herofr">Hero photo frame\u2026</button>' +
      '<p class="ed-lab">Rate card tops</p>' + chips('pattern', OPTS.pattern, t.pattern) +
      '<p class="ed-lab">Pattern from the style</p>' + chips('bgPat', OPTS.bgPat, t.bgPat) + (t.bgPat !== 'none' ? chips('bgOn', OPTS.bgOn, t.bgOn) : '') +
      '<p class="ed-hint">For one section’s own color, pattern or picture, use Background on that section.</p>' +
      '<p class="ed-lab">Band edges</p>' + chips('bandEdge', OPTS.bandEdge, t.bandEdge) +
      '<p class="ed-lab">Footer edge</p>' + chips('edge', OPTS.edge, t.edge) +
      '<p class="ed-lab">Phone color</p>' + chips('phone', OPTS.phone, t.phone) + '<p class="ed-lab">Tape color</p>' + chips('tape', OPTS.tape, t.tape) +
      `<label class="ed-tog"><input type="checkbox" data-t="spark"${t.spark ? ' checked' : ''}> Sparkles</label><label class="ed-tog"><input type="checkbox" data-t="tilt"${t.tilt ? ' checked' : ''}> Tilted corners</label><label class="ed-tog"><input type="checkbox" data-t="bw"${t.bw ? ' checked' : ''}> All photos black + white</label>` +
      '<button type="button" class="ed-btn" data-a="links">Your email + social links</button>';
  },
  sections() {
    return '<p class="ed-hint">Drag the handle to reorder, or use the arrows. The hero stays first and the contact footer last.</p><div class="ed-slist">' + state.sections.map(s => {
      const fixed = s.type === 'hero' || s.type === 'contact';
      return `<div class="ed-srow${s.hidden ? ' off' : ''}" data-sid="${s.id}">${fixed ? '<span class="ed-drag" aria-hidden="true" style="visibility:hidden">☰</span>' : '<span class="ed-drag" title="Drag to reorder">☰</span>'}<b>${esc(typeName(s.type))}</b>` +
        (fixed ? '' : '<button type="button" data-sa="up" aria-label="Move up">↑</button><button type="button" data-sa="down" aria-label="Move down">↓</button>') +
        (s.type === 'hero' ? '' : `<button type="button" data-sa="${s.hidden ? 'show' : 'hide'}">${s.hidden ? 'Show' : 'Hide'}</button>`) + '<button type="button" data-sa="bg">Background</button><button type="button" data-sa="opt">Layout</button></div>';
    }).join('') + '</div><p class="ed-lab ed-big">Add a section</p><div class="ed-chips">' + SECTION_TYPES.map(t => `<button type="button" class="ed-chip" data-addsec="${t[0]}">+ ${esc(t[1])}</button>`).join('') + '</div>';
  },
  stickers() {
    const x = editCtx(), cell = (t, v, inner, wide) => `<button type="button" class="ed-stk${wide ? ' wide' : ''}" data-st="${t}" data-sv="${esc(v)}" title="${esc(v || t)}" aria-label="${esc((v || t) + ' sticker')}">${inner}</button>`;
    let h = '<p class="ed-hint">Tap to add one to the part of the page you are looking at, then drag it. Tap a sticker on the page to resize, rotate, recolor or delete it.</p>';
    STK_GROUPS.forEach(g => {
      h += `<p class="ed-lab">${g[0]}</p><div class="ed-stks">` + g[1].map(it => {
        const s = { id: 'pv' + uid(), t: it[0], v: it[1], x: 50, y: 50, r: 0, k: 1, c: (it[0] === 'post' || it[0] === 'rect' || it[0] === 'date') ? 'accent' : 'soft' };
        return cell(it[0], it[1], it[0] === 'emoji' ? `<span class="ed-em">${it[1]}</span>` : `<span class="site ed-mini">${stkHTML(s, x).replace(' data-stk="' + s.id + '"', '')}</span>`, ['label', 'oval', 'script', 'washi', 'tape', 'rect'].includes(it[0]));
      }).join('') + '</div>';
    });
    [...new Set(RASTER.map(r => r.group))].forEach(g => { h += `<p class="ed-lab">${esc(g[0].toUpperCase() + g.slice(1))}</p><div class="ed-stks">` + RASTER.filter(r => r.group === g).map(r => cell('img', r.id, `<img src="${esc(r.file)}" alt="${esc(r.label || r.id)}" loading="lazy">`)).join('') + '</div>'; });
    return h;
  },
  frames() {
    const T = frTarget(); if (!T) return '';
    const cur = normFrame(T.get(), SLOT_DEF[T.slot]), pid = T.pid() || '', F = T.F && FR_N[cur] ? T.F() : null, film = cur === 'film-h' || cur === 'film-v';
    let h = `<p class="ed-hint">${pid ? 'Each frame is shown with your photo.' : 'Each frame is shown empty until you add a photo.'} Tap one to use it.</p>`;
    if (F) h += (film ? '' : '<p class="ed-lab">Paper</p><div class="ed-chips" data-key="paper">' + PAPERS.map(o => `<button type="button" class="ed-chip" data-v="${o[0]}" aria-pressed="${(F.paper || 'white') === o[0]}">${o[1]}</button>`).join('') + '</div>') +
      `<label class="ed-tog"><input type="checkbox" data-fb="bw"${F.bw ? ' checked' : ''}> All photos in this frame black + white</label>` +
      (FR_N[cur] > 1 ? '<p class="ed-hint">Tap each box of the frame on the page to give it its own photo.</p>' : '');
    frameGroups(T.slot).forEach(g => { if (!g[1].length) return; h += `<p class="ed-lab">${esc(g[0])}</p><div class="ed-frs">` + g[1].map(o => `<button type="button" class="ed-fr" data-frame="${esc(o[0])}" aria-pressed="${o[0] === cur}"><span class="ed-fp">${framePrev(o[0], pid)}</span><span class="ed-fn">${esc(o[1])}</span></button>`).join('') + '</div>'; });
    return h;
  },
  bg() {
    const T = bgTarget(), d = derive(state.theme), page = T.page, s = T.s; if (!page && !s) return '';
    const b = page ? T.b : (s.bgx || {}), base = page ? state.theme.c.bg : (s.bg || (s.type === 'contact' ? 'deep' : 'page')), col = page ? state.theme.c.bg : bgColor(base, d);
    let h = '<p class="ed-lab">Color</p><div class="ed-sws">' + (page ? '' : BG_ROLES.map(r => `<button type="button" class="ed-sw" data-bgc="${r[0]}" aria-pressed="${base === r[0]}" title="${r[1]}"><i style="background:${bgColor(r[0], d)}"></i>${r[1]}</button>`).join('')) +
      `<label class="ed-sw ed-swown" aria-pressed="${isHex(base) || page}"><input type="color" data-bg="own" value="${col}">${page ? 'Page color' : 'Any color'}</label></div>` + (page ? '' : '<p class="ed-hint">Text and accents on the section switch to light or dark by themselves so they stay readable.</p>');
    if (!page && s.type === 'hero') h += '<p class="ed-lab">Color card behind the photo</p><div class="ed-sws">' + [['', 'From the style']].concat(BG_ROLES.slice(1)).map(r => `<button type="button" class="ed-sw" data-card="${r[0]}" aria-pressed="${(s.card || '') === r[0]}">${r[0] ? `<i style="background:${bgColor(r[0], d)}"></i>` : ''}${r[1]}</button>`).join('') + `<label class="ed-sw ed-swown" aria-pressed="${isHex(s.card)}"><input type="color" data-bg="card" value="${isHex(s.card) ? s.card : d.c.band}">Any color</label></div>`;
    h += '<p class="ed-lab">Pattern on top</p>' + `<div class="ed-chips" data-key="bgpat">` + BG_PATS.map(o => `<button type="button" class="ed-chip" data-v="${o[0]}" aria-pressed="${(b.pat || 'style') === o[0]}">${o[1]}</button>`).join('') + '</div>' +
      (b.pat && b.pat !== 'style' && b.pat !== 'none' && !b.img ? range('ps', 'Size', .4, 3, .05, b.ps || 1) + range('pa', 'Strength', .1, 1, .02, b.pa == null ? .5 : b.pa) : '');
    h += '<p class="ed-lab">Your own picture</p>' + (b.img ? `<div class="ed-bgimg"><img src="${mediaUrl(b.img)}" alt=""><span><button type="button" class="ed-btn" data-a="bgimg">Change</button><button type="button" class="ed-btn ed-warn" data-a="bgrm">Remove</button></span></div>` +
      '<div class="ed-chips" data-key="bgfit">' + [['cover', 'Fill the section'], ['tile', 'Repeat as tiles']].map(o => `<button type="button" class="ed-chip" data-v="${o[0]}" aria-pressed="${(b.fit || 'cover') === o[0]}">${o[1]}</button>`).join('') + '</div>' +
      '<div class="ed-chips" data-key="bgpos">' + [['top', 'Top'], ['center', 'Middle'], ['bottom', 'Bottom']].map(o => `<button type="button" class="ed-chip" data-v="${o[0]}" aria-pressed="${(b.pos || 'center') === o[0]}">${o[1]}</button>`).join('') + '</div>' +
      (b.fit === 'tile' ? range('ps', 'Tile size', .3, 3, .05, b.ps || 1) : '') + range('dim', 'Soften the picture so text stays readable', 0, .9, .01, b.dim == null ? .35 : b.dim) : '<button type="button" class="ed-btn" data-a="bgimg">Upload a picture</button>');
    h += '<p class="ed-lab ed-big">More</p>' + (page ? '' : '<button type="button" class="ed-btn" data-a="bgall">Use this on all sections</button>') + '<button type="button" class="ed-btn" data-a="bgreset">Reset to the style’s own</button>' + (page ? '' : '<button type="button" class="ed-btn" data-a="pagebg">Whole page background…</button>');
    return h;
  }
};
function openPanel(name) {
  if (openP === name) { closePanel(); return; }
  openP = name; frT = null; document.body.classList.remove('ed-frames'); $('#edPanelT').textContent = TITLES[name]; panelB.innerHTML = PANELS[name](); panelB.scrollTop = 0; panel.hidden = false;
  $$('.ed-dock [data-p]').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === name)); document.body.classList.add('ed-panel-open'); setSw();
}
function closePanel() { openP = ''; frT = null; document.body.classList.remove('ed-frames'); panel.hidden = true; $$('.ed-dock [data-p]').forEach(b => b.setAttribute('aria-pressed', 'false')); document.body.classList.remove('ed-panel-open'); setSw(); }
function refreshPanel() { if (!openP) return; if (openP === 'frames' && !frTarget()) return closePanel(); if (openP === 'bg' && !bgTarget().page && !bgTarget().s) return closePanel(); const y = panelB.scrollTop; panelB.innerHTML = PANELS[openP](); panelB.scrollTop = y; }
$('.ed-dock').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) openPanel(b.dataset.p); });
$('#edPanelX').addEventListener('click', closePanel);
function setTheme(k, v) { state.theme[k] = v; if (k !== 'style') state.theme.style = ''; applyTheme(); paint(); commit(); refreshPanel(); }
/* ---------- templates ---------- */
const DEFBG = type => type === 'contact' ? 'deep' : DEF_BG[type] || 'page';
function tplBg(id, type) { return ((TPL[id] || {}).bg || {})[type] || DEFBG(type); }
function tplOptsHTML() {
  const T = tplOn(); if (!T || !(T.options || []).length) return '';
  return `<p class="ed-lab ed-big">${esc(tplMeta(state.tpl).name)} options</p>` + T.options.map(o => `<label class="ed-tog"><input type="checkbox" data-topt="${o.k}"${tOpt(o.k) ? ' checked' : ''}> ${esc(o.label)}</label>`).join('');
}
const tplLoads = {};
function loadTpl(id) { /* fetch a template's three files the first time it is needed */
  if (id === 'cherry' || !TEMPLATES.some(t => t.id === id)) return Promise.resolve();
  if (tplLoads[id]) return tplLoads[id];
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'styles/' + id + '.css' + BUST; css.dataset.tpl = id;
  const cssP = new Promise((ok, no) => { css.onload = ok; css.onerror = () => no(new Error(css.href)); });
  const script = src => new Promise((ok, no) => { const el = document.createElement('script'); el.src = src; el.onload = ok; el.onerror = () => no(new Error(src)); document.head.appendChild(el); });
  document.head.insertBefore(css, $('link[href^="editor.css"]')); /* after site.css, before the editor's own hooks */
  return (tplLoads[id] = Promise.all([cssP, script('styles/' + id + '.js' + BUST), script('styles/' + id + '.editor.js' + BUST)]).then(() => { if (!TPL[id]) throw new Error('template ' + id); }).catch(e => { delete tplLoads[id]; css.remove(); throw e; }));
}
function tplTheme(id) {
  if (id === 'cherry') return styleTheme(STYLES[0]);
  const m = tplMeta(id), T = TPL[id] || {}, pick = {}; ['head', 'body', 'script', 'hcase', 'phone'].forEach(k => { if (m[k]) pick[k] = m[k]; });
  const t = Object.assign({}, BASE_THEME, { hl: 'plain', pattern: 'plain', edge: 'straight', spark: false }, pick, T.theme || {}, { style: m.name, pal: m.name + ' (template)' });
  t.c = palOf(m.pal); return t;
}
const bare = v => JSON.stringify(v, (k, q) => (k === 'id' || k === 'cat' || k === 'cats' || k === 'tw' || k[0] === '_') ? undefined : q);
function swapSamples(prev, T) {
  /* sample wording that the customer never touched follows the template (its own heading words, its own sample videos); anything edited stays */
  state.sections.forEach(s => {
    const a = (prev.sample || {})[s.type] || {}, b = (T.sample || {})[s.type] || {}, keys = new Set(Object.keys(a).concat(Object.keys(b))); if (!keys.size) return;
    const def = mkSection(s.type);
    if (keys.has('vids')) { /* tabs and videos belong together */
      keys.delete('vids');
      const cur = bare(vidsCompact(s)), touched = s.items.some(isReal) || s.items.some(v => v.tw) || s.tabs.some(t => t.tw);
      if (!touched && (cur === bare(a.vids || DEF_VIDS) || cur === bare(DEF_VIDS))) { const nv = vidsExpand(b.vids || DEF_VIDS); if (bare(vidsCompact(nv)) !== cur) { s.tabs = nv.tabs; s.items = nv.items; } }
    }
    keys.forEach(k => {
      const was = bare(s[k]), next = k in b ? b[k] : def[k];
      if (!((k in a && was === bare(a[k])) || was === bare(def[k])) || bare(next) === was) return;
      if (next === undefined) delete s[k]; else s[k] = reId(clone(next));
    });
  });
}
function applyTemplate(id) {
  const prev = TPL[state.tpl] || TPL.cherry, T = TPL[id] || TPL.cherry, want = T.sections || TPL.cherry.sections, a = state.sections, was = state.tpl;
  /* 1 the sections this template is designed around exist; ones only another template brought are tucked away (hidden, never deleted) */
  want.forEach(type => { if (!a.some(s => s.type === type)) { const s = mkSection(type); s.auto = 1; a.push(s); } });
  a.forEach(s => {
    if (s.type === 'hero' || s.type === 'contact') return; const inT = want.includes(s.type);
    if (inT && s.hidBy) { s.hidden = false; delete s.hidBy; } else if (!inT && s.auto && !s.hidden) { s.hidden = true; s.hidBy = 1; }
  });
  /* 2 its order; anything extra keeps its own order, before the footer */
  const rank = s => s.type === 'hero' ? -1 : s.type === 'contact' ? 999 : want.includes(s.type) ? want.indexOf(s.type) : 500;
  state.sections = a.map((s, i) => [s, i]).sort((p, q) => rank(p[0]) - rank(q[0]) || p[1] - q[1]).map(p => p[0]);
  /* 3 its backgrounds, unless the customer chose one */
  state.sections.forEach(s => { if (!s.bgx && (s.bg || DEFBG(s.type)) === tplBg(was, s.type)) s.bg = tplBg(id, s.type); });
  swapSamples(prev, T);
  /* 4 pieces moved by hand were placed for the old layout: they go back to their spot (size and alignment stay) */
  const walk = o => { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (o.tw) { Object.keys(o.tw).forEach(k => { delete o.tw[k].dx; delete o.tw[k].dy; if (!Object.keys(o.tw[k]).length) delete o.tw[k]; }); if (!Object.keys(o.tw).length) delete o.tw; } Object.keys(o).forEach(k => { if (k !== 'tw') walk(o[k]); }); } };
  walk(state.sections); if (state.tw) walk({ x: { tw: state.tw } });
  state.theme = tplTheme(id); state.tpl = id;
  if (T.ensure) T.ensure(state, K);
}
async function setTemplate(id, o) {
  if (id === state.tpl || !TEMPLATES.some(t => t.id === id)) return false;
  const m = tplMeta(id);
  try { await loadTpl(id); } catch (e) { toast('Could not load that template. Check your connection and try again.'); return false; }
  const go = () => {
    closePop(); closePhotoBar(); selStk = null; sel = null; UI = {};
    applyTemplate(id); lsSet('tpl-style', '1'); applyTheme(); paint(); commit(true); refreshPanel(); checklist(); scrollTo(0, 0);
    if (!(o && o.sure)) toast(m.name + ' is on. Undo brings the old template back.');
  };
  if (!state.ed || (o && o.sure)) { go(); return true; }
  return new Promise(res => {
    pop('Switch to ' + m.name + '?', `<p class="ed-say">Your text, photos and videos stay; the layout and colors change.</p><button type="button" class="ed-btn ed-go" data-a="go">Switch to ${esc(m.name)}</button><button type="button" class="ed-btn" data-a="no">Keep ${esc(tplMeta(state.tpl).name)}</button><p class="ed-hint">Undo brings the old template back.</p>`, b => {
      b.onclick = e => { const a = e.target.closest('[data-a]'); if (!a) return; if (a.dataset.a === 'go') { go(); res(true); } else { closePop(); res(false); } };
    });
  });
}
/* a grid of the hand-made stickers to choose one from (folder icons, seals ...) */
function pickSticker(title, group, cur, cb, more) {
  pop(title, '<div class="ed-stks ed-pick">' + RASTER.filter(r => !group || r.group === group).map(r => `<button type="button" class="ed-stk" data-id="${esc(r.id)}" aria-pressed="${r.id === cur}" title="${esc(r.label || r.id)}" aria-label="${esc(r.label || r.id)}"><img src="${esc(r.file)}" alt=""></button>`).join('') + '</div>' + (more || ''), b => {
    b.onclick = e => { const k = e.target.closest('[data-id]'), a = e.target.closest('[data-a]'); if (k) cb(k.dataset.id, b); else if (a) cb(null, b, a.dataset.a); };
  });
}
function applyStyle(st) {
  state.theme = styleTheme(st);
  state.sections.forEach(s => { if (s.type === 'hero') s.bg = st.heroBg || 'page'; if (s.type === 'contact') s.look = st.contact || 'plain'; });
  lsSet('tpl-style', '1'); applyTheme(); paint(); commit(); refreshPanel();
}
panelB.addEventListener('click', async e => {
  const t = e.target, q = sel2 => t.closest(sel2); let b;
  if ((b = q('[data-tpl]'))) return setTemplate(b.dataset.tpl);
  if ((b = q('[data-a="heroph"]'))) return openPhoto('hero');
  if ((b = q('[data-pal]'))) { const p = palByName(b.dataset.pal); state.theme.pal = p.name; state.theme.c = clone(p.c); state.theme.style = ''; lsSet('tpl-style', '1'); applyTheme(); paint(); commit(); refreshPanel(); return; }
  if ((b = q('[data-pair]'))) { const p = PAIRINGS[+b.dataset.pair]; Object.assign(state.theme, { head: p.head, body: p.body, script: p.script, style: '' }); applyTheme(); paint(); commit(); refreshPanel(); return; }
  if ((b = q('[data-font]'))) return setTheme(b.dataset.font, b.dataset.v);
  if ((b = q('[data-addsec]'))) return addSection(b.dataset.addsec);
  if ((b = q('[data-sa]'))) return secAction(b.closest('[data-sid]').dataset.sid, b.dataset.sa);
  if ((b = q('[data-st]'))) return addSticker(b.dataset.st, b.dataset.sv);
  if ((b = q('[data-a="links"]'))) return openLinks();
  if ((b = q('[data-a="pagebg"]'))) return openBg('page');
  if ((b = q('[data-a="herofr"]'))) return openFrames({ photo: 'hero' });
  if (openP === 'frames') {
    const T = frTarget(); if (!T) return closePanel();
    if ((b = q('[data-frame]'))) { T.set(b.dataset.frame); if (T.slot === 'hero') state.theme.style = ''; commit(); paint(); refreshPanel(); if (adj) drawPhotoBar(); return; }
    if ((b = q('.ed-chip')) && b.parentNode.dataset.key === 'paper' && T.F) { T.F().paper = b.dataset.v; commit(); paint(); refreshPanel(); }
    return;
  }
  if (openP === 'bg') {
    if ((b = q('[data-bgc]'))) { const T = bgTarget(); T.s.bg = b.dataset.bgc; bgLive(); commit(); paint(); refreshPanel(); return; }
    if ((b = q('[data-card]'))) { const T = bgTarget(); if (b.dataset.card) T.s.card = b.dataset.card; else delete T.s.card; commit(); paint(); refreshPanel(); return; }
    if ((b = q('.ed-chip')) && b.parentNode.dataset.key) { const k = b.parentNode.dataset.key, v = b.dataset.v; bgSet(o => { if (k === 'bgpat') { if (v === 'style') delete o.pat; else o.pat = v; } if (k === 'bgfit') o.fit = v; if (k === 'bgpos') o.pos = v; }, true); return; }
    if ((b = q('[data-a="bgimg"]'))) { const [f] = await pickFiles('image/*'); if (!f) return; try { const r = await prepPhoto(f, 1800), idm = await addMedia(r.blob, 'background'); bgSet(o => { o.img = idm; }, true); paint(); } catch (err) { toast(err.message); } return; }
    if ((b = q('[data-a="bgrm"]'))) return bgSet(o => { delete o.img; delete o.fit; delete o.pos; delete o.dim; }, true);
    if ((b = q('[data-a="bgall"]'))) { const T = bgTarget(); state.sections.forEach(s => { if (s === T.s || s.type === 'contact') return; s.bg = T.s.bg || 'page'; if (T.s.bgx) s.bgx = clone(T.s.bgx); else delete s.bgx; }); commit(); paint(); toast('Used on every section. Undo takes it back.'); return; }
    if ((b = q('[data-a="bgreset"]'))) { const T = bgTarget(); if (T.page) state.page = {}; else { delete T.s.bgx; delete T.s.card; T.s.bg = tplBg(state.tpl, T.s.type); } commit(); paint(); refreshPanel(); return; }
    return;
  }
  if ((b = q('.ed-chip')) && b.parentNode.dataset.key) return setTheme(b.parentNode.dataset.key, b.dataset.v);
});
panelB.addEventListener('input', e => {
  const r = e.target.dataset.role, k = e.target.dataset.bg;
  if (r) { state.theme.c[r] = e.target.value; state.theme.pal = 'Your colors'; state.theme.style = ''; applyTheme(); }
  if (k === 'own') { const T = bgTarget(); if (T.page) { state.theme.c.bg = e.target.value; state.theme.pal = 'Your colors'; applyTheme(); bgLive(); } else { T.s.bg = e.target.value; bgLive(); } }
  if (k === 'card') { const T = bgTarget(); T.s.card = e.target.value; const c = site.querySelector(`[data-sid="${T.s.id}"] .st-card,[data-sid="${T.s.id}"] .b-photo`); if (c) c.style.background = e.target.value; }
  if (k === 'ps' || k === 'pa' || k === 'dim') bgSet(o => { o[k] = +e.target.value; });
});
panelB.addEventListener('change', e => {
  if (e.target.dataset.role) { commit(); paint(); refreshPanel(); }
  if (e.target.dataset.bg) { commit(); paint(); refreshPanel(); }
  if (e.target.dataset.fb === 'bw') { const T = frTarget(); if (T && T.F) { T.F().bw = e.target.checked; commit(); paint(); } return; }
  if (e.target.dataset.topt) { state.topt = state.topt || {}; (state.topt[state.tpl] = state.topt[state.tpl] || {})[e.target.dataset.topt] = e.target.checked; applyTheme(); paint(); commit(); return; }
  const k = e.target.dataset.t; if (k) setTheme(k, e.target.checked);
});
/* drag to reorder in the Sections panel */
panelB.addEventListener('pointerdown', e => {
  const h = e.target.closest('.ed-drag'); if (!h) return; const row = h.closest('.ed-srow'), list = row.parentNode; e.preventDefault();
  row.classList.add('drag');
  const move = ev => { const rows = $$('.ed-srow', list).filter(r => r !== row); const after = rows.find(r => { const b = r.getBoundingClientRect(); return ev.clientY < b.top + b.height / 2; }); list.insertBefore(row, after || null); };
  const up = () => {
    removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
    const order = $$('.ed-srow', list).map(r => r.dataset.sid), by = id => state.sections.find(s => s.id === id);
    const next = order.map(by).filter(Boolean), hero = next.filter(s => s.type === 'hero'), foot = next.filter(s => s.type === 'contact'), mid = next.filter(s => s.type !== 'hero' && s.type !== 'contact');
    state.sections = hero.concat(mid, foot); commit(); paint(); refreshPanel();
  };
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
});

/* ---------- top bar: undo, redo, preview, phone view, download, reset; keyboard ---------- */
$('#edUndo').addEventListener('click', () => timeTravel(hist, fut));
$('#edRedo').addEventListener('click', () => timeTravel(fut, hist));
addEventListener('keydown', e => {
  const ae = document.activeElement, typing = /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) || ae.isContentEditable;
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !typing) { e.preventDefault(); if (e.shiftKey) timeTravel(fut, hist); else timeTravel(hist, fut); return; }
  if (e.key === 'Escape') { if (!$('#edPhone').hidden) closePhone(); else if (!popEl.hidden) closePop(); else if (adj) closePhotoBar(); else if (selStk) selectStk(null); else if (sel) deselect(); else if (openP) closePanel(); else if (!editing) setPreview(false); return; }
  if (typing || !editing || !popEl.hidden) return;
  const s = selStk && stkById(selStk), arrow = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (e.key === 'Delete' || e.key === 'Backspace') {
    if (s) { e.preventDefault(); state.stickers = state.stickers.filter(k => k !== s); selStk = null; commit(); paint(); }
    else if (sel && sel.item && !sel.text) { e.preventDefault(); itemAction('del'); }
    return;
  }
  if (arrow) {
    const step = e.shiftKey ? 1 : .2;
    if (s) { e.preventDefault(); s.x = +(s.x + arrow[0] * step * 2.5).toFixed(2); s.y = +(s.y + arrow[1] * step * 2.5).toFixed(2); stkLive(s); placeBar(stkBar, site.querySelector(`[data-stk="${s.id}"]`), false); clearTimeout(wheelT); wheelT = setTimeout(commit, 400); }
    else if (sel && sel.path && !sel.text) { e.preventDefault(); const t = twGet(sel.path) || {}; setTw({ dx: (+t.dx || 0) + arrow[0] * step, dy: (+t.dy || 0) + arrow[1] * step }); clearTimeout(wheelT); wheelT = setTimeout(commit, 400); }
  }
});
function setPreview(on) {
  editing = !on; selStk = null; sel = null; closePop(); closePanel(); closePhotoBar();
  document.body.classList.toggle('ed-preview', on); $('#edBack').hidden = !on;
  paint(); if (on) toast('This is what visitors will see. Empty phones and photos are left out.');
}
$('#edPrev').addEventListener('click', () => setPreview(true));
$('#edBack').addEventListener('click', () => setPreview(false));
/* phone view: the real downloadable page inside a phone-wide frame, so its phone layout is what you see */
async function openPhone() {
  const box = $('#edPhone'), fr = $('#edPhoneF'); box.hidden = false; fr.removeAttribute('srcdoc');
  try { fr.srcdoc = await buildDoc(mediaUrl, p => new URL(p, location.href).href); } catch (e) { closePhone(); toast('Could not build the phone view. Check your connection.'); }
}
function closePhone() { $('#edPhone').hidden = true; $('#edPhoneF').removeAttribute('srcdoc'); }
$('#edPhoneBtn').addEventListener('click', openPhone);
$('#edPhoneX').addEventListener('click', closePhone);
$('#edPhone').addEventListener('click', e => { if (e.target.id === 'edPhone') closePhone(); });
function saveBlob(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
function openDownload() {
  const o = leftOut(), skip = [o.v ? o.v + ' empty phone' + (o.v > 1 ? 's' : '') : '', o.p ? o.p + ' empty photo spot' + (o.p > 1 ? 's' : '') : ''].filter(Boolean).join(' and ');
  pop('Download your website', `<button type="button" class="ed-btn ed-go ed-xl" data-a="dl">Download my website (.zip)</button>
    <p class="ed-hint" id="edDlMsg">${skip ? 'Not included: ' + skip + ' that still show the sample drawing.' : 'Everything on the page is included.'}</p>${o.sample.length ? `<p class="ed-hint"><b>Still the sample:</b> ${o.sample.join(', ')}. Tap them on the page (or Details, Your email + social links) to make them yours.</p>` : ''}
    <p class="ed-lab">Put it online for free</p><ol class="ed-steps"><li>Unzip the download. You get a folder with <code>index.html</code> and a <code>media</code> folder. Keep them together.</li><li>On a computer, open <b>app.netlify.com/drop</b> and drag the whole folder onto the page.</li><li>You get a link. Make a free account to keep it and rename it, for example <code>yourname.netlify.app</code>.</li><li>Put the link in your bio and in your emails to brands.</li></ol>
    <p class="ed-hint">Your draft stays in this browser, so you can come back, change things and download again. Clearing your browser data erases the draft.</p>
    <p class="ed-lab">Start over</p><button type="button" class="ed-btn" data-a="reset">Reset to the blank template</button><span class="ed-confirm" hidden> This erases your words, photos and videos. <button type="button" class="ed-btn ed-warn" data-a="reset2">Yes, erase everything</button></span>`, b => {
    b.onclick = async e => {
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'reset') $('.ed-confirm', b).hidden = false;
      if (a.dataset.a === 'reset2') { await wipeDraft(); state = blankState(); hist.length = fut.length = 0; snap = ser(); selStk = null; sel = null; closePhotoBar(); closePanel(); ['tpl-style', 'tpl-video', 'tpl-dl'].forEach(k => lsSet(k, '')); applyTheme(); paint(); saveSoon(); syncTop(); closePop(); checklist(); toast('Back to the blank template.'); }
      if (a.dataset.a === 'dl') {
        a.disabled = true; $('#edDlMsg').textContent = 'Packing your site…';
        try { const r = await buildExport(); saveBlob(r.blob, (state.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'my') + '-portfolio.zip'); $('#edDlMsg').textContent = 'Downloaded: ' + r.files.length + ' files, ' + (r.blob.size / 1048576).toFixed(1) + ' MB. Unzip it, then follow the steps below.'; lsSet('tpl-dl', '1'); checklist(); }
        catch (err) { $('#edDlMsg').textContent = 'Could not build the download (' + err.message + '). Check your connection and try again.'; }
        a.disabled = false;
      }
    };
  });
}
$('#edDl').addEventListener('click', openDownload);
/* getting started: four steps that tick themselves off */
function checklist() {
  const box = $('#edTodo'); if (!box) return; if (lsGet('tpl-todo-off')) { box.hidden = true; return; }
  const hasVid = state.sections.some(s => (s.items || []).some(v => v && (v.cover || (v.video && v.video.cover))));
  const steps = [['Pick a template', !!lsGet('tpl-style')], ['Add your name and photo', !/^your name$/i.test(state.name.trim()) && !!state.photo], ['Add a video', hasVid], ['Download your site', !!lsGet('tpl-dl')]];
  box.hidden = !editing; $('#edTodoL').innerHTML = steps.map(s => `<li class="${s[1] ? 'done' : ''}">${s[0]}</li>`).join(''); $('#edTodoN').textContent = steps.filter(s => s[1]).length + ' of 4';
}
$('#edTodoX').addEventListener('click', () => { lsSet('tpl-todo-off', '1'); checklist(); });
$('#edTodoT').addEventListener('click', () => $('#edTodo').classList.toggle('open'));
addEventListener('resize', () => { setSw(); if (selStk) selectStk(selStk); if (sel) placeBar(bar, sel.el, true); });
addEventListener('scroll', () => { hov.hidden = true; if (sel && !bar.hidden) placeBar(bar, sel.el, true); if (selStk && !stkBar.hidden) { const el = site.querySelector(`[data-stk="${selStk}"]`); if (el) { placeBar(stkBar, el, false); placeHandles(el); } } }, { passive: true });

/* ---------- what a template's .editor.js gets to build its sections with (K) ----------
   Rules a template follows so every editor tool keeps working inside it:
   - text: an element with x.E(path, kind, placeholder) whose inner HTML is exactly what the kind's filler makes (headHTML, linesHTML, quoteHTML, parasHTML, listHTML, or plain text); look comes from CSS only
   - photos: K.photo() inside an element that carries K.img(spec, x); videos: K.vid() around a .th that holds K.screen()
   - lists: the box carries x.L(path, kind) and each child x.I(index); movable pieces carry x.M(path + '/@name') */
const K = {
  esc, uid, clone, H, vid, state: () => state, opt: tOpt, R,
  headHTML, linesHTML, quoteHTML, parasHTML, listHTML, logoHTML,
  mailto, safeUrl, handleOf, isReal, anchor: firstAnchor, socIcons, mailRow, CREDIT,
  FIG, STAR_SVG, postmark, svgUrl, SVGNS, HEART, mix, rgb, hex, lum, contrast, rgba, derive: () => derive(state.theme),
  PA, pxOf, isCut, catsOf, setCats, vAttrs, adjAttr, screen: scrInner, photoBox, frameAny, slotIds, slotF, mkSection,
  raster: id => rasterById(id), rasters: g => RASTER.filter(r => !g || r.group === g),
  /* one photo: the picture (zoom / move / black + white carried along), or in the editor a drawn stand-in, or nothing on the finished site */
  photo(id, x, o) {
    o = o || {};
    if (id && x.url(id)) return `<img class="pim${o.cls ? ' ' + o.cls : ''}" src="${x.url(id)}" alt="${esc(o.alt || '')}" draggable="false"${o.lazy === false ? '' : ' loading="lazy"'}${PA(id, x)}>`;
    if (!x.edit) return '';
    return o.demo === 'fig' ? FIG(o.cls || '') : `<span class="demo-cover still g${(o.g || 0) % 6 + 1}"></span>`;
  },
  img: (spec, x) => x.edit ? ` data-img="${spec}"` : '',
  /* one video: [opening tag, closing tag] of the element that carries it; put a .th with K.screen(v, x, i) inside */
  vidTag(v, i, x, path, o) {
    o = o || {}; const tag = x.edit ? 'div' : 'a', href = x.edit ? '' : ` href="${esc(safeUrl(v.link) || x.url(v.full) || '#')}" target="_blank" rel="noopener"`;
    return [`<${tag} class="vid${o.cls ? ' ' + o.cls : ''}"${href}${vAttrs(v, x)} data-cat="${esc(catsOf(v).join(' '))}"${x.edit ? ` data-item="${i}" data-vid="${path}/${i}"` : ''}${o.move === false ? '' : x.M(`${path}/${i}/@`)}${o.attrs || ''}>`, `</${tag}>`];
  },
  /* the videos / tabs a section shows: all of them while editing, only real ones on the finished site. Each entry keeps its index in the draft. */
  vids: (s, x) => (s.items || []).map((v, i) => ({ v, i })).filter(q => x.edit || isReal(q.v)),
  tabs: (s, x) => (s.tabs || []).map((t, i) => ({ t, i })).filter(q => x.edit || (q.t.label.trim() && s.items.some(v => isReal(v) && catsOf(v).includes(q.t.id)))),
  /* a hand-made sticker picture by id (only the ones used end up in the download) */
  stk: (id, x) => { const r = rasterById(id); return r ? x.asset(r.file) : ''; },
  stkImg: (id, x, cls) => { const r = rasterById(id); return r ? `<img class="${cls || ''}" src="${x.asset(r.file)}" alt="" aria-hidden="true" draggable="false">` : ''; },
  socials: x => [['tiktok', 'TikTok', 'i-tt'], ['instagram', 'Instagram', 'i-ig'], ['youtube', 'YouTube', 'i-yt']].filter(n => x.edit || safeUrl(state.socials[n[0]])).map(n => { const u = safeUrl(state.socials[n[0]]); return { key: n[0], name: n[1], icon: n[2], url: u || '#', handle: handleOf(u), at: x.edit ? ` data-soc="${n[0]}"${u ? '' : ' class="ed-off"'}` : '' }; }),
  ed: { openPhoto: (...a) => openPhoto(...a), openVideo: (...a) => openVideo(...a), openLinks: () => openLinks(), pop: (...a) => pop(...a), closePop: () => closePop(), commit: () => commit(), paint: () => paint(), toast: m => toast(m),
    chips: (...a) => chips(...a), pickSticker: (...a) => pickSticker(...a), ui: sid => UI[sid] || (UI[sid] = {}), refresh: () => refreshPanel(), select: el => select(el) }
};
window.PortfolioTemplates = {
  K, add(id, def) { TPL[id] = def; if (def.edCss) { const st = document.createElement('style'); st.dataset.tplEd = id; st.textContent = def.edCss; document.head.appendChild(st); } }
};

/* ---------- start ---------- */
async function loadManifest(u) { try { const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) return []; const j = await r.json(); return Array.isArray(j) ? j.filter(x => x && x.id && x.file) : []; } catch (e) { return []; } }
(async () => {
  [FRAMES, RASTER] = await Promise.all([loadManifest('assets/frames/manifest.json'), loadManifest('assets/stickers/manifest.json')]);
  FRAMES = FRAMES.filter(f => f.width && f.height);
  await loadDraft();
  try { await loadTpl(state.tpl); } catch (e) { toast('Could not load your template’s files. Showing the original layout for now.'); }
  snap = ser(); applyTheme(); paint(); syncTop(); checklist(); setStatus(storeOk ? 'Draft saved in this browser' : 'Private window: your draft is not saved');
  document.body.classList.add('ed-ready');
})();
/* for checks from the console: the same code paths the buttons use */
window.portfolioTemplate = {
  state: () => state, media: () => [...MEDIA.values()].map(m => ({ id: m.id, kind: m.kind, ext: m.ext, size: m.blob.size, type: m.blob.type })),
  setVideo: setVideoFrom, exportZip: buildExport, buildDoc, mediaUrl, cutOutBlob, runCut, CUT,
  applyStyle: n => applyStyle(STYLES.find(s => s.name === n) || STYLES[+n]), lists: { STYLES, TEMPLATES, PALETTES, F_HEAD, F_BODY, F_SCRIPT, PAIRINGS },
  setTemplate, templates: () => TPL, ui: () => UI, setPreview: on => setPreview(on), openPhone: () => openPhone(), closePhone: () => closePhone(), undo: () => timeTravel(hist, fut), redo: () => timeTravel(fut, hist),
  secAction, addItem, itemAction, openVideo, setCats, catsOf, setPhoto: async (spec, file) => { openPhoto(spec); await addPhotos(adj.info, false, [file]); closePhotoBar(); }, setPal: n => { const p = palByName(n); state.theme.pal = p.name; state.theme.c = clone(p.c); applyTheme(); paint(); commit(); }, hist: () => hist.length,
  setTheme, addSection, addSticker, paint, commit, openPhoto, openBg, select, twSet, twGet
};
})();
