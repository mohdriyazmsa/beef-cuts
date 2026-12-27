/* Beef cuts.
 *
 * The cow is a set of photoreal pictures rendered in Blender (see README): a
 * full turn, the same cow coming apart, a full turn of the pieces, each cut
 * sliding out, grazing, and walking to the shed and back. This file plays those pictures and knows, for every one of them,
 * which cut is under the pointer (cow/ids.bin). The words are in cuts.js.
 */
{
const $ = (id) => document.getElementById(id);
const { HIND, LEVELS, TEMPS, SOURCES, RULE, MODES, BIRDS, COOK: ALONG } = window;
const DATA = window.BEEF || {};
/* kosher, halal or regular: the words of every cut, and what is listed under it (modes.js) */
const CUTS = {}, METHODS = {}, KOSHER = () => RULE.mode === 'kosher', HALAL = () => RULE.mode === 'halal';
let goods = {};
function readMode() {
  goods = {}; tables = {}; for (const a in window.CUTS) CUTS[a] = RULE.cut(a);
  for (const m in window.METHODS) { const c = window.METHODS[m]; METHODS[m] = { ...c, name: RULE.word(c.name), about: RULE.word(c.about), how: c.how.map(RULE.word) }; }
}
const recipe = (a, p) => p.dish || RULE.recipe(window.recipe?.(a, p));
const advice = (a, p) => { const v = p.v || window.advice(a, p.of || p); return { ...v, how: RULE.how(v.how) }; };
const COOK = [['stir', /stir-fry/i], ['braise', /braise|osso/i], ['roast', /roast/i], ['grill', /grill/i], ['pan', /./]];
function has(a) {                            // the products of a cut. In halal mode: dishes, because the products are kosher ones
  if (goods[a]) return goods[a]; const out = HALAL() ? [] : [...DATA[a] || []], seen = new Set();
  if (HALAL()) for (const p of DATA[a] || []) { const d = recipe(a, p); if (d && !seen.has(d.title) && !RULE.hidden(d)) { seen.add(d.title); out.push({ n: d.title, dish: d, of: p, i: a === 'duck-whole' ? null : p.i }); } }
  if (!KOSHER()) for (const d of RULE.back(a)) out.push({ n: d.title, dish: d, v: { t: window.CUTS[a].t, cook: [COOK.find(([, re]) => re.test(d.title))[0]], how: '' } });
  return goods[a] = out;
}
let tables = {};                             // the same cut in other kitchens (world.js), in the words of the chosen mode
const kitchen = (a) => tables[a] ||= window.world(a).map((p) => { const d = RULE.recipe(p.dish); return { ...p, n: d.title, dish: d }; }).filter((p) => !RULE.hidden(p.dish));
const MINCED = /minced?\b|burger|slider/i;
const others = (a, p) => { const c = p.dish ? p.v?.cook || [] : advice(a, p).cook; return /pickled/i.test(p.n) ? [] : kitchen(a).filter((k) => k.n !== p.n && c.includes(k.v.cook[0]) && k.dish.minced === MINCED.test(p.dish ? p.dish.items[0] : p.n)); };
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const { min, max, abs, round, floor, hypot } = Math;

/* ------------------------------------------------------------ the menu --- */
const el = (tag, cls, ...kids) => { const n = document.createElement(tag); if (cls) n.className = cls; n.append(...kids.filter((k) => k != null && k !== '').map((k) => typeof k === 'number' ? String(k) : k)); return n; };
const button = (cls, fn, ...kids) => { const b = el('button', cls, ...kids); b.type = 'button'; b.onclick = fn; return b; };
const link = (txt, href) => { const a = el('a', '', txt); a.href = href; a.rel = 'noopener noreferrer'; return a; };
const count = (a) => has(a).length;
const things = (n, dish = HALAL()) => n + (dish ? ' recipe' : ' product') + (n === 1 ? '' : 's');
const fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const list = (ids) => ids.map((m, i) => i ? METHODS[m].name.toLowerCase() : METHODS[m].name).join(', ');
const view = $('view'), q = $('q'), panel = $('panel'), menu = $('menu');
const { ANIMALS } = window, animalOf = (a) => /^(veal|lamb|chicken|turkey|duck|goose)-/.exec(a || '')?.[1] || 'beef';
let ALL = [];
function listCuts() { const back = Object.values(window.BACK).flat(), l = Object.keys(CUTS).filter((a) => (count(a) || kitchen(a).length) && !back.includes(a)); for (const [k, before] of [['beef', 'liver'], ['lamb', 'lamb-other'], ['veal', 'veal-offal']]) { const i = l.indexOf(before); l.splice(i < 0 ? l.length : i, 0, ...window.BACK[k].filter(count)); } ALL = l; }
try { RULE.set(localStorage.getItem('mode')); } catch { /* private window: it starts as kosher */ }
readMode(); listCuts();
const ZOO = Object.keys(ANIMALS).filter((k) => ALL.some((a) => animalOf(a) === k));
let AREAS = [], animal = 'beef', selected = null, section = 'cuts', cow = null;
let inside = 0;                             // 0 skin, 1 muscles, 2 bones, 3 organs
const LAYERS = window.LAYERS || [['skin', 'Skin']], INSIDE = window.INSIDE || {}, layers = () => LAYERS.filter(([id], i) => !i || INSIDE[animal]?.[id]).map(([id]) => LAYERS.findIndex((l) => l[0] === id));
function setAnimal(k) { animal = ANIMALS[k] ? k : 'beef'; AREAS = ALL.filter((a) => animalOf(a) === animal); $('controls').classList.toggle('away', !close(animal)); $('inside').hidden = layers().length < 4; if (inside && $('inside').hidden) setInside(0); call(); }
/* the slider through the layers */
function setInside(v, page) {
  const n = round(v); $('deep').value = v; $('deep').setAttribute('aria-valuetext', LAYERS[n][1]); if (cow) cow.deep(v);
  for (const [i, b] of [...$('stops').children].entries()) b.setAttribute('aria-pressed', i === n);
  if (n === inside) return; inside = n; stopLearning(); if (cow) cow.part(null); if (n && selected) select(null, true); if (n) section = null; if (page) showHome();
}
$('stops').append(...LAYERS.map(([, name], i) => button('', () => setInside(i, true), name)));
$('deep').oninput = (e) => setInside(+e.target.value, true); $('deep').onchange = (e) => setInside(round(e.target.value), true);
function close(k) { return k === 'beef' || !!window.FRAMES?.[k + '-spin-s']; }                // can be looked at from close by, turned and taken apart
function call() { window.FLOCK?.call(panel.hidden ? null : ANIMALS[animal].herd); if (window.cowState && close(animal)) cow.animal(panel.hidden && !cow.apart() ? 'beef' : animal); }          // the chosen animal comes closer, then the camera goes to it
setAnimal('beef');

/* colours painted over the cow: soft to hard, or good for one way of cooking */
const HEAT = [null, [22, 134, 62], [128, 178, 40], [240, 190, 30], [232, 112, 24], [188, 24, 28]];
function setMode(m) {
  if (m === RULE.mode) return; RULE.set(m); try { localStorage.setItem('mode', RULE.mode); } catch { /* not remembered */ }
  stopLearning(); if (selected) select(null, true); readMode(); listCuts(); AREAS = ALL.filter((a) => animalOf(a) === animal); if (window.cowState) cow.pieces(); paint = null; showHome(); view.querySelector('.rule [aria-pressed=true]')?.focus();
}
function modes() {
  const box = el('div', 'zoo rule', ...Object.entries(MODES).map(([k, m]) => { const b = button('', () => setMode(k), m.name); b.setAttribute('aria-pressed', k === RULE.mode); return b; })), m = MODES[RULE.mode]; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Kosher, halal or regular');
  return [box, el('p', 'rule-say', BIRDS.includes(animal) ? m.bird : m.say)];
}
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
  const im = el('span', 'photo'), rows = Math.ceil((DATA[a] || []).filter((x) => x.i != null).length / 4);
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

const plates = (list) => { const seen = new Set(); return list.filter(([, p]) => !seen.has(p.n) && seen.add(p.n)); };      // a dish that fits two cuts is listed once
function fold_(id, title, paintIt, ...body) {   // one drawer of the menu; only one is open at a time
  const d = el('details', '', el('summary', '', title), el('div', 'in', ...body)); d.name = 'menu'; d.open = section === id;
  d.ontoggle = () => { if (!d.isConnected) return; if (d.open) { section = id; setPaint(paintIt); } else if (section === id) { section = null; setPaint(null); } };
  if (d.open) setPaint(paintIt);
  return d;
}
const zoo = () => el('div', 'zoo animals', ...ZOO.map((k) => { const b = button('', () => { if (animal === k) return; setAnimal(k); setPaint(null); showHome(); view.querySelector('.zoo [aria-pressed=true]').focus(); }, ANIMALS[k].name); b.setAttribute('aria-pressed', k === animal); return b; }));
/* what the see-through layers show */
const HAVE = { muscles: 'Red meat is muscle. White is tendon and silver skin. The harder a muscle works, the tougher it is to eat.', bones: 'The same bones as yours, in other lengths. Tap one to see which.', organs: 'The bones stay as a shadow, so you can see where everything sits.' };
function range(c, mine) {                    // a small chart: one bar from the lowest to the highest number
  if (!c) return null; const rows = Object.entries(c.rows), lo = c.from || 0, top = max(...rows.map(([, r]) => r[2])), at = (v) => (v - lo) / (top - lo) * 100; mine = c.same?.[mine] || mine;
  return el('div', 'chart', el('h3', '', c.title), el('dl', '', ...rows.map(([k, [who, a, b]]) => { const bar = el('i'), one = a === b; bar.style.left = (one ? 0 : at(a)) + '%'; bar.style.width = max(1.5, one ? at(b) : at(b) - at(a)) + '%'; const track = el('span', 'track', bar); track.setAttribute('aria-hidden', 'true'); return el('div', k === mine ? 'mine' : '', el('dt', '', who), el('dd', '', track, el('b', '', (one ? `${a}` : `${a} to ${b}`) + c.unit))); })));
}
/* three ways to learn: watch it work, compare, and find it */
let game = null;
function stopLearning() { game = null; if (cow) { cow.flow(null); cow.compare(null); cow.quiz(null); } }
const leave = (txt = 'Back') => back(txt, () => { stopLearning(); if (cow) cow.part(null); showHome(); });
function learn() {
  if ($('inside').hidden || !window.POINTS) return null; const tours = window.TOURS[animal] || [];
  return el('div', 'learn', ...tours.map(([name, , only], i) => only && only !== RULE.mode ? null : button('', () => showTour(i, 0), name)), button('', () => showCompare('knee'), 'Side by side'), button('', () => showGame(), 'Find it'), animal === 'beef' ? button('', () => showSteak('rib'), 'Inside a steak') : null);
}
function hearts() {                          // every heart at its own real speed
  return el('ul', 'hearts', ...Object.entries(window.CHARTS.pulse.rows).map(([k, [who, a, b]]) => { const h = el('i', '', '♥'); h.style.animationDuration = `${120 / (a + b)}s`; h.setAttribute('aria-hidden', 'true'); return el('li', k === animal ? 'mine' : '', h, el('b', '', who), el('span', '', `${a === b ? 'about ' + a : a + ' to ' + b} a minute`)); }));
}
function showTour(n, i) {
  const [name, steps] = window.TOURS[animal][n], st = steps[i], go = (d) => button(d > 0 ? 'go' : '', () => showTour(n, i + d), d > 0 ? 'Next' : 'Before'); stopLearning(); if (selected) select(null, true); const where = st.in || 'organs'; setInside(LAYERS.findIndex((l) => l[0] === where)); cow.part(st.at); cow.flow(st); setPaint(null);
  const p = window.PART(animal, where, st.at), last = i === steps.length - 1, text = el('p', 'say', st.s); text.setAttribute('role', 'status');
  show('part', leave(), el('h2', '', name), steps.length > 1 ? el('p', 'lede', `${i + 1} of ${steps.length}: ${(st.name || p.n).toLowerCase()}`) : null, text, st.big ? el('p', 'big', st.big) : null, st.hearts ? hearts() : null,
    steps.length > 1 ? el('div', 'pair', i ? go(-1) : null, last ? button('go', () => showTour(n, 0), 'Watch again') : go(1)) : null);
  if (steps.length > 1) view.querySelector('.go').focus({ preventScroll: true });
}
/* a real steak, with every part to tap */
function steak(k, onpick) {
  const S = window.STEAKS[k], NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), box = el('div', 'steak'), text = el('div', 'steak-text'); svg.setAttribute('viewBox', '0 0 720 420'); svg.setAttribute('aria-hidden', 'true');
  box.style.backgroundImage = `url(cow/steak-${k}.webp)`; box.append(svg); text.setAttribute('role', 'status');
  const mk = (tag, cls, a) => { const n = document.createElementNS(NS, tag); if (cls) n.setAttribute('class', cls); for (const q in a) n.setAttribute(q, a[q]); svg.append(n); return n; }, path = (p) => `M${p.split(' ').join('L')}Z`;
  const dim = mk('path', 'dim', { 'fill-rule': 'evenodd' }), edge = mk('path', 'edge', {}), names = el('div', 'learn');
  const set = (i) => {
    const q = S.parts[i]; dim.setAttribute('d', `M0 0H720V420H0Z${path(q.p)}`); edge.setAttribute('d', path(q.p)); [...names.children].forEach((b, j) => b.setAttribute('aria-pressed', i === j));
    text.replaceChildren(el('p', 'say', q.s), ...(q.see ? [button('link', () => { select(null, true); setInside(q.see[0] === 'bones' ? 2 : 1); showPart(...q.see); }, 'Show me on the cow')] : []));
  };
  S.parts.forEach((q, i) => { const hit = mk('path', 'hit', { d: path(q.p) }); hit.onclick = () => set(i); names.append(button('', () => set(i), q.n)); }); set(0);
  return [box, names, text];
}
function showSteak(k) {
  stopLearning(); if (selected) select(null, true); setInside(0); setPaint(null);
  const pick = el('div', 'zoo steaks', ...Object.entries(window.STEAKS).map(([id, s]) => { const b = button('', () => showSteak(id), s.n); b.setAttribute('aria-pressed', id === k); return b; }));
  show('part', leave(), el('h2', '', 'Inside a steak'), pick, ...steak(k));
}
let real = false;
function showCompare(joint) {
  const [, name, text] = window.JOINTS.find((j) => j[0] === joint); stopLearning(); if (selected) select(null, true); setInside(2); cow.part(null); cow.compare({ joint, real, kind: animal }); setPaint(null);
  const pick = el('div', 'learn', ...window.JOINTS.map(([id, n]) => { const b = button('', () => showCompare(id), n); b.setAttribute('aria-pressed', id === joint); return b; })), size = button('', () => { real = !real; showCompare(joint); }, real ? 'Same size' : 'Real size');
  show('part', leave(), el('h2', '', `Where is the ${name.toLowerCase()}?`), el('p', 'say', text), pick, el('div', 'pair', size), el('p', 'note', 'Drag the picture to turn them all.'), range(window.CHARTS.neck, animal), range(window.CHARTS.ribs, animal));
}
const HIDDEN = /liver|hanger|skirt|bones|minute|flanken|giblets|mince|other|roll|offal|foot/;      // cuts that cannot be seen from outside
function showGame(again) {
  const layer = LAYERS[inside][0], what = (id) => inside ? window.PART(animal, layer, id)?.n : id === 'hind' ? HIND.name : CUTS[id]?.name;
  if (!again || !game) {
    stopLearning(); if (selected) select(null, true); cow.part(null);
    const ids = inside ? partsOf(layer).map((p) => p.id).filter((id) => !/^(eye|hoof|foot|knuckles)$/.test(id)) : [...new Set(PIECES[animal].filter((a) => a && !HIDDEN.test(a)))];
    for (let i = ids.length - 1; i > 0; i--) { const j = floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; } game = { ids: ids.slice(0, 8), k: 0, first: 0, miss: 0, note: '' };
  }
  setPaint(null); const g = game, id = g.ids[g.k], note = el('p', 'say', g.note || 'Tap it in the picture. Drag to turn.'); note.setAttribute('role', 'status');
  if (!id) { cow.quiz(null); show('part', leave(), el('h2', '', `${g.first} of ${g.ids.length} at the first try`), el('p', 'say', g.first === g.ids.length ? 'All of them. You know this animal.' : 'The slider gives you a new set: muscles, bones or organs.'), el('div', 'pair', button('go', () => showGame(), 'Play again'))); return; }
  cow.quiz((a) => {
    if (game !== g || g.wait) return; const right = a === id; if (right && !g.miss) g.first++; if (!right) g.miss++;
    g.note = right ? `Yes, that is it.` : g.miss > 1 ? `That is: ${what(a)}. Here it is.` : `That is: ${what(a)}. Try again.`;
    if (right || g.miss > 1) { g.wait = true; cow.light(id, right); setTimeout(() => { if (game !== g) return; g.wait = false; g.k++; g.miss = 0; g.note = ''; cow.light(null); showGame(true); }, right ? 1100 : 2400); } showGame(true);
  });
  show('part', leave(), el('p', 'lede', `${g.k + 1} of ${g.ids.length}`), el('h2', '', `Find: ${what(id)}`), note);
}
const partsOf = (layer) => (INSIDE[animal]?.[layer]?.names || []).map((id) => window.PART(animal, layer, id)).filter(Boolean);
function showLayer() {
  const [layer, title] = LAYERS[inside], { CHARTS } = window; setPaint(null);
  const chip = (p) => { const b = button('', () => showPart(layer, p.id), p.n); b.onmouseenter = () => cow && cow.hover(p.id); b.onmouseleave = () => cow && cow.hover(null); return el('li', '', b); };
  show('home', zoo(), ...modes(), learn(), el('h2', '', title), el('p', 'lede', HAVE[layer]), el('ul', 'chips', ...partsOf(layer).map(chip)),
    ...(layer === 'bones' ? [range(CHARTS.neck, animal), range(CHARTS.ribs, animal)] : layer === 'organs' ? [range(CHARTS.stomach[animal]), range(CHARTS.pulse, animal), range(CHARTS.breath, animal), range(CHARTS.heat, animal)] : []),
    el('h3', '', 'Where this comes from'), el('ul', 'links', ...window.INSIDE_SOURCES.map(([t, u]) => el('li', '', link(t, u)))));
}
function work(n) { if (!n) return null; const b = el('span', 'bar'); for (let i = 1; i < 6; i++) b.append(el('i', i <= n ? 'on' : '')); b.setAttribute('aria-hidden', 'true'); return el('span', 'meter effort', b, el('span', '', ['', 'Hardly works', 'Works a little', 'Works', 'Works hard', 'Never stops'][n])); }
function showPart(layer, id) {
  const p = window.PART(animal, layer, id); if (!p) return; if (!KOSHER() && /hind$/.test(p.cut || '')) { p.cut = window.BACK_MUSCLE[id]; if (animal === 'lamb') p.cut = window.LAMB_BACK[p.cut]; if (animal === 'veal') p.cut = window.VEAL_BACK[p.cut]; } const { CHARTS } = window, cut = p.cut && (p.cut === 'hind' ? HIND : CUTS[p.cut]); if (cow) cow.part(id); setPaint(null);
  show('part', back(`All ${LAYERS[inside][1].toLowerCase()}`, () => { if (cow) cow.part(null); showHome(); }), el('h2', '', p.n), el('p', 'say', p.s),
    el('dl', 'facts', fact('In you', p.you), fact('Work', work(p.w)), fact('To eat', p.t ? meter(p.t) : null), fact('Sold as', cut ? el('ul', 'chips', el('li', '', button('', () => { setInside(0); select(p.cut); }, cut.name))) : null)),
    range(p.c === 'stomach' ? CHARTS.stomach[animal] : CHARTS[p.c], p.c === 'stomach' ? id : animal));
}
function showHome() {
  if (inside) return showLayer();
  setPaint(null);
  const soft = [1, 2, 3, 4, 5].map((t) => { const at = AREAS.filter((a) => CUTS[a].t === t); return at.length ? el('div', 'level', meter(t), el('ul', 'chips', ...at.map((a) => cutButton(a)))) : null; });
  const total = AREAS.reduce((n, a) => n + count(a), 0), beef = close(animal), who = ANIMALS[animal], beast = animal === 'beef' ? 'cow' : who.beast || who.name.toLowerCase(), dishes = plates(AREAS.flatMap((a) => kitchen(a).map((p) => [a, p, true])));
  show('home',
    zoo(), ...modes(), learn(),
    fold_('cuts', HALAL() || !total ? 'Cuts and recipes' : 'Cuts and products', null, el('p', 'lede', `${who.about ? RULE.about(who.about) + ' ' : ''}${total ? `${total} ${who.name.toLowerCase()} ${HALAL() ? 'recipes' : KOSHER() ? 'products' : 'products and recipes'}, by where they come from.` : `${dishes.length} ${who.name.toLowerCase()} recipes, by the part they are made from.`}`), HALAL() && total ? el('p', 'note', 'Photos show the cut. They are not photos of halal-certified meat.') : null, el('ul', 'cuts', ...AREAS.map((a) => cutButton(a, el('span', 'end', meter(CUTS[a].t), el('span', 'n', count(a) || kitchen(a).length)))))),
    fold_('world', 'Recipes from other kitchens', null, el('p', 'lede', `${dishes.length} ${who.name.toLowerCase()} dishes from ${new Set(dishes.map((d) => d[1].f)).size} places. Every one can be cooked step by step.`), el('ul', 'rows', ...dishes.sort((p, q) => p[1].f.localeCompare(q[1].f)).map(([a, p]) => card(a, p, true)))),
    fold_('soft', 'Soft and hard parts', beef ? softness : null, el('p', 'lede', `${beef ? `The colours on the ${beast} show how tender each part is before cooking.` : 'How tender each part is before cooking.'} Muscles that work hard are tough. Muscles that hardly move stay soft.`), ...soft, el('p', 'note', 'Tough does not mean bad. Cooked slowly, the toughest cuts turn out the softest.' + (beef ? ` Grey parts are ${KOSHER() ? 'not in our range' : 'not cooked as a cut of meat'}. Take the ${beast} apart to see the cuts inside.` : ''))),
    fold_('cook', 'Which cut for which cooking', null, el('p', 'lede', beef ? 'Pick a way of cooking and the right parts light up.' : 'Pick a way of cooking to see the parts that suit it.'), el('ul', 'cuts', ...Object.keys(METHODS).filter((m) => AREAS.some((a) => CUTS[a].cook[m])).map((m) => el('li', '', button('', () => showMethod(m), el('b', '', METHODS[m].name)))))),
    fold_('temps', 'Safe temperatures', null, el('p', 'lede', 'Measure in the thickest part, away from bone.'), el('dl', 'temps', ...TEMPS.map(([a, b, c]) => el('div', '', el('dt', '', a), el('dd', '', el('b', '', b), el('span', '', c)))))),
    fold_('about', 'Sources and credit', null, el('p', '', 'Cut and cooking information was compared across these sources. Names differ between butchers, so ask yours when in doubt.'), el('ul', 'links', ...[...SOURCES, ...(window.RULE_SOURCES?.[RULE.mode] || [])].map(([t, u]) => el('li', '', link(t, u)))),
      el('p', 'note', 'Weather in the picture: Environment and Climate Change Canada, ', link('open data', 'https://eccc-msc.github.io/open-data/'), '. The sun and moon follow the clock in Montreal.'),
      el('p', 'note', 'Cow and calf made from “', link('Cow Model', 'https://sketchfab.com/3d-models/dd6d0ae5da8849b49cce1dc8f8950b52'), '” by Thunk3D 3D Scanner, ', link('CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/'), ', modified. ', ...(window.HERD ? HERD_CREDIT() : []), 'Trees, plants, wood and sky photographs from ', link('Poly Haven', 'https://polyhaven.com'), '.'),
      window.INSIDE ? el('p', 'note', 'Bones and hearts are built from scans of real ones: ', ...SCANS.flatMap(([a, b, c, u], i) => [`${i ? '; ' : ''}${i ? a.toLowerCase() : a} from “`, link(b, `https://sketchfab.com/3d-models/${u}`), `” by ${c}`]), '. All CC BY 4.0, modified and completed by hand. Muscles and the other organs were modelled for this page. They show where things are, not every detail.') : null));
}
const FARM_ABOUT = { grill: 'Hot, dry heat. It browns the outside quickly.', pan: 'Quick and hot. Best for thin, boneless pieces that lie flat.', stir: 'Thin strips over high heat, in small batches.', roast: 'Dry oven heat. The skin turns crisp while the inside stays juicy.', simmer: 'Just below a boil, in plenty of water. For soup, and for pickled meat.', smoke: 'Very low heat for hours. For the big, tough pieces.' };
const SCANS = [['Sheep skeleton', 'lamb skeleton', 'UNLMeat Collections', 'ae10ee3022bd4212970c723ffcae71fb'], ['Cow skull', 'Skull Cow', 'Ravi Teja VFX', '63e27820d6354547ac8dfa27e2596ba6'], ['Bird bones', 'Bird skeleton', 'Emm (edemaistre)', '47561279b35642dbb1f169bbcbd3fca8'], ['Cow heart', 'Whole Cow Heart Fixed', 'VisibleHeartLabs', 'c49f873ba4be4193b880bdf624957dc4'], ['Sheep heart', 'Plastinated Whole Sheep Heart', 'VisibleHeartLabs', 'bf437f9641ba49e1928c39b13f42dcd0']];      // scans of real animals, all CC BY 4.0: this credit has to stay
const HERD_CREDIT = () => [...(HERD.hen ? ['Hens from “', link('Chicken', 'https://sketchfab.com/3d-models/98830a78e8c54354a7fbe5ca8346fbf9'), '” by pooiloui2, '] : []), ...(HERD.turkey ? ['turkey from “', link('Turkey (textured)', 'https://sketchfab.com/3d-models/f1c8f97e85c84d288a1b663ce2b9bdcb'), '” by aellis43, '] : []), ...(HERD.duck ? ['duck from “', link('Duck', 'https://sketchfab.com/3d-models/278d7637c0da43058ae6bc06b0b99bf2'), '” by Chaitanya Krishnan, '] : []), ...(HERD.goose ? ['goose from “', link('Малый лебедь | Small swan', 'https://sketchfab.com/3d-models/b856c4f123694de3814645223fa3147a'), '” by darwinmuseum.ru, '] : []), ...(HERD.lamb ? ['sheep from “', link('Sheep', 'https://sketchfab.com/3d-models/67abff7459f34afca11e3effab62c761'), '” by hendrikReyneke, '] : []), 'all CC BY 4.0, modified and animated. '];
const abroad = (list, title = 'From other kitchens') => list.length ? [el('h3', '', title), ...shelf(list)] : [];
function showMethod(m) {
  const c = METHODS[m], pick = (n) => AREAS.filter((a) => CUTS[a].cook[m] === n), group = (title, col, at) => at.length ? el('div', 'level', el('h3', col, title), el('ul', 'chips', ...at.map((a) => cutButton(a)))) : null;
  const items = AREAS.flatMap((a) => has(a).filter((p) => advice(a, p).cook[0] === m).map((p) => [a, p, true]));
  setPaint(close(animal) ? goodFor(m) : null);
  show('method', back('Back to the menu', () => { section = 'cook'; showHome(); }), el('h2', '', c.name), el('p', 'lede', !BIRDS.includes(animal) ? c.about : FARM_ABOUT[m] || c.about),
    group('Best parts', 'good', pick(2)), group('Also works', 'fair', pick(1)),
    animal === 'beef' ? el('h3', '', 'How') : null, animal === 'beef' ? el('ul', 'steps', ...c.how.map((x) => el('li', '', x))) : null,
    items.length ? el('h3', '', `${things(items.length)} best cooked this way`) : null, ...shelf(items), ...abroad(plates(AREAS.flatMap((a) => kitchen(a).filter((p) => p.v.cook[0] === m).map((p) => [a, p, true])))));
}
const fact = (name, body) => body ? el('div', '', el('dt', '', name), el('dd', '', body)) : null;
function showCut(a) {
  const c = a === 'hind' ? HIND : CUTS[a], by = (n) => Object.keys(c.cook).filter((m) => c.cook[m] === n), chips = (ids) => ids.length ? el('ul', 'chips', ...ids.map((m) => el('li', '', button('', () => { select(null, true); showMethod(m); }, METHODS[m].name)))) : null;
  setPaint(null);
  show('cut', back(animalOf(a) === 'beef' ? 'All cuts' : `All ${animalOf(a)}`, () => { section = 'cuts'; select(null, true); showHome(); }), el('h2', '', c.name), c.fr ? el('p', 'fr', c.fr) : null, meter(c.t),
    el('p', 'lede', [c.where, c.why].filter(Boolean).join(' ')),
    el('dl', 'facts', fact('Best for', chips(by(2))), fact('Also works', chips(by(1))), fact('Time', c.time), fact('Avoid', c.avoid), fact('Good to know', c.tip)),
    ...(window.STEAKS?.[a] ? [el('h3', '', 'Look inside'), ...steak(a)] : []),
    count(a) ? el('h3', '', things(count(a), has(a)[0].dish)) : null, ...shelf(has(a).map((p) => [a, p])), ...(a === 'hind' || !CUTS[a].cook ? [] : abroad(kitchen(a).map((p) => [a, p]), count(a) ? 'From other kitchens' : 'Recipes')));
}
function recipeOf(a, p) {
  const r = recipe(a, p); if (!r) return [];
  const ol = el('ol', 'method', ...r.steps.map((x) => el('li', '', x)));
  const list = el('ul', 'needs'), fill = () => list.replaceChildren(...ALONG.needs(r).map((x) => el('li', '', x))); fill(); r.note = RULE.note();
  return [p.dish ? null : el('h3', 'dish', r.title), el('p', 'line-soft', `${r.time}.`), button('along', () => { ALONG.open(r); }, 'Cook along'),
    el('h4', '', 'You need'), ALONG.stepper(r, fill), list, el('h4', '', 'Method'), ol,
    el('p', 'ready', el('b', '', 'Ready when: '), r.ready), el('p', 'note', RULE.note())];
}
function showProduct(a, p) {
  if (selected !== a) select(a, true);
  setPaint(null); const v = advice(a, p);
  show('product', back(`All ${CUTS[a].name.toLowerCase()}`, () => showCut(a)), p.i != null ? photo(a, p) : null, el('h2', '', p.n), p.f ? el('p', 'fr', p.f) : null, p.l ? el('p', 'line', p.l) : null, meter(v.t), shop(p),
    el('dl', 'facts', fact('Cook it', list(v.cook)), fact('How', p.h ? RULE.how(p.h) : v.how), a === 'other' ? null : fact('Where from', `${CUTS[a].name}. ${CUTS[a].where}`)), ...recipeOf(a, p), ...abroad(others(a, p).map((k) => [a, k]), 'Or cook it like this'));
}
function showSearch(term) {
  const words = fold(term).split(/\s+/).filter(Boolean), hits = [];
  for (const a of [...AREAS, ...ALL.filter((x) => !AREAS.includes(x))]) for (const p of [...has(a), ...kitchen(a)]) {
    if (p.dish?.from && hits.some((h) => h[1].n === p.n)) continue; const hay = fold([p.n, p.f, p.l, CUTS[a].name, animalOf(a), recipe(a, p)?.title].filter(Boolean).join(' '));
    if (words.every((w) => hay.includes(w))) hits.push([a, p, true]);
  }
  setPaint(null);
  show('home', el('h2', '', hits.length ? things(hits.length) : 'Nothing found'), hits.length ? null : el('p', 'lede', `Nothing matches "${term}". Try a shorter word, in English or French.`), ...shelf(hits));
}

/* opening and closing the menu moves the cow over, so it is never hidden behind it */
const PHONE = matchMedia('(max-width: 820px)');
function setMenu(open) {
  panel.hidden = !open; menu.textContent = open ? 'Close' : 'Menu'; menu.setAttribute('aria-expanded', open);
  if (cow) cow.room(); call();
}
function closeMenu() { stopLearning(); setInside(0); section ||= 'cuts'; if (selected) select(null, true); q.value = ''; setPaint(null); setMenu(false); }
menu.onclick = () => { if (!panel.hidden) return closeMenu(); showHome(); setMenu(true); };
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { closeMenu(); menu.focus(); } });
q.oninput = () => (q.value.trim() ? showSearch(q.value.trim()) : showHome());

const visit = (herd) => { const k = ZOO.find((z) => ANIMALS[z].herd === herd); if (!k) return; if (selected) select(null, true); setAnimal(k); section = 'cuts'; showHome(); setMenu(true); };      // a tap on one of the small animals
function select(a, quiet) {
  if (a && a !== 'hind' && a !== 'lamb-hind' && a !== 'veal-hind' && !ALL.includes(a)) a = null;
  selected = a; q.value = ''; if (a) { if (inside) setInside(0); setAnimal(animalOf(a)); }
  history.replaceState(null, '', a && a !== 'hind' ? '#' + a : location.pathname + location.search);
  if (cow) cow.select(a && close(animalOf(a)) ? a : null);
  if (quiet) return;
  if (a) { showCut(a); setMenu(true); } else if (!panel.hidden) closeMenu();
}

/* ------------------------------------------------------------ the film --- */
const INDEX = window.FRAMES || {}, TURN = 60, HERO = 5;
// number in the click maps -> area on the page (same order as the renderer)
const PIECE = [null, 'hind', 'hind', 'hind', 'hind', 'hind', 'hind', 'head', 'neck', 'brisket', 'bones', 'chuck', 'chuck-flanken', 'rib', 'plate-ribs', 'plate', 'skirt', 'shoulder', 'shank', 'foot', 'oxtail', 'minute-roast', 'liver', 'hanger'];
// the spot in the turn where each cut shows best
const FACE = { head: 7, neck: 6, chuck: 5, 'chuck-flanken': 6, rib: 5, shoulder: 6, 'minute-roast': 5, brisket: 9, shank: 5, 'plate-ribs': 5, plate: 4, skirt: 4, hanger: 4, liver: 4, bones: 5, oxtail: 57, hind: 3 };
// the small animals in pieces: the same lists for each of them (cow/close.js)
const BACK_PIECE = ['loin', 'rump', 'round', 'flank', 'hind-shank', 'foot']; for (const a of Object.values(window.BACK).flat()) FACE[a] = 3;
const PIECES = {}; for (const c of Object.values(window.CLOSE || {})) Object.assign(FACE, c.face);
function setPieces() {                       // in kosher mode the back half is one grey piece
  PIECES.beef = KOSHER() ? PIECE : PIECE.map((a, i) => i > 0 && i < 7 ? BACK_PIECE[i - 1] : a);
  for (const [k, c] of Object.entries(window.CLOSE || {})) PIECES[k] = k === 'veal' ? c.pieces.map((a, i) => KOSHER() && c.hind.includes(i) ? 'veal-hind' : a) : k !== 'lamb' ? c.pieces : c.pieces.map((a, i) => i < 12 || i > 14 ? a : KOSHER() ? 'lamb-hind' : i === 12 ? 'lamb-loin' : 'lamb-leg');
}
setPieces();
const packFor = (k, name) => k === 'beef' ? name : k + '-' + name, pullOf = (a) => animalOf(a) === 'beef' ? 'pull-' + a : a.replace('-', '-pull-');
const SMALL = min(innerWidth, innerHeight) < 600 || !!navigator.connection?.saveData;   // phones: the small pictures are already sharp enough
const mod = (n) => ((n % TURN) + TURN) % TURN;

/* the walk: how far the cow has come in every picture, so it moves exactly as fast as its hooves */
const WALK = window.WALK, STROLL = 34;     // pictures a second
const ALONE = !!WALK?.moves && !REDUCED && !navigator.connection?.saveData;               // left to itself, the cow lives its own day
const ENTER = !!WALK && !SMALL && !REDUCED && !location.hash && location.protocol !== 'file:';   // on arrival it walks into the picture; a phone shows it standing at once, with less to download
if (ENTER) $('poster').hidden = true;

const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const viaImage = (blob) => new Promise((ok, no) => { const im = new Image(), u = URL.createObjectURL(blob); im.onload = () => { URL.revokeObjectURL(u); ok(im); }; im.onerror = () => { URL.revokeObjectURL(u); no(new Error('picture')); }; im.src = u; });
const picture = (blob, how) => window.createImageBitmap ? (how ? createImageBitmap(blob, how) : createImageBitmap(blob)).catch(() => viaImage(blob)) : viaImage(blob);   // older phones cannot do the first
window.PICTURE = picture;
const drop = (b) => { if (b.close) b.close(); };
const packs = {}, bitmaps = new Map(), decoding = new Set();
function load(name) {                      // one download per pack, cut into pictures
  return packs[name] ||= fetch('cow/' + name + '.bin').then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then((buf) => {
    let o = 0; const list = INDEX[name].map((n) => { const b = new Blob([new Uint8Array(buf, o, n)], { type: 'image/webp' }); o += n; return b; });
    packs[name].list = list; dirty = true; return list;
  }).catch((e) => { delete packs[name]; throw e; });
}
const speed = () => {                      // bytes a second, as measured on the pictures that have arrived so far
  const got = performance.getEntriesByType('resource').filter((e) => /\.bin$/.test(e.name) && e.decodedBodySize && e.responseEnd > e.startTime); if (!got.length) return 0;
  return got.reduce((n, e) => n + e.decodedBodySize, 0) / (max(...got.map((e) => e.responseEnd)) - min(...got.map((e) => e.startTime))) * 1000;
};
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

let dirty = true;
function film(entering) {
  const stage = $('stage'), canvas = $('cow'), ctx = canvas.getContext('2d'), tip = $('tip'), labels = $('labels');
  let insetR = 0, insetB = 0, roomR = 0, roomB = 0;   // space the menu takes, now and when it has finished opening
  let mode = 'spin';                       // spin | open | pull | apart | walk: which pictures are showing
  let at = HERO, want = HERO, step = 0;    // turn position, where it is heading, picture inside open/pull
  let wantApart = false, sel = null, pulled = null, hov = null, names = false, clock = 0, last = 0, tour = 0, shown = null, zoom = 1.13, low = 1, glow = 0, trip = null, next = null, fadeIn = 1, calm = 0, acts = 0, due = 3, idle = 0, still = 9;   // idle: seconds since anybody touched the cow, still: since the mouse moved
  const TAIL = window.WALK?.tail; let tail = null, rest = 2.5;      // the tail while it stands: which picture, and seconds until the next swish
  const maps = {};
  let who = 'beef', asked = 'beef', veil = 1, nearby = 0;          // whose pictures are showing, whose are wanted, how visible they are while changing over, and how close the camera is
  const P = (name) => packFor(who, name);
  const cut_ = (n, k = who) => KOSHER() && INDEX[packFor(k, 'k' + n + '-s')] ? 'k' + n : n, bareMap = (k) => cut_('bare', k) === 'kbare' ? 'kosher-ids' : 'bare-ids', cutMap = (k) => { if (cut_('apart', k) === 'kapart') loadMaps(k, 'kosher-ids'); };       // in kosher mode the hindquarter stays whole: its own pictures of the pieces
  let flow = null, sides = null, quiz = null, good = null, tick_ = 0, blendKey = '';           // what is moving, the four skeletons, the game
  let bare = false, bv = 0;                 // butcher's view: the pieces without their skin, wanted and shown (0 to 1)
  let deep = 0, dp = 0, part = null, blend = null;                 // how far inside: wanted and shown (0 skin, 1 muscles, 2 bones, 3 organs), the part that is lit
  const LAYER = LAYERS.map((l) => l[0]), layer = () => round(dp) ? LAYER[round(dp)] : null, lists = {}, list_ = () => { const l = layer(); return !l ? PIECES[who] : lists[who + l] ||= [null, ...(INSIDE[who]?.[l]?.names || [])]; };
  const face = (l, id) => { const q = INSIDE[who]?.[l], i = q ? q.names.indexOf(id) : -1; return i < 0 ? null : q.face[i]; };
  const layerPic = (n, i) => { const p = n ? P(LAYER[n]) : P('spin'); return bitmap(p + '-l', i) || bitmap(p + '-s', i); };
  function through(i) {                    // two layers melted into each other; null while a picture is still on its way
    const lo = min(2, floor(dp)), t = dp - lo, a = layerPic(lo, i), b = t > .004 && layerPic(lo + 1, i); if (!a || (t > .004 && !b)) return null; if (!b) return a;
    const w = max(a.width, b.width), h = max(a.height, b.height), key = [who, i, dp, w, a.width, b.width].join(); if (blend && key === blendKey) return blend; blendKey = key; if (!blend || blend.width !== w) blend = sheet(w, h); const x = blend.getContext('2d'), put = (im, how, k) => { x.globalCompositeOperation = how; x.globalAlpha = k; x.drawImage(im, 0, 0, w, h); };
    if (lo === 2) { put(b, 'copy', ease(t)); put(a, 'source-over', 1 - .74 * ease(t)); } else { put(a, 'copy', 1 - ease(t)); put(b, 'lighter', ease(t)); }      // the bones stay as a shadow over the organs
    x.globalAlpha = 1; return blend;
  }
  function skinless(i) {                   // the pieces while their skin melts away; null while a picture is still on its way
    const get = (n) => bitmap(P(n) + '-l', i) || bitmap(P(n) + '-s', i), a = bv < .996 && get(cut_('apart')), b = get(cut_('bare')); if (!b || (bv < .996 && !a)) return null; if (!a) return b;
    const w = max(a.width, b.width), h = max(a.height, b.height), key = [cut_('bare'), who, i, bv, w, a.width, b.width].join(); if (blend && key === blendKey) return blend; blendKey = key; if (!blend || blend.width !== w) blend = sheet(w, h); const x = blend.getContext('2d'), t = ease(bv);
    x.globalCompositeOperation = 'copy'; x.globalAlpha = 1 - t; x.drawImage(a, 0, 0, w, h); x.globalCompositeOperation = 'lighter'; x.globalAlpha = t; x.drawImage(b, 0, 0, w, h); x.globalAlpha = 1; return blend;
  }
  function loadLayers(k) { const n = LAYER.slice(1).map((l) => packFor(k, l)); if (!INDEX[n[0] + '-s']) return; loadMaps(k, 'inside-ids'); fetching(n.map((x) => x + '-s'), 'Looking inside…'); if (!SMALL) n.reduce((p, x) => p.then(() => load(x + '-l')), Promise.all(n.map((x) => load(x + '-s')))).catch(() => {}); }

  /* click maps */
  const scratch = sheet(800, 500), sx = scratch.getContext('2d', { willReadFrequently: true });
  let mapBlobs = null;
  const mapped = {}, loadMaps = (k, set = 'ids') => mapped[k + set] ||= fetch('cow/' + packFor(k, set) + '.bin').then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then((buf) => { let o = 0; mapBlobs ||= {}; for (const [n, len] of INDEX[packFor(k, set)]) { mapBlobs[packFor(k, n)] = new Blob([new Uint8Array(buf, o, len)], { type: 'image/webp' }); o += len; } dirty = true; }).catch(() => { delete mapped[k + set]; });
  loadMaps('beef');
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
  const mapName = () => sides ? null : layer() && mode === 'spin' ? P(layer() + '-' + two(mod(round(at)))) : mode === 'spin' || mode === 'apart' ? P((mode === 'spin' ? mode : cut_(bv > .5 ? 'bare' : mode)) + '-' + two(mod(round(at)))) : mode === 'pull' && step >= 8 ? pullOf(pulled) + '-08' : null;

  /* a coloured patch over one area, or over everything else */
  const patches = new Map();
  function patch(m, name, area, inverse) {
    const PIECE = list_(), key = name + area + inverse; if (patches.has(key)) return patches.get(key);
    const c = sheet(800, 500), x = c.getContext('2d'), im = x.createImageData(800, 500), d = im.data, [r, g, b] = inverse ? [228, 234, 214] : [255, 86, 60];
    for (let i = 0; i < m.data.length; i++) {
      const v = m.data[i]; if (!v) continue;
      if ((PIECE[v] === area) !== inverse) { d[i * 4] = r; d[i * 4 + 1] = g; d[i * 4 + 2] = b; d[i * 4 + 3] = 255; }
    }
    x.putImageData(im, 0, 0); patches.set(key, c); if (patches.size > 24) patches.delete(patches.keys().next().value);
    return c;
  }

  function tint(m, name) {
    const PIECE = list_(), key = name + '~' + paint.key; if (patches.has(key)) return patches.get(key);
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
    box = [(w0 - w) / 2, (h0 - h) * (W < 700 ? .5 + .08 * low : mixv([.56 + .52 * low], [.5 + .1 * low], ease(min(1, max(0, (h0 / w0 - .62) / .45))))[0]), w, h];       // a tall window (a tablet held upright) is laid out like a phone
  }

  /* the pasture is one still picture: it zooms with the camera, and stays put under the hooves */
  const field = $('field'), WIDE = [114, 1.12], NEAR = [92, 1.24], FAR = [79, 1.52], LAND = 2.1;       // lens and aim height used for the cow pictures; the picture of the pasture sees this much more
  const ease = (t) => t * t * (3 - 2 * t), mixv = (a, b, t) => a.map((p, i) => p + (b[i] - p) * t);
  const view = () => mode === 'apart' ? FAR : mode === 'pull' ? mixv(WIDE, NEAR, ease(step / 8)) : mode === 'open' ? mixv(WIDE, FAR, ease(min(1, step / 24 * 2.2))) : WIDE;
  const foot = ([lens, aim]) => { const z = .3615 - aim - 1.35; return -(12.1 * 1.35 + 12.1 * z) / (12.1 * 12.1 - 1.35 * z) * lens / 36; };   // the ground under the cow, below the picture's middle
  let seen = WIDE, stretch = 1; zoom = W < 700 ? 1.13 : .56;
  function lay() {
    const [x, y, w, h] = box, mid = x + w / 2, tall = 2700 / 3200, base = w * LAND * seen[0] / 79, up = tall / 2 + foot(FAR) / LAND, g = y + h / 2 + foot(seen) * w;
    const q = max(base * (1 + .55 * nearby), 2 * (W - mid), 2 * mid, (H - max(0, insetB - 20) - g) / (tall - up)); stretch = q / base; field.classList.add('set'); window.SKY?.fit(g - q * up, q);
    field.style.transform = `translate(${mid - q / 2}px,${g - q * up}px) scale(${q / 3200})`;
  }
  place(); lay();

  /* walking: the picture moves along the cow's own path, smaller when it is further away */
  const HILLS = window.HILLS, rise = (x, y) => {      // how high the pasture is there, against the grass under the cow
    if (!HILLS || y <= 0) return 0; const { x0, dx, nx, dy, ny, z } = HILLS, i = max(0, min(nx - 1.001, (x - x0) / dx)), j = min(ny - 1.001, y / dy), a = floor(i), b = floor(j), u = i - a, v = j - b, at = (p, q) => z[q * nx + p];
    return ((at(a, b) * (1 - u) + at(a + 1, b) * u) * (1 - v) + (at(a, b + 1) * (1 - u) + at(a + 1, b + 1) * u) * v) / 100;
  };
  function along(d, e) {                   // where the picture sits when the cow is this far from its usual spot: d along its own line, or d across and e away
    const [, , w, h] = box, dx = e == null ? WALK.dir[0] * d : d, dy = e == null ? WALK.dir[1] * d : e, [x, y, m] = ground(dx, dy), k = m / ground(0, 0)[2], w1 = w * k, h1 = h * k;
    return [x - w1 / 2, y - foot(WIDE) * w1 - h1 / 2, w1, h1];
  }
  /* the ground under any spot of the pasture: where it is on the page, and how many pixels a metre takes up there. The landscape was photographed from a little higher up than the walking cow, so its own camera (FAR) decides. The small animals (herd.js) stand on it */
  const EYE = .3615 - FAR[1] - 1.35, REACH = hypot(12.1, 1.35), FEET = foot([36, FAR[1]]);
  function ground(dx, dy) {
    const [x, y, w, h] = box, L = WIDE[0] / 36 * w, z = EYE + rise(dx, dy), f = ((12.1 + dy) * 12.1 - z * 1.35) / REACH, up = ((12.1 + dy) * 1.35 + z * 12.1) / REACH, far = 1 + (stretch - 1) * ease(min(1, hypot(dx, dy) / 7));
    return [x + w / 2 + dx / f * L * far, y + h / 2 + foot(WIDE) * w + (-up / f - FEET) * L * far, L / f * far];
  }
  const packOf = (clip) => packs[clip + '-l']?.list ? clip + '-l' : packs[clip + '-s']?.list ? clip + '-s' : null;
  /* trips: lists of [clip, picture, across, away]. 'in' walks into the picture, 'graze' eats where it stands, 'shed' goes to the shed and comes back */
  const NEEDS = { graze: ['down', 'graze'], shed: ['start', 'turnoff', 'away', 'out', 'turnin', 'stop'] };
  function setOff(kind) {
    const steps = [], add = (clip, from) => WALK[clip].forEach((d, i) => steps.push([clip, i, WALK.dir[0] * (from + d), WALK.dir[1] * (from + d)]));
    const go = (list, aside = 0) => { let o = 0; for (const [clip, n] of list.clips) for (let i = 0; i < n; i++, o++) steps.push([clip, i % WALK.moves[clip], list.at[o * 2] / 1000 + aside * ease(min(1, max(0, (list.at[o * 2 + 1] / 1000 - 1) / 15.5))), list.at[o * 2 + 1] / 1000]); };
    place(); let n;
    if (kind === 'graze') {
      const down = WALK.moves.down, loop = WALK.moves.graze; for (n = 0; n < down; n++) steps.push(['down', n, 0, 0]);
      for (let k = 2 + floor(Math.random() * 2); k > 0; k--) for (n = 0; n < loop; n++) steps.push(['graze', n, 0, 0]);
      for (n = down - 1; n >= 0; n--) steps.push(['down', n, 0, 0]);
    } else if (kind === 'shed') { add('start', 0); go(WALK.leave, 1.45); steps.push(['rest', window.SKY?.state().night > .5 ? 24 : 12, ...steps.at(-1).slice(2)]); go(WALK.come); add('stop', -WALK.end); }
    else {
      for (n = 1; n < 14; n++) { const b = along(-WALK.end - WALK.stride * n); if (b[0] + b[2] * .1 > W) break; }
      for (; n > 0; n--) add('loop', -WALK.end - WALK.stride * n); add('stop', -WALK.end);
    }
    trip = { kind, steps, i: 0, clock: 0, wait: 0 }; mode = 'walk'; dirty = true;
  }
  const stride = (i) => { const s = trip.steps[i]; if (s[0] === 'rest') return true; const k = packOf(s[0]); return k && bitmap(k, s[1]); };
  function walkOn(dt) {
    if (sel || wantApart || drag || !settle) { arrive(); fadeIn = 0; return; }       // somebody wants the cow now
    for (let d = 1; d < 7 && trip.i + d < trip.steps.length; d++) stride(trip.i + d);
    const now = trip.steps[trip.i]; if (now[0] === 'rest' && (trip.hold = (trip.hold || 0) + dt) < now[1]) return;         // in the shed for a while
    trip.clock += dt * STROLL;
    while (trip.clock >= 1) {
      if (trip.i === trip.steps.length - 1) { const eaten = trip.kind === 'graze'; arrive(); tail = TAIL && !eaten ? 0 : null; return; }          // the tail is still swinging
      if (!stride(trip.i + 1)) { trip.clock = 1; trip.wait += dt; if (trip.wait > 4) { arrive(); fadeIn = 0; } return; }     // wait for the picture, never skip a step; if it does not come, just stand there
      trip.i++; trip.clock--; trip.wait = 0; dirty = true;
    }
  }
  /* nobody has to ask: the cow lives its own day. It eats, looks around, walks to the shed and comes back, for as long as nobody is busy with it */
  const DAY = ['graze', 'shed', 'graze', 'graze', 'shed'];
  function alone(dt) {
    still += dt; if (who !== 'beef' || asked !== 'beef') { idle = calm = 0; return; } if (down || drag || sel || paint || names || wantApart || deep || !panel.hidden) idle = 0; else idle += dt;
    if (!ALONE || next || mode !== 'spin' || idle === 0 || document.hidden) { calm = 0; return; }
    if (!settle && idle > 8) { settle = true; want = near(HERO); }                       // somebody turned it round and left: it turns back
    if (!settle || at !== want || mod(at) !== HERO || (hov && still < 2.5)) { calm = 0; return; }
    if ((calm += dt) < due) return;
    const sky = window.SKY?.state() || {}, can = (k) => NEEDS[k].every(packOf), snow = sky.season === 'snow', wet = sky.wx?.rain > .5 || sky.wx?.storm;
    let kind = snow || (wet && acts % 3) ? 'shed' : DAY[acts % DAY.length];              // nothing to eat under the snow; in heavy rain it would rather be inside
    if (!can(kind)) kind = !snow && can('graze') ? 'graze' : null; if (!kind) return;    // its pictures are still on their way: do the other thing meanwhile
    acts++; due = 2 + Math.random() * 4; calm = 0; hover(null); tip.hidden = true; next = kind;
  }
  function arrive() { mode = 'spin'; at = HERO; if (!drag) want = !settle ? want : sel && FACE[sel] != null && !wantApart ? near(FACE[sel]) : HERO; trip = null; dirty = true; bitmap(packs[P('spin-l')]?.list ? P('spin-l') : P('spin-s'), HERO); }

  /* standing: only the tail moves. Its pictures are cut out and laid over the still one */
  let live = null;
  function withTail(pic, size) {
    const b = tail == null ? null : TAIL[size], t = b && bitmap('tail-' + size, floor(tail)); if (!b) return pic; if (!t) return live && live.i != null ? live : pic;
    if (!live || live.width !== pic.width) { live = sheet(pic.width, pic.height); }
    const x = live.getContext('2d'); x.clearRect(0, 0, live.width, live.height); x.drawImage(pic, 0, 0); const k = pic.width / (size === 'l' ? 1600 : 900), m = pic.height / (size === 'l' ? 1000 : 562), at4 = [b[0] * k, b[1] * m, b[2] * k, b[3] * m]; x.clearRect(...at4); x.drawImage(t, ...at4); live.i = tail; return live;
  }
  function wag(dt) {
    if (!TAIL || REDUCED || dp || deep || who !== 'beef' || mode !== 'spin' || at !== want || mod(at) !== HERO || drag) { if (mode !== 'walk') tail = null; live = null; return; }
    const pack = packs['tail-l']?.list && packs['spin-l']?.list ? 'tail-l' : 'tail-s'; if (!packs[pack]?.list) return;
    if (tail == null) { tail = TAIL.n - 1; rest = max(rest, 1.5); dirty = true; }                 // hanging still
    if (tail >= TAIL.n - 1) { rest -= dt; for (let d = 0; d < 3; d++) bitmap(pack, TAIL.settle + d); if (rest > 0 || sel || paint || names || hov) return; rest = 3 + Math.random() * 6; tail = TAIL.settle; dirty = true; return; }
    if (floor(tail) === TAIL.settle - 1) { tail = TAIL.n - 1; dirty = true; return; }              // settled: hang still for a while first
    for (let d = 1; d < 6; d++) if (floor(tail) + d < TAIL.n) bitmap(pack, floor(tail) + d);
    const next = min(tail < TAIL.settle ? TAIL.settle - 1 : TAIL.n - 1, tail + dt * STROLL); if (bitmap(pack, floor(next))) { if (floor(next) !== floor(tail)) dirty = true; tail = next; }
  }

  let lamp = false;                        // the cow stands under the lamp in the shed
  const lantern = () => (lamp && mode === 'walk') || dp > .3 || who !== 'beef' || mode === 'open' || mode === 'apart' || mode === 'pull' || !!paint || !!quiz;          // somebody is looking at the cuts: after dark they get more light

  /* the light of the hour: a thinner shadow when there is no strong sun, and a touch of its colour */
  function lit(pic, at4) {
    const L = window.LIGHT; if (!L) return;
    if (L.faint) { ctx.globalCompositeOperation = 'destination-in'; ctx.drawImage(pic, ...at4); }      // shadow (see-through) gets fainter, the cow (solid) stays
    if (L.tint) { ctx.globalCompositeOperation = 'source-atop'; ctx.globalAlpha = dp > .3 ? .2 : lantern() ? .4 : 1; ctx.fillStyle = L.tint; ctx.fillRect(0, 0, W + 2, H + 2); ctx.globalAlpha = 1; }
    if (L.rim) {                             // a low sun behind the cow: a bright edge along the back, the neck and the face
      const [x, y, w, h] = at4, k = .5, c = rim ||= sheet(8, 8), cw = round((W + 2) * k), ch = round((H + 2) * k); if (c.width !== cw || c.height !== ch) { c.width = cw; c.height = ch; } const r = c.getContext('2d'), d = w * k;
      r.globalCompositeOperation = 'copy'; r.drawImage(pic, x * k, y * k, d, h * k); r.globalCompositeOperation = 'destination-out'; for (const s of [.0022, .005, .0095]) { r.globalAlpha = .58; r.drawImage(pic, x * k - L.rim[0] * d * s, y * k + d * s * .9, d, h * k); } r.globalAlpha = 1;
      const g = r.createLinearGradient(0, (y + h * .56) * k, 0, (y + h * .78) * k); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); r.fillStyle = g; r.fillRect(0, 0, cw, ch);      // not on the shadow in the grass
      r.globalCompositeOperation = 'source-in'; r.fillStyle = `rgb(${L.rim[2] || '255,186,104'})`; r.fillRect(0, 0, cw, ch);
      ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = L.rim[1]; ctx.drawImage(c, 0, 0, cw, ch, 0, 0, cw / k, ch / k); ctx.globalAlpha = 1;
    }
    ctx.globalCompositeOperation = 'source-over';
  }
  let rim = null;
  addEventListener('light', () => { dirty = true; });

  function draw() {
    if (sides && mode === 'spin') return row();
    if (mode === 'walk') {
      const resting = trip.steps[trip.i][0] === 'rest', turned = resting ? ease(min(1, max(0, ((trip.hold || 0) - trip.steps[trip.i][1] * .45) / 1.8))) : 0, one = trip.i + (resting ? turned < 1 ? -1 : 1 : 0), other = turned > 0 && turned < 1 && stride(trip.i + 1), pic = stride(one), [, , dx, dy] = trip.steps[one]; seen = WIDE; place(); lay(); label(null); if (!pic) { dirty = true; if (trip.i) return; } if (resting) dirty = true;
      ctx.clearRect(0, 0, W + 2, H + 2); ctx.imageSmoothingQuality = 'high'; if (!pic || pic === true) return;
      const b = along(dx, dy), on = (a, b) => ease(min(1, max(0, (dy - a) / b))), out = trip.steps[one][0] === 'out', shade = out ? on(15.9, 1.3) : dy > 15.2 ? 1 : 0; shown = pic;
      ctx.globalAlpha = (other ? 1 - turned : 1) * (trip.kind === 'graze' ? fadeIn : 1); ctx.drawImage(pic, ...b); if (other) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = turned; ctx.drawImage(other, ...along(...trip.steps[trip.i + 1].slice(2))); ctx.globalCompositeOperation = 'source-over'; } ctx.globalAlpha = 1; lit(pic, b);
      const dark = window.SKY?.state().night > .5, warm = dark ? on(16.6, 1.1) * abs(1 - 2 * turned) : 0; lamp = dark && on(16.6, 1.1) > .35;
      if (warm) { const late = other && turned > .5; ctx.globalCompositeOperation = 'source-atop'; ctx.globalAlpha = warm; ctx.drawImage(late ? other : pic, ...(late ? along(...trip.steps[trip.i + 1].slice(2)) : b)); ctx.globalAlpha = 1; ctx.fillStyle = `rgba(74,36,6,${.46 * warm})`; ctx.fillRect(0, 0, W + 2, H + 2); ctx.globalCompositeOperation = 'source-over'; }      // the lamp in the shed
      if (shade && warm < 1) { ctx.globalCompositeOperation = 'source-atop'; const deepest = dark ? .55 * (1 - warm) : 1; let ink = `rgba(20,16,12,${shade * (.56 + .3 * Math.sin(turned * Math.PI)) * deepest})`;      // it turns round in the dark of the shed
        if (!out && dy < 17.6) { const e = b[0] + b[2] * (.78 - .62 * min(1, (dy - 15.2) / 2.3)), g = ctx.createLinearGradient(e - b[2] * .06, 0, e + b[2] * .06, 0); g.addColorStop(0, 'rgba(20,16,12,0)'); g.addColorStop(1, ink); ink = g; }      // it goes in head first
        ctx.fillStyle = ink; ctx.fillRect(0, 0, W + 2, H + 2); ctx.globalCompositeOperation = 'source-over'; }        // into the shade of the shed
      if (dy > 17.7) { const [lx, ly, lw] = window.STAGE.land(); ctx.globalCompositeOperation = 'destination-out'; ctx.globalAlpha = on(17.7, .3); for (const [x0, y0, x1, y1] of [[.6136, .30, .6215, .4120], [.7215, .30, .74, .4120]]) ctx.fillRect(lx + x0 * lw, ly + y0 * lw, (x1 - x0) * lw, (y1 - y0) * lw); const sill = ly + .4085 * lw, g = ctx.createLinearGradient(0, sill, 0, sill + .0055 * lw); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); ctx.fillStyle = g; ctx.fillRect(0, sill, W + 2, H); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }      // behind the posts and the grass that grows in front
      return;
    }
    const inTurn = mode === 'spin' || mode === 'apart', i = mode === 'spin' || mode === 'apart' ? mod(round(at)) : step - 1, pack = mode === 'pull' ? pullOf(pulled) : P(mode === 'spin' ? mode : cut_(bv > .5 ? 'bare' : mode));
    let pic = bv ? skinless(i) : dp && mode === 'spin' ? through(i) : bitmap(pack + '-l', i); if (!pic && !bv && !dp && mode !== 'pull') pic = bitmap(pack + '-s', i);
    if (dp && inTurn && abs(want - at) > .5) for (const d of [1, 2]) for (const n of new Set([floor(dp), Math.ceil(dp), dp > 2 ? 2 : floor(dp)])) layerPic(n, mod(i + d * Math.sign(want - at)));
    if (inTurn && !dp) for (const d of [1, -1, 2, -2]) { const k = mod(i + d); if (abs(want - at) > .5) bitmap(pack + (packs[pack + '-l']?.list ? '-l' : '-s'), k); }
    if (!inTurn) { const way = mode === 'open' ? (wantApart ? 1 : -1) : pulled === sel ? 1 : -1; for (let d = 1; d < 5; d++) { const p = pack + (packs[pack + '-l']?.list ? '-l' : '-s'); if (packs[p]?.list?.[i + d * way]) bitmap(p, i + d * way); } }
    const name = mapName(), m = pic && name && map(name);
    if (paint && pic && !m && name && mapBlobs?.[name] && shown) { dirty = true; return; }      // colours and picture change together
    if (pic) { shown = mode === 'spin' && i === HERO && at === want && tail != null ? withTail(pic, pic.width > 1000 && packs['tail-l']?.list ? 'l' : 's') : pic; seen = view(); } else dirty = true;      // keep the last picture until this one is ready
    place(); lay(); if (!shown || !shown.width) return;
    ctx.clearRect(0, 0, W + 2, H + 2); ctx.imageSmoothingQuality = 'high'; ctx.globalAlpha = fadeIn; ctx.drawImage(shown, ...box); ctx.globalAlpha = 1; lit(shown, box);
    if (m) {
      const lay_ = layer(), focus = good ? good[0] : lay_ ? (abs(want - at) < .5 && list_().includes(part) ? part : null) : PIECES[who].includes(sel) && abs(want - at) < .5 ? sel : null;
      ctx.globalCompositeOperation = 'source-atop';
      if (paint && !lay_) { ctx.globalAlpha = .5; ctx.drawImage(tint(m, name), ...box); }
      if (focus) { ctx.globalAlpha = .46 * glow; ctx.drawImage(patch(m, name, focus, true), ...box); }
      if (hov && hov !== focus) { ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .62; ctx.drawImage(patch(m, name, hov, false), ...box); }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    }
    label(m && names && !quiz && abs(want - at) < .5 ? m : null, name); if (flow && deep === dp && who === asked && who === animal) moving(m, name);
  }

  /* from a spot in the animal (metres) to a spot on the page, for any side it is seen from */
  function spotOf(p, bx = box, i = mod(round(at))) {
    const t = i * Math.PI / 30, dx = p[0] + .24, dy = p[1] + .1, x = Math.cos(t) * dx - Math.sin(t) * dy, y = Math.sin(t) * dx + Math.cos(t) * dy, z = p[2] - WIDE[1] - 1.35, n = hypot(12.1, 1.35), f = ((12.1 + y) * 12.1 - z * 1.35) / n, up = ((12.1 + y) * 1.35 + z * 12.1) / n, L = WIDE[0] / 36 * bx[2];
    return [bx[0] + bx[2] / 2 + x / f * L, bx[1] + bx[3] / 2 - up / f * L, L / f];
  }
  const middle = (id) => { const q = window.POINTS[who].at[id]; return q && q.reduce((s, p) => s.map((v, i) => v + p[i] / q.length), [0, 0, 0]); };
  function sac(end) { const l = middle('lung'), g = middle(end === 'back' ? 'kidney' : 'heart'), c = middle(end === 'back' ? 'smallgut' : 'crop') || middle('windpipe'); return l.map((v, i) => i === 1 ? -.1 : (g[i] + c[i]) / 2 + (i === 2 ? .06 : 0)); }      // the air sacs lie before and behind the lungs
  function route(go, swirl) {              // one smooth line through tubes and organs
    const pts = []; for (const [n, g] of go.entries()) {
      const rev = g[0] === '-', id = rev ? g.slice(1) : g, L = window.POINTS[who].line[id], size = window.POINTS[who].size[id];
      if (id.startsWith('J:')) { const [, j, off] = id.split(':'), q = window.POINTS[who].joint[j][0]; pts.push([q[0] + (+off || 0), q[1], q[2]]); } else if (L) pts.push(...(rev ? [...L].reverse() : L)); else if (id === 'back' || id === 'front') pts.push(sac(id));
      else { const c = middle(id); if (!c) continue; if (swirl && n && size) for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 4 * swirl; pts.push([c[0] + size[0] * .34 * Math.cos(a), c[1], c[2] + size[2] * .32 * Math.sin(a)]); } else pts.push(c); }
    }
    const out = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[min(pts.length - 1, i + 2)]; for (let k = 0; k < 6; k++) { const t = k / 6; out.push([0, 1, 2].map((c) => .5 * (2 * p1[c] + (p2[c] - p0[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t * t + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * t * t * t))); } } return out;
  }
  let organ = null;
  function moving(m, name) {
    const T = tick_, k = box[2] / 1000;
    if (flow.beat && m && shown?.width) {  // the organ itself moves: a heartbeat, or a breath
      const rows = window.CHARTS[flow.beat === 'lung' ? 'breath' : 'pulse'].rows[who], rate = flow.beat === 'heart' ? (rows[1] + rows[2]) / 120 : flow.beat === 'lung' ? .33 : .5, ph = T * rate % 1, b = flow.beat === 'heart' ? Math.exp(-(((ph - .12) / .07) ** 2)) + .6 * Math.exp(-(((ph - .36) / .08) ** 2)) : .5 - .5 * Math.cos(ph * 2 * Math.PI), s = 1 + (flow.beat === 'heart' ? .12 : .045) * b;
      organ ||= sheet(800, 500); const x = organ.getContext('2d'); x.globalCompositeOperation = 'copy'; x.globalAlpha = 1; x.drawImage(patch(m, name, flow.beat, false), 0, 0); x.globalCompositeOperation = 'source-in'; x.drawImage(shown, 0, 0, 800, 500);
      const c = spotOf(middle(flow.beat)); ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(s, s); ctx.translate(-c[0], -c[1]); ctx.drawImage(organ, ...box); ctx.restore();
    }
    if (flow.sacs) for (const [i, end] of ['back', 'front'].entries()) {
      const c = sac(end), [x, y, z] = spotOf(c), was = flow.was ? flow.was[i] : 0, now = was + (flow.sacs[i] - was) * ease(min(1, flow.t / 1.6)), r = z * (.13 + .1 * now), g = ctx.createRadialGradient(x - r * .3, y - r * .35, r * .1, x, y, r); g.addColorStop(0, 'rgba(240,248,255,.75)'); g.addColorStop(.75, `rgba(170,212,245,${.3 + .25 * now})`); g.addColorStop(1, 'rgba(120,176,220,.75)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r * (end === 'back' ? 1.35 : 1), r * .85, 0, 0, 7); ctx.fill();
    }
    if (flow.go) {
      const P = flow.line ||= route(flow.go, flow.swirl), col = window.FLOW[flow.color], n = P.length - 1, N = 26, speed = .22; if (n < 2) return; ctx.lineJoin = ctx.lineCap = 'round';
      const at2 = (u) => { const q = u * n, i = min(n - 1, floor(q)), f = q - i; return spotOf(P[i].map((v, c) => v + (P[i + 1][c] - v) * f)); };
      ctx.beginPath(); for (let i = 0; i <= n; i++) { const q = spotOf(P[i]); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 9 * k; ctx.stroke(); ctx.strokeStyle = `rgba(${col},.35)`; ctx.lineWidth = 5 * k; ctx.stroke();
      for (let j = 0; j < N; j++) { const u = REDUCED ? j / N : (T * speed + j / N) % 1, [x, y] = at2(u), r = (5 + 3 * Math.sin(j * 2.4)) * k * min(1, u * 12, (1 - u) * 12), a = j * 1.7; ctx.fillStyle = `rgb(${col})`; ctx.strokeStyle = 'rgba(20,14,10,.55)'; ctx.lineWidth = 1.2 * k; ctx.beginPath(); ctx.arc(x + Math.cos(a) * 5 * k, y + Math.sin(a) * 5 * k, max(.1, r), 0, 7); ctx.fill(); ctx.stroke(); }
    }
  }

  /* four skeletons next to each other, all turned the same way */
  const LINE = () => ({ veal: ['beef', 'veal', 'lamb', 'chicken'], duck: ['beef', 'duck', 'goose', 'chicken'], goose: ['beef', 'goose', 'duck', 'turkey'] })[sides.kind] || ['beef', 'lamb', 'chicken', 'turkey'];
  const TRUE = { veal: .64, duck: 1 / 3.9, goose: 1 / 2.1, beef: 1, lamb: 1.33 / 2.12, turkey: 1.15 / 1.8, chicken: 1.14 / 4.05 };
  function row() {
    const i = mod(round(at)), kinds = LINE(), w0 = W - insetR, h0 = H - insetB, one = w0 > h0 * 2.6, cw = w0 / (one ? 4 : 2), ch = h0 / (one ? 1 : 2); seen = WIDE; place(); lay(); label(null); ctx.clearRect(0, 0, W + 2, H + 2); ctx.imageSmoothingQuality = 'high'; const dots = [];
    for (const [n, k] of kinds.entries()) {
      const pic = bitmap(packFor(k, 'bones-l'), i) || bitmap(packFor(k, 'bones-s'), i); for (const d of [1, -1]) if (abs(want - at) > .5) bitmap(packFor(k, 'bones-s'), mod(i + d)); if (!pic) { dirty = true; continue; }
      const s = min(cw * (one ? 1.22 : 1.12) / 1600, ch * 1.02 / 1000) * (sides.real ? TRUE[k] : 1), w = 1600 * s, h = 1000 * s, cx = (one ? n : n % 2) * cw + cw / 2, foot_ = (one ? 0 : floor(n / 2)) * ch + ch * (one ? .86 : .8), b = [cx - w / 2, foot_ - h * .855, w, h]; ctx.drawImage(pic, ...b); dots.push([k, b, cx, foot_]);
    }
    lit(shown || canvas, [0, 0, 0, 0]);
    for (const [k, b, cx, y0] of dots) {
      const J = window.POINTS[k].joint[sides.joint], t = i * Math.PI / 30, depth = (p) => Math.sin(t) * (p[0] + .24) + Math.cos(t) * (p[1] + .1), p = [...J].sort((a, c) => depth(a) - depth(c))[0], [x, y] = spotOf(p, b, i), r = max(6, min(11, b[2] / 80)), wave = REDUCED ? .5 : tick_ * .8 % 1;
      ctx.strokeStyle = `rgba(196,22,28,${1 - wave})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r * (1 + 1.8 * wave), 0, 7); ctx.stroke(); ctx.fillStyle = '#c4161c'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
      ctx.font = `600 ${W < 700 ? 15 : 20}px "Barlow Condensed", Arial, sans-serif`; ctx.textAlign = 'center'; const name = k === 'beef' ? 'Cow' : k === 'lamb' ? 'Sheep' : k === 'veal' ? 'Calf' : ANIMALS[k].name, tw = ctx.measureText(name).width + 18, ty = y0 + ch * .035; ctx.fillStyle = '#17110f'; ctx.beginPath(); ctx.roundRect(cx - tw / 2, ty, tw, W < 700 ? 20 : 27, 3); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(name, cx, ty + (W < 700 ? 15 : 20));
    }
  }

  const nameOf = (a) => layer() ? window.PART(who, layer(), a)?.n || '' : a === 'hind' ? HIND.name : CUTS[a].name;
  const pick = (a) => { if (quiz) return quiz(a); if (!layer()) return select(a === sel ? null : a); if (a === part) { part = null; dirty = true; showHome(); } else { if (panel.hidden) setMenu(true); showPart(layer(), a); } };
  /* names */
  let labelled = '';
  function label(m, name) {
    const key = m ? name + box.map(round) : ''; if (key === labelled) return; labelled = key;
    labels.replaceChildren(); if (!m) return;
    if (!m.spots) {                        // the roomiest spot of each area, on the piece that shows most (the near leg, not the far one)
      const box = {}, PIECE = list_(), few = layer() ? 40 : 12; m.spots = [];
      for (let y = 4; y < 500; y += 4) for (let x = 4; x < 800; x += 4) { const n = m.data[y * 800 + x], a = PIECE[n]; if (a && a !== 'foot') ((box[a] ||= {})[n] ||= []).push([x, y]); }
      for (const a in box) {
        const side = Object.values(box[a]).sort((p, q) => q.length - p.length)[0]; if (side.length < few) continue; let best = null, score = -1;
        for (const [x, y] of side) { let r = 4; while (r < 60 && PIECE[m.data[y * 800 + x + r]] === a && PIECE[m.data[y * 800 + x - r]] === a && PIECE[m.data[(y + (r >> 1)) * 800 + x]] === a && PIECE[m.data[(y - (r >> 1)) * 800 + x]] === a) r += 4; if (r > score) { score = r; best = [x, y]; } }
        m.spots.push([a, ...best]);
      }
      m.spots.sort((p, q) => p[2] - q[2]);
    }
    const put = [];
    for (const [a, x, y] of m.spots) {
      const b = el('button', 'tag', nameOf(a)); b.type = 'button'; b.tabIndex = -1; b.onclick = () => pick(a); labels.append(b);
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
  /* going from one animal to another: the picture fades, the camera goes up to it, and the other one is there */
  const standing = (k) => packs[packFor(k, 'spin-l')]?.list ? packFor(k, 'spin-l') : packs[packFor(k, 'spin-s')]?.list ? packFor(k, 'spin-s') : null;
  function change(dt) {
    const go = REDUCED ? 1 : dt * 4.5, there = asked !== who && standing(asked), first = there && bitmap(there, HERO);
    if (asked !== who && first && (veil = max(0, veil - go)) === 0) {
      if (mode === 'walk') trip = null; who = asked; mode = 'spin'; bv = 0; at = HERO; step = 0; pulled = null; owed = 0; drag = null; next = null; tail = null; live = null; hov = null; tip.hidden = true; settle = true; want = sel && animalOf(sel) === who && FACE[sel] != null && !wantApart ? near(FACE[sel]) : HERO; dirty = true;
      canvas.setAttribute('aria-label', `The ${who === 'beef' ? 'cow' : ANIMALS[who].name.toLowerCase()}. Use the left and right arrow keys to turn it. Every cut is also in the menu.`); say('');
    } else if (asked === who && veil < 1) veil = min(1, veil + go);
    canvas.style.opacity = veil < 1 ? veil : '';
    const n = who === 'beef' ? 0 : 1; if (nearby !== n) { nearby = abs(n - nearby) < .004 ? n : nearby + (n - nearby) * (REDUCED ? 1 : min(1, dt * 6)); dirty = true; } field.classList.toggle('near', nearby > .3 || dp > .3); canvas.classList.toggle('lit', lantern());
  }
  function advance(now) {
    const dt = min(.05, (now - last) / 1000 || 0); last = now;
    change(dt); if (dp !== deep) { const v = dt * (REDUCED ? 1e3 : 3.2), d = deep - dp; const nx = abs(d) <= v ? deep : dp + Math.sign(d) * v; if (mode === 'spin') { dp = nx; dirty = true; } } const canPull = !dp && !deep && !wantApart && sel && who === asked && animalOf(sel) === who && INDEX[pullOf(sel) + '-l'], fast = REDUCED ? 1e6 : 46;
    const bw = bare && wantApart ? 1 : 0; if (mode === 'apart' && bv !== bw && (bv || (packs[P(cut_('bare') + '-s')]?.list && mapped[who + bareMap(who)]))) { bv = bw > bv ? min(1, bv + dt * (REDUCED ? 1e3 : 1.4)) : max(0, bv - dt * (REDUCED ? 1e3 : 2.4)); dirty = true; }
    clock += dt; const tick = clock > .036; if (tick) clock = 0;
    if (fadeIn < 1) { fadeIn = min(1, fadeIn + dt * 5); dirty = true; }
    wag(dt); alone(dt);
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
      if (next && (sel || wantApart || drag || !settle)) next = null;
      if (next && there && mode === 'spin' && mod(at) === HERO && NEEDS[next].every(packOf)) { const kind = next; next = null; setOff(kind); }
      if (there && switching && !bv && (packs[P(cut_('open') + '-l')]?.list || packs[P(cut_('open') + '-s')]?.list)) { mode = 'open'; step = wantApart ? 1 : 23; dirty = true; }
      else if (there && !drag && mode === 'spin' && canPull && settle && packs[pullOf(sel) + '-l']?.list && mod(at) === FACE[sel]) { pulled = sel; mode = 'pull'; step = 1; dirty = true; }
    }
    const free = panel.hidden && !sel, wide = W >= 700, z = mode === 'spin' || mode === 'walk' ? (free && wide && who === 'beef' ? .56 : roomB && (H - roomB) * 1.6 < W * 1.1 ? .98 : 1.13) : (mode === 'apart' || mode === 'open') && BIRDS.includes(who) ? 1.4 : 1, k = REDUCED ? 1 : min(1, dt * 5), lw = free && who === 'beef' && (mode === 'spin' || mode === 'walk') ? 1 : 0;      // left alone, the camera stands back and shows the sky
    if (abs(z - zoom) > .001) { zoom += (z - zoom) * k; dirty = true; } if (abs(lw - low) > .001) { low += (lw - low) * k; dirty = true; }
    if (abs(roomR - insetR) + abs(roomB - insetB) > .5) { const k = REDUCED ? 1 : min(1, dt * 9); insetR += (roomR - insetR) * k; insetB += (roomB - insetB) * k; dirty = true; } else { insetR = roomR; insetB = roomB; }
    tick_ += dt; if (flow) flow.t += dt; if ((flow && (flow.go || flow.beat || flow.sacs)) || sides) dirty = true;
    const g = sel || part || good ? 1 : 0; if (abs(g - glow) > .01) { glow += (g - glow) * (REDUCED ? 1 : min(1, dt * 6)); dirty = true; } else glow = g;
    if (dirty) { dirty = false; draw(); }
    requestAnimationFrame(advance);
  }

  /* pointer: drag to turn, click to pick */
  let down = null, drag = null, settle = true, owed = 0;   // owed = turning asked for while a cut was still sliding back in
  const spot = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function under(p) {
    const n = mapName(), m = n && map(n); if (!m) return null;
    const x = round((p[0] - box[0]) / box[2] * 800), y = round((p[1] - box[1]) / box[3] * 500);
    if (x < 0 || y < 0 || x > 799 || y > 499) return null;
    const a = list_()[m.data[y * 800 + x]]; return a === 'foot' && !layer() ? null : a;
  }
  const onCow = (p) => { if (mode !== 'walk') return !!under(p); const b = along(...trip.steps[trip.i].slice(2)); return trip.steps[trip.i][0] !== 'rest' && p[0] > b[0] + b[2] * .2 && p[0] < b[0] + b[2] * .8 && p[1] > b[1] + b[3] * .2 && p[1] < b[1] + b[3] * .82; };
  const hover = (a) => { if (a !== hov) { hov = a; dirty = true; canvas.classList.toggle('hot', !!a); } };
  canvas.addEventListener('pointerdown', (e) => { if (e.button) return; const p = spot(e); drag = null; down = { p, x: e.clientX, id: e.pointerId, far: false }; });
  canvas.addEventListener('pointermove', (e) => {
    const p = spot(e);
    if (down) {
      if (!down.far && abs(e.clientX - down.x) > 6) { down.far = true; canvas.setPointerCapture(down.id); drag = { from: at, x: e.clientX }; settle = false; hover(null); tip.hidden = true; }
      if (!drag) return;                   // pressed, but not dragged yet
      const by = (e.clientX - drag.x) / max(320, W) * TURN * .8; owed = round(by);
      if (mode === 'spin' || mode === 'apart') { want = drag.from + by; at += (want - at) * .6; dirty = true; }
      return;
    }
    if (e.pointerType !== 'mouse') return; still = 0;
    const a = under(p), pet = !a && !onCow(p) && window.FLOCK?.at(...p); hover(a); if (pet) canvas.classList.add('hot'); else if (!a) canvas.classList.remove('hot'); tip.hidden = !(a || pet) || names || !!quiz || !!sides; if (tip.hidden) return;
    if (pet) { const k = ZOO.find((z) => ANIMALS[z].herd === pet); tip.replaceChildren(ANIMALS[k].name, el('small', '', things(ALL.reduce((n, x) => n + (animalOf(x) === k ? count(x) : 0), 0)))); } else
    { tip.replaceChildren(nameOf(a)); if (layer()) { const p = window.PART(who, layer(), a); if (p?.you) tip.append(el('small', '', `in you: ${p.you.toLowerCase()}`)); } else if (paint && paint.key === 'soft' && CUTS[a]?.t) tip.append(el('small', '', LEVELS[CUTS[a].t])); else if (count(a)) tip.append(el('small', '', things(count(a)))); }
    tip.style.transform = `translate(${min(W - insetR - tip.offsetWidth - 8, p[0] + 16)}px,${max(8, p[1] - 44)}px)`;
  });
  const up = (e) => { const d = down; down = null; if (!d) return; if (d.far) { if (mode !== 'pull') { want = round(want); owed = 0; } drag = null; dirty = true; return; } if (e.type === 'pointercancel') return; const pet0 = window.FLOCK?.at(...d.p); if (mode === 'walk' && !(pet0 && !onCow(d.p))) { const here = trip.kind === 'graze'; arrive(); fadeIn = 0; if (!here) return; } const a = under(d.p), pet = !a && window.FLOCK?.at(...d.p); hover(null); tip.hidden = true; if (pet) return visit(pet); if (a) pick(a); else if (quiz || flow || sides) return; else if (part) { part = null; dirty = true; showHome(); } else if (!panel.hidden) closeMenu(); else if (who !== 'beef') { split(false); call(); } };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('pointerleave', () => { if (!down) { hover(null); tip.hidden = true; } });
  canvas.addEventListener('keydown', (e) => { const d = { ArrowLeft: -2, ArrowRight: 2 }[e.key]; if (d && (mode === 'spin' || mode === 'apart')) { e.preventDefault(); settle = false; want = round(want) + d; } });

  /* buttons */
  const B = $('apart'), N = $('names'), K = $('butcher');
  function skinOff(on) { if (bare === on) return; bare = on; dirty = true; K.textContent = on ? 'Put the skin back' : 'Butcher’s view'; K.setAttribute('aria-pressed', on); if (!on) return; if (!wantApart) B.click(); getBare(); }
  function getBare() { const k = asked, b = packFor(k, cut_('bare', k)); loadMaps(k, bareMap(k)); fetching([b + '-s'], 'Taking the skin off…'); if (!SMALL) load(b + '-s').then(() => load(b + '-l')).catch(() => {}); }
  function getCuts() { const k = asked, o = packFor(k, cut_('open', k)), a = packFor(k, cut_('apart', k)); cutMap(k); fetching([o + '-s', a + '-s'], 'Getting the cuts ready…'); if (wantApart && !SMALL) load(o + '-s').then(() => load(a + '-s')).then(() => load(o + '-l')).then(() => load(a + '-l')).catch(() => {}); }
  K.onclick = () => skinOff(!bare);
  function split(on) { if (wantApart === on) return; if (on) stopLearning(); if (on && deep) setInside(0, true); if (!on) skinOff(false); wantApart = on; settle = true; dirty = true; B.textContent = on ? 'Put it back' : 'Take it apart'; B.setAttribute('aria-pressed', on); }
  B.onclick = () => { split(!wantApart); getCuts(); if (sel && FACE[sel] != null) want = near(FACE[sel]); };
  N.onclick = () => { names = !names; N.textContent = names ? 'Hide names' : 'Show names'; N.setAttribute('aria-pressed', names); dirty = true; };
  $('turn').onclick = () => { if (mode === 'open') return; settle = false; if (mode === 'pull') owed = TURN; else want = round(want) + TURN; };

  cow = {
    state: () => ({ walking: trip && [trip.i, trip.steps.length, ...trip.steps[trip.i], along(...trip.steps[trip.i].slice(2)).map(round)], jump(i) { if (trip) { trip.i = min(i, trip.steps.length - 1); dirty = true; } }, kind: trip?.kind, next, calm, stretch, tail, who, asked, veil, nearby, mode, at, want, step, sel, pulled, settle, deep, dp, part, bare, bv }),
    hover(a) { hover(a); },
    apart: () => wantApart,
    deep(v) { if (v === deep) return; if (v && !deep) { split(false); loadLayers(asked); settle = true; if (mode === 'walk') { arrive(); fadeIn = 0; } } deep = v; next = null; dirty = true; },
    flow(st) { const was = flow?.sacs; flow = st && { ...st, t: 0, was, line: null }; dirty = true; },
    compare(c) { const was = sides; sides = c; if (c && !was) { fetching(LINE().map((k) => packFor(k, 'bones-s')), 'Setting up the skeletons…'); settle = true; want = near(0); } dirty = true; },
    quiz(f) { quiz = f; good = null; if (f && names) N.click(); hover(null); dirty = true; },
    light(id, right) { good = id ? [id, right] : null; if (id && !right) { const f = dp ? face(layer(), id) : FACE[id]; if (f != null) want = near(f); } dirty = true; },
    part(id) { part = id; hov = null; dirty = true; if (!id) return; const f = face(LAYER[round(deep)], id); settle = true; if (f != null) want = near(f); },
    animal(k) {
      if (k === asked) return; asked = k; split(false); hover(null); dirty = true; if (k === 'beef') { part = null; if (deep) loadLayers(k); return say(''); }
      const n = (x) => packFor(k, x), name = ANIMALS[k].beast || ANIMALS[k].name.toLowerCase(); loadMaps(k); fetching([n('spin-s')], `Going closer to the ${name}…`);
      if (deep) loadLayers(k); part = null; load(n('spin-s')).then(() => load(n(cut_('open', k) + '-s'))).then(() => load(n(cut_('apart', k) + '-s'))).then(() => SMALL ? 0 : load(n('spin-l'))).catch(() => {});
    },
    paint() { dirty = true; },
    pieces() { setPieces(); blendKey = ''; if (wantApart) { getCuts(); if (bare) getBare(); } patches.clear(); for (const k in maps) maps[k].spots = null; labelled = ''; dirty = true; },
    room() { const open = !panel.hidden, r = stage.getBoundingClientRect(), p = panel.getBoundingClientRect(); roomR = open && !PHONE.matches ? r.right - p.left : 0; roomB = open && PHONE.matches ? r.bottom - p.top : 0; dirty = true; },
    select(a) {
      sel = a; settle = true; dirty = true; if (!a || FACE[a] == null) return;
      if (INDEX[pullOf(a) + '-l']) load(pullOf(a) + '-l').catch(() => {});
      if (animalOf(a) === who && (mode === 'spin' || mode === 'apart')) want = near(FACE[a]);
    },
  };
  requestAnimationFrame(advance);
  window.cowState = cow.state;
  window.STAGE = { ground, land: () => { const [x, , w] = box, q = w * LAND * WIDE[0] / 79 * stretch, up = 2700 / 3200 / 2 + foot(FAR) / LAND; return [x + w / 2 - q / 2, box[1] + box[3] / 2 + foot(WIDE) * w - q * up, q]; }, herd: () => who === 'beef' && asked === 'beef' && !deep && dp < .3 && !sel && !wantApart && !paint && !names && (mode === 'spin' || mode === 'walk'), edge: () => [W - insetR, H - max(0, insetB - 12)], cow: () => { const s = mode === 'walk' && trip.steps[trip.i]; return !s ? [0, 0] : [s[2], s[3]]; } };
  dispatchEvent(new Event('stage'));
  cow.room(); insetR = roomR; insetB = roomB;
  if (entering && !selected) setOff('in');
  if (selected && close(animalOf(selected))) cow.select(selected); call();
}

/* ---------------------------------------------------------------- start --- */
if (location.hash) select(location.hash.slice(1));
addEventListener('hashchange', () => select(location.hash.slice(1) || null));
// The cow walks in if its walk arrives quickly; on a slow connection it is simply there.
const soon = ENTER ? Promise.race([Promise.all([load('loop-s'), load('stop-s')]).then(() => true, () => false), new Promise((ok) => setTimeout(ok, 3500, false))]) : false;
Promise.all([load('spin-s'), soon]).then(([, walks]) => {
  $('poster').hidden = false; film(walks); say(''); $('controls').hidden = false; $('cow').classList.add('on'); $('poster').classList.add('off');
  const tail = WALK?.tail ? ['tail-s'] : [], with_ = (e, ...names) => names.map((n) => n + e), fast = speed() > 2.5e6 && !SMALL;      // big pictures only where they arrive quickly
  const meal = (e) => ALONE ? with_(e, 'down', 'graze') : [], shed = (e) => ALONE ? with_(e, 'start', 'turnoff', 'away', 'out', 'turnin', 'stop') : [], big = [...tail.map(() => 'tail-l'), ...(KOSHER() ? ['kopen-s', 'kapart-s'] : ['open-s', 'apart-s'])];
  const rest = SMALL ? [...tail, ...meal('-s'), ...shed('-s')] : fast ? [...tail, 'spin-l', ...meal('-l'), ...(walks ? ['loop-l'] : []), ...shed('-l'), ...big] : [...tail, ...meal('-s'), ...shed('-s'), 'spin-l', ...big];
  return rest.reduce((p, n) => p.then(() => load(n)), Promise.resolve());
}).catch(() => {
  if (cow) return;
  $('poster').hidden = false;
  $('status').textContent = location.protocol === 'file:' ? 'The moving cow only works from a website, not by opening this file. See README.md.' : 'The cow could not load. Check your connection and refresh. The menu still works.';
});
}
/* the kosher and halal views are still drafts: they open on this computer only (rules-draft.js is not in the published site) */
if (location.hostname === 'localhost') { const d = document.createElement('script'); d.src = 'rules-draft.js'; document.head.append(d); }
