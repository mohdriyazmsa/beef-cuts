/* The sky, the season and the weather, live from Montreal.
 *
 * The sun and moon are worked out from the clock. The weather comes from Environment and Climate Change Canada's
 * open data service (api.weather.gc.ca). If that cannot be reached, the page shows an ordinary day for the season.
 *
 * To look at another moment, add to the address:  ?at=2026-06-21T05:20&wx=thunder,heavy rain&snow=10
 * (Montreal time, any of the weather words below, and snow on the ground in cm).
 */
{
const LAT = 45.5, LON = -73.57, API = 'https://api.weather.gc.ca/collections/', RAD = Math.PI / 180;
const { sin, cos, tan, asin, acos, atan2, min, max, abs, round, random, PI } = Math;
const $ = (id) => document.getElementById(id), stage = $('stage'), STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SMALL = min(innerWidth, innerHeight) < 600 || !!navigator.connection?.saveData;
const asked = new URLSearchParams(location.search), HORIZON = .300, DEGREE = 1.045 * tan(RAD);    // in the land picture: where the horizon is, and the size of one degree
const clamp = (x, a = 0, b = 1) => min(b, max(a, x)), step = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;

/* ---- clock ---- */
function montreal(text) {                    // a Montreal wall-clock time -> a real moment
  const utc = Date.parse(text + (text.length > 10 ? ':00Z' : 'T12:00:00Z').slice(text.length > 16 ? 3 : 0)); if (isNaN(utc)) return null;
  const there = new Date(utc).toLocaleString('sv-SE', { timeZone: 'America/Toronto' }).replace(' ', 'T') + 'Z'; return utc + (utc - Date.parse(there));
}
const OFFSET = asked.get('at') ? montreal(asked.get('at')) - Date.now() || 0 : 0, now = () => Date.now() + OFFSET;
const month = () => +new Date(now()).toLocaleString('en-US', { timeZone: 'America/Toronto', month: 'numeric' });

/* ---- where the sun and the moon are: height above the horizon, and bearing from due south (west is plus) ---- */
function place(ra, dec, d) {
  const H = RAD * (280.16 + 360.9856235 * d + LON) - ra, f = RAD * LAT;
  return { alt: asin(sin(f) * sin(dec) + cos(f) * cos(dec) * cos(H)) / RAD, az: atan2(sin(H), cos(H) * sin(f) - tan(dec) * cos(f)) / RAD };
}
const TILT = RAD * 23.4397, days = (t) => t / 864e5 - 10957.5;
const equator = (l, b) => [atan2(sin(l) * cos(TILT) - tan(b) * sin(TILT), cos(l)), asin(sin(b) * cos(TILT) + cos(b) * sin(TILT) * sin(l))];
const sunAlong = (d) => { const M = RAD * (357.5291 + .98560028 * d); return M + RAD * (1.9148 * sin(M) + .02 * sin(2 * M) + .0003 * sin(3 * M)) + RAD * 102.9372 + PI; };
const sunAt = (t) => { const d = days(t); return place(...equator(sunAlong(d), 0), d); };
function moonAt(t) {
  const d = days(t), L = RAD * (218.316 + 13.176396 * d), M = RAD * (134.963 + 13.064993 * d), F = RAD * (93.272 + 13.22935 * d), l = L + RAD * 6.289 * sin(M), phase = ((l - sunAlong(d)) / (2 * PI) % 1 + 1) % 1;
  return { ...place(...equator(l, RAD * 5.128 * sin(F)), d), phase };          // phase: 0 new, .5 full
}

/* ---- the weather ---- */
let wx = { cloud: .3, rain: 0, snow: 0, fog: 0, storm: false, wind: 8, ground: 0, temp: null, words: '' };
function read(words, extra = {}) {           // "Light Rain", "Mostly Cloudy" ... -> numbers the picture can use
  const w = ' ' + words.toLowerCase() + ' ', has = (r) => r.test(w), hard = has(/heavy/) ? 1 : has(/light|few|drizzle|chance/) ? .3 : .6;
  const snow = has(/snow|flurr|pellets|squall|blizzard/) ? hard : 0, rain = has(/rain|shower|drizzle|thunder/) && !(snow && has(/snow shower/)) ? (has(/thunder/) ? max(hard, .7) : hard) : 0;
  let cloud = has(/overcast/) ? 1 : has(/mostly cloudy/) ? .75 : has(/partly|mix of|sun and cloud/) ? .45 : has(/mainly (sunny|clear)|a few clouds/) ? .2 : has(/cloudy/) ? .95 : has(/sunny|clear|fair/) ? .05 : null;
  if (cloud == null && extra.cover != null) cloud = extra.cover; if (cloud == null) cloud = .4; if (has(/fog/)) cloud = 1; if (rain || snow) cloud = max(cloud, has(/shower|flurr/) ? .75 : .95);
  return { cloud, rain, snow, storm: has(/thunder/), fog: has(/fog/) ? 1 : has(/mist|haze|smoke/) ? .5 : 0, words };
}
const json = (u) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 9000); return fetch(API + u, { signal: c.signal, credentials: 'omit' }).then((r) => { if (!r.ok) throw 0; return r.json(); }).finally(() => clearTimeout(t)); };
const num = (v) => { const n = parseFloat(v); return isFinite(n) ? n : null; };
async function ask() {
  const [city, station] = await Promise.allSettled([json('citypageweather-realtime/items/qc-147?f=json'), json('swob-realtime/items?f=json&limit=1&sortby=-date_tm-value&msc_id-value=7025251')]);
  const c = city.value?.properties?.currentConditions || {}, s = station.value?.features?.[0]?.properties || {}; if (!city.value && !station.value) return;
  const fresh = !c.timestamp?.en || abs(Date.now() - Date.parse(c.timestamp.en)) < 4 * 36e5, cover = num(s.tot_cld_amt), words = fresh && c.condition?.en || '';
  if (!words && cover == null) return;
  wx = { ...wx, ...read(words, { cover: cover == null ? null : cover / 100 }), temp: num(s.air_temp) ?? num(c.temperature?.value?.en), wind: num(c.wind?.speed?.value?.en) ?? 8, ground: num(s.snw_dpth) ?? wx.ground, live: true };
  try { localStorage.setItem('sky', JSON.stringify([Date.now(), wx])); } catch {}
  paint();
}

/* ---- which land pictures to show ---- */
const season = () => { const m = month(); return wx.ground >= 1 || wx.snow > .5 ? 'snow' : m > 4 && m < 10 ? 'summer' : m === 10 ? 'autumn' : 'bare'; };
const field = $('field'), shown = [];        // at most two at a time: the lower one, and one fading over it
const url = (n) => `cow/land/${n}${SMALL ? '-s' : ''}.webp`;
function plate(slot, name, look, opacity) {
  let im = shown[slot]; if (!im || im.dataset.n !== name) {
    const next = new Image(); next.alt = ''; next.dataset.n = name; next.style.zIndex = slot; next.style.opacity = 0; next.src = url(name); const old = im; shown[slot] = im = next; field.append(next);
    (next.decode ? next.decode() : Promise.resolve()).catch(() => {}).then(() => { if (shown[slot] !== next) return next.remove(); next.style.opacity = next.dataset.o; if (old) { if (!STILL) setTimeout(() => old.remove(), 1600); else old.remove(); } });
  } else if (im.complete) im.style.opacity = opacity;
  im.dataset.o = opacity; im.style.filter = look;
}

/* ---- colours of the sky, by height of the sun: top, middle, near the horizon ---- */
const TONES = [[-18, [4, 8, 19], [10, 18, 38], [20, 32, 58]], [-8, [12, 22, 50], [38, 54, 96], [96, 94, 124]], [-3, [44, 70, 118], [140, 130, 160], [240, 158, 112]], [0, [66, 106, 163], [184, 170, 178], [255, 178, 108]], [6, [76, 134, 200], [170, 202, 226], [255, 226, 182]], [15, [58, 120, 198], [134, 182, 227], [211, 230, 244]], [50, [44, 108, 192], [118, 171, 226], [207, 227, 243]]];
const GREY = [[132, 143, 154], [164, 173, 181], [196, 202, 207]];
function tones(e) { let i = 1; while (i < TONES.length - 1 && TONES[i][0] < e) i++; const [a, b] = [TONES[i - 1], TONES[i]], t = clamp((e - a[0]) / (b[0] - a[0])); return [1, 2, 3].map((k) => a[k].map((v, j) => mix(v, b[k][j], t))); }

const back = $('sky'), stars = $('stars'), sun = $('sun'), mist = $('mist'), drops = $('drops'), air = $('clouds'), ember = new Image(); ember.alt = ''; ember.className = 'ember'; ember.style.opacity = 0; back.insertBefore(ember, sun);
let geo = { top: 0, q: 3200 }, now_ = {};
function paint() {
  const t = now(), s = sunAt(t), e = s.alt, morning = s.az < 0, heavy = step(.55, .95, wx.cloud), light = step(-7, 9, e), night = 1 - step(-8, -2, e), low = step(-7, -1, e) * (1 - step(5, 13, e)) * (1 - heavy);
  const grey = heavy * .92, dim = mix(.07, 1, light) * (1 - .22 * max(wx.rain, wx.storm ? 1 : 0)), T = tones(e).map((c, i) => c.map((v, j) => round(mix(v, GREY[i][j] * dim, grey))));
  back.style.setProperty('--a', `rgb(${T[0]})`); back.style.setProperty('--b', `rgb(${T[1]})`); back.style.setProperty('--c', `rgb(${T[2]})`);

  /* land: night -> low sun or grey -> day or grey */
  const S = season(), flat = S + '-soft', warm = heavy > .5 ? flat : `${S}-${morning ? 'dawn' : 'dusk'}`, noon = heavy > .5 ? flat : S + '-day', wet = wx.rain ? ' saturate(1.08)' : '';
  const soft = (n) => (n === flat ? `brightness(${mix(.34, 1, step(-5, 9, e)).toFixed(2)})` : '') + wet || 'none';
  if (e < -7.5) { plate(0, S + '-night', 'none', 1); drop(1); } else if (e < 0) { plate(0, S + '-night', 'none', 1); plate(1, warm, soft(warm), step(-7.5, -.5, e)); } else if (e < 14 && warm !== noon) { plate(0, warm, soft(warm), 1); plate(1, noon, soft(noon), step(4, 14, e)); } else { plate(0, noon, soft(noon), 1); drop(1); }

  /* clouds */
  const kind = wx.cloud < .12 ? '' : wx.cloud < .4 ? 'few' : wx.cloud < .7 ? 'half' : 'many';
  if (air.dataset.kind !== kind) { air.dataset.kind = kind; air.replaceChildren(); if (kind) { const im = new Image(); im.alt = ''; im.src = `cow/land/cloud-${kind}${SMALL ? '-s' : ''}.webp`; im.onload = () => im.classList.add('on'); air.append(im); } }
  air.style.filter = `brightness(${(mix(.13, 1, light) * (1 - .3 * max(wx.rain, wx.snow * .4, wx.storm ? 1 : 0))).toFixed(2)}) sepia(${(low * .5).toFixed(2)}) saturate(${(1 + low * 1.1).toFixed(2)}) hue-rotate(${round(-18 * low)}deg)`;

  sun.style.opacity = clamp(step(-1.6, 0, e) * (1 - heavy * .95)); mist.style.opacity = wx.fog * .3; $('haze').style.opacity = wx.fog * .8; $('haze').style.setProperty('--m', `rgb(${GREY[2].map((v) => round(v * mix(.12, 1, light)))})`); mist.style.setProperty('--m', `rgb(${GREY[2].map((v) => round(v * mix(.12, 1, light)))})`);
  /* sunrise and sunset under broken cloud: a real one, laid so that its sun stands where ours does */
  const glow = step(-7, -1.5, e) * (1 - step(5, 11, e)) * step(.12, .22, wx.cloud) * (1 - step(.68, .85, wx.cloud));
  if (glow > .01 && !ember.src) { ember.src = `cow/land/cloud-glow${SMALL ? '-s' : ''}.webp`; ember.onload = () => { ember.dataset.ready = 1; paint(); }; }
  ember.style.opacity = ember.dataset.ready ? glow : 0; ember.style.filter = `brightness(${mix(.3, 1.04, step(-7, 1.5, e)).toFixed(2)})`; air.style.opacity = ember.dataset.ready ? 1 - glow : 1;

  now_ = { e, az: s.az, morning, night, low, heavy, light, season: S, moon: moonAt(t) }; put(); fall(); tell();

  /* how the cow should look in this light */
  const k = night, c = step(-8, 6, e), shine = k * (1 - heavy) * step(0, 8, now_.moon.alt);          // moonlight along its back
  document.documentElement.style.setProperty('--cow', `${!SMALL && k < .02 && (S === 'snow' || S === 'bare') ? 'url(#dry) ' : ''}brightness(${mix(.33, mix(1, .86, max(heavy, low * 1.5)), c).toFixed(2)}) contrast(${(1 + low * .12).toFixed(2)}) saturate(${mix(.62, mix(1, .88, heavy), c).toFixed(2)})`);
  document.documentElement.style.setProperty('--lit', `${!SMALL && (S === 'snow' || S === 'bare') ? 'url(#dry) ' : ''}brightness(${mix(.80, mix(1, .92, max(heavy, low * 1.5)), c).toFixed(2)}) contrast(1) saturate(${mix(.88, 1, c).toFixed(2)})`);          // held up to a lantern, to look at the cuts after dark
  window.LIGHT = { tint: k > .02 ? `rgba(24,48,110,${(k * .34).toFixed(2)})` : low > .02 ? `rgba(255,140,50,${(low * .09).toFixed(2)})` : null, faint: heavy > .5 || e < 9, rim: low > .03 ? [morning ? -1 : .55, +(low * .85).toFixed(2)] : shine > .05 ? [now_.moon.az < 0 ? -1 : .55, +shine.toFixed(2), '150,185,255'] : null }; window.dispatchEvent(new Event('light'));
}
function drop(slot) { if (shown[slot]) { shown[slot].remove(); shown[slot] = null; } }

/* ---- sun, moon and stars: placed against the land picture, so the sun really comes up behind the trees ---- */
function put() {
  const { top, q } = geo, { e, az, morning, night, heavy, moon } = now_, W = stage.clientWidth, y0 = top + q * HORIZON; if (e == null) return;
  back.style.setProperty('--hz', max(40, y0) + 'px'); air.style.setProperty('--hz', max(40, y0 + q * .006) + 'px'); air.style.setProperty('--w', max(W * 1.5, y0 * 3, 700) + 'px');
  sun.style.transform = `translate(${W * (morning ? mix(.16, .30, clamp(e / 14)) : mix(.50, .40, clamp(e / 14)))}px,${y0 - q * DEGREE * e}px)`; sun.style.setProperty('--r', max(26, q * .013) + 'px');
  const w = max(W * 1.5, y0 * 3, 700), at = W * (morning ? mix(.16, .30, clamp(e / 14)) : mix(.50, .40, clamp(e / 14)));      // the photo's sun is at .40 of its width; evenings show it turned round
  ember.style.width = w + 'px'; ember.style.transform = `translate(${min(0, max(W - w, at - w * (morning ? .4 : .6)))}px,${y0 - w * .365}px)${morning ? '' : ' scaleX(-1)'}`;
  sun.style.setProperty('--glow', e < 7 ? '255 170 90' : '255 240 205');
  const dark = night * (1 - heavy); stars.style.opacity = dark; if (dark < .02) return;
  const r = min(devicePixelRatio || 1, 2), h = round(max(60, y0)), x = stars.getContext('2d'); stars.width = W * r; stars.height = h * r; stars.style.height = h + 'px'; x.scale(r, r);
  let k = 7; const rnd = () => (k = k * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 260; i++) { const a = rnd() * W, b = rnd() ** 1.25 * h, m = rnd(); x.globalAlpha = (.25 + .75 * m * m) * (1 - (b / h) ** 3); x.fillStyle = m > .8 ? '#ffe9cf' : '#e6eeff'; x.beginPath(); x.arc(a, b, .45 + m * m * .9, 0, 7); x.fill(); }
  if (moon.alt > 2) {                        // lit side towards the sun, dark side left as sky
    const mx = W * clamp(.5 + moon.az / 200, .06, .94), my = h * (1 - clamp(moon.alt / 72) * .86) + 10, R = max(13, min(W, 1400) * .014), p = moon.phase, lit = p < .5 ? 1 : -1, w = cos(p * 2 * PI) * R, full = 1 - abs(p - .5) * 2;
    x.globalAlpha = 1; const g = x.createRadialGradient(mx, my, R, mx, my, R * 6); g.addColorStop(0, `rgba(200,215,255,${.30 * full})`); g.addColorStop(1, 'rgba(200,215,255,0)'); x.fillStyle = g; x.fillRect(mx - R * 6, my - R * 6, R * 12, R * 12);
    x.save(); x.translate(mx, my); x.rotate(-.35); x.fillStyle = '#18233f'; x.beginPath(); x.arc(0, 0, R, 0, 7); x.fill(); x.fillStyle = '#f3f0e4'; x.beginPath(); x.arc(0, 0, R, -PI / 2, PI / 2, lit < 0); x.ellipse(0, 0, abs(w), R, 0, PI / 2, -PI / 2, (w > 0) === (lit > 0)); x.fill();
    x.globalAlpha = .13; x.fillStyle = '#56607c'; x.globalCompositeOperation = 'source-atop'; for (const [a, b, c] of [[-.3, -.25, .3], [.25, -.4, .2], [.1, .2, .34], [-.35, .4, .18]]) { x.beginPath(); x.arc(a * R, b * R, c * R, 0, 7); x.fill(); } x.restore();
  }
}

/* ---- rain and snow ---- */
let flakes = [], running = false, last = 0, flash = 0, nextFlash = 6;
function fall() {
  const W = stage.clientWidth, H = stage.clientHeight, area = clamp(W * H / 1.2e6, .3, 1.6), n = STILL ? 0 : round(area * (wx.snow ? 90 + 420 * wx.snow : wx.rain ? 110 + 520 * wx.rain : 0)), r = min(devicePixelRatio || 1, SMALL ? 1.5 : 1.25);
  drops.hidden = !n; if (!n) { flakes = []; return; }
  if (drops.width !== round(W * r) || drops.height !== round(H * r)) { drops.width = round(W * r); drops.height = round(H * r); }
  while (flakes.length < n) flakes.push({ x: random() * W, y: random() * H, z: random() ** 1.7, s: random() * 7 }); flakes.length = n;
  if (!running) { running = true; last = performance.now(); requestAnimationFrame(rainOn); }
}
function rainOn(t) {
  if (!flakes.length) { running = false; return; } const dt = min(.05, (t - last) / 1000); last = t; requestAnimationFrame(rainOn);
  const W = stage.clientWidth, H = stage.clientHeight, r = drops.width / W, x = drops.getContext('2d'), snow = wx.snow > 0, blow = clamp(wx.wind / 45), day = mix(.35, 1, now_.light); x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, W, H); x.lineCap = 'round';
  for (const near of [0, 1]) {                // far ones thin and faint, near ones bigger and quicker
    x.beginPath(); if (snow) x.fillStyle = `rgba(255,255,255,${(near ? .92 : .62) * day})`; else { x.strokeStyle = `rgba(222,232,242,${(near ? .42 : .26) * day})`; x.lineWidth = near ? 1.3 : .8; }
    for (const f of flakes) {
      if ((f.z > .5) !== !!near) continue; const v = snow ? 38 + 85 * f.z : 620 + 640 * f.z, vx = snow ? blow * 130 * (.4 + f.z) + sin(t / 900 + f.s) * 16 : v * blow * .42;
      f.y += v * dt; f.x += vx * dt; if (f.y > H + 20) { f.y = -20; f.x = random() * W * 1.3 - W * .15 - blow * H * .2; } if (f.x > W + 20) f.x -= W + 40; if (f.x < -W * .4) f.x += W * 1.2;
      if (snow) { const R = .8 + 2.6 * f.z; x.moveTo(f.x + R, f.y); x.arc(f.x, f.y, R, 0, 7); } else { const l = 8 + 17 * f.z; x.moveTo(f.x, f.y); x.lineTo(f.x - l * blow * .42, f.y - l); }
    }
    if (snow) x.fill(); else x.stroke();
  }
  if (wx.storm) { nextFlash -= dt; if (nextFlash < 0) { nextFlash = 9 + random() * 14; flash = 1; } if (flash > 0) { x.fillStyle = `rgba(225,232,255,${flash * .28})`; x.fillRect(0, 0, W, H); flash -= dt * 2.2; } }      // one soft flash, never a flicker
}

/* ---- a line for the menu ---- */
function tell() {
  const n = $('now'); if (!n) return; const clock = new Date(now()).toLocaleTimeString('en-CA', { timeZone: 'America/Toronto', hour: 'numeric', minute: '2-digit', hour12: false });
  n.textContent = wx.live || asked.get('wx') ? `Montreal, ${clock}. ${[wx.temp != null ? round(wx.temp) + '°C' : '', wx.words.toLowerCase()].filter(Boolean).join(', ')}` : `Montreal, ${clock}`;
}

window.SKY = { fit(top, q) { if (abs(top - geo.top) + abs(q - geo.q) < .5) return; geo = { top, q }; put(); }, state: () => ({ ...now_, wx, plates: shown.filter(Boolean).map((i) => [i.dataset.n, i.style.opacity]) }) };
if (asked.get('wx') != null || OFFSET) { wx = { ...wx, ...read(asked.get('wx') || 'partly cloudy'), ground: num(asked.get('snow')) || 0, wind: num(asked.get('wind')) ?? 12 }; }
else {
  try { const [t, w] = JSON.parse(localStorage.getItem('sky')); if (Date.now() - t < 2 * 36e5) wx = w; else wx.ground = Date.now() - t < 48 * 36e5 ? w.ground : 0; } catch {}
  ask().catch(() => {}); setInterval(() => { if (!document.hidden) ask().catch(() => {}); }, 6e5);
}
paint(); setInterval(() => { if (!document.hidden) paint(); }, 2e4); document.addEventListener('visibilitychange', () => { if (!document.hidden) paint(); }); new ResizeObserver(() => { put(); fall(); }).observe(stage);
}
