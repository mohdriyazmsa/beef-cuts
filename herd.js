/* The small animals in the pasture. Nobody steers them: each one picks a place, walks there, eats, looks around and goes on.
 * Their pictures are made like the cow's (see README): every step seen from 24 sides. Positions are metres from the cow's spot: x across, y away. */
{
const HERD = window.HERD, { min, max, abs, round, floor, hypot, PI, cos, sin, atan2, random } = Math;
const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData, FPS = 34;
const SMALL = min(innerWidth, innerHeight) < 600, size = SMALL ? 's' : 'l', KEEP = SMALL ? 160 : 440;
const times = (n, k) => Array(n).fill(k), FLOCK = SMALL ? [...times(2, 'hen'), 'turkey', 'duck', 'duck', 'goose', 'calf', ...times(3, 'lamb'), ...times(4, 'cow')] : [...times(4, 'hen'), ...times(2, 'turkey'), ...times(3, 'duck'), ...times(3, 'goose'), ...times(2, 'calf'), ...times(6, 'lamb'), ...times(9, 'cow')];
const NEAR = { hen: [-5, -2.6], turkey: [-4.2, -2], lamb: [-3.6, -1.6], duck: [-5, -2.6], goose: [-4.2, -2], calf: [-3.4, -1.3] };      // called from the menu, they come this close
const HOME = { hen: [-4.9, 1.5], turkey: [-3.4, 9], lamb: [1.5, 34], duck: [-4.7, 3], goose: [-3.8, 11], calf: [1, 26], cow: [27, 104] }, WIDE = { hen: .34, turkey: .71, lamb: 1.09, duck: .4, goose: .72, calf: 1.2, cow: 2.2 }, PACE = { duck: 1, goose: .95, calf: 1, hen: 1, turkey: .92, lamb: 1, cow: .95 };
const STEP = { hen: 3, turkey: 5, lamb: 6, duck: 3, goose: 5, calf: 7, cow: 9 }, BAND = { duck: 2.5, goose: 3.5, calf: 5, hen: 3, turkey: 4, lamb: 8, cow: 16 };      // how far one goes for the next mouthful, and how far from its friends it likes to be
const between = (a, b) => a + random() * (b - a), wrap = (a) => ((a + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI;

/* pictures */
const files = {}, seen = new Map(), busy = new Set();
function fetchClip(kind, clip) {
  const id = `${kind}-${clip}`, c = clipOf(kind, clip);
  return files[id] ||= fetch(`cow/${id}-${size}.bin`).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then((buf) => { let o = 0; files[id].list = c.len.map((n) => { const b = new Blob([new Uint8Array(buf, o, n)], { type: 'image/webp' }); o += n; return b; }); });
}
const clipOf = (kind, clip) => HERD[kind].clips[clip][size];
const clipsOf = (kind) => quiet ? ['look'] : ['look', HERD[kind].clips.peck ? 'peck' : 'graze', 'walk'];
const ready = (kind) => clipsOf(kind).every((c) => files[`${kind}-${c}`]?.list);
function pic(kind, clip, i) {
  const id = `${kind}-${clip}`, key = id + i, hit = seen.get(key); if (hit) { seen.delete(key); seen.set(key, hit); return hit; }
  const blob = files[id]?.list?.[i]; if (!blob || busy.has(key) || busy.size > 10) return null;
  busy.add(key); const b = clipOf(kind, clip).box;
  window.PICTURE(blob).then((im) => { im.at = b.slice(i * 4, i * 4 + 4); seen.set(key, im); while (seen.size > KEEP) { const [k, v] = seen.entries().next().value; seen.delete(k); if (v.close) v.close(); } }).catch(() => {}).finally(() => busy.delete(key));
  return null;
}

/* one animal */
const flock = []; let G = null, W = 0, H = 0, right = 0, low = 0, called = null, summon = 0, snow = false, cow = [0, 0], show = 1, want = 1;
const inside = (x, y, edge = .05) => { const p = G(x, y); return p[0] > W * edge && p[0] < right - W * edge && p[1] < low - 8; };
const apart = (x, y, b) => hypot(x - b.x, (y - b.y) * .5), room = (a, b) => (WIDE[a.kind] + WIDE[b.kind]) * 1.25;      // seen from the side, so animals in line behind each other need more room than animals side by side
const clear = (x, y) => hypot((x - cow[0]) / 1.9, (y - cow[1]) / 1.15) > 1.15;
const free = (a, x, y) => clear(x, y) && flock.every((b) => b === a || !b.on || (a.kind === called && b.kind !== called) || (apart(x, y, b) > room(a, b) && (b.clip !== 'walk' || hypot(x - b.to[0], (y - b.to[1]) * .5) > room(a, b))));      // nor where somebody else is going
const bumps = (a, x, y) => (!clear(x, y) && clear(a.x, a.y)) || flock.some((b) => { const d = b !== a && b.on && hypot(x - b.x, y - b.y); return d && d < room(a, b) * .62 && d < hypot(a.x - b.x, a.y - b.y); });
const hidden = (x, y) => y > cow[1] && y < cow[1] + 6 && abs(x - cow[0]) < 1.7;
function place(a) {
  const near = called === a.kind && NEAR[a.kind], [y0, y1] = near || HOME[a.kind], mates = flock.filter((b) => b !== a && b.on && b.kind === a.kind);
  for (let n = 0; n < 90; n++) {
    let x, y; const mate = mates.length && mates[floor(random() * mates.length)];
    if (a.on && !near && n < 40 && a.y > y0 - 1 && random() < .8) { const f = between(-PI, PI), r = between(.3, 1) * STEP[a.kind]; x = a.x + r * cos(f); y = a.y + r * 1.4 * sin(f); if (mate && hypot(x - mate.x, y - mate.y) > BAND[a.kind] * 1.6) continue; }      // the next mouthful is close by, and so are the others
    else if (mate && !near && n < 60) { const f = between(-PI, PI), r = between(.25, 1) * BAND[a.kind]; x = mate.x + r * cos(f); y = mate.y + r * 1.5 * sin(f); }
    else { y = n > 75 && y0 < 5 ? between(-3, 5) : between(y0, y1); x = between(-1, 1) * (12.1 + y) * .62; }
    if (y < y0 || (y > y1 && n < 76) || !inside(x, y, n < 75 ? .05 : .02) || !free(a, x, y) || hidden(x, y) || shed(x, y) || roofed(x, y) || (a.on && n < 80 && a.y > 20 && y > 20 && !roofed(a.x, a.y) && [.2, .4, .6, .8].some((t) => roofed(a.x + (x - a.x) * t, a.y + (y - a.y) * t)))) continue; return [x, y];
  } return null;
}
const shed = (x, y) => y > 14.5 && y < 23 && x > -.5 && x < 8.5, roofed = (x, y) => { const k = x / (12.1 + y); return y >= 23 && y < 119 && k > -.02 && k < .255; };      // nobody stops in the shed or behind it, where only a head would show above the roof
function away(a) { const s = a.x < cow[0] ? -1 : 1, y = min(a.y, -1); for (let x = a.x; abs(x) < 12; x += s * .3) { const p = G(x, y); if (p[0] < -W * .06 || p[0] > right + W * .04) return [x, y]; } return null; }      // out of the picture for a while
function start(a, clip) { if (snow && clip === 'graze') clip = 'look'; a.old = a.im && { im: a.im, x: a.x, y: a.y, t: .16 }; a.clip = clip; a.t = 0; a.i = 0; }
function route(a) {                // around the cow, never through it
  a.via = null; const [x1, y1] = a.to; if (a.y > 9 || y1 > 9) { let through = false; for (let i = 0; i <= 20; i++) if (shed(a.x + (x1 - a.x) * i / 20, a.y + (y1 - a.y) * i / 20)) through = true; if (through) a.via = [a.x + x1 < 8 ? -1.6 : 9.6, min(24, max(13.5, a.y > 18 ? 24 : 13.5))]; if (through && hypot(a.via[0] - a.x, a.via[1] - a.y) < .6) a.via = [a.via[0], a.via[1] > 18 ? 13.5 : 24]; if (through) return; }
  if (!clear(a.x, a.y)) return; let hit = false; for (let i = 1; i < 16; i++) if (!clear(a.x + (x1 - a.x) * i / 16, a.y + (y1 - a.y) * i / 16)) hit = true; if (!hit) return;
  const s = a.x + x1 - 2 * cow[0] < 0 ? -1 : 1, up = a.y > cow[1] ? 1 : -1, corner = [cow[0] + s * 2.5, cow[1] + up * .75]; a.via = hypot(corner[0] - a.x, corner[1] - a.y) > .3 ? corner : [cow[0] + s * 2.5, cow[1] - up * .75];
}
function walkTo(a, p, hurry) { a.to = p; route(a); a.hurry = hurry || 1; if (a.clip !== 'walk') start(a, 'walk'); a.stop = null; a.stuck = 0; }
function live(a, dt) {
  const K = HERD[a.kind], c = clipOf(a.kind, a.clip), near = hypot(a.x - cow[0], (a.y - cow[1]) * 1.4);
  if (near < 1.5 && a.hurry < 1.5) { const f = atan2(a.y - cow[1], a.x - cow[0]); for (const d of [0, .7, -.7, 1.4, -1.4]) { const x = a.x + 2.2 * cos(f + d), y = a.y + 1.6 * sin(f + d); if (y > -5.4 && a.kind !== 'cow' && inside(x, y, .02)) { walkTo(a, [x, y], 1.8); break; } } }       // out of the cow's way
  if (a.clip !== 'walk') {
    const i = floor((a.t += dt) * FPS / c.step); if (i < c.n) { a.i = i; return; }
    a.again = hidden(a.x, a.y) ? 0 : (a.again || 0) - 1; if (a.again > 0) return start(a, a.clip === 'look' ? a.meal : random() < .7 ? a.meal : 'look');
    const p = place(a); if (p) walkTo(a, p); else start(a, 'look'); return;
  }
  const goal = a.via || a.to, v = K.stride * FPS / (c.n * c.step) * PACE[a.kind] * a.hurry, turn = ({ hen: 2.6, duck: 2.2, calf: 1.1, cow: .55 }[a.kind] || 1.5) * a.hurry * dt;
  const aim = a.stop != null ? a.stop : atan2(-(goal[1] - a.y), -(goal[0] - a.x)), d = wrap(aim - a.dir); a.dir = wrap(a.dir + max(-turn, min(turn, d)));
  const slow = abs(d) > .9 ? .6 : 1, x = a.x - cos(a.dir) * v * slow * dt, y = a.y - sin(a.dir) * v * slow * dt;
  if (bumps(a, x, y) && a.hurry < 1.5) { a.stuck += dt; if (a.stuck > .3 && a.stop == null) { const p = place(a); if (p && (a.tries = (a.tries || 0) + 1) < 4) { a.to = p; route(a); a.stuck = 0; } else a.stop = near45(a.dir); } } else { a.x = x; a.y = y; a.tries = 0; }
  a.gone += v * slow * dt; a.i = floor(a.gone / K.stride * c.n) % c.n;
  if (a.via) { if (hypot(a.via[0] - a.x, a.via[1] - a.y) < max(.25, v * .6)) route(a); } else if (a.stop == null && hypot(a.to[0] - a.x, a.to[1] - a.y) < max(.12, v * .5)) a.stop = near45(a.dir);
  if (a.stop != null && abs(wrap(a.stop - a.dir)) < .03) { a.dir = a.stop; a.hurry = 1; a.again = 1 + floor(random() * 4); start(a, random() < .72 ? a.meal : 'look'); }
}
const near45 = (d) => wrap(round(d / (PI / 4)) * PI / 4);
function frame(a) { const c = clipOf(a.kind, a.clip), h = ((round(a.dir / (2 * PI) * c.dirs) % c.dirs) + c.dirs) % c.dirs; return [a.clip, h * c.n, a.i, c]; }

/* drawing: one sheet behind the cow, one in front */
const sheets = ['herd0', 'herd1'].map((id) => document.getElementById(id)), pen = sheets.map((c) => c.getContext('2d')), scrap = document.createElement('canvas'), sp = scrap.getContext('2d'); let ratio = 1;
function fit() { const s = document.getElementById('stage'); W = s.clientWidth; H = s.clientHeight; ratio = min(devicePixelRatio || 1, SMALL ? 1.6 : 2); sheets.forEach((c) => { c.width = round(W * ratio); c.height = round(H * ratio); }); }
function softShadow(x, K, gx, gy, k, alpha) {        // on snow: the shadow in the pictures has blades of grass in it
  const r = K.tall * k, g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(38,44,58,${.5 * alpha})`); g.addColorStop(.45, `rgba(38,44,58,${.27 * alpha})`); g.addColorStop(1, 'rgba(38,44,58,0)');
  x.save(); x.globalAlpha = 1; x.translate(gx + r * .24, gy - r * .03); x.rotate(-.1); x.scale(r * .72, r * .15); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore();
}
function stamp(x, im, K, gx, gy, k, alpha) {
  const f = K.scale[size], s = k / (K.ppm * f), [bx, by, bw, bh] = im.at, L = window.LIGHT, w = max(1, round(bw)), h = max(1, round(bh));
  let src = im;
  if (snow || (L && (L.faint || L.tint))) {
    if (scrap.width < w || scrap.height < h) { scrap.width = max(scrap.width, w); scrap.height = max(scrap.height, h); } sp.globalCompositeOperation = 'copy'; sp.drawImage(im, 0, 0);
    if (snow) { sp.globalCompositeOperation = 'destination-in'; for (let n = 0; n < 4; n++) sp.drawImage(n ? scrap : im, 0, 0); } else if (L.faint) { sp.globalCompositeOperation = 'destination-in'; sp.drawImage(im, 0, 0); } if (L?.tint) { sp.globalCompositeOperation = 'source-atop'; sp.fillStyle = L.tint; sp.fillRect(0, 0, w, h); } src = scrap;
  }
  x.globalAlpha = alpha; x.drawImage(src, 0, 0, w, h, gx + (bx - K.w * f / 2) * s, gy + (by - K.h * f * K.foot) * s, bw * s, bh * s); return s;
}
const SHED = [[.5030, .3552], [.7360, .3552], [.7245, .3735], [.7235, .4875], [.5140, .4875], [.5140, .3735]];      // its outline in the picture of the field
function cover(x, [l, t, q]) { x.globalAlpha = 1; x.globalCompositeOperation = 'destination-out'; x.beginPath(); for (const [u, v] of SHED) x.lineTo(l + u * q, t + v * 2700 / 3200 * q); x.fill(); x.globalCompositeOperation = 'source-over'; }
let last = 0, owed = 0;
function step(now) {
  requestAnimationFrame(step); const dt = min(.1, (now - last) / 1000 || 0); last = now; owed += dt; if (owed < 1 / (SMALL ? 26 : 36) - .002) return; const t = owed; owed = 0;
  const S = window.STAGE; if (!S || !flock.length) return; G = S.ground; cow = S.cow(); [right, low] = S.edge(); snow = window.SKY?.state().season === 'snow'; want = S.herd() ? 1 : 0; show = quiet ? want : max(0, min(1, show + (want ? t * 3 : -t * 5)));
  for (const c of pen) { c.setTransform(ratio, 0, 0, ratio, 0, 0); c.clearRect(0, 0, W + 2, H + 2); c.imageSmoothingQuality = 'high'; } if (!show) return;
  if (summon > 0 && (summon -= t) <= 0 && !quiet) {
    for (const a of flock) if (a.on && a.kind === called) { const p = place(a); if (p) walkTo(a, p, 1.8); }
    for (const a of flock) if (a.on && a.kind !== called && (!inside(a.x, a.y, 0) || hidden(a.x, a.y) || flock.some((b) => b.on && b.kind === called && b.clip === 'walk' && apart(...b.to, a) < room(a, b)))) { const p = place(a) || away(a); if (p) walkTo(a, p, 1.8); }
  }
  if (!quiet) for (const a of flock) if (a.on) live(a, t);
  const land = S.land(); let covered = false;
  for (const a of [...flock].sort((p, q) => q.y - p.y)) {
    if (!covered && a.on && a.y < 19) { covered = true; cover(pen[0], land); }
    if (!a.on) { if (!ready(a.kind)) continue; const p = place(a); if (!p) continue; [a.x, a.y] = p; a.on = true; a.fade = 0; }
    const [clip, o, i, c] = frame(a), im = pic(a.kind, clip, o + i); for (let d = 1; d < 5; d++) pic(a.kind, clip, o + (clip === 'walk' ? (i + d) % c.n : min(c.n - 1, i + d)));
    if (im) a.im = im; if (!a.im || a.im.width === 0) continue;
    const K = HERD[a.kind], [gx, gy, k] = G(a.x, a.y), x = pen[a.y < cow[1] ? 1 : 0]; a.fade = min(1, a.fade + t * 2); if (snow) softShadow(x, K, gx, gy, k, show * a.fade); stamp(x, a.im, K, gx, gy, k, show * a.fade);
    if (a.old && (a.old.t -= t) > 0 && a.old.im.width) stamp(x, a.old.im, K, gx, gy, k, show * a.fade * a.old.t / .16); else a.old = null;
    a.hit = [gx, gy, k, K];
  }
  if (!covered) cover(pen[0], land);
}
window.FLOCK = {
  call(kind) { if (called !== kind) { called = kind; summon = .9; } },          // wait until the camera has finished moving
  at(x, y) {                                 // which animal is under the finger
    if (show < .5) return null; for (const a of [...flock].sort((p, q) => p.y - q.y)) { if (!a.on || !a.hit || a.kind === 'cow') continue; const [gx, gy, k, K] = a.hit, h = K.tall * k, w = h * K.fat; if (abs(x - gx) < max(18, w / 2) && y < gy + 8 && y > gy - max(34, h)) return a.kind; } return null;
  },
  state: () => flock.map((a) => ({ kind: a.kind, on: a.on, x: +(a.x || 0).toFixed(2), y: +(a.y || 0).toFixed(2), clip: a.clip, i: a.i, dir: +a.dir.toFixed(2), hurry: a.hurry })), pictures: () => [seen.size, busy.size],
};
const SHAPE = { hen: [.50, 1.1], turkey: [1.13, .95], lamb: [1.22, 1.35], calf: [.93, 1.4], duck: [.40, 1.3], goose: [.78, 1.15], cow: [1.45, 1.6] }, GROWN = { duck: 1, goose: 1, calf: 1, hen: 1.14, turkey: 1.15, lamb: 1.33, cow: 1 };      // next to a cow of 1.45 m: a hen of 40 cm, a turkey of 90, a sheep of 80 at the back
function begin() {
  if (!HERD) return; fit(); new ResizeObserver(fit).observe(document.getElementById('stage'));
  const kinds = Object.keys(HERD); for (const k of kinds) { const K = HERD[k]; [K.tall, K.fat] = SHAPE[k]; K.ppm /= GROWN[k]; K.stride *= GROWN[k]; }
  for (const kind of FLOCK) if (HERD[kind]) flock.push({ kind, clip: 'look', meal: HERD[kind].clips.peck ? 'peck' : 'graze', t: between(0, 1.5), i: 0, dir: near45(between(-PI, PI)), gone: 0, hurry: 1, again: floor(random() * 3) });
  requestAnimationFrame(step);
  kinds.reduce((p, k) => p.then(() => clipsOf(k).reduce((q, c) => q.then(() => fetchClip(k, c)), Promise.resolve())), Promise.resolve()).catch(() => {});
}
window.addEventListener('stage', begin, { once: true });
}
