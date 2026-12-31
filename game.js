{
const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
// ───────── Dữ liệu màn chơi ─────────
// map: đáp án của khay. belt: thứ tự trên băng chuyền (đầu danh sách tới trước).
//  p: phần trong map · x: bạn thừa · cut: khối ghép từ các phần, cần cắt · mod: ice/bub/giant/box
const LV = [
  { name: 'Vườn Kẹo Hồng', dif: 'Dễ', dc: '#35b765', map: ['AABB', 'ACCB', 'DCCB', 'DDDD'],
    belt: [{ p: 'A', f: 'milk' }, { p: 'C', f: 'berry' }, { x: ['XX', '.X'], f: 'dark' }, { p: 'B', f: 'mint' }, { p: 'D', f: 'rainbow', mod: 'box' }],
    th: { g: '#ffc0df', spots: ['#ff9cca', '#fff', '#ffe27a'], belt: '#96495f', rail: '#ffc928', fr: '#35b5e8', ti: '#ffe9c9', tb: '#fff0a8', bo: '#8b4fe0', wa: '#8d4f2c', ui: '#d4317c', ui2: '#8e1a50', sky: ['#ff9acb', '#ffe0f0'], hill: '#ff9cc8', lid: '#ff4384', rib: '#fff', hat: 'leaf', dec: ['lolly', 'donut', 'cane', 'wrap', 'blue'] } },
  { name: 'Bãi Biển Soda', dif: 'Vừa', dc: '#ff9430', tool: 'knife', map: ['OOOWW', 'KBBWW', 'KBBYY', 'KKPPP'],
    belt: [{ p: 'W', f: 'melon' }, { cut: ['O', 'P'], s: ['XXX', 'XXX'], lines: ['h1'], f: 'orange' }, { p: 'K', f: 'kiwi' }, { x: ['X', 'X'], f: 'cherry' }, { p: 'B', f: 'blue' }, { p: 'Y', f: 'lemon', mod: 'bub' }],
    th: { g: '#ffe7ba', spots: ['#f5cf8e', '#fff6dc', '#ffc9a0'], belt: '#3f87ab', rail: '#ff9bbb', fr: '#1fb3b8', ti: '#cdf5fb', tb: '#ffbd85', bo: '#ff7d92', wa: '#6fe3f7', ui: '#0f7f92', ui2: '#0a4f5e', sky: ['#5fcdf5', '#e2fbff'], hill: '#58d3e6', lid: '#ffdb35', rib: '#ff6d9d', hat: 'flower', dec: ['star', 'maca', 'brella', 'donut', 'balls'], sea: 1 } },
  { name: 'Rừng Kẹo Bông', dif: 'Vừa', dc: '#ff9430', tool: 'wheel', map: ['CCWWW', 'CMMMW', 'CRMPP', 'RRGGP', 'RGGQQ'],
    belt: [{ p: 'W', f: 'waffle' }, { p: 'M', f: 'matcha' }, { p: 'C', f: 'cookie', mod: 'giant' }, { x: ['XX', 'XX'], f: 'butter' }, { p: 'R', f: 'velvet' }, { cut: ['P', 'Q'], s: ['XX.', '.X.', '.XX'], lines: ['v1', 'h1', 'h2'], f: 'pump' }, { p: 'G', f: 'rainbow', mod: 'box' }],
    th: { g: '#c9f8dc', spots: ['#8fe3b3', '#ffb3d9', '#fff1a0'], belt: '#83509a', rail: '#ff9cc4', fr: '#9a55e0', ti: '#f8d8fb', tb: '#ffe0a4', bo: '#ff74a6', wa: '#ffd44f', ui: '#7436b8', ui2: '#451a78', sky: ['#c79bfa', '#fff0fb'], hill: '#a5ecc5', lid: '#f8466c', rib: '#fff0bf', hat: 'cap', dec: ['puff', 'puffb', 'shroom', 'balls', 'maca'] } },
  { name: 'Xứ Sở Kem', dif: 'Khó', dc: '#f0435f', tool: 'skate', map: ['SVVBB', 'SSVBB', 'LSVTT', 'LUUUT', 'LLLNN'],
    belt: [{ p: 'S', f: 'straw', mod: 'ice' }, { cut: ['B', 'N'], s: ['XX', 'XX', 'XX'], lines: ['h2', 'v1'], f: 'vani' }, { x: ['.X', 'XX'], f: 'soda' }, { p: 'L', f: 'oreo' }, { p: 'V', f: 'taro', mod: 'ice' }, { x: ['XX'], f: 'marsh' }, { cut: ['T', 'U'], s: ['XX..', '.X..', '.XXX'], lines: ['h1', 'h2', 'v1'], f: 'icem' }],
    th: { g: '#bfe6ff', spots: ['#fff', '#fff', '#e0f4ff'], belt: '#5a6ca4', rail: '#ffa3bf', fr: '#ff6f96', ti: '#ffe4ef', tb: '#fff5c4', bo: '#f5ab35', wa: '#ff9cc0', ui: '#2454b4', ui2: '#12307a', sky: ['#6fa9f2', '#e9f7ff'], hill: '#fff', lid: '#3bbff0', rib: '#fff', hat: 'santa', dec: ['pop', 'maca', 'snow', 'cone', 'pop'], fall: 1 } },
  { name: 'Dải Ngân Hà Kẹo', dif: 'Siêu khó', dc: '#a04de8', tool: 'wand', map: ['PPPOOO', 'PNNNOT', 'DDNCCT', 'DDUCTT', 'UUUCEE', 'BBBBEE'],
    belt: [{ p: 'N', f: 'neon' }, { cut: ['D', 'E'], s: ['XXXX', 'XXXX'], lines: ['v2'], f: 'galaxy' }, { p: 'O', f: 'mars' }, { x: ['XX', 'XX'], f: 'sun' }, { cut: ['P', 'B'], s: ['XXX.', 'X...', 'XXXX'], lines: ['h1', 'v2', 'h2'], f: 'nebula' }, { x: ['XX', 'X.'], f: 'moon' }, { p: 'C', f: 'comet', mod: 'bub' }, { cut: ['U', 'T'], s: ['....X', '..X.X', 'XXXXX'], lines: ['v2', 'v3', 'h2'], f: 'plum' }],
    th: { g: '#8a4fc9', spots: ['#fff', '#ffd23f', '#b98bff'], belt: '#4a2d78', rail: '#ff86d3', fr: '#ffb91f', ti: '#a367ea', tb: '#fbd5ff', bo: '#36dcb0', wa: '#ffaef0', ui: '#4a1f7c', ui2: '#2a0d50', sky: ['#33156b', '#c354ac'], hill: '#7a48c4', lid: '#ff6fd0', rib: '#fff04a', hat: 'ant', dec: ['planet', 'donut', 'lolly', 'rocket', 'wrap'], night: 1 } }
];
const cellsOf = (rows, ch = 'X') => { const o = []; rows.forEach((s, r) => [...s].forEach((c, i) => c === ch && o.push([r, i]))); return norm(o); };
const norm = cs => { const r0 = Math.min(...cs.map(c => c[0])), c0 = Math.min(...cs.map(c => c[1])); return cs.map(([r, c]) => [r - r0, c - c0]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); };
const key = cs => norm(cs).join('|');
function splitCells(cs, line) {
  const n = +line[1], ax = line[0] === 'h' ? 0 : 1, left = new Map(cs.map(c => [String(c), c])), out = [];
  while (left.size) { const st = [left.values().next().value], comp = []; left.delete(String(st[0]));
    while (st.length) { const c = st.pop(); comp.push(c); for (const [a, b] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) { const d = [c[0] + a, c[1] + b], k = String(d); if (left.has(k) && (c[ax] < n) === (d[ax] < n)) { left.delete(k); st.push(d); } } } out.push(comp); }
  return out;
}
const goodCut = (p, line) => splitCells(p.cells, line).map(key).sort().join('/') === p.parts.map(key).sort().join('/');
// Tìm cách lấp kín khay từ trạng thái hiện tại (dùng cho nút gợi ý)
function solve(R, C, filled, avail) {
  const F = filled.map(r => r.slice()), used = avail.map(() => 0), res = []; let steps = 0;
  const go = () => { let r = 0, c = 0; for (; r < R; r++) { for (c = 0; c < C; c++) if (!F[r][c]) break; if (c < C) break; }
    if (r === R) return true; if (++steps > 60000) return false; const tried = new Set();
    for (let i = 0; i < avail.length; i++) { if (used[i] || tried.has(avail[i].k)) continue; tried.add(avail[i].k); const cs = avail[i].cells, oc = c - cs[0][1];
      if (cs.every(([a, b]) => F[r + a] && F[r + a][oc + b] === 0)) { cs.forEach(([a, b]) => F[r + a][oc + b] = 1); used[i] = 1; res.push({ i, r, c: oc }); if (go()) return true; res.pop(); used[i] = 0; cs.forEach(([a, b]) => F[r + a][oc + b] = 0); } }
    return false; };
  return go() ? res : null;
}

// ───────── Âm thanh ─────────
let AC, master, sndOn = true, musicT = 0, beat = 0;
try { sndOn = localStorage.getItem('tkk-snd') !== '0'; } catch (e) {}
const VOL = .95;
function wake() { // iPhone chỉ cho phát tiếng khi nhấc tay (touchend/click), nên gọi lại ở mọi thao tác
  try {
    if (!AC) {
      if (navigator.audioSession) navigator.audioSession.type = 'playback'; // vẫn có tiếng khi iPhone gạt nút im lặng
      AC = new (window.AudioContext || window.webkitAudioContext)();
      const lim = AC.createDynamicsCompressor(); master = AC.createGain(); master.gain.value = sndOn ? VOL : 0; master.connect(lim); lim.connect(AC.destination);
    }
    if (AC.state !== 'running') AC.resume().catch(() => {});
  } catch (e) {}
}
for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(ev, wake, { capture: true, passive: true });
const note = (f, t = 0, d = .15, v = .2, type = 'sine', f2) => { if (!AC || AC.state !== 'running') return; const o = AC.createOscillator(), g = AC.createGain(), s = Math.max(AC.currentTime, 0) + t; o.type = type; o.frequency.setValueAtTime(f, s); if (f2) o.frequency.exponentialRampToValueAtTime(f2, s + d); g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(v, s + .012); g.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(g).connect(master); o.start(s); o.stop(s + d + .02); };
const hiss = (d = .3, v = .2, f = 1500) => { if (!AC || AC.state !== 'running') return; const n = AC.sampleRate * d | 0, b = AC.createBuffer(1, n, AC.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = AC.createBufferSource(), q = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = f; g.gain.value = v; s.connect(q).connect(g).connect(master); s.start(); };
const SFX = {
  pick: () => note(420, 0, .12, .25, 'sine', 760), place: () => { note(300, 0, .1, .3, 'triangle', 180); note(784, .07, .16, .16); note(1047, .14, .2, .16); },
  no: () => { note(300, 0, .14, .16, 'triangle', 220); note(230, .13, .2, .16, 'triangle', 160); }, splash: () => { hiss(.45, .5, 900); note(500, .05, .3, .15, 'sine', 1300); },
  saw: () => { for (let i = 0; i < 5; i++) setTimeout(() => hiss(.12, .3, 2600 + i * 200), i * 150); }, pop: () => { note(900, 0, .09, .35, 'sine', 200); hiss(.08, .3, 3000); }, crack: () => { hiss(.12, .5, 4200); note(1900, 0, .08, .1, 'square', 900); },
  giggle: () => [880, 1100, 900, 1200, 980].forEach((f, i) => note(f, i * .07, .07, .12, 'triangle', f * 1.2)), magic: () => [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => note(f, i * .07, .3, .14)),
  win: () => [[523, 0], [659, .13], [784, .26], [1047, .39], [784, .56], [1047, .68]].forEach(([f, t]) => { note(f, t, .3, .2, 'triangle'); note(f / 2, t, .3, .12); }), jump: () => note(300, 0, .22, .2, 'sine', 800), thud: () => note(160, 0, .16, .45, 'sine', 70)
};
const TUNE = [523, 0, 659, 784, 0, 659, 587, 0, 523, 0, 587, 659, 0, 440, 392, 0, 440, 0, 523, 659, 0, 587, 523, 0, 587, 659, 587, 0, 392, 0, 0, 0], BASS = [262, 220, 175, 196];
setInterval(() => { if (!AC || !sndOn || document.hidden || AC.state !== 'running') return; if (musicT < AC.currentTime) musicT = AC.currentTime + .05; while (musicT < AC.currentTime + .4) { const d = musicT - AC.currentTime, n = TUNE[beat % 32]; if (n) note(n, d, .22, .09, 'triangle'); if (beat % 4 === 0) note(BASS[(beat / 8 | 0) % 4] / 2, d, .35, .13, 'triangle'); musicT += .21; beat++; } }, 120);

// ───────── Dựng cảnh 3D ─────────
let R;
try { R = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true }); } catch (e) { $('iris').className = 'open'; $('tip').hidden = false; $('tip').textContent = 'Máy này chưa mở được đồ họa 3D (WebGL). Hãy thử trình duyệt khác nhé.'; throw e; }
R.outputEncoding = THREE.sRGBEncoding; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .5, 160), hemi = new THREE.HemisphereLight('#ffffff', '#ffd9ec', .6), sun = new THREE.DirectionalLight('#fff4e0', .55);
sun.position.set(-7, 16, 5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 45 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; sun.shadow.radius = 4;
scene.add(hemi, sun, sun.target);
let world = null, W = 1, Hh = 1, port = false, L = {}, view = { pos: V(0, 10, 10), at: V() }, want = { pos: V(0, 10, 10), at: V() };
let st = null, lvl = 0, mode = 'home', done = [], t = 0, tick = null, tweens = [], run = 0, mini = null;
try { done = JSON.parse(localStorage.getItem('tkk-done')) || []; } catch (e) {}
const tween = (d, f, ease = k => k * k * (3 - 2 * k)) => new Promise(r => tweens.push({ d, f, ease, r, k: 0 })), wait = d => tween(d, () => {});
const bounce = k => k < .7 ? (k / .7) ** 2 : 1 - Math.sin((k - .7) / .3 * Math.PI) * .12;
// hạt giấy màu, vụn kẹo
const PN = 260, parts = [], pm = new THREE.InstancedMesh(G.box, new THREE.MeshStandardMaterial({ roughness: .6 }), PN), dm = new THREE.Object3D(), col = new THREE.Color();
pm.frustumCulled = false; for (let i = 0; i < PN; i++) { pm.setColorAt(i, col.set('#fff')); pm.setMatrixAt(i, dm.matrix.makeScale(0, 0, 0)); } scene.add(pm); let pi = 0;
function burst(p, n, colors, o = {}) { if (calm) n = n / 4 | 0; for (let i = 0; i < n; i++) { const q = parts[pi] = { x: p.x + rnd(-.3, .3), y: p.y, z: p.z + rnd(-.3, .3), vx: rnd(-1, 1) * (o.v || 3), vy: rnd(.5, 1) * (o.up || 6), vz: rnd(-1, 1) * (o.v || 3), s: rnd(.5, 1) * (o.s || .15), a: rnd(0, 6), life: o.life || 2.4, flat: o.flat, g: o.g || 11 }; pm.setColorAt(pi, col.set(pick(colors))); pi = (pi + 1) % PN; q.y0 = o.y0 ?? .2; } pm.instanceColor.needsUpdate = true; }
const party = p => burst(p, 60, CANDY, { flat: 1, up: 12, v: 4, s: .22, life: 3.5, g: 9 });

const makeSky = th => canvasTex(16, 256, g => { const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, th.sky[0]); q.addColorStop(.62, th.sky[1]); g.fillStyle = q; g.fillRect(0, 0, 16, 256); });
function newWorld(th, side) {
  if (world) { freeTree(world); scene.remove(world); } if (scene.background && scene.background.dispose) scene.background.dispose();
  tweens = []; parts.length = 0; tick = null; mini = null; run++; world = new THREE.Group(); scene.add(world); $('says').textContent = ''; $('hand').hidden = true; clearCuts();
  scene.background = makeSky(th); document.documentElement.style.setProperty('--ui', th.ui); document.documentElement.style.setProperty('--ui2', th.ui2);
  hemi.groundColor.set(th.g);
  const gt = canvasTex(512, 512, g => { g.fillStyle = th.g; g.fillRect(0, 0, 512, 512); if (th.night) for (const [x, y, c] of [[130, 140, '#c45fd6'], [380, 350, '#5b5be0'], [390, 90, '#6d38b8'], [110, 400, '#6d38b8']]) { const q = g.createRadialGradient(x, y, 5, x, y, 120); q.addColorStop(0, c + '99'); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(0, 0, 512, 512); }
    for (let i = 0; i < 46; i++) { const x = rnd(20, 492), y = rnd(20, 492), c = pick(th.spots); if (th.fall && i < 12) { g.strokeStyle = c; g.lineWidth = 3; for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; g.beginPath(); g.moveTo(x - Math.cos(a) * 11, y - Math.sin(a) * 11); g.lineTo(x + Math.cos(a) * 11, y + Math.sin(a) * 11); g.stroke(); } } else if (th.night || th.sea) dot(g, x, y, rnd(1, 4), c); else if (i % 5 === 0) { g.strokeStyle = c; g.lineWidth = 3; g.beginPath(); for (let k = 0; k < 11; k += .3) g.lineTo(x + Math.cos(k) * k, y + Math.sin(k) * k); g.stroke(); } else { g.strokeStyle = c; g.lineWidth = 5; g.lineCap = 'round'; const a = rnd(0, 6); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9); g.stroke(); } } });
  gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(9, 9);
  const gr = mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshStandardMaterial({ map: gt, roughness: .9 }), 0, 0, 0, 1, 1, 1, world); gr.rotation.x = -Math.PI / 2; gr.castShadow = false; gr.userData.own = 1;
  if (side) { for (const [x, s] of [[-19, 9], [-6, 7], [8, 9], [21, 7]]) { const h = mesh(G.ball, M(th.hill, { roughness: 1 }), x, -.5, -30, s, s * .28, 4, world); h.castShadow = false; }
    if (!th.night) for (const [x, y] of [[-9, 10], [9, 11.5], [0, 14], [-17, 13], [18, 9]]) for (const [a, b, c] of [[0, 0, 1], [1.1, -.2, .75], [-1.1, -.2, .8], [.4, .4, .7]]) { const m = mesh(G.ball, M('#fff', { roughness: 1, emissive: '#665' }), x + a, y + b, -26, c, c, c, world); m.castShadow = false; }
    else { for (let i = 0; i < 70; i++) mesh(G.pearl, lazy('stm', () => new THREE.MeshBasicMaterial({ color: '#fff' })), rnd(-20, 20), rnd(3, 18), -28, .06, .06, .06, world).castShadow = false; mesh(G.ball, lazy('moon', () => new THREE.MeshBasicMaterial({ color: '#ffedb0' })), 7, 9, -27, 1.3, 1.3, 1.3, world).castShadow = false; } }
}
function fitCam(b, elev, top = .8) { // đặt máy quay để vùng b=[x0,x1,z0,z1] nằm gọn trong khung
  const c = cam.clone(), dir = V(0, Math.sin(elev), Math.cos(elev)), at = V((b[0] + b[1]) / 2, 0, (b[2] + b[3]) / 2), v = V();
  for (let d = 6; d < 90; d *= 1.03) { let n0 = 9, n1 = -9; c.position.copy(at).addScaledVector(dir, d); c.lookAt(at); c.updateMatrixWorld(); let ok = true; for (const x of [b[0], b[1]]) for (const z of [b[2], b[3]]) { v.set(x, 0, z).project(c); if (Math.abs(v.x) > .97) ok = false; n0 = Math.min(n0, v.y); n1 = Math.max(n1, v.y); }
    if (ok && n1 - n0 < .95 + top) { const sh = ((n1 + n0) / 2 - (top - .95) / 2) * d * Math.tan(Math.PI / 12) / Math.sin(elev); at.z -= sh; return { pos: at.clone().addScaledVector(dir, d), at }; } }
  return { pos: V(0, 40, 20), at };
}
const sideCam = (w, y = 2.4) => { const d = Math.max(w / Math.tan(Math.PI / 12) / cam.aspect, 14); return { pos: V(0, y + 1.6 + d * .05, d), at: V(0, y, 0) }; };
const setCam = (c, now) => { want = c; if (now) view = { pos: c.pos.clone(), at: c.at.clone() }; };
const proj = v => { const q = v.clone().project(cam); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * Hh]; };
function say(text, p, c = '#fff') { const e = document.createElement('div'), [x, y] = proj(p); e.className = 'say big'; e.textContent = text; e.style.color = c; $('says').replaceChildren(e); const w = e.offsetWidth / 2 + 6; e.style.left = Math.min(W - w * 2, Math.max(6, x - w)) + 'px'; e.style.top = Math.max(64, y - 20) + 'px'; setTimeout(() => e.remove(), 1700); }
const tip = s => { $('tip').hidden = !s; if (s) $('tip').textContent = s; };

// ───────── Màn xếp kẹo ─────────
function layout() { // vị trí khay, thớt, bát theo màn hình ngang/dọc
  const m = LV[lvl].map, rows = m.length, cols = m[0].length, s = 5 / Math.max(rows, cols);
  L = port ? { b: [-3.45, 3.45, -5.9, 7.5], tray: V(0, 0, -.35), table: V(-1.15, 0, 5.2), tw: 4.1, td: 4.1, bowl: V(2.25, 0, 5.35), br: 1.02, belt: -4.75, right: 2.35, gap: 2.2, vis: 3 }
    : { b: [-8.3, 8.6, -6.3, 4.5], tray: V(-4.7, 0, .75), table: V(1.35, 0, .7), tw: 5, td: 5, bowl: V(6.4, 0, 0), br: 1.75, belt: -4.45, right: 5.4, gap: 3.3, vis: 4 };
  Object.assign(L, { s, rows, cols, home: fitCam(L.b, 1.12, port ? .84 : .82), zoom: fitCam(port ? [-3.4, 2.4, 2.4, 7.6] : [-2.6, 5.2, -2.6, 3.8], 1.12, .74) });
}
function buildLevel() {
  const lv = LV[lvl], th = lv.th; layout(); const { s, rows, cols } = L, X = L.tray.x, Z = L.tray.z, w = cols * s, h = rows * s;
  // băng chuyền
  mesh(G.box, M(th.belt, { roughness: .8 }), 0, .02, L.belt, 60, .1, 2, world); for (const k of [-1, 1]) { mesh(G.box, th.rail, 0, .2, L.belt + k * 1.12, 60, .4, .26, world); const im = new THREE.InstancedMesh(G.pearl, M('#fff'), 60), m = new THREE.Matrix4(); for (let i = 0; i < 60; i++) im.setMatrixAt(i, m.makeScale(.06, .05, .06).setPosition(-18 + i * .62, .41, L.belt + k * 1.12)); im.frustumCulled = false; world.add(im); }
  st.arrows = []; const am = M(new THREE.Color(th.belt).lerp(new THREE.Color('#fff'), .22).getStyle()); for (let i = 0; i < 16; i++) { const g = new THREE.Group(); for (const k of [-1, 1]) { const b = mesh(G.box, am, 0, 0, k * .19, .55, .02, .15, g); b.rotation.y = k * .8; b.castShadow = false; } g.position.set(-16 + i * 2, .08, L.belt); world.add(g); st.arrows.push(g); }
  // khay
  mesh(G.box, M(th.ti), X, .05, Z, w, .12, h, world); const gl = M(new THREE.Color(th.ti).lerp(new THREE.Color(th.night ? '#5a2ba6' : '#c98a9c'), th.night ? .8 : .28).getStyle()); for (let i = 1; i < cols; i++) mesh(G.box, gl, X - w / 2 + i * s, .115, Z, .06, .02, h, world); for (let i = 1; i < rows; i++) mesh(G.box, gl, X, .115, Z - h / 2 + i * s, w, .02, .06, world);
  for (const k of [-1, 1]) { const a = mesh(G.rod, th.fr, X + k * (w / 2 + .16), .28, Z, .2, h + .3, .2, world); a.rotation.x = Math.PI / 2; const b = mesh(G.rod, th.fr, X, .28, Z + k * (h / 2 + .16), .2, w + .3, .2, world); b.rotation.z = Math.PI / 2; for (const j of [-1, 1]) mesh(G.ball, th.rail, X + k * (w / 2 + .16), .32, Z + j * (h / 2 + .16), .3, .3, .3, world); }
  // bóng ô gợi vị trí
  st.ghost = []; for (let i = 0; i < 9; i++) { const m = mesh(G.box, lazy('gh', () => new THREE.MeshBasicMaterial({ color: '#ffc21a', transparent: true, opacity: .8, depthWrite: false })), 0, .15, 0, s * .9, .04, s * .9, world); m.castShadow = m.receiveShadow = false; m.visible = false; st.ghost.push(m); }
  // thớt
  const bx = new THREE.Shape(), a = L.tw / 2, b = L.td / 2, q = .25; bx.moveTo(-a + q, -b); bx.lineTo(a - q, -b); bx.quadraticCurveTo(a, -b, a, -b + q); bx.lineTo(a, b - q); bx.quadraticCurveTo(a, b, a - q, b); bx.lineTo(-a + q, b); bx.quadraticCurveTo(-a, b, -a, b - q); bx.lineTo(-a, -b + q); bx.quadraticCurveTo(-a, -b, -a + q, -b);
  const tb = mesh(new THREE.ExtrudeGeometry(bx, { depth: .14, bevelSize: .05, bevelThickness: .05, bevelSegments: 2 }), th.tb, L.table.x, .05, L.table.z, 1, 1, 1, world); tb.rotation.x = -Math.PI / 2; tb.userData.own = 1;
  const lm = M(new THREE.Color(th.tb).lerp(new THREE.Color('#a04a20'), .2).getStyle()); [-.36, -.18, 0, .18, .36].forEach((k, i) => mesh(G.box, lm, L.table.x + (i % 2 ? .3 : -.3), .245, L.table.z + k * L.td, L.tw * .78, .01, .04, world).castShadow = false);
  // bát tắm
  const r = L.br, B = new THREE.Group(); B.position.copy(L.bowl); world.add(B); mesh(G.cyl, th.bo, 0, .3, 0, r * .95, .6, r * .95, B); const rim = mesh(G.thin, th.bo, 0, .62, 0, r, r, r * 1.6, B); rim.rotation.x = Math.PI / 2; mesh(G.cyl, M(th.wa, { roughness: .15 }), 0, .6, 0, r * .92, .06, r * .92, B); const nf = 15; for (let i = 0; i < nf; i++) { const a = i * TAU / nf; mesh(G.ball, '#fffaf3', Math.cos(a) * r * .85, .66, Math.sin(a) * r * .85, r * (.1 + (i % 3) * .025), r * .1, r * (.1 + (i % 3) * .025), B); }
  // dụng cụ
  if (lv.tool) { const g = st.tool = new THREE.Group(); TOOL[lv.tool](g); st.toolHome = port ? V(L.table.x + .2, .25, L.table.z + 2.15) : V(L.table.x + .4, .1, L.table.z + 3.05); g.position.copy(st.toolHome); g.scale.setScalar(port ? .75 : 1); world.add(g); }
  // trang trí
  const D = port ? [[-2.3, -6.9, .7], [2.5, -7, .7], [-3.2, 2.7, .5], [3, 2.8, .6], [2.6, 7.1, .5]] : [[-5.6, -6.7, .75], [6, -6.8, .8], [-8.3, 3.4, 1], [7.7, 3.4, 1], [-1.4, 4.2, .6]];
  th.dec.forEach((k, i) => deco(k, D[i][0], 0, D[i][1], D[i][2], world));
  if (th.sea) { const wv = new THREE.Shape(), e = port ? 7.7 : 4.5; wv.moveTo(-30, -e); for (let x = -30; x <= 30; x += .5) wv.lineTo(x, -e + Math.sin(x * .8) * .28); wv.lineTo(30, -e - 20); wv.lineTo(-30, -e - 20); const ge = new THREE.ShapeGeometry(wv); for (const [c, y, o] of [['#fff', .02, 0], ['#7fe9f7', .03, .22], ['#4fd3ea', .04, .8]]) { const m = mesh(ge, M(c, { roughness: .3 }), 0, y, o, 1, 1, 1, world); m.rotation.x = -Math.PI / 2; m.castShadow = false; m.userData.own = 1; } }
  if (th.fall) { st.flakes = []; for (let i = 0; i < 40; i++) { const m = mesh(G.pearl, M('#fff'), rnd(-9, 9), rnd(0, 9), rnd(-7, 7), .06, .06, .06, world); m.castShadow = false; st.flakes.push(m); } }
  setCam(L.home, true); aimSun(0, port ? 1 : -.5);
}
const aimSun = (x, z) => { sun.target.position.set(x, 0, z); sun.position.set(x - 7, 16, z + 5); };
function makePiece(o) { const g = new THREE.Group(); const p = { ...o, g, mood: '', blink: rnd(1, 5), ph: rnd(0, 6), wob: 0, to: V(), sc: 1 }; dress(p); world.add(g); return p; }
function dress(p) { // dựng (lại) hình dáng theo trạng thái
  if (p.b) { freeTree(p.b); p.g.remove(p.b); }
  p.b = makeBody(p.cells, p.mod === 'box' ? 'mystery' : p.f, LV[lvl].th.hat); p.g.add(p.b); [p.h, p.w] = dims(p.cells);
  if (p.mod === 'ice') { const m = mesh(G.box, lazy('ice', () => new THREE.MeshStandardMaterial({ color: '#bfeaff', transparent: true, opacity: .5, roughness: .05, depthWrite: false })), 0, .42, 0, p.w + .35, .84, p.h + .35, p.b); m.castShadow = false; m.renderOrder = 4; p.shell = m; }
  if (p.mod === 'bub') { const r = Math.hypot(p.w, p.h) / 2 + .15, m = mesh(G.ball, lazy('bub', () => new THREE.MeshStandardMaterial({ color: '#d8f6ff', transparent: true, opacity: .34, roughness: 0, depthWrite: false })), 0, .4, 0, r, r * .8, r, p.b); m.castShadow = false; m.renderOrder = 4; const s = mesh(G.ball, lazy('shine', () => new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .8 })), -r * .4, .4 + r * .6, -r * .4, r * .16, r * .06, r * .1, p.b); s.castShadow = false; p.shell = m; }
  p.mood = ''; mood(p, p.mod === 'ice' ? 'scared' : 'awake');
}
const mood = (p, m) => { if (p.mood !== m) { p.mood = m; setMood(p.b, m); } }, flash = (p, m, d) => { p.fl = d; mood(p, m); };
function startLevel(i, saved) {
  lvl = i; mode = 'play'; show(); $('end').hidden = true; newWorld(LV[i].th); st = { pcs: [], belt: [], filled: 0, idle: 0, taught: false };
  buildLevel(); const lv = LV[i], rank = {};
  lv.belt.forEach(b => { const cells = b.p ? cellsOf(lv.map, b.p) : cellsOf(b.x || b.s), p = makePiece({ cells, f: b.f, mod: b.mod, extra: !!b.x, lines: b.lines, parts: b.cut && b.cut.map(c => cellsOf(lv.map, c)), loc: 'belt' }); st.pcs.push(p); st.belt.push(p); });
  st.belt.forEach((p, k) => { arrange1(p, k); p.g.position.copy(p.to); p.g.position.x -= 16 + k; p.g.scale.setScalar(p.sc); });
  progress(); $('ln').textContent = 'Màn ' + (i + 1);
  const c = $('card'); c.innerHTML = `<p class="big">Màn ${i + 1}</p><div>${lv.name}</div><span style="background:${lv.dc}">${lv.dif}</span>`; c.hidden = false; const r = run; tip('');
  wait(2).then(() => { if (r === run) { c.hidden = true; guide(); if (i === 0) hint(true); } });
}
// Mỗi bạn kẹo tự chạy tới chỗ của mình
function arrange1(p, k) {
  const s = L.s; p.hide = false;
  if (p.loc === 'belt') { k = k ?? st.belt.indexOf(p); p.sc = Math.min(port ? .5 : .62, (port ? 1.7 : 2.3) / p.w, 1.45 / p.h); if (p.mod === 'giant') p.sc = Math.min(.8, 1.5 / p.h); p.to.set(L.right - k * L.gap, .12, L.belt); }
  if (p.loc === 'tray') { p.sc = s; p.to.set(L.tray.x + (p.c + p.w / 2 - L.cols / 2) * s, .12, L.tray.z + (p.r + p.h / 2 - L.rows / 2) * s); p.hide = true; }
  if (p.loc === 'bowl') { const b = st.pcs.filter(q => q.loc === 'bowl'), i = b.indexOf(p), n = b.length, r = L.br; p.sc = r * (n > 2 ? .62 : .8) / Math.max(p.w, p.h, 2) * (n > 1 ? .95 : 1.15); const a = i * TAU / n + 2.8, d = n < 2 ? 0 : r * .45; p.to.set(L.bowl.x + Math.cos(a) * d, .58, L.bowl.z + Math.sin(a) * d * .85); }
  if (p.loc === 'table') { const b = st.pcs.filter(q => q.loc === 'table'), i = b.indexOf(p), tw = L.tw - .9, td = L.td - .9;
    if (b.length < 2) { p.sc = Math.min(s, tw / p.w, td / p.h) * (p.mod === 'giant' ? [1.5, 1.3, 1.15][p.hits || 0] : 1); p.to.set(L.table.x, .24, L.table.z); }
    else { const wide = b[0].w + b[1].w > b[0].h + b[1].h, one = wide ? tw / 2 : td / 2; p.sc = Math.min(s, (wide ? one : tw) / p.w * .92, (wide ? td : one) / p.h * .84); const o = (i ? 1 : -1) * one * .56; p.to.set(L.table.x + (wide ? o : 0), .24, L.table.z + (wide ? 0 : o)); } }
}
const arrange = () => { st.pcs.forEach(p => p !== drag?.p && arrange1(p)); };
const grid = skip => { const g = Array.from({ length: L.rows }, () => Array(L.cols).fill(0)); st.pcs.forEach(p => { if (p.loc === 'tray' && p !== skip) p.cells.forEach(([r, c]) => g[p.r + r][p.c + c] = 1); }); return g; };
const fits = (g, p, r, c) => p.cells.every(([a, b]) => g[r + a] && g[r + a][c + b] === 0);
function progress() { const n = grid().flat(), f = n.filter(Boolean).length / n.length; st.filled = f; const i = $('bar').firstElementChild; i.style.width = f * 100 + '%'; i.style.background = f === 1 ? '#4ff08a' : '#ffc93c'; $('num').textContent = Math.round(f * 100) + '%'; }
const busyTable = () => st.pcs.find(p => p.loc === 'table' && (p.mod || p.parts));
function setLoc(p, loc, r, c) { if (p.loc === 'belt' && loc !== 'belt') st.belt.splice(st.belt.indexOf(p), 1); if (loc === 'belt' && p.loc !== 'belt') st.belt.unshift(p); p.loc = loc; p.r = r; p.c = c; }
function snapSpot(p, x, z) { const s = L.s, g = grid(p), r0 = (z - L.tray.z) / s + L.rows / 2 - p.h / 2, c0 = (x - L.tray.x) / s + L.cols / 2 - p.w / 2; let best = null, bd = .95; for (let r = 0; r <= L.rows - p.h; r++) for (let c = 0; c <= L.cols - p.w; c++) { const d = Math.hypot(r - r0, c - c0); if (d < bd && fits(g, p, r, c)) { bd = d; best = { r, c }; } } return best; }
const inTray = (x, z) => Math.abs(x - L.tray.x) < L.cols * L.s / 2 + .4 && Math.abs(z - L.tray.z) < L.rows * L.s / 2 + .4;
const over = (x, z) => inTray(x, z) ? 'tray' : Math.hypot(x - L.bowl.x, z - L.bowl.z) < L.br + .45 ? 'bowl' : Math.abs(x - L.table.x) < L.tw / 2 + .4 && Math.abs(z - L.table.z) < L.td / 2 + .4 ? 'table' : Math.abs(z - L.belt) < 1.3 ? 'belt' : '';
const up = (p, y = 1.4) => p.to.clone().add(V(0, y, -.6));
function toTable(p) {
  const n = st.pcs.filter(q => q.loc === 'table' && q !== p);
  if (n.length >= 2 || (n.length && (busyTable() || p.mod || p.parts))) { say('Thớt đang bận!', V(L.table.x, 1, L.table.z), '#ffd1e3'); SFX.no(); return false; }
  setLoc(p, 'table'); arrange(); SFX.thud();
  if (p.mod === 'ice') say('Đóng băng rồi!', up(p), '#a8ecff'); if (p.mod === 'giant') say('Ôi, to quá!', up(p), '#ffdf4a'); if (p.mod === 'box') say('Hộp bí ẩn!', up(p), '#ffdf4a'); if (p.mod === 'bub') say('Tớ biết bay nè!', up(p), '#ffdf4a');
  if (p.mod === 'box') { const r = run; wait(.7).then(() => r === run && p.mod === 'box' && p.loc === 'table' && poke(p)); }
  return true;
}
function drop(p, x, z) {
  const o = over(x, z), from = p.loc;
  if (o === 'tray') {
    if (p.mod) { if (p.loc === 'table' || !toTable(p)) SFX.no(); if (p.loc === 'table') say('Giúp tớ trên thớt trước nhé!', V(L.table.x, 1.2, L.table.z - 1.5), '#fff'); }
    else { const s = snapSpot(p, x, z);
      if (s) { setLoc(p, 'tray', s.r, s.c); SFX.place(); arrange(); p.wob = 1; flash(p, 'happy', 1); say(FL[p.f].n + '!', up(p, .8)); burst(p.to.clone().setY(.6), 8, [FL[p.f].c, '#fff'], { s: .1, up: 4, life: .8 }); st.taught = true; progress(); if (st.filled === 1) return win(); }
      else { SFX.no(); say('Úi, chưa vừa!', V(x, 1, z), '#ff9cc4'); flash(p, 'wow', .8); } }
  } else if (o === 'bowl') { if (from !== 'bowl') { setLoc(p, 'bowl'); SFX.splash(); arrange(); flash(p, 'happy', 2); say('Đi tắm thôi!', up(p), '#a8ecff'); burst(L.bowl.clone().setY(.8), 22, [LV[lvl].th.wa, '#fff'], { s: .14, up: 6, v: 2, life: .9 }); } }
  else if (o === 'table') { if (from !== 'table') toTable(p); } else if (o === 'belt' && from !== 'belt') { setLoc(p, 'belt'); SFX.thud(); }
  arrange(); progress(); guide();
}
function poke(p) { // chạm vào một bạn kẹo
  if (st.won || st.cutting) return; p.wob = 1;
  if (p.loc === 'belt') { toTable(p); arrange(); return guide(); }
  if (p.loc !== 'table' || !p.mod) { SFX.giggle(); flash(p, p.loc === 'tray' ? 'awake' : 'happy', 1.1); if (p.loc !== 'tray') say(p.loc === 'bowl' ? 'Mát quá!' : pick(['Hi hi! Nhột quá!', 'Cù lét nè!', 'Khúc khích!']), up(p), '#ff9cc4'); return; }
  p.hits = (p.hits || 0) + 1; const mid = p.to.clone().setY(.8);
  if (p.mod === 'ice') { SFX.crack(); burst(mid, 14, ['#d8f4ff', '#fff', '#a6dcf7'], { s: .2, up: 5, life: 1 }); if (p.hits < 3) p.shell.scale.multiplyScalar(.96); else { p.mod = null; dress(p); flash(p, 'happy', 1.6); SFX.magic(); say('Phù! Cảm ơn nhé!', up(p), '#ffdf4a'); } }
  else if (p.mod === 'giant') { note(700 - p.hits * 120, 0, .2, .3, 'sine', 300); if (p.hits >= 3) { p.mod = null; flash(p, 'happy', 1.6); SFX.magic(); say('Vừa xinh rồi!', up(p), '#ffdf4a'); burst(mid, 20, CANDY, { life: 1.2 }); } arrange1(p); }
  else if (p.mod === 'bub') { p.mod = null; SFX.pop(); dress(p); flash(p, 'wow', 1); say('BỤP!', up(p), '#a8ecff'); burst(mid, 18, ['#dff8ff', '#fff'], { s: .12, life: .8 }); }
  else if (p.mod === 'box') { p.mod = null; SFX.magic(); dress(p); flash(p, 'happy', 2); say('SIÊU HIẾM!', up(p), '#ffdf4a'); party(mid); }
  guide();
}
// ── Cắt ──
let cutUI = [];
function clearCuts() { cutUI = []; $('cuts').innerHTML = ''; $('cutb').innerHTML = ''; }
function showCuts(p) {
  clearCuts(); const one = p.lines.length === 1;
  p.lines.forEach((ln, i) => { const b = document.createElement('button'); b.className = 'cut'; b.id = 'cut' + i; b.textContent = one ? '' : 'ABC'[i]; if (one) b.innerHTML = '<svg viewBox="0 0 24 24" width="26" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.500 7.500L20 18M8.500 16.500L20 6"/></svg>'; b.setAttribute('aria-label', one ? 'Cắt' : 'Cắt theo đường ' + 'ABC'[i]); b.style.background = ['#f2546b', '#3b9fe8', '#ef8a2c'][i]; b.onclick = () => doCut(p, ln);
    $('cutb').append(b); const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = '<path stroke="#2a1540" stroke-width="9" stroke-linecap="round"/><path stroke="#fff" stroke-width="4.500" stroke-dasharray="12 7"/>'; $('cuts').append(g); cutUI.push({ p, ln, b, g }); });
}
function lineEnds(p, ln) { const n = +ln[1], s = p.g.scale.x, o = p.g.position, y = o.y + TH * s; return ln[0] === 'h' ? [V(o.x - (p.w / 2 + .35) * s, y, o.z + (n - p.h / 2) * s), V(o.x + (p.w / 2 + .75) * s, y, o.z + (n - p.h / 2) * s)] : [V(o.x + (n - p.w / 2) * s, y, o.z + (p.h / 2 + .4) * s), V(o.x + (n - p.w / 2) * s, y, o.z - (p.h / 2 + .8) * s)]; }
async function doCut(p, ln) {
  if (st.cutting) return;
  if (!goodCut(p, ln)) { SFX.giggle(); p.wob = 1; flash(p, 'wow', 1.2); say('Đường này chưa hợp, nhìn khay nhé!', up(p), '#ff9cc4'); return; }
  const r = run, T = st.tool, [a, b] = lineEnds(p, ln), s0 = T.scale.x; st.cutting = true; clearCuts(); tip(''); flash(p, 'scared', 9); say('Nhẹ tay thôi nhé!', up(p));
  const from = T.position.clone(), rot = ln[0] === 'h' ? 0 : -Math.PI / 2, off = V(ln[0] === 'h' ? .7 : 0, .25, ln[0] === 'h' ? 0 : .7);
  await tween(.6, k => { T.position.lerpVectors(from, b.clone().add(off), k); T.position.y += Math.sin(k * Math.PI) * 1.2; T.rotation.y = rot * k; T.scale.setScalar(s0 * (1 - .15 * k)); });
  SFX.saw(); await tween(1, k => { T.position.lerpVectors(b, a, k).add(off); const w = Math.sin(k * 40) * .1; ln[0] === 'h' ? T.position.z += w * .3 : T.position.x += w * .3; T.position.y += w; if (Math.random() < .5) burst(b.clone().lerp(a, k), 1, [FL[p.f].c, FL[p.f].c, '#fff'], { s: .16, up: 4, v: 1.6, life: 5, y0: .3 }); });
  if (r !== run) return;
  const comps = splitCells(p.cells, ln); st.pcs.splice(st.pcs.indexOf(p), 1); freeTree(p.b); world.remove(p.g);
  comps.sort((x, y) => Math.min(...x.map(c => c[0] + c[1])) - Math.min(...y.map(c => c[0] + c[1]))).forEach(cs => { const mr = Math.min(...cs.map(c => c[0])), mc = Math.min(...cs.map(c => c[1])), q = makePiece({ cells: norm(cs), f: p.f, loc: 'table' }), s = p.g.scale.x; q.g.scale.setScalar(s); q.g.position.set(p.g.position.x + (mc + q.w / 2 - p.w / 2) * s, .24, p.g.position.z + (mr + q.h / 2 - p.h / 2) * s); flash(q, 'dizzy', 1.6); q.wob = 1; st.pcs.push(q); });
  SFX.pop(); arrange(); const at = T.position.clone();
  await tween(.6, k => { T.position.lerpVectors(at, st.toolHome, k); T.position.y += Math.sin(k * Math.PI) * 1.2; T.rotation.y = rot * (1 - k); T.scale.setScalar(s0 * (.85 + .15 * k)); });
  st.cutting = false; guide();
}
// Lời nhắc theo tình huống
function guide() {
  if (mode !== 'play' || st.won) return; const p = busyTable(); clearCuts(); setCam(p && !drag ? L.zoom : L.home);
  if (p && !drag && p.parts) showCuts(p);
  tip(p ? p.parts ? (p.lines.length > 1 ? 'Cắt đường nào? A, B hay C?' : 'Bạn này to quá! Bấm kéo để cắt đôi') : { ice: 'Chạm 3 lần để phá băng', giant: 'Chạm 3 lần cho nhỏ lại', bub: 'Chạm để nổ bong bóng', box: 'Chạm để mở hộp' }[p.mod]
    : st.filled < .01 ? 'Kéo các bạn kẹo vào khay cho thật kín' : st.pcs.some(q => q.loc === 'belt') && !st.bathed && LV[lvl].belt.some(b => b.x) && st.belt[0]?.extra ? 'Bạn nào thừa thì cho đi tắm nhé' : '');
}
function hint(auto) {
  if (mode !== 'play' || st.won || st.cutting) return; const b = busyTable();
  const avail = []; st.pcs.forEach(p => { if (p.loc === 'tray') return; const ac = p.loc !== 'belt' || st.belt.indexOf(p) < L.vis; (p.parts || [p.cells]).forEach(cs => avail.push({ p, cells: cs, k: key(cs), ac, ex: p.extra ? 1 : 0 })); });
  avail.sort((a, b) => a.ex - b.ex); const sol = solve(L.rows, L.cols, grid(), avail);
  if (b) { if (b.parts) { const u = cutUI.find(u => goodCut(b, u.ln)); if (u) { u.b.classList.remove('hot'); void u.b.offsetWidth; u.b.classList.add('hot'); } say('Thử đường này xem!', up(b), '#ffdf4a'); } else hand(b.to, b.to); return; }
  if (!sol) { const home = p => { const q = {}; LV[lvl].map.forEach((row, r) => [...row].forEach((ch, c) => (q[ch] = q[ch] || []).push([r, c]))); return Object.values(q).some(cs => key(cs) === key(p.cells) && Math.min(...cs.map(c => c[0])) === p.r && Math.min(...cs.map(c => c[1])) === p.c); }; const w = st.pcs.find(p => p.loc === 'tray' && !home(p)); if (w) { w.wob = 1; flash(w, 'wow', 1.5); say('Thử dời bạn này xem!', up(w), '#ffdf4a'); hand(w.to, L.table); } return; }
  const go = sol.find(s => avail[s.i].ac); if (!go) { const e = st.belt[0]; if (e) { hand(e.to, L.bowl); say('Bạn này thừa, đi tắm nhé!', up(e), '#ffdf4a'); } return; }
  const { p, cells } = avail[go.i]; if (p.mod || p.parts) { hand(p.to, L.table); return; }
  const s = L.s, [h, w] = dims(cells); st.ghost.forEach((m, i) => { m.visible = i < cells.length; if (m.visible) m.position.set(L.tray.x + (go.c + cells[i][1] + .5 - L.cols / 2) * s, .15, L.tray.z + (go.r + cells[i][0] + .5 - L.rows / 2) * s); }); st.gt = 3.4;
  hand(p.to, V(L.tray.x + (go.c + w / 2 - L.cols / 2) * s, .3, L.tray.z + (go.r + h / 2 - L.rows / 2) * s));
}
let hd = null; const hand = (a, b) => { hd = { a: a.clone(), b: b.clone(), k: 0, n: 2 }; $('hand').hidden = false; };
const noHand = () => { hd = null; $('hand').hidden = true; if (st) { st.gt = 0; st.ghost?.forEach(m => m.visible = false); } };

async function win() {
  st.won = true; clearCuts(); tip(''); noHand(); setCam(L.home); const r = run, th = LV[lvl].th, w = L.cols * L.s + .9, h = L.rows * L.s + .9, g = new THREE.Group();
  if (!done.includes(lvl)) done.push(lvl); try { localStorage.setItem('tkk-done', JSON.stringify(done)); } catch (e) {}
  await wait(.8); if (r !== run) return; mesh(G.box, th.lid, 0, 0, 0, w, .55, h, g); mesh(G.box, th.rib, 0, .02, 0, w + .03, .56, .55, g); mesh(G.box, th.rib, 0, .02, 0, .55, .56, h + .03, g); for (const s of [-1, 1]) { const b = mesh(G.thin, th.rib, s * .5, .42, 0, .5, .3, 1.6, g); b.rotation.set(Math.PI / 2 - .35, 0, s * .2); } mesh(G.ball, th.rib, 0, .42, 0, .24, .2, .24, g); world.add(g);
  await tween(.8, k => { g.position.set(L.tray.x - (1 - k) * 2, .85 + (1 - k) * 8, L.tray.z); g.rotation.z = (1 - k) * .5; }, bounce); if (r !== run) return; SFX.thud(); SFX.win(); party(V(L.tray.x, 1.2, L.tray.z)); party(V(L.table.x, .5, L.table.z)); await wait(.5); if (r !== run) return; party(L.bowl.clone().setY(1));
  finish('Hoàn hảo!', [['Đi tiếp nào!', next], ['Chơi lại', () => go(() => startLevel(lvl))]]);
}
function finish(title, btns) { $('says').textContent = ''; $('end').hidden = false; $('end').firstElementChild.textContent = title; const d = $('end').lastElementChild; d.innerHTML = ''; btns.forEach(([s, f]) => { const b = document.createElement('button'); b.textContent = s; b.onclick = f; d.append(b); }); tip(''); }
const next = () => go(() => lvl === 0 ? stackGame() : lvl === 2 ? hideGame() : lvl === 3 ? skateGame() : lvl === 4 ? thanks() : startLevel(lvl + 1));
let going = false; function go(f) { if (going) return; going = true; $('iris').className = ''; setTimeout(() => { $('card').hidden = $('end').hidden = true; drag = null; f(); keep(); setTimeout(() => { $('iris').className = 'open'; going = false; }, 80); }, calm ? 30 : 580); }

// ───────── Kéo thả ─────────
let drag = null; const ray = new THREE.Raycaster(), pl = new THREE.Plane(V(0, 1, 0), 0), v2 = new THREE.Vector2();
const ground = (e, y) => { v2.set(e.clientX / W * 2 - 1, 1 - e.clientY / Hh * 2); ray.setFromCamera(v2, cam); pl.constant = -y; return ray.ray.intersectPlane(pl, V()) || V(); };
const cv = $('c');
cv.addEventListener('pointerdown', e => {
  if (mini) return mini.tap && mini.tap(e); if (mode !== 'play' || !st || st.won || st.cutting || drag) return; st.idle = 0; noHand();
  let best = null, bd = 1; for (const p of st.pcs) { const s = p.g.scale.x, q = ground(e, p.g.position.y + .3 * s), lim = Math.max(.66 * s, p.loc === 'tray' ? 0 : port ? .62 : .72); for (const [r, c] of p.cells) { const d = Math.hypot(q.x - p.g.position.x - (c + .5 - p.w / 2) * s, q.z - p.g.position.z - (r + .5 - p.h / 2) * s) / lim; if (d < bd) { bd = d; best = p; } } }
  if (!best) return; try { cv.setPointerCapture(e.pointerId); } catch (x) {} const q = ground(e, .9), s = L.s / best.g.scale.x;
  drag = { p: best, id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, ox: (best.g.position.x - q.x) * s, oz: (best.g.position.z - q.z) * s - (e.pointerType === 'touch' ? .7 : .15) }; best.wob = .6;
});
cv.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return; if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 9) return; const p = drag.p;
  if (!drag.moved) { drag.moved = true; SFX.pick(); mood(p, 'wow'); p.fl = 0; clearCuts(); if (want === L.zoom) setCam(L.home); }
  const q = ground(e, .9); p.to.set(q.x + drag.ox, .95, q.z + drag.oz); p.sc = L.s; p.hide = false;
  const s = !p.mod && inTray(p.to.x, p.to.z) ? snapSpot(p, p.to.x, p.to.z) : null; st.ghost.forEach((m, i) => { m.visible = !!s && i < p.cells.length; if (m.visible) m.position.set(L.tray.x + (s.c + p.cells[i][1] + .5 - L.cols / 2) * L.s, .15, L.tray.z + (s.r + p.cells[i][0] + .5 - L.rows / 2) * L.s); }); st.gt = 9;
});
const release = e => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; st.ghost.forEach(m => m.visible = false); if (e.type === 'pointercancel') { arrange(); return guide(); } if (d.moved) { const q = ground(e, .9); drop(d.p, q.x + d.ox, q.z + d.oz); } else poke(d.p); };
cv.addEventListener('pointerup', release); cv.addEventListener('pointercancel', release);

// ───────── Sân khấu và trò chơi nhỏ ─────────
function actor(rows, f, hat, x, z, s = 1) { const g = new THREE.Group(), inn = new THREE.Group(), b = makeBody(cellsOf(rows), f, hat), u = b.userData; b.rotation.x = Math.PI / 2; b.position.set(0, u.h / 2 + .28, -.26); inn.add(b); g.add(inn); g.position.set(x, 0, z); g.scale.setScalar(s); world.add(g); setMood(b, 'happy'); return { g, inn, b, w: u.w * s, h: (u.h + .28) * s, ph: rnd(0, 6) }; }
function stage(i) { const th = LV[i].th; newWorld(th, true); const x = port ? 3.4 : 7; th.dec.forEach((k, j) => deco(k, [-x, x, -x - 2.2, x + 2, x * .45][j], 0, [-4, -5, -7, -3, -9][j], 1.1, world)); aimSun(0, 0); }
const boogie = a => { const k = Math.abs(Math.sin(t * 3.2 + a.ph)); a.inn.position.y = calm ? 0 : k * .35; a.inn.rotation.z = calm ? 0 : Math.sin(t * 3.2 + a.ph) * .07; const q = 1 - Math.max(0, .18 - k) * .6; a.inn.scale.set(2 - q, q, 1); a.inn.rotation.y = Math.sin(t * 1.3 + a.ph) * .3; };
function home() {
  mode = 'home'; show(); stage(0); const P = port ? [[['XX', 'XX'], 'milk', 'leaf', -1.75, 0, .85], [['X', 'X'], 'orange', 'flower', 0, .9, .95], [['XX', 'XX'], 'cookie', 'cap', 1.75, 0, .85], [['X', 'X', 'X'], 'taro', 'santa', -1, -2.6, .95], [['X', 'X', 'X'], 'galaxy', 'ant', 1.4, -2.6, .95]]
    : [[['XX', 'XX'], 'milk', 'leaf', -4.7, 0, 1], [['X', 'X'], 'orange', 'flower', -2.5, .5, 1.05], [['XXX', 'XXX'], 'berry', 'leaf', 0, 0, .95], [['XX', 'XX'], 'cookie', 'cap', 2.9, .4, 1], [['X', 'X', 'X'], 'galaxy', 'ant', 5.1, 0, 1]];
  const A = P.map(p => actor(...p)); tick = () => A.forEach(boogie); setCam(sideCam(port ? 3.1 : 7, port ? 1.7 : 2.1), true); let k = 0; mini = { tap() { SFX.giggle(); const a = A[k++ % A.length]; burst(a.g.position.clone().setY(a.h), 14, CANDY, { flat: 1 }); } }; lvBtns();
}
function lvBtns() { $('lv').innerHTML = LV.map((l, i) => `<button id="lv${i}" style="background:${l.th.ui}" class="${done.includes(i) ? 'ok' : ''}" aria-label="Màn ${i + 1}: ${l.name}${done.includes(i) ? ', đã xong' : ''}">${i + 1}</button>`).join(''); LV.forEach((l, i) => $('lv' + i).onclick = () => go(() => startLevel(i))); const n = LV.findIndex((l, i) => !done.includes(i)); $('play').onclick = () => go(() => startLevel(Math.max(n, 0))); }
const contin = i => [['Màn tiếp theo', () => go(() => startLevel(i))]];
// 1. Xếp chồng
function stackGame() {
  mode = 'mini'; show('Xếp chồng'); stage(0); const S = [[['XXX'], 'dark'], [['XX', 'XX'], 'milk'], [['XX'], 'berry'], [['XX', 'XX'], 'mint'], [['XX'], 'milk']], base = actor(S[0][0], S[0][1], 'leaf', 0, 0, 1.1); let tower = [base], y = base.h, x0 = 0, cur = null, n = 1, stt = 'swing', vy = 0; const r = run;
  const camUp = () => setCam(sideCam(port ? 3.6 : 7, Math.max(3.6, y * .5 + 2))); camUp(); setCam(want, true);
  const spawn = () => { cur = actor(S[n][0], S[n][1], 'leaf', 0, 0, 1); cur.y = y + 3; stt = 'swing'; setMood(cur.b, 'awake'); tip('Chạm để thả bạn kẹo xuống'); }; spawn();
  mini = { tap() { if (stt === 'swing') { stt = 'fall'; vy = 0; SFX.jump(); setMood(cur.b, 'wow'); tip(''); } } };
  tick = dt => { tower.forEach((a, i) => { if (!a.fall) a.inn.rotation.z = Math.sin(t * 2 + i) * .02 * i; });
    if (stt === 'swing') { cur.g.position.set(Math.sin(t * 1.7) * (port ? 2 : 3.4), cur.y, 0); }
    if (stt === 'fall') { vy -= 22 * dt; cur.g.position.y += vy * dt; if (cur.g.position.y <= y) { const top = tower[tower.length - 1], dx = Math.abs(cur.g.position.x - top.g.position.x);
      if (dx < Math.max(.75, top.w * .42)) { cur.g.position.y = y; y += cur.h; tower.push(cur); setMood(cur.b, 'happy'); SFX.thud(); SFX.place(); burst(cur.g.position.clone(), 12, CANDY); n++; camUp();
        if (n < S.length) { say(pick(['Giỏi quá!', 'Đứng vững nào!', 'Cao nữa lên!']), V(0, y + .5, 0), '#ffdf4a'); spawn(); } else { stt = 'end'; tip(''); say('Cao quá trời!', V(0, y + 1, 0), '#ffdf4a'); SFX.win(); party(V(0, y, 1)); tower.forEach(a => setMood(a.b, 'scared')); wait(1.8).then(() => { if (r !== run) return; say('Úi da!', V(0, 4, 0), '#ff9cc4'); SFX.jump(); tower.slice(1).forEach((a, i) => { const p = a.g.position.clone(), tx = (i % 2 ? 1 : -1) * (port ? 1.2 + i * .4 : 2.6 + i * 1); a.fall = 1; setMood(a.b, 'dizzy'); tween(.9, k => { a.g.position.set(p.x + (tx - p.x) * k, p.y * (1 - k * k) + Math.sin(k * Math.PI) * .5, k * (.5 + i * .4)); a.g.rotation.z = -Math.sign(tx) * k * TAU; }, k => k).then(() => { SFX.thud(); setTimeout(() => setMood(a.b, 'happy'), 900); }); }); setCam(sideCam(port ? 3.6 : 7, 2.4)); wait(1.7).then(() => r === run && finish('Vui quá!', contin(1))); }); } }
      else { SFX.no(); say('Trượt rồi, thử lại nhé!', V(0, y + 1, 0), '#ff9cc4'); setMood(cur.b, 'dizzy'); stt = 'miss'; const c = cur, p = c.g.position.clone(), d = Math.sign(p.x - top.g.position.x) || 1; tween(.7, k => { c.g.position.set(p.x + d * k * 2, p.y * (1 - k * k), k); c.g.rotation.z = -d * k * 5; }, k => k).then(() => { if (r !== run) return; world.remove(c.g); freeTree(c.g); spawn(); }); } } } };
}
// 2. Ai đang trốn?
function hideGame() {
  mode = 'mini'; show('Trốn tìm'); stage(2); const r = run, gap = port ? 2.15 : 3.6, sz = port ? 1.7 : 2.2, C = ['#8a45d6', '#ff5d8f', '#2fa8dc'], who = [[['XX', 'XX'], 'waffle'], [['X', 'X'], 'matcha'], [['XX', 'XX'], 'velvet']]; let round = 0, open = false, boxes, hid;
  setCam(sideCam(port ? 3.4 : 7.4, 2.2), true);
  boxes = C.map((c, i) => { const g = new THREE.Group(), lid = new THREE.Group(); mesh(G.box, c, 0, sz * .42, 0, sz, sz * .84, sz, g); mesh(G.box, '#fff1c4', 0, sz * .42, 0, sz * .2, sz * .85, sz * 1.02, g); mesh(G.box, c, 0, 0, 0, sz * 1.1, sz * .2, sz * 1.1, lid); mesh(G.box, '#fff1c4', 0, .01, 0, sz * .2, sz * .21, sz * 1.12, lid); for (const s of [-1, 1]) mesh(G.thin, '#fff1c4', s * sz * .14, sz * .22, 0, sz * .14, sz * .14, sz * .2, lid); lid.position.y = sz * .92; g.add(lid); g.position.x = (i - 1) * gap; world.add(g); return { g, lid }; });
  const play = async () => { open = false; tip('Nhìn kỹ xem bạn ấy trốn ở hộp nào'); hid = pick(boxes); const a = actor(who[round][0], who[round][1], 'cap', hid.g.position.x, 0, port ? .75 : .95); hid.a = a; const y1 = sz * 1.1;
    await tween(.5, k => { hid.lid.position.y = sz * .92 + k * 3.2; }); a.g.position.y = y1 + 1; await tween(1, k => { a.g.position.y = y1 + Math.abs(Math.sin(k * TAU)) * .5; }); if (r !== run) return; SFX.jump(); setMood(a.b, 'awake'); await tween(.4, k => { a.g.position.y = y1 * (1 - k); a.g.scale.setScalar((port ? .75 : .95) * (1 - k * .4)); }); a.g.visible = false; await tween(.35, k => { hid.lid.position.y = sz * .92 + (1 - k) * 3.2; }); if (r !== run) return; SFX.thud();
    for (let i = 0; i < 3 + round * 2; i++) { const [p, q] = [...boxes].sort(() => Math.random() - .5), x = p.g.position.x, y = q.g.position.x; note(500 + i * 60, 0, .1, .15); await tween(.62 - round * .1, k => { p.g.position.x = x + (y - x) * k; q.g.position.x = y + (x - y) * k; p.g.position.z = Math.sin(k * Math.PI) * 2.3; q.g.position.z = -Math.sin(k * Math.PI) * 2.3; }); if (r !== run) return; } open = true; tip('Ai đang trốn? Chạm vào hộp nhé!'); };
  mini = { async tap(e) { if (!open) return; ground(e, 0); const b = boxes.map(b => ({ b, h: ray.intersectObject(b.g, true)[0] })).filter(o => o.h).sort((p, q) => p.h.distance - q.h.distance)[0]?.b; if (!b) return; open = false;
    if (b !== hid) { SFX.no(); say('Không có ai ở đây!', V(b.g.position.x, sz * 1.7, 0), '#ff9cc4'); await tween(.5, k => { b.g.rotation.z = Math.sin(k * 25) * .06 * (1 - k); b.lid.position.y = sz * .92 + Math.sin(k * Math.PI) * 1; }); open = true; return; }
    const a = b.a, s1 = port ? .75 : .95; tip(''); SFX.magic(); a.g.visible = true; a.g.position.x = b.g.position.x; setMood(a.b, 'happy'); party(V(b.g.position.x, sz, 1)); say('Ú òa!', V(b.g.position.x, sz * 2.3, 0), '#ffdf4a'); await tween(.7, k => { b.lid.position.y = sz * .92 + Math.sin(k * Math.PI * .5) * 3; a.g.position.y = k * sz * .95; a.g.scale.setScalar(s1 * (.6 + .4 * k)); }); await tween(1, k => { a.g.position.y = sz * .95 + Math.abs(Math.sin(k * TAU)) * .7; }); if (r !== run) return;
    const tx = (round - 1) * gap; SFX.jump(); await tween(.7, k => { a.g.position.x = b.g.position.x + (tx - b.g.position.x) * k; a.g.position.y = sz * .95 * (1 - k) + Math.sin(k * Math.PI) * 2; a.g.position.z = 2.6 * k; b.lid.position.y = sz * .92 + 3 * (1 - k); }); if (r !== run) return; found.push(a); if (++round < 3) play(); else { SFX.win(); wait(.8).then(() => r === run && finish('Tìm thấy hết rồi!', contin(3))); } } };
  const found = []; tick = () => found.forEach(boogie); play();
}
// 3. Trượt băng
function skateGame() {
  mode = 'mini'; show('Trượt băng'); stage(3); setCam(sideCam(port ? 3.6 : 7.4, 2.2), true); const r = run, X = port ? -1.6 : -3.4, a = actor(['XX', 'XX'], 'straw', 'santa', X, 0, port ? .8 : 1), obs = []; let y = 0, vy = 0, n = 0, ok = 0, tm = 1.4, dz = 0, end = false; const N = 7; a.b.rotation.z = 0;
  mesh(G.box, M('#e6f7ff', { roughness: .1 }), 0, .01, 0, 60, .03, 2.6, world); tip('Chạm để nhảy qua kẹo'); mini = { tap() { if (y <= .01 && !end) { vy = 9.6; SFX.jump(); } } };
  tick = dt => { if (y > 0 || vy > 0) { vy -= 21 * dt; y = Math.max(0, y + vy * dt); if (!y) { vy = 0; burst(V(X, .1, .5), 5, ['#fff'], { up: 2, s: .1, life: .5 }); } } a.g.position.y = y; dz -= dt; a.inn.rotation.y = .5 + Math.sin(t * 3) * .1 + (dz > 0 ? dz * 6 : 0); a.inn.rotation.z = -.12 + Math.sin(t * 6) * .04; if (dz < 0 && !end) setMood(a.b, y > 0 ? 'wow' : 'happy');
    if (!end && n < N && (tm -= dt) < 0) { tm = rnd(1.7, 2.5); const o = deco(['wrap', 'pop', 'maca'][n % 3], port ? 6 : 10, 0, 0, .85, world); obs.push({ o }); n++; }
    for (const b of obs) { b.o.position.x -= (port ? 3.6 : 5.4) * dt; const d = Math.abs(b.o.position.x - X); if (!b.hit && d < .85 && y < .55) { b.hit = 1; dz = 1; setMood(a.b, 'dizzy'); SFX.no(); say('Ôi, trơn quá!', V(X, 3.6, 0), '#ff9cc4'); burst(b.o.position.clone().setY(.5), 10, CANDY); } if (!b.p && b.o.position.x < X - 1) { b.p = 1; if (!b.hit) { ok++; SFX.place(); say(pick(['Hay quá!', 'Siêu ghê!', 'Nhảy giỏi quá!']), V(X, 3.8, 0), '#ffdf4a'); } if (++done2 === N) { end = true; tip(''); setMood(a.b, 'happy'); SFX.win(); party(V(0, 2, 1)); wait(1).then(() => r === run && finish(`Nhảy qua ${ok}/${N}!`, [...contin(4), ['Trượt lại', () => go(skateGame)]])); } } } if (end) boogie(a); };
  let done2 = 0;
}
function thanks() {
  mode = 'mini'; show('Chúc mừng'); stage(4); const P = [[['X', 'X', 'X'], 'dark', 'leaf'], [['XX', 'XX'], 'kiwi', 'flower'], [['X', 'X'], 'pump', 'cap'], [['XX', 'XX'], 'rainbow', 'ant'], [['XX', 'XX'], 'straw', 'santa'], [['X', 'X'], 'sun', 'ant'], [['X', 'X', 'X'], 'taro', 'santa']];
  const A = P.map((p, i) => port ? actor(...p, [-2.1, 0, 2.1, -2.7, -.9, 1, 2.6][i], i < 3 ? 1 : -2.4, .8) : actor(...p, (i - 3) * 2.15, i % 2 ? .4 : 0, .95)); setCam(sideCam(port ? 3.4 : 8, 2.2), true); let k = 0; tick = dt => { A.forEach(boogie); if ((k -= dt) < 0) { k = 2.2; party(V(rnd(-4, 4), 1, -1)); } }; mini = { tap: () => SFX.giggle() }; SFX.win(); finish('Cảm ơn bạn đã chơi!', [['Về trang chính', () => go(home)]]);
}

// ───────── Thanh nút, vòng lặp ─────────
function show(name) { const p = mode === 'play'; $('home').hidden = mode !== 'home'; $('pill').style.visibility = mode === 'home' ? 'hidden' : ''; $('bHome').style.visibility = mode === 'home' ? 'hidden' : ''; $('bHint').hidden = $('bRe').hidden = !p; $('bar').hidden = $('num').hidden = !p; $('pill').style.flex = p ? '' : '0 0 auto'; if (name) $('ln').textContent = name; tip(''); }
$('bHome').onclick = () => go(home); $('bRe').onclick = () => mode === 'play' && go(() => startLevel(lvl)); $('bHint').onclick = () => { noHand(); hint(); };
const sndUI = () => { $('bSnd').classList.toggle('off', !sndOn); $('bSnd').setAttribute('aria-pressed', sndOn); }; sndUI();
$('bSnd').onclick = () => { sndOn = !sndOn; if (master) master.gain.value = sndOn ? VOL : 0; if (sndOn) SFX.magic(); try { localStorage.setItem('tkk-snd', sndOn ? '1' : '0'); } catch (e) {} sndUI(); };
const zs = Array.from({ length: 10 }, () => { const s = new THREE.Sprite(zMat); s.renderOrder = 9; s.visible = false; scene.add(s); return s; });
function resize() { const op = port, w = innerWidth, h = innerHeight; if (!w || !h) return; W = w; Hh = h; port = W / Hh < .95; R.setSize(W, Hh, false); cam.aspect = W / Hh; cam.updateProjectionMatrix();
  if (mode === 'play' && st) { if (op !== port) { const keepP = st.pcs, o = st; keepP.forEach(p => world.remove(p.g)); newWorldKeep(o, keepP); } else { layout(); setCam(L.home, true); } drag = null; arrange(); guide(); } else if (mode === 'home' && world && op !== port) home(); }
function newWorldKeep(o, pcs) { const won = o.won; if (won) { startLevel(lvl); return; } newWorld(LV[lvl].th); st = o; st.cutting = false; buildLevel(); pcs.forEach(p => { world.add(p.g); arrange1(p); p.g.position.copy(p.to); }); $('card').hidden = true; progress(); }
addEventListener('resize', resize);
function frame(dt, skip) {
  t += dt; for (const w of [...tweens]) { w.k = Math.min(1, w.k + dt / w.d); w.f(w.ease(w.k)); if (w.k === 1) { tweens = tweens.filter(x => x !== w); w.r(); } } const e = 1 - Math.exp(-dt * 11); if (tick) tick(dt);
  view.pos.lerp(want.pos, 1 - Math.exp(-dt * 5)); view.at.lerp(want.at, 1 - Math.exp(-dt * 5)); cam.position.copy(view.pos); cam.lookAt(view.at); cam.updateMatrixWorld(); let zi = 0;
  if (mode === 'play' && st) {
    st.arrows.forEach(a => { a.position.x += dt * .7; if (a.position.x > 16) a.position.x -= 32; }); st.flakes?.forEach(f => { f.position.y -= dt * .8; f.position.x += Math.sin(t + f.position.z) * dt * .3; if (f.position.y < 0) f.position.y = 9; });
    for (const p of st.pcs) { const dr = drag?.p === p && drag.moved, g = p.g; g.position.lerp(p.to, dr ? 1 - Math.exp(-dt * 26) : p.loc === 'belt' ? 1 - Math.exp(-dt * 5) : e); g.scale.setScalar(g.scale.x + (p.sc - g.scale.x) * e); p.b.userData.limbs.visible = !p.hide;
      p.wob = Math.max(0, p.wob - dt * 1.6); const q = Math.sin(p.wob * 20) * p.wob * .16, i = calm ? 0 : Math.sin(t * 4 + p.ph); p.b.scale.set(1 + q, 1 - q + (p.hide ? 0 : i * .03), 1 - q); p.b.rotation.y = p.hide ? 0 : (dr ? Math.sin(t * 14) * .05 : i * .05); p.b.position.y = p.loc === 'bowl' ? i * .06 : p.mod === 'bub' ? .3 + i * .12 : 0;
      if (p.fl > 0) { if ((p.fl -= dt) <= 0) p.fl = 0; } else if (!dr) mood(p, p.mod === 'ice' ? 'scared' : p.loc === 'tray' ? 'sleep' : p.loc === 'bowl' ? 'happy' : (p.blink = (p.blink + dt) % 6) < 1.4 ? 'happy' : 'awake');
      if (p.mood === 'sleep' && zi < 10 && !st.won) { const z = zs[zi++], k = (t * .5 + p.ph) % 1; z.visible = true; z.position.set(p.g.position.x + .35, .9 + k * .7, p.g.position.z - .3 - k * .5); z.scale.setScalar(.2 + k * .24); } }
    if (st.gt > 0 && (st.gt -= dt) <= 0) st.ghost.forEach(m => m.visible = false);
    if (!st.won && !drag && !st.cutting && !hd && $('card').hidden && (st.idle += dt) > 25) { st.idle = 0; if (!st.taught) hint(true); }
  }
  for (; zi < 10; zi++) zs[zi].visible = false;
  for (let i = 0; i < PN; i++) { const q = parts[i]; if (!q) { if (pm.userData[i]) { pm.userData[i] = 0; dm.scale.set(0, 0, 0); dm.updateMatrix(); pm.setMatrixAt(i, dm.matrix); } continue; } pm.userData[i] = 1; q.life -= dt; q.vy -= q.g * dt; if (q.flat) { q.vx *= .985; q.vz *= .985; q.vy = Math.max(q.vy, -3); } q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.y < q.y0) { q.y = q.y0; q.vx = q.vz = 0; q.vy = 0; } else q.a += dt * 6; const s = q.s * Math.min(1, Math.max(0, q.life * 3)); dm.position.set(q.x, q.y, q.z); dm.rotation.set(q.a, q.a * .7, 0); dm.scale.set(s, q.flat ? s * .15 : s, s * (q.flat ? .6 : 1)); dm.updateMatrix(); pm.setMatrixAt(i, dm.matrix); if (q.life <= 0) parts[i] = null; } pm.instanceMatrix.needsUpdate = true;
  for (const u of cutUI) { const [a, b] = lineEnds(u.p, u.ln).map(proj); for (const l of u.g.children) l.setAttribute('d', `M${a}L${b}`); u.b.style.transform = ''; u.b.style.left = b[0] + 'px'; u.b.style.top = b[1] + 'px'; }
  if (hd) { hd.k += dt / 1.5; if (hd.k > 1.15) { hd.k = 0; if (--hd.n < 1) { hd = null; $('hand').hidden = true; } } if (hd) { const k = Math.min(1, hd.k), s = k * k * (3 - 2 * k), [x, y] = proj(hd.a.clone().lerp(hd.b, s)); $('hand').style.transform = `translate(${x}px,${y}px) scale(${hd.k < .12 ? 1.15 : 1})`; } }
  if (!skip) R.render(scene, cam);
}
const hot = window.claude?.hot, keep = () => { try { hot?.snapshot(() => ({ lvl, play: mode === 'play' })); } catch (e) {} };
let last = 0; const loop = n => { requestAnimationFrame(loop); const dt = Math.min(.05, (n - last) / 1000 || 0); last = n; frame(dt); };
const start = d => { resize(); d?.play && LV[d.lvl] ? startLevel(d.lvl) : home(); keep(); requestAnimationFrame(loop); requestAnimationFrame(() => $('iris').className = 'open'); };
(document.fonts ? Promise.race([document.fonts.load('800 40px "Baloo 2"'), new Promise(r => setTimeout(r, 1200))]) : Promise.resolve()).catch(() => {}).then(() => hot?.ready ? hot.ready(start) : start(hot?.data));
window.__tkk = { LV, solve, cellsOf, key, goodCut, get st() { return st; }, get L() { return L; }, proj, start: startLevel, frame, stackGame, hideGame, skateGame, thanks, get mode() { return mode; } };
}
