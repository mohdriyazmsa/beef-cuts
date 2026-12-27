/* Cook along: any recipe in big steps, for the kitchen. Timers run inside the page, the amounts follow the number of people, and the screen stays on where the phone allows it.
 * Nothing here knows about animals or cuts: app.js hands it one recipe { title, serves, time, ready, items, steps }. */
window.COOK = (() => {
const { min, max, abs, round, floor } = Math;
const el = (tag, cls, ...kids) => { const n = document.createElement(tag); if (cls) n.className = cls; n.append(...kids.flat().filter((k) => k != null && k !== '')); return n; };
const btn = (cls, fn, ...kids) => { const b = el('button', cls, ...kids); b.type = 'button'; b.onclick = fn; return b; };

/* ---- amounts ---- */
const FRAC = { '⅛': .125, '¼': .25, '⅓': 1 / 3, '½': .5, '⅔': 2 / 3, '¾': .75 }, F = '¼½¾⅓⅔⅛', NUM = `(?:\\d+(?:\\.\\d+)?[${F}]?|[${F}])`;
const val = (s) => { let v = 0, m = s.match(/^\d+(\.\d+)?/); if (m) v = +m[0]; for (const c of s) v += FRAC[c] || 0; return v; };
const near = (v, marks) => { const w = floor(v + 1e-6), r = v - w; let best = ['', 0]; for (const c of marks) if (abs(FRAC[c] - r) < abs(best[1] - r)) best = [c, FRAC[c]]; return abs(1 - r) < abs(best[1] - r) ? String(w + 1) : (w || '') + best[0] || '0'; };
const spoon = (v, u) => {                    // cups, tablespoons and teaspoons, always in the size of spoon you would really pick up
  let t = v * { cup: 48, tbsp: 3, tsp: 1 }[u]; if (t >= 11.5) { const c = near(t / 48, '¼⅓½⅔¾'); if (t > 27 || abs(val(c) * 48 / t - 1) < .08) return `${c} cup${val(c) > 1 ? 's' : ''}`; } if (t >= 2.8) return `${near(t / 3, t > 9 ? '' : '½')} tbsp`; return `${near(max(t, .125), '⅛¼½¾')} tsp`;
};
const grams = (g) => g >= 995 ? `${+(g / 1000).toFixed(1)} kg` : `${g < 100 ? max(5, round(g / 5) * 5) : round(g / 25) * 25} g`;
const NOUNS = 'onion carrot lemon lime orange egg can head bunch clove leek parsnip shallot sprig stick strip piece net packet bottle cabbage baguette pear avocado zucchini courgette eggplant beetroot pepper forequarter steak slice handful jar cucumber cinnamon chicken duck goose turkey duckling chop rack shank leg breast shoulder tongue roast bird quince apple mango plantain fennel broccoli star stalk pod bulb root bun roll pita tortilla wing brisket'.split(' '), ODD = { tomato: 'tomatoes', potato: 'potatoes', leaf: 'leaves', goose: 'geese', cinnamon: 'cinnamon', broccoli: 'broccoli', bunch: 'bunches' }, WHOLE = /^\s*(?:\S+ ){0,2}(egg|bay|cardamom|star|clove|sprig|steak|chop|shank|slice|piece|bun|roll|pita|tortilla|peppercorn|duck|goose|turkey|chicken|bird|hen|rack|breast|leg|wing|roast|tongue|brisket|drumstick|thigh|forequarter|capon)/i;
function noun(rest, many) {                  // 1 onion, 2 onions
  const cut = rest.search(/[,;(]/), head = cut < 0 ? rest : rest.slice(0, cut), words = head.split(' ');
  for (let i = 1; i < min(words.length, 5); i++) { const w = words[i], low = w.toLowerCase(), odd = Object.keys(ODD).find((k) => k === low || ODD[k] === low), one = odd || low.replace(/s$/, ''); if (!odd && !NOUNS.includes(one)) { if (/^(and|or|of|with|in)$/.test(low)) break; continue; } if (/^(chicken|duck|goose|turkey)$/.test(one) && i < words.length - 1) continue; words[i] = many ? ODD[one] || one + 's' : one; return words.join(' ') + (cut < 0 ? '' : rest.slice(cut)); }
  return rest;
}
const SKIP = /^(?:[ -]?inch|°|%|nd|st|rd|th|[ -]?days?|[ -]?hours?|[ -]?minutes?|[ -]?seconds?(?! cut)| a |\d)/, UNIT = /^( ?)(lb|kg|g|oz|cups?|tbsp|tsp|quarts?|litres?|ml|cm)\b/;
const RANGE = new RegExp(`(${NUM})( (?:to|or) )(${NUM})|(${NUM})`, 'g');
function scale(item, f) {
  if (abs(f - 1) < .01) return item; const heavy = /\d ?(lb|kg|g)\b/.test(item); let out = '', at = 0, pounds = 0, m; RANGE.lastIndex = 0;
  while ((m = RANGE.exec(item))) {
    const rest = item.slice(RANGE.lastIndex), before = item.slice(0, m.index); if (SKIP.test(rest) || /[A-Za-z]$|°F? ?\(?$|aged $|each $/.test(before)) continue;
    const a = val(m[1] || m[4]) * f, b = m[3] ? val(m[3]) * f : 0, u = UNIT.exec(rest); out += item.slice(at, m.index); at = RANGE.lastIndex;
    const each = (v) => { if (!u) return null; const k = u[2].replace(/^(cup|quart|litre)s$/, '$1'); if (FRACS[k]) return spoon(v, k); if (pounds && /\($/.test(before) && /^k?g$/.test(k)) return grams(pounds * 453.6); if (k === 'g') return grams(v); if (k === 'kg') return grams(v * 1000); if (k === 'lb') return v < .9 && v > .02 ? `${near(v, '¼⅓½¾')} lb` : `${near(v, v < 3 ? '¼½¾' : '½')} lb`; return `${near(v, '¼½¾')} ${k}${/quart|litre/.test(k) && v > 1.1 ? 's' : ''}`; };
    if (u) { at += u[0].length; const x = each(a), y = b && each(b); pounds = u[2] === 'lb' && !b ? val(x) : 0; out += y ? (x.split(' ')[1] === y.split(' ')[1] ? `${x.split(' ')[0]} to ${y}` : `${x} to ${y}`) : x; continue; }
    const whole = WHOLE.test(rest.split(/[,(]/)[0]), n = (v) => whole || heavy ? String(max(1, heavy ? floor(v + .01) : round(v))) : v < 3 ? near(max(v, .5), '½') : String(round(v)), x = n(a), y = b && n(b); out += y && y !== x ? `${x}${m[2]}${y}` : x;
    const sep = rest.search(/[;,]| and \d/), here = sep < 0 ? rest : rest.slice(0, sep); out += noun(here, val(y || x) > 1); at += here.length; RANGE.lastIndex = at;
  }
  return out + item.slice(at);
}
const FRACS = { cup: 1, tbsp: 1, tsp: 1 };
const stepScale = (s, f) => abs(f - 1) < .01 ? s : s.replace(/\bhalf a cup\b/g, '½ cup').replace(/\ba cup of\b/g, '1 cup of').replace(new RegExp(`(${NUM}) (cup|tbsp|tsp)s?\\b`, 'g'), (_, n, u) => spoon(val(n) * f, u)).replace(/\b([Ss]hape|[Ss]hape into|around) (\d+)(?! ?(minutes|to|hours|inch))/g, (_, w, n) => `${w} ${max(1, round(n * f))}`);

/* ---- times ---- */
const SEC = { second: 1, minute: 60, hour: 3600 };
const TIME = new RegExp(`(${NUM})(?: (?:to|or) (${NUM}))? ?(second|minute|hour)s?(?: (\\d+) minutes)?( a side| each side| each| a pound)?`, 'g');
const span = (s) => { const h = floor(s / 3600), m = floor(s % 3600 / 60), r = s % 60; return [h && `${h} h`, m && `${m} min`, r && !h && `${r} s`].filter(Boolean).join(' '); };
function times(step, r, f) {                  // every timer a step needs. A range starts at its short end: you can always add a minute
  const out = [], lb = (() => { for (const i of r.items) { const m = new RegExp(`(${NUM})(?: to (${NUM}))? lb`).exec(i); if (m) return (m[2] ? (val(m[1]) + val(m[2])) / 2 : val(m[1])) * f; } return 0; })(), W = /\b(brown|roast|bake|simmer|fry|sear|grill|cook|boil|steam|rest|marinate|soak|smoke|toast|chill|leave|broil|braise|stir|knead|soften|warm|poach|uncover|melt|freeze|finish)\b/gi; let m; TIME.lastIndex = 0;
  while ((m = TIME.exec(step))) {
    const [hit, lo, hi, unit, extra, tail] = m, before = step.slice(0, m.index), sentence = before.slice(max(before.lastIndexOf('. '), before.lastIndexOf('; ')) + 1), after = step.slice(TIME.lastIndex, TIME.lastIndex + 24); if (/^ (before[.,;]|earlier|ahead)/.test(after) && !/for the last/.test(sentence)) continue; if (/for the last|the last $|each $|every $|less than $/.test(sentence) && !/^.*and (?:bake|roast|cook)/.test(sentence)) { if (/every $|each $|less than $/.test(sentence)) continue; }
    let s = val(lo) * SEC[unit] + (extra ? extra * 60 : 0), why = '', to = hi ? val(hi) * SEC[unit] : 0;
    if (tail === ' a pound') { if (!lb) continue; s = round(s * lb / 300) * 300; to = to && round(to * lb / 300) * 300; why = `${hit.trim()}, for ${near(lb, '½')} lb`; }
    if (s < 20 || s > 18000) continue; const verbs = sentence.match(W), verb = verbs ? verbs[verbs.length - 1].toLowerCase() : 'time'; out.push({ s, to: to > s ? to : 0, sides: /side/.test(tail || '') ? 2 : 1, name: verb[0].toUpperCase() + verb.slice(1), why });
  }
  return out.slice(0, 4);
}
/* what you need in your hands for this step */
const DULL = new Set('brown large small whole fresh dried sliced chopped crushed grated halved ground lean thick thin inch about plus cups tbsp with into from cold warm water taste serving frying good dark white black drained rinsed peeled minced boneless skin bone cooked juice mixed each piece pieces chunks fine finely thinly and the for left'.split(' '));
const GROUP = [                              // a step that says "the spices" means every one of these
  [/\bspices?\b/, /cumin|coriander(?! leaves)|paprika|allspice|cinnamon|cardamom|\d (?:whole )?cloves$|ground cloves|turmeric|nutmeg|peppercorn|(?:black|white|sichuan) pepper|star anise|fennel seed|chilli (?:powder|flakes)|garam masala|cayenne|mustard seeds|juniper|garlic powder|saffron|spice\b|tsp (?:ground )?ginger|hawaij/],
  [/\bherbs\b/, /parsley|cilantro|\bmint|basil|\bdill|thyme|bay lea|rosemary|chives|lovage|\bsage|fenugreek|oregano|tarragon/],
  [/\bvegetables\b/, /carrot|onion|celery|\bpeppers?\b(?!corn).*(?:sliced|strips|squares|diced|chopped)|cucumber|tomato(?!.*paste)|leek|parsnip|eggplant|beans|bok choy|rutabaga|zucchini|mushroom/],
  [/\bgreens\b/, /lettuce|watercress|arugula|spinach|bok choy/],
  [/\bwater\b|^cover the/, /^[\d½¼¾⅓⅔]+ cups (?:\w+ )?water$/],
  [/\bthe (?:meat|beef|steaks?|roast|ribs|strips|slices|liver|lamb|veal|duck|goose|turkey|chicken|bones|giblets|pieces)\b/, /\b(?:lb|kg)\b.*(?:beef|veal|lamb|chicken|turkey|duck|goose|chuck|brisket|rib|shank|shoulder|flank|rump|round|plate|skirt|hanger|oxtail|neck|bones|thigh|breast|wing|leg|gizzard|steak|roast|mince|meat|sweetbread|stomach|forequarter|rack)|^\d+ (?:thin, wide slices|duck|goose|lamb|chicken|veal|turkey)/]];
function needed(items, step) {
  const low = step.toLowerCase(); if (/\beverything\b(?! else)/.test(low)) return items;
  const found = items.map((i) => { const words = i.toLowerCase().replace(/\([^)]*\)/g, '').split(/,| for /)[0].match(/[a-zé’]{3,}/g) || []; return words.filter((w) => !DULL.has(w)).map((w) => w.replace(/(oes|es|s)$/, '')).filter((w) => w.length > 2 && new RegExp(`\\b${w}`).test(low)); });
  const pair = (o) => o.length > 1 && o.some((w, k) => k && new RegExp(`\\b${o[k - 1]}\\S* ${w}`).test(low)), meat = items.findIndex((i) => GROUP[5][1].test(i.toLowerCase()));
  return items.filter((x, i) => { const line = x.toLowerCase(); if (/ stock\b/.test(line) && !/stock|broth/.test(low)) return false; return found[i].length ? !found.some((o) => o.length > found[i].length && pair(o) && found[i].every((w) => o.includes(w))) : GROUP.some(([say, is], g) => say.test(low) && is.test(line) && (g !== 5 || i === meat)); });          // coconut milk is not also toasted coconut
}

/* ---- timers: they live outside the steps, so one keeps going while you read the next ---- */
let clocks = [], ear = null, beat = 0;
const left = (c) => c.stop != null ? c.stop : max(0, round((c.end - Date.now()) / 1000)), show = (s) => { const h = floor(s / 3600), m = floor(s % 3600 / 60), r = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${r}` : `${m}:${r}`; };
function hear() { try { ear ||= new (window.AudioContext || window.webkitAudioContext)(); ear.resume(); } catch { ear = null; } }          // a page may only make sound after a tap, and starting a timer is one
function ring() {
  navigator.vibrate?.([300, 150, 300]); if (!ear) return; const t = ear.currentTime; for (let i = 0; i < 3; i++) for (const [f, d] of [[880, 0], [1320, .14]]) { const o = ear.createOscillator(), g = ear.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0, t + i * .5 + d); g.gain.linearRampToValueAtTime(.3, t + i * .5 + d + .01); g.gain.exponentialRampToValueAtTime(.001, t + i * .5 + d + .32); o.connect(g).connect(ear.destination); o.start(t + i * .5 + d); o.stop(t + i * .5 + d + .35); }
}
function run(t, key) { hear(); clocks = clocks.filter((c) => c.key !== key); clocks.push({ key, name: t.name, side: t.sides > 1 ? 1 : 0, s: t.s, more: t.to ? t.to - t.s : 0, end: Date.now() + t.s * 1000, stop: null, rung: 0 }); tick(); }
function tick() {
  clearTimeout(beat); for (const c of clocks) if (!left(c) && c.stop == null && Date.now() - c.rung > 9000 && c.rings !== 4) { c.rung = Date.now(); c.rings = (c.rings || 0) + 1; ring(); }
  drawClocks(); if (clocks.length) beat = setTimeout(tick, 250);
}
const again = (c, s) => { hear(); c.end = Date.now() + s * 1000; c.stop = null; c.rung = 0; c.rings = 0; tick(); };

/* ---- the big view ---- */
const PEOPLE = new Map(); let box = null, R = null, page = 0, lock = null, bar, chip, talk = false;
const people = (r) => PEOPLE.get(r.title) || r.serves, factor = (r) => people(r) / r.serves;
const needs = (r) => r.items.map((i) => scale(i, factor(r)));
function stepper(r, changed) {
  const n = el('b', '', String(people(r))), set = (d) => { const v = min(40, max(1, people(r) + d)); PEOPLE.set(r.title, v); n.textContent = v; changed(); }, a = btn('', () => set(-1), '−'), b = btn('', () => set(1), '+'); a.setAttribute('aria-label', 'Fewer people'); b.setAttribute('aria-label', 'More people'); n.setAttribute('role', 'status');
  return el('div', 'people', el('span', '', 'For'), a, n, b, el('span', '', 'people'));
}
async function awake() { try { if (box?.open && !lock && document.visibilityState === 'visible' && navigator.wakeLock) { lock = await navigator.wakeLock.request('screen'); if (!box.open) { lock.release(); return; } lock.addEventListener('release', () => { lock = null; }); } } catch { lock = null; } }
document.addEventListener('visibilitychange', () => { awake(); if (clocks.length) tick(); });
const hush = () => window.speechSynthesis?.cancel();
function read(text) { if (!window.speechSynthesis) return; hush(); const u = new SpeechSynthesisUtterance(text.replace(/°F \((\d+)°C\)/g, ' degrees, $1 Celsius').replace(/(\d)½/g, '$1 and a half').replace(/½/g, 'half').replace(/¼/g, 'a quarter').replace(/⅓/g, 'a third').replace(/\btbsp\b/g, 'tablespoons').replace(/\btsp\b/g, 'teaspoons').replace(/\blb\b/g, 'pounds')); u.lang = 'en'; u.rate = .95; const v = speechSynthesis.getVoices().find((x) => x.localService && /^en/.test(x.lang)); if (v) u.voice = v; speechSynthesis.speak(u); }
function clockRow(c, small) {
  const s = left(c), done = !s, b = el('div', 'clock' + (done ? ' done' : ''), el('span', '', c.name + (c.side ? (c.side === 1 ? ', first side' : ', other side') : '')), el('b', '', done ? (c.side === 1 ? 'Turn it over' : 'Check it now') : show(s))); if (small) return b;
  b.append(el('span', 'does', done ? (c.side === 1 ? btn('go', () => { c.side = 2; again(c, c.s); }, 'Start the other side') : btn('', () => again(c, c.more || 60), c.more ? `${span(c.more)} more` : '1 min more')) : btn('', () => { if (c.stop == null) c.stop = left(c); else { c.end = Date.now() + c.stop * 1000; c.stop = null; } tick(); }, c.stop == null ? 'Pause' : 'Go on'), btn('', () => { clocks = clocks.filter((x) => x !== c); tick(); if (box?.open) startsRefresh(); }, done ? 'Done' : 'Stop')));
  return b;
}
let state = '';
function drawClocks() {
  const now = clocks.map((c) => [c.key, left(c) ? 1 : 0, c.side, c.stop != null].join()).join('|');
  if (box?.open) { if (now !== state || bar.childElementCount !== clocks.length) { bar.replaceChildren(...clocks.map((c) => clockRow(c))); } else [...bar.children].forEach((n, i) => { const c = clocks[i], s = left(c); if (s) n.children[1].textContent = show(s); }); bar.hidden = !clocks.length; }
  state = now; if (!chip) return; const first = [...clocks].sort((a, b) => left(a) - left(b))[0]; chip.hidden = !first || box.open; if (first) { chip.textContent = left(first) ? `${first.name}: ${show(left(first))}` : `${first.name}: check it now`; chip.classList.toggle('done', !left(first)); }
}
let startsRefresh = () => {};
const last = () => R.steps.length + 1;
function turn(to) { hush(); page = min(last(), max(0, to)); draw(); box.querySelector('.leaf').scrollTop = 0; box.querySelector('h2').focus({ preventScroll: true }); if (talk && page) say(); }
const say = () => read(page > R.steps.length ? `Ready when: ${R.ready}` : stepScale(R.steps[page - 1], factor(R)));
function draw() {
  const f = factor(R), items = needs(R), leaf = el('div', 'leaf'), h = el('h2', ''); h.tabIndex = -1; startsRefresh = () => {};
  if (!page) {
    const list = el('ul', 'gather'), fill = () => list.replaceChildren(...needs(R).map((x, i) => { const id = `need${i}`, c = el('input'); c.type = 'checkbox'; c.id = id; c.checked = R.got.has(i); c.onchange = () => (c.checked ? R.got.add(i) : R.got.delete(i)); const l = el('label', '', c, el('span', '', x)); return el('li', '', l); })); h.textContent = R.title; fill();
    const odd = el('p', 'note', 'Cooking times are written for the original amount. A bigger piece needs longer, so trust the thermometer.'), check = () => { odd.hidden = people(R) === R.serves; fill(); }; leaf.append(h, el('p', 'lede', `${R.time}. ${R.steps.length} steps.`), stepper(R, check), el('h3', '', 'Get everything out'), list, odd); check();
  } else if (page <= R.steps.length) {
    const text = R.steps[page - 1], uses = needed(items, text), starts = el('div', 'starts'); h.textContent = stepScale(text, f); h.className = 'now-do';
    startsRefresh = () => starts.replaceChildren(...times(text, R, f).map((t, i) => { const key = `${R.title}/${page}/${i}`, on = clocks.some((c) => c.key === key), b = btn(on ? 'on' : 'go', () => { run(t, key); startsRefresh(); }, on ? 'Start again' : `Start ${span(t.s)}`, el('small', '', [t.name + (t.sides > 1 ? ', each side' : ''), t.to ? `up to ${span(t.to)}` : '', t.why].filter(Boolean).join('. '))); return b; }));
    startsRefresh(); leaf.append(el('p', 'lede', `Step ${page} of ${R.steps.length}`), h, starts, uses.length ? el('div', 'uses', el('h3', '', 'For this step'), el('ul', '', uses.map((x) => el('li', '', x)))) : '');
  } else { h.textContent = 'Is it ready?'; leaf.append(h, el('p', 'now-do', R.ready), el('p', 'lede', R.note || '')); }
  const steps = el('div', 'track-steps', Array.from({ length: last() + 1 }, (_, i) => el('i', i <= page ? 'on' : ''))); steps.setAttribute('aria-hidden', 'true');
  const loud = window.speechSynthesis ? btn('plain', () => { talk = !talk; loud.setAttribute('aria-pressed', talk); if (talk && page) say(); else hush(); }, 'Read aloud') : ''; if (loud) loud.setAttribute('aria-pressed', talk);
  const prev = btn('', () => turn(page - 1), 'Back'), next = btn('go', () => (page === last() ? close() : turn(page + 1)), !page ? 'Start cooking' : page === last() ? 'Finish' : page === R.steps.length ? 'Is it ready?' : 'Next step'); prev.disabled = !page;
  box.replaceChildren(el('div', 'cook-top', btn('plain', close, 'Leave'), loud), steps, leaf, bar, el('div', 'cook-nav', prev, next)); state = ''; drawClocks();
}
function close() { hush(); talk = false; box.close(); lock?.release(); lock = null; drawClocks(); }
function open(r) {
  if (!box) {
    box = el('dialog', 'cook'); box.setAttribute('aria-label', 'Cook along'); bar = el('div', 'clocks'); bar.setAttribute('role', 'timer'); chip = btn('cook-chip', () => { box.showModal(); draw(); awake(); }); chip.hidden = true; document.body.append(box, chip);
    box.addEventListener('cancel', (e) => { e.preventDefault(); close(); }); box.addEventListener('keydown', (e) => { if (e.key === 'Escape') e.stopPropagation(); if (e.target.closest('input')) return; if (e.key === 'ArrowRight') turn(page + 1); if (e.key === 'ArrowLeft') turn(page - 1); });
    let x0 = null, y0 = 0; box.addEventListener('touchstart', (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true }); box.addEventListener('touchend', (e) => { if (x0 == null) return; const t = e.changedTouches[0], dx = t.clientX - x0; if (abs(dx) > 70 && abs(dx) > 2.5 * abs(t.clientY - y0)) turn(page + (dx < 0 ? 1 : -1)); x0 = null; }, { passive: true });
  }
  if (R?.title !== r.title) { R = { ...r, got: new Set() }; page = 0; if (clocks.length) clocks = clocks.filter((c) => c.key.startsWith(r.title + '/')); } else R = { ...r, got: R.got };
  box.showModal(); draw(); awake();
}
return { open, needs, people, stepper, scale, times, stepScale, factor, needed };
})();
