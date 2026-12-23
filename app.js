/* Beef cuts.
 *
 * The cow is a set of photoreal pictures rendered in Blender (see README): a
 * full turn, the same cow coming apart, a full turn of the pieces, each cut
 * sliding out, and a walk (setting off, one stride over and over, stopping). This file plays those pictures and knows, for every one of them,
 * which cut is under the pointer (cow/ids.bin). The words are in cuts.js.
 */
{
const $ = (id) => document.getElementById(id);
const { CUTS, HIND, LEVELS, METHODS, TEMPS, SOURCES, advice } = window;
const DATA = window.BEEF || {};
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const { min, max, abs, round, floor, hypot } = Math;

/* ------------------------------------------------------------ the menu --- */
const el = (tag, cls, ...kids) => { const n = document.createElement(tag); if (cls) n.className = cls; n.append(...kids.filter((k) => k != null && k !== '').map((k) => typeof k === 'number' ? String(k) : k)); return n; };
const button = (cls, fn, ...kids) => { const b = el('button', cls, ...kids); b.type = 'button'; b.onclick = fn; return b; };
const link = (txt, href) => { const a = el('a', '', txt); a.href = href; a.rel = 'noopener noreferrer'; return a; };
const count = (a) => (DATA[a] || []).length;
const things = (n) => n + (n === 1 ? ' product' : ' products');
const fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const list = (ids) => ids.map((m, i) => i ? METHODS[m].name.toLowerCase() : METHODS[m].name).join(', ');
const view = $('view'), q = $('q'), panel = $('panel'), menu = $('menu');
const AREAS = Object.keys(CUTS).filter(count);
let selected = null, section = 'cuts';

/* colours painted over the cow: soft to hard, or good for one way of cooking */
const HEAT = [null, [22, 134, 62], [128, 178, 40], [240, 190, 30], [232, 112, 24], [188, 24, 28]];
const softness = { key: 'soft', of: (a) => HEAT[(CUTS[a] || HIND).t] };
const goodFor = (m) => ({ key: m, of: (a) => CUTS[a] ? { 2: HEAT[1], 1: HEAT[3] }[CUTS[a].cook[m]] : null });
let paint = null;
function setPaint(p) { paint = p; if (cow) cow.paint(); }

function meter(t) {
  if (!t) return null;
  const bar = el('span', 'bar'); for (let i = 1; i < 6; i++) bar.append(el('i', i === t ? 'on' : ''));
  bar.style.setProperty('--c', `rgb(${HEAT[t]})`); bar.setAttribute('aria-hidden', 'true');
  return el('span', 'meter', bar, el('span', '', LEVELS[t]));
}
function photo(a, p) {                       // photos/<cut>.webp is one sheet, 4 across
  const im = el('span', 'photo'), rows = Math.ceil(DATA[a].filter((x) => x.i != null).length / 4);
  im.style.background = `url(photos/${a}.webp) ${p.i % 4 / 3 * 100}% ${rows > 1 ? Math.floor(p.i / 4) / (rows - 1) * 100 : 0}% / 400% auto`;
  return im;
}
const card = (a, p, tag) => el('li', p.i == null ? 'bare' : '', button('', () => showProduct(a, p), p.i != null && photo(a, p) || null,
  el('span', 'name', p.n), p.f && el('span', 'fr', p.f), (tag || p.l) && el('span', 'line', [tag && CUTS[a].name, p.l].filter(Boolean).join(', ')), meter(advice(a, p).t)));
function shelf(items) {                      // photos first, then the ones without
  const pics = el('ul', 'cards'), bare = el('ul', 'rows');
  for (const [a, p, tag] of items) (p.i == null ? bare : pics).append(card(a, p, tag));
  return [pics.childElementCount ? pics : null, bare.childElementCount ? bare : null];
}
const cutButton = (a, extra) => { const b = button('', () => select(a), el('b', '', CUTS[a].name), extra); b.onmouseenter = () => cow && cow.hover(a); b.onmouseleave = () => cow && cow.hover(null); return el('li', '', b); };
const shop = (p) => { if (!window.SHOP || !/^\d+\/\d+$/.test(p.u || '')) return null; const [section, id] = p.u.split('/'), a = link('See it in the shop', `${window.SHOP}${section}/beef/${id}`); a.className = 'buy'; a.target = '_blank'; return a; };
const back = (txt, fn) => button('back', fn, txt);
function show(page, ...nodes) { panel.dataset.page = page; view.replaceChildren(...nodes.filter(Boolean)); panel.scrollTop = 0; }

function fold_(id, title, paintIt, ...body) {   // one drawer of the menu; only one is open at a time
  const d = el('details', '', el('summary', '', title), el('div', 'in', ...body)); d.name = 'menu'; d.open = section === id;
  d.ontoggle = () => { if (!d.isConnected) return; if (d.open) { section = id; setPaint(paintIt); } else if (section === id) { section = null; setPaint(null); } };
  if (d.open) setPaint(paintIt);
  return d;
}
function showHome() {
  setPaint(null);
  const soft = [1, 2, 3, 4, 5].map((t) => { const at = AREAS.filter((a) => CUTS[a].t === t); return at.length ? el('div', 'level', meter(t), el('ul', 'chips', ...at.map((a) => cutButton(a)))) : null; });
  const total = AREAS.reduce((n, a) => n + count(a), 0);
  show('home',
    fold_('cuts', 'Cuts and products', null, el('p', 'lede', `${total} beef products, by where they come from.`), el('ul', 'cuts', ...AREAS.map((a) => cutButton(a, el('span', 'end', meter(CUTS[a].t), el('span', 'n', count(a))))))),
    fold_('soft', 'Soft and hard parts', softness, el('p', 'lede', 'The colours on the cow show how tender each part is before cooking. Muscles that work hard are tough. Muscles that only hold the body up stay soft.'), ...soft, el('p', 'note', 'Tough does not mean bad. Cooked slowly, the toughest cuts turn out the softest. Grey parts are not in our range. Take the cow apart to see the cuts inside.')),
    fold_('cook', 'Which cut for which cooking', null, el('p', 'lede', 'Pick a way of cooking and the right parts light up.'), el('ul', 'cuts', ...Object.keys(METHODS).map((m) => el('li', '', button('', () => showMethod(m), el('b', '', METHODS[m].name)))))),
    fold_('temps', 'Safe temperatures', null, el('p', 'lede', 'Measure in the thickest part, away from bone.'), el('dl', 'temps', ...TEMPS.map(([a, b, c]) => el('div', '', el('dt', '', a), el('dd', '', el('b', '', b), el('span', '', c)))))),
    fold_('about', 'Sources and credit', null, el('p', '', 'Cut and cooking information was compared across these sources. Names differ between butchers, so ask yours when in doubt.'), el('ul', 'links', ...SOURCES.map(([t, u]) => el('li', '', link(t, u)))),
      el('p', 'note', 'Cow made from “', link('Cow Model', 'https://sketchfab.com/3d-models/dd6d0ae5da8849b49cce1dc8f8950b52'), '” by Thunk3D 3D Scanner, ', link('CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/'), ', modified.')));
}
function showMethod(m) {
  const c = METHODS[m], pick = (n) => AREAS.filter((a) => CUTS[a].cook[m] === n), group = (title, col, at) => at.length ? el('div', 'level', el('h3', col, title), el('ul', 'chips', ...at.map((a) => cutButton(a)))) : null;
  const items = AREAS.flatMap((a) => DATA[a].filter((p) => advice(a, p).cook[0] === m).map((p) => [a, p, true]));
  setPaint(goodFor(m));
  show('method', back('Back to the menu', () => { section = 'cook'; showHome(); }), el('h2', '', c.name), el('p', 'lede', c.about),
    group('Best parts', 'good', pick(2)), group('Also works', 'fair', pick(1)),
    el('h3', '', 'How'), el('ul', 'steps', ...c.how.map((x) => el('li', '', x))),
    items.length ? el('h3', '', `${things(items.length)} best cooked this way`) : null, ...shelf(items));
}
const fact = (name, body) => body ? el('div', '', el('dt', '', name), el('dd', '', body)) : null;
function showCut(a) {
  const c = a === 'hind' ? HIND : CUTS[a], by = (n) => Object.keys(c.cook).filter((m) => c.cook[m] === n), chips = (ids) => ids.length ? el('ul', 'chips', ...ids.map((m) => el('li', '', button('', () => { select(null, true); showMethod(m); }, METHODS[m].name)))) : null;
  setPaint(null);
  show('cut', back('All cuts', () => { section = 'cuts'; select(null, true); showHome(); }), el('h2', '', c.name), c.fr ? el('p', 'fr', c.fr) : null, meter(c.t),
    el('p', 'lede', [c.where, c.why].filter(Boolean).join(' ')),
    el('dl', 'facts', fact('Best for', chips(by(2))), fact('Also works', chips(by(1))), fact('Time', c.time), fact('Avoid', c.avoid), fact('Good to know', c.tip)),
    count(a) ? el('h3', '', things(count(a))) : null, ...shelf((DATA[a] || []).map((p) => [a, p])));
}
function showProduct(a, p) {
  if (selected !== a) select(a, true);
  setPaint(null); const v = advice(a, p);
  show('product', back(`All ${CUTS[a].name.toLowerCase()}`, () => showCut(a)), p.i != null ? photo(a, p) : null, el('h2', '', p.n), p.f ? el('p', 'fr', p.f) : null, p.l ? el('p', 'line', p.l) : null, meter(v.t), shop(p),
    el('dl', 'facts', fact('Cook it', list(v.cook)), fact('How', p.h || v.how), a === 'other' ? null : fact('Where from', `${CUTS[a].name}. ${CUTS[a].where}`)));
}
function showSearch(term) {
  const words = fold(term).split(/\s+/).filter(Boolean), hits = [];
  for (const a of AREAS) for (const p of DATA[a]) {
    const hay = fold([p.n, p.f, p.l, CUTS[a].name].filter(Boolean).join(' '));
    if (words.every((w) => hay.includes(w))) hits.push([a, p, true]);
  }
  setPaint(null);
  show('home', el('h2', '', hits.length ? things(hits.length) : 'Nothing found'), hits.length ? null : el('p', 'lede', `No beef product matches "${term}". Try a shorter word, in English or French.`), ...shelf(hits));
}

/* opening and closing the menu moves the cow over, so it is never hidden behind it */
const PHONE = matchMedia('(max-width: 820px)');
function setMenu(open) {
  panel.hidden = !open; menu.textContent = open ? 'Close' : 'Menu'; menu.setAttribute('aria-expanded', open);
  if (cow) cow.room();
}
function closeMenu() { if (selected) select(null, true); q.value = ''; setPaint(null); setMenu(false); }
menu.onclick = () => { if (!panel.hidden) return closeMenu(); showHome(); setMenu(true); };
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { closeMenu(); menu.focus(); } });
q.oninput = () => (q.value.trim() ? showSearch(q.value.trim()) : showHome());

function select(a, quiet) {
  if (a && a !== 'hind' && !Object.prototype.hasOwnProperty.call(CUTS, a)) a = null;
  selected = a; q.value = '';
  history.replaceState(null, '', a && a !== 'hind' ? '#' + a : location.pathname + location.search);
  if (cow) cow.select(a);
  if (quiet) return;
  if (a) { showCut(a); setMenu(true); } else if (!panel.hidden) closeMenu();
}

/* ------------------------------------------------------------ the film --- */
const INDEX = window.FRAMES || {}, TURN = 60, HERO = 5;
// number in the click maps -> area on the page (same order as the renderer)
const PIECE = [null, 'hind', 'hind', 'hind', 'hind', 'hind', 'hind', 'head', 'neck', 'brisket', 'bones', 'chuck', 'chuck-flanken', 'rib', 'plate-ribs', 'plate', 'skirt', 'shoulder', 'shank', 'foot', 'oxtail', 'minute-roast', 'liver', 'hanger'];
// the spot in the turn where each cut shows best
const FACE = { head: 7, neck: 6, chuck: 5, 'chuck-flanken': 6, rib: 5, shoulder: 6, 'minute-roast': 5, brisket: 9, shank: 5, 'plate-ribs': 5, plate: 4, skirt: 4, hanger: 4, liver: 4, bones: 5, oxtail: 57, hind: 3 };
const SMALL = min(innerWidth, innerHeight) < 600 || !!navigator.connection?.saveData;   // phones: the small pictures are already sharp enough
const mod = (n) => ((n % TURN) + TURN) % TURN;

/* the walk: how far the cow has come in every picture, so it moves exactly as fast as its hooves */
const WALK = window.WALK, STROLL = 34;     // pictures a second
const ENTER = !!WALK && !SMALL && !REDUCED && !location.hash && location.protocol !== 'file:';   // on arrival it walks into the picture; a phone shows it standing at once, with less to download
if (ENTER) $('poster').hidden = true;

const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const viaImage = (blob) => new Promise((ok, no) => { const im = new Image(), u = URL.createObjectURL(blob); im.onload = () => { URL.revokeObjectURL(u); ok(im); }; im.onerror = () => { URL.revokeObjectURL(u); no(new Error('picture')); }; im.src = u; });
const picture = (blob, how) => window.createImageBitmap ? (how ? createImageBitmap(blob, how) : createImageBitmap(blob)).catch(() => viaImage(blob)) : viaImage(blob);   // older phones cannot do the first
const drop = (b) => { if (b.close) b.close(); };
const packs = {}, bitmaps = new Map(), decoding = new Set();
function load(name) {                      // one download per pack, cut into pictures
  return packs[name] ||= fetch('cow/' + name + '.bin').then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then((buf) => {
    let o = 0; const list = INDEX[name].map((n) => { const b = new Blob([new Uint8Array(buf, o, n)], { type: 'image/webp' }); o += n; return b; });
    packs[name].list = list; dirty = true; return list;
  }).catch((e) => { delete packs[name]; throw e; });
}
const say = (t) => { $('status').textContent = t; $('status').hidden = !t; };
function fetching(names, text) {           // tells people when something they asked for is still on its way
  if (names.every((n) => packs[n]?.list)) return;
  say(text); Promise.all(names.map(load)).then(() => say(''), () => { say('That could not load. Check your connection.'); setTimeout(say, 5000, ''); });
}
const LIMIT = 46;                          // decoded pictures kept in memory
function bitmap(name, i) {
  const key = name + i, hit = bitmaps.get(key);
  if (hit) { bitmaps.delete(key); bitmaps.set(key, hit); return hit; }
  const list = packs[name] && packs[name].list;
  if (list && list[i] && !decoding.has(key) && decoding.size < 6) {
    decoding.add(key);
    picture(list[i]).then((b) => {
      bitmaps.set(key, b); dirty = true;
      while (bitmaps.size > LIMIT) { const [k, v] = bitmaps.entries().next().value; bitmaps.delete(k); drop(v); }
    }).catch(() => {}).finally(() => decoding.delete(key));
  }
  return null;
}

let dirty = true, cow = null;
function film(entering) {
  const stage = $('stage'), canvas = $('cow'), ctx = canvas.getContext('2d'), tip = $('tip'), labels = $('labels');
  let insetR = 0, insetB = 0, roomR = 0, roomB = 0;   // space the menu takes, now and when it has finished opening
  let mode = 'spin';                       // spin | open | pull | apart | walk: which pictures are showing
  let at = HERO, want = HERO, step = 0;    // turn position, where it is heading, picture inside open/pull
  let wantApart = false, sel = null, pulled = null, hov = null, names = false, clock = 0, last = 0, tour = 0, shown = null, zoom = 1.13, glow = 0, trip = null, stroll = false, fadeIn = 1;
  const TAIL = window.WALK?.tail; let tail = null, rest = 2.5;      // the tail while it stands: which picture, and seconds until the next swish
  const maps = {};

  /* click maps */
  const scratch = sheet(800, 500), sx = scratch.getContext('2d', { willReadFrequently: true });
  let mapBlobs = null;
  fetch('cow/ids.bin').then((r) => r.arrayBuffer()).then((buf) => { let o = 0; mapBlobs = {}; for (const [n, len] of INDEX.ids) { mapBlobs[n] = new Blob([new Uint8Array(buf, o, len)], { type: 'image/webp' }); o += len; } dirty = true; }).catch(() => {});
  function map(name) {
    if (maps[name]) return maps[name].data ? maps[name] : null;
    if (!mapBlobs || !mapBlobs[name]) return null;
    maps[name] = {};
    picture(mapBlobs[name], { colorSpaceConversion: 'none' }).then((b) => {
      sx.drawImage(b, 0, 0); const px = sx.getImageData(0, 0, 800, 500).data, data = new Uint8Array(400000);
      for (let i = 0; i < data.length; i++) data[i] = round(px[i * 4] / 6);
      maps[name].data = data; drop(b); dirty = true;
    });
    return null;
  }
  const two = (n) => String(n).padStart(2, '0');
  const mapName = () => mode === 'spin' || mode === 'apart' ? mode + '-' + two(mod(round(at))) : mode === 'pull' && step >= 8 ? 'pull-' + pulled + '-08' : null;

  /* a coloured patch over one area, or over everything else */
  const patches = new Map();
  function patch(m, name, area, inverse) {
    const key = name + area + inverse; if (patches.has(key)) return patches.get(key);
    const c = sheet(800, 500), x = c.getContext('2d'), im = x.createImageData(800, 500), d = im.data, [r, g, b] = inverse ? [228, 234, 214] : [255, 86, 60];
    for (let i = 0; i < m.data.length; i++) {
      const v = m.data[i]; if (!v) continue;
      if ((PIECE[v] === area) !== inverse) { d[i * 4] = r; d[i * 4 + 1] = g; d[i * 4 + 2] = b; d[i * 4 + 3] = 255; }
    }
    x.putImageData(im, 0, 0); patches.set(key, c); if (patches.size > 24) patches.delete(patches.keys().next().value);
    return c;
  }

  function tint(m, name) {
    const key = name + '~' + paint.key; if (patches.has(key)) return patches.get(key);
    const c = sheet(800, 500), x = c.getContext('2d'), im = x.createImageData(800, 500), d = im.data, rgb = PIECE.map((a) => a && a !== 'foot' && paint.of(a) || [214, 214, 208]);
    for (let i = 0; i < m.data.length; i++) { const v = m.data[i]; if (v) { d.set(rgb[v] || rgb[1], i * 4); d[i * 4 + 3] = 255; } }
    x.putImageData(im, 0, 0); patches.set(key, c); if (patches.size > 24) patches.delete(patches.keys().next().value);
    return c;
  }

  /* where the picture sits on the stage */
  let W = 0, H = 0, box = [0, 0, 1, 1];
  const size = () => { W = stage.clientWidth; H = stage.clientHeight; const r = min(devicePixelRatio || 1, 2); canvas.width = round(W * r); canvas.height = round(H * r); ctx.setTransform(r, 0, 0, r, 0, 0); dirty = true; };
  new ResizeObserver(() => { size(); if (cow) cow.room(); }).observe(stage); size();
  function place() {
    const w0 = W - insetR, h0 = H - insetB, s = min(w0 / 1600, h0 / 1000) * zoom, w = 1600 * s, h = 1000 * s;
    box = [(w0 - w) / 2, (h0 - h) * (W < 700 ? .5 : .56), w, h];
  }

  /* the pasture is one still picture: it zooms with the camera, and stays put under the hooves */
  const field = $('field'), WIDE = [114, 1.12], NEAR = [92, 1.24], FAR = [79, 1.52];       // lens and aim height used for the cow pictures
  const ease = (t) => t * t * (3 - 2 * t), mixv = (a, b, t) => a.map((p, i) => p + (b[i] - p) * t);
  const view = () => mode === 'apart' ? FAR : mode === 'pull' ? mixv(WIDE, NEAR, ease(step / 8)) : mode === 'open' ? mixv(WIDE, FAR, ease(min(1, step / 24 * 2.2))) : WIDE;
  const foot = ([lens, aim]) => { const z = .3615 - aim - 1.35; return -(12.1 * 1.35 + 12.1 * z) / (12.1 * 12.1 - 1.35 * z) * lens / 36; };   // the ground under the cow, below the picture's middle
  let seen = WIDE;
  function lay() {
    const [x, y, w, h] = box, mid = x + w / 2, tall = 2700 / 3200, base = w * 1.5 * seen[0] / 79, up = tall / 2 + foot(FAR) / 1.5, g = y + h / 2 + foot(seen) * w;
    const q = max(base, 2 * (W - mid), g / up, (H - max(0, insetB - 20) - g) / (tall - up)); field.classList.add('set');
    field.style.transform = `translate(${mid - q / 2}px,${g - q * up}px) scale(${q / 3200})`;
  }
  place(); lay();

  /* walking: the picture moves along the cow's own path, smaller when it is further away */
  function along(d) {                      // where the picture sits when the cow is d further along than its usual spot
    const [x, y, w, h] = box, L = WIDE[0] / 36 * w, n = hypot(12.1, 1.35), z = .3615 - WIDE[1] - 1.35;
    const depth = (dy) => ((12.1 + dy) * 12.1 - z * 1.35) / n, up = (dy) => ((12.1 + dy) * 1.35 + z * 12.1) / n;
    const dx = WALK.dir[0] * d, dy = WALK.dir[1] * d, f = depth(dy), k = depth(0) / f, w1 = w * k, h1 = h * k;
    return [x + w / 2 + dx / f * L - w1 / 2, y + h / 2 - up(dy) / f * L - foot(WIDE) * w1 - h1 / 2, w1, h1];
  }
  const packOf = (clip) => packs[clip + '-l']?.list ? clip + '-l' : packs[clip + '-s']?.list ? clip + '-s' : null;
  function setOff(leave) {                 // the whole trip as one list of [clip, picture, how far along]
    const steps = [], add = (clip, from) => WALK[clip].forEach((d, i) => steps.push([clip, i, from + d, null]));
    place(); let n;
    if (leave) { add('start', 0); for (n = 1; n < 14; n++) { add('loop', WALK.stride * n); const b = along(WALK.stride * (n + 1)); if (b[0] + b[2] * .9 < 0) break; } }
    for (n = 1; n < 14; n++) { const b = along(-WALK.end - WALK.stride * n); if (b[0] + b[2] * .1 > W) break; }
    for (; n > 0; n--) add('loop', -WALK.end - WALK.stride * n);
    add('stop', -WALK.end); trip = { steps, i: 0, clock: 0, wait: 0 }; mode = 'walk'; dirty = true;
  }
  const stride = (i) => { const s = trip.steps[i]; return bitmap(s[3] ||= packOf(s[0]), s[1]); };
  function walkOn(dt) {
    if (sel || wantApart || drag || !settle) { arrive(); fadeIn = 0; return; }       // somebody wants the cow now
    for (let d = 1; d < 7 && trip.i + d < trip.steps.length; d++) stride(trip.i + d);
    trip.clock += dt * STROLL;
    while (trip.clock >= 1) {
      if (trip.i === trip.steps.length - 1) { arrive(); tail = TAIL ? 0 : null; return; }          // the tail is still swinging
      if (!stride(trip.i + 1)) { trip.clock = 1; trip.wait += dt; if (trip.wait > 2.5) { arrive(); fadeIn = 0; } return; }     // wait for the picture, never skip a step; if it does not come, just stand there
      trip.i++; trip.clock--; trip.wait = 0; dirty = true;
    }
  }
  function arrive() { mode = 'spin'; at = HERO; if (!drag) want = !settle ? want : sel && FACE[sel] != null && !wantApart ? near(FACE[sel]) : HERO; trip = null; dirty = true; bitmap(packs['spin-l']?.list ? 'spin-l' : 'spin-s', HERO); }

  /* standing: only the tail moves. Its pictures are cut out and laid over the still one */
  let live = null;
  function withTail(pic, size) {
    const b = tail == null ? null : TAIL[size], t = b && bitmap('tail-' + size, floor(tail)); if (!b) return pic; if (!t) return live && live.i != null ? live : pic;
    if (!live || live.width !== pic.width) { live = sheet(pic.width, pic.height); }
    const x = live.getContext('2d'); x.clearRect(0, 0, live.width, live.height); x.drawImage(pic, 0, 0); const k = pic.width / (size === 'l' ? 1600 : 900), m = pic.height / (size === 'l' ? 1000 : 562), at4 = [b[0] * k, b[1] * m, b[2] * k, b[3] * m]; x.clearRect(...at4); x.drawImage(t, ...at4); live.i = tail; return live;
  }
  function wag(dt) {
    if (!TAIL || REDUCED || mode !== 'spin' || at !== want || mod(at) !== HERO || drag) { if (mode !== 'walk') tail = null; live = null; return; }
    const pack = packs['tail-l']?.list && packs['spin-l']?.list ? 'tail-l' : 'tail-s'; if (!packs[pack]?.list) return;
    if (tail == null) { tail = TAIL.n - 1; rest = max(rest, 1.5); dirty = true; }                 // hanging still
    if (tail >= TAIL.n - 1) { rest -= dt; for (let d = 0; d < 3; d++) bitmap(pack, TAIL.settle + d); if (rest > 0 || sel || paint || names || hov) return; rest = 3 + Math.random() * 6; tail = TAIL.settle; dirty = true; return; }
    for (let d = 1; d < 6; d++) if (floor(tail) + d < TAIL.n) bitmap(pack, floor(tail) + d);
    const next = min(TAIL.n - 1, tail + dt * STROLL); if (bitmap(pack, floor(next))) { if (floor(next) !== floor(tail)) dirty = true; tail = next; }
  }

  function draw() {
    if (mode === 'walk') {
      const pic = stride(trip.i); seen = WIDE; place(); lay(); label(null); if (!pic) { dirty = true; if (trip.i) return; }
      ctx.clearRect(0, 0, W, H); ctx.imageSmoothingQuality = 'high'; if (pic) { shown = pic; ctx.drawImage(pic, ...along(trip.steps[trip.i][2])); }
      return;
    }
    const inTurn = mode === 'spin' || mode === 'apart', i = mode === 'spin' || mode === 'apart' ? mod(round(at)) : step - 1, pack = mode === 'pull' ? 'pull-' + pulled : mode;
    let pic = bitmap(pack + '-l', i); if (!pic && mode !== 'pull') pic = bitmap(pack + '-s', i);
    if (inTurn) for (const d of [1, -1, 2, -2]) { const k = mod(i + d); if (abs(want - at) > .5) bitmap(pack + (packs[pack + '-l']?.list ? '-l' : '-s'), k); }
    if (!inTurn) { const way = mode === 'open' ? (wantApart ? 1 : -1) : pulled === sel ? 1 : -1; for (let d = 1; d < 5; d++) { const p = pack + (packs[pack + '-l']?.list ? '-l' : '-s'); if (packs[p]?.list?.[i + d * way]) bitmap(p, i + d * way); } }
    const name = mapName(), m = pic && name && map(name);
    if (paint && pic && !m && name && mapBlobs?.[name] && shown) { dirty = true; return; }      // colours and picture change together
    if (pic) { shown = mode === 'spin' && i === HERO && at === want && tail != null ? withTail(pic, pic.width > 1000 && packs['tail-l']?.list ? 'l' : 's') : pic; seen = view(); } else dirty = true;      // keep the last picture until this one is ready
    place(); lay(); if (!shown || !shown.width) return;
    ctx.clearRect(0, 0, W, H); ctx.imageSmoothingQuality = 'high'; ctx.globalAlpha = fadeIn; ctx.drawImage(shown, ...box); ctx.globalAlpha = 1;
    if (m) {
      const focus = sel && sel !== 'other' && abs(want - at) < .5 ? sel : null;
      ctx.globalCompositeOperation = 'source-atop';
      if (paint) { ctx.globalAlpha = .5; ctx.drawImage(tint(m, name), ...box); }
      if (focus) { ctx.globalAlpha = .46 * glow; ctx.drawImage(patch(m, name, focus, true), ...box); }
      if (hov && hov !== focus) { ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .62; ctx.drawImage(patch(m, name, hov, false), ...box); }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    }
    label(m && names && abs(want - at) < .5 ? m : null, name);
  }

  /* names */
  let labelled = '';
  function label(m, name) {
    const key = m ? name + box.map(round) : ''; if (key === labelled) return; labelled = key;
    labels.replaceChildren(); if (!m) return;
    if (!m.spots) {                        // the roomiest spot of each area, not just its average
      const box = {}; m.spots = [];
      for (let y = 4; y < 500; y += 4) for (let x = 4; x < 800; x += 4) { const a = PIECE[m.data[y * 800 + x]]; if (a && a !== 'foot') (box[a] ||= []).push([x, y]); }
      for (const a in box) {
        if (box[a].length < 12) continue; let best = null, score = -1;
        for (const [x, y] of box[a]) { let r = 4; while (r < 60 && PIECE[m.data[y * 800 + x + r]] === a && PIECE[m.data[y * 800 + x - r]] === a && PIECE[m.data[(y + (r >> 1)) * 800 + x]] === a && PIECE[m.data[(y - (r >> 1)) * 800 + x]] === a) r += 4; if (r > score) { score = r; best = [x, y]; } }
        m.spots.push([a, ...best]);
      }
      m.spots.sort((p, q) => p[2] - q[2]);
    }
    const put = [];
    for (const [a, x, y] of m.spots) {
      const b = el('button', 'tag', a === 'hind' ? HIND.name : CUTS[a].name); b.type = 'button'; b.tabIndex = -1; b.onclick = () => select(a); labels.append(b);
      const w = b.offsetWidth, h = b.offsetHeight; let l = box[0] + x / 800 * box[2] - w / 2, t = box[1] + y / 500 * box[3] - h / 2;
      l = max(4, min(W - insetR - w - 4, l));
      for (let n = 0; n < 14 && put.some((p) => l < p[0] + p[2] + 3 && l + w + 3 > p[0] && t < p[1] + p[3] + 2 && t + h + 2 > p[1]); n++) t += 6;
      put.push([l, t, w, h]); b.style.transform = `translate(${l}px,${t}px)`;
    }
  }

  /* moving from one state to the next, one picture at a time */
  const near = (f) => { let d = mod(f - at); if (d > TURN / 2) d -= TURN; return at + d; };
  function turn(dt, rate) {
    const d = want - at; if (abs(d) < .02) { if (d) { at = want; dirty = true; } return true; }
    const v = max(6, min(rate, abs(d) * 5)) * dt; at = abs(d) <= v ? want : at + Math.sign(d) * v; dirty = true; return at === want;
  }
  function advance(now) {
    const dt = min(.05, (now - last) / 1000 || 0); last = now;
    const canPull = !wantApart && sel && INDEX['pull-' + sel + '-l'], fast = REDUCED ? 1e6 : 46;
    clock += dt; const tick = clock > .036; if (tick) clock = 0;
    if (fadeIn < 1) { fadeIn = min(1, fadeIn + dt * 5); dirty = true; }
    wag(dt);
    if (mode === 'walk') walkOn(dt);
    else if (mode === 'pull') {
      const closing = pulled !== sel || wantApart || !settle;
      if (closing && (tick || REDUCED)) { step -= REDUCED ? 8 : 2; if (step < 1) { mode = 'spin'; at = want = near(FACE[pulled]); if (drag) drag.from = at; else if (!settle) want = at + owed; else if (sel) want = near(FACE[sel]); if (wantApart) want = near(HERO); owed = 0; pulled = null; } dirty = true; }
      else if (!closing && step < 8 && (tick || REDUCED)) { step = REDUCED ? 8 : step + 1; dirty = true; }
    } else if (mode === 'open') {
      if (tick || REDUCED) { step += (wantApart ? 1 : -1) * (REDUCED ? 30 : 1); dirty = true; if (step > 23) { mode = 'apart'; at = HERO; want = sel && FACE[sel] != null ? near(FACE[sel]) : HERO; } else if (step < 1) { mode = 'spin'; at = HERO; want = sel && FACE[sel] != null ? near(FACE[sel]) : HERO; } }
    } else {
      const switching = (mode === 'apart') !== wantApart; if (switching && !drag) want = near(HERO);
      const there = turn(dt, fast);
      if (stroll && (sel || wantApart || drag || !settle)) stroll = false;
      if (stroll && there && mode === 'spin' && mod(at) === HERO && ['start', 'loop', 'stop'].every(packOf)) { stroll = false; setOff(true); }
      if (there && switching && (packs['open-l']?.list || packs['open-s']?.list)) { mode = 'open'; step = wantApart ? 1 : 23; dirty = true; }
      else if (there && !drag && mode === 'spin' && canPull && settle && packs['pull-' + sel + '-l']?.list && mod(at) === FACE[sel]) { pulled = sel; mode = 'pull'; step = 1; dirty = true; }
    }
    const z = mode === 'spin' || mode === 'walk' ? 1.13 : 1; if (abs(z - zoom) > .001) { zoom += (z - zoom) * (REDUCED ? 1 : min(1, dt * 7)); dirty = true; }
    if (abs(roomR - insetR) + abs(roomB - insetB) > .5) { const k = REDUCED ? 1 : min(1, dt * 9); insetR += (roomR - insetR) * k; insetB += (roomB - insetB) * k; dirty = true; } else { insetR = roomR; insetB = roomB; }
    const g = sel ? 1 : 0; if (abs(g - glow) > .01) { glow += (g - glow) * (REDUCED ? 1 : min(1, dt * 6)); dirty = true; } else glow = g;
    if (dirty) { dirty = false; draw(); }
    requestAnimationFrame(advance);
  }

  /* pointer: drag to turn, click to pick */
  let drag = null, settle = true, owed = 0;   // owed = turning asked for while a cut was still sliding back in
  const spot = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function under(p) {
    const n = mapName(), m = n && map(n); if (!m) return null;
    const x = round((p[0] - box[0]) / box[2] * 800), y = round((p[1] - box[1]) / box[3] * 500);
    if (x < 0 || y < 0 || x > 799 || y > 499) return null;
    const a = PIECE[m.data[y * 800 + x]]; return a === 'foot' ? null : a;
  }
  const hover = (a) => { if (a !== hov) { hov = a; dirty = true; canvas.classList.toggle('hot', !!a); } };
  canvas.addEventListener('pointerdown', (e) => { if (e.button) return; const p = spot(e); drag = null; down = { p, x: e.clientX, id: e.pointerId, far: false }; });
  let down = null;
  canvas.addEventListener('pointermove', (e) => {
    const p = spot(e);
    if (down) {
      if (!down.far && abs(e.clientX - down.x) > 6) { down.far = true; canvas.setPointerCapture(down.id); drag = { from: at, x: e.clientX }; settle = false; hover(null); tip.hidden = true; }
      if (!drag) return;                   // pressed, but not dragged yet
      const by = (e.clientX - drag.x) / max(320, W) * TURN * .8; owed = round(by);
      if (mode === 'spin' || mode === 'apart') { want = drag.from + by; at += (want - at) * .6; dirty = true; }
      return;
    }
    if (e.pointerType !== 'mouse') return;
    const a = under(p); hover(a); tip.hidden = !a || names; if (tip.hidden) return;
    tip.replaceChildren(a === 'hind' ? HIND.name : CUTS[a].name); if (paint && paint.key === 'soft' && CUTS[a]?.t) tip.append(el('small', '', LEVELS[CUTS[a].t])); else if (a !== 'hind') tip.append(el('small', '', things(count(a))));
    tip.style.transform = `translate(${min(W - insetR - tip.offsetWidth - 8, p[0] + 16)}px,${max(8, p[1] - 44)}px)`;
  });
  const up = (e) => { const d = down; down = null; if (!d) return; if (d.far) { if (mode !== 'pull') { want = round(want); owed = 0; } drag = null; dirty = true; return; } if (e.type === 'pointercancel') return; const a = under(d.p); hover(null); tip.hidden = true; if (a) select(a === sel ? null : a); else if (!panel.hidden) closeMenu(); };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('pointerleave', () => { if (!down) { hover(null); tip.hidden = true; } });
  canvas.addEventListener('keydown', (e) => { const d = { ArrowLeft: -2, ArrowRight: 2 }[e.key]; if (d && (mode === 'spin' || mode === 'apart')) { e.preventDefault(); settle = false; want = round(want) + d; } });

  /* buttons */
  const B = $('apart'), N = $('names');
  B.onclick = () => { wantApart = !wantApart; settle = true; B.textContent = wantApart ? 'Put it back' : 'Take it apart'; B.setAttribute('aria-pressed', wantApart); fetching(['open-s', 'apart-s'], 'Getting the cuts ready…'); if (sel && FACE[sel] != null) want = near(FACE[sel]); };
  N.onclick = () => { names = !names; N.textContent = names ? 'Hide names' : 'Show names'; N.setAttribute('aria-pressed', names); dirty = true; };
  $('walk').hidden = !WALK;
  $('walk').onclick = () => {              // walks out of the picture and comes back in from the other side
    if (mode === 'walk') return closeMenu();
    if (wantApart) B.onclick(); closeMenu(); stroll = true; settle = true; if (mode === 'spin' || mode === 'apart') want = near(HERO);
    fetching(['start-s', 'loop-s', 'stop-s'], 'Getting ready to walk…');
  };
  $('turn').onclick = () => { if (mode === 'open') return; settle = false; if (mode === 'pull') owed = TURN; else want = round(want) + TURN; };

  cow = {
    state: () => ({ walking: trip && [trip.i, trip.steps.length, ...trip.steps[trip.i].slice(0, 2), along(trip.steps[trip.i][2]).map(round), trip.steps[trip.i][3]], stroll, tail, mode, at, want, step, sel, pulled, settle }),
    hover(a) { hover(a); },
    paint() { dirty = true; },
    room() { const open = !panel.hidden, r = stage.getBoundingClientRect(), p = panel.getBoundingClientRect(); roomR = open && !PHONE.matches ? r.right - p.left : 0; roomB = open && PHONE.matches ? r.bottom - p.top : 0; dirty = true; },
    select(a) {
      sel = a; settle = true; dirty = true; if (!a || FACE[a] == null) return;
      if (INDEX['pull-' + a + '-l']) load('pull-' + a + '-l').catch(() => {});
      if (mode === 'spin' || mode === 'apart') want = near(FACE[a]);
    },
  };
  requestAnimationFrame(advance);
  window.cowState = cow.state;
  cow.room(); insetR = roomR; insetB = roomB;
  if (entering && !selected) setOff(false);
  if (selected) cow.select(selected);
}

/* ---------------------------------------------------------------- start --- */
if (location.hash) select(location.hash.slice(1));
addEventListener('hashchange', () => select(location.hash.slice(1) || null));
// The cow walks in if its walk arrives quickly; on a slow connection it is simply there.
const soon = ENTER ? Promise.race([Promise.all([load('loop-s'), load('stop-s')]).then(() => true, () => false), new Promise((ok) => setTimeout(ok, 3500, false))]) : false;
Promise.all([load('spin-s'), soon]).then(([, walks]) => {
  $('poster').hidden = false; film(walks); say(''); $('controls').hidden = false; $('cow').classList.add('on'); $('poster').classList.add('off');
  const sharp = ['spin-l', 'open-s', 'apart-s', 'open-l', 'apart-l'], stroll = WALK ? ['start-s'] : [], tail = WALK?.tail ? ['tail-s'] : [];
  const rest = SMALL ? tail : [...tail, ...(walks ? ['loop-l', 'stop-l'] : []), ...sharp, ...stroll, ...(WALK ? ['loop-l', 'stop-l', 'start-l'] : []), ...(WALK?.tail ? ['tail-l'] : [])];
  return rest.reduce((p, n) => p.then(() => load(n)), Promise.resolve());
}).catch(() => {
  if (cow) return;
  $('poster').hidden = false;
  $('status').textContent = location.protocol === 'file:' ? 'The moving cow only works from a website, not by opening this file. See README.md.' : 'The cow could not load. Check your connection and refresh. The menu still works.';
});
}
