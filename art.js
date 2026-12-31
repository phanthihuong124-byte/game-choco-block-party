// Hình ảnh: hương vị, khuôn mặt, khối kẹo, đồ trang trí
THREE.ColorManagement.legacyMode = false;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const mats = {};
const M = (c, o) => { const k = c + JSON.stringify(o || ''); return mats[k] || (mats[k] = new THREE.MeshStandardMaterial({ color: c, roughness: .42, ...o })); };
const canvasTex = (w, h, draw) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; return t;
};
const CANDY = ['#ff5d8f', '#ffd23f', '#4cc9f0', '#7ae582', '#b388ff', '#ff9f43'];
const dot = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
// số giả ngẫu nhiên cố định để hoa văn luôn giống nhau
const seeded = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scatter = (n, f) => { const r = seeded(77); for (let i = 0; i < n; i++) f(20 + (i % 4) * 64 + r() * 26, 20 + (i / 4 | 0) * (256 / Math.ceil(n / 4)) + r() * 24, r()); };

const DECO = {
  seg(g, f) { g.lineWidth = 12; g.strokeStyle = f.d; g.strokeRect(0, 0, 256, 256); g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 256); g.moveTo(0, 128); g.lineTo(256, 128); g.stroke();
    g.lineWidth = 5; g.strokeStyle = f.l; for (const x of [0, 128]) for (const y of [0, 128]) { g.beginPath(); g.moveTo(x + 14, y + 112); g.lineTo(x + 14, y + 14); g.lineTo(x + 112, y + 14); g.stroke(); } },
  spr(g) { g.lineCap = 'round'; g.lineWidth = 9; scatter(16, (x, y, r) => { g.strokeStyle = CANDY[r * 6 | 0]; const a = r * 40; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 15, y + Math.sin(a) * 15); g.stroke(); }); },
  chip(g, f) { scatter(12, (x, y, r) => { dot(g, x, y, 8 + r * 7, f.d); }); },
  stripe(g, f) { g.strokeStyle = f.d; g.lineWidth = 20; for (let x = 32; x < 256; x += 64) { g.beginPath(); for (let y = -8; y <= 264; y += 8) g.lineTo(x + Math.sin(y / 256 * TAU * 4) * 7, y); g.stroke(); } },
  ring(g, f) { g.strokeStyle = f.l; g.lineWidth = 8; for (const x of [64, 192]) for (const y of [64, 192]) { g.beginPath(); g.arc(x, y, 26, 0, TAU); g.stroke(); } },
  waffle(g, f) { g.strokeStyle = f.d; g.lineWidth = 7; for (let i = 0; i <= 256; i += 42.667) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); } },
  star(g, f) { scatter(12, (x, y, r) => dot(g, x, y, 2 + r * 5, f.l)); },
  galaxy(g) { for (const [x, y, c] of [[70, 70, '#a03c9c'], [190, 180, '#5b3fc0']]) { const q = g.createRadialGradient(x, y, 2, x, y, 66); q.addColorStop(0, c); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(0, 0, 256, 256); } scatter(16, (x, y, r) => dot(g, x, y, 2 + r * 3, '#fff')); },
  mystery(g) { g.fillStyle = '#ffd23f'; g.font = '800 92px "Baloo 2",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (const x of [64, 192]) for (const y of [64, 192]) g.fillText('?', x, y + 6); },
  rainbow(g) { const q = g.createLinearGradient(0, 0, 256, 256); ['#ffe14d', '#7be05b', '#3fc3f2', '#a879f5', '#ff72b0', '#ffe14d'].forEach((c, i) => q.addColorStop(i / 5, c)); g.fillStyle = q; g.fillRect(0, 0, 256, 256); }
};
// n: tên, c: màu, d: đậm, l: nhạt, t: hoa văn, p: viền kem, w: nét mặt sáng
const FL = {
  milk: { n: 'Sô-cô-la sữa', c: '#a5653a', d: '#7d4522', l: '#c58657', t: 'seg' },
  dark: { n: 'Sô-cô-la đen', c: '#5d3423', d: '#3d1f14', l: '#7e4c36', t: 'seg', w: 1 },
  berry: { n: 'Dâu cốm màu', c: '#ff8fb6', t: 'spr', p: 1 },
  mint: { n: 'Bạc hà sô-cô-la', c: '#5fdcae', d: '#4a2c20', t: 'chip' },
  rainbow: { n: 'Kẹo cầu vồng', c: '#ffd95a', t: 'rainbow', p: 1 },
  melon: { n: 'Thạch dưa hấu', c: '#3fc75d', d: '#1c8f42', t: 'stripe' },
  orange: { n: 'Thạch cam', c: '#ff9c2b', l: '#ffd58a', t: 'ring' },
  kiwi: { n: 'Thạch kiwi', c: '#9ada3a', d: '#3c5a14', t: 'chip' },
  blue: { n: 'Thạch việt quất', c: '#6f86f7', d: '#4157cf', t: 'chip' },
  lemon: { n: 'Thạch chanh', c: '#ffdc3e', l: '#fff6bd', t: 'ring' },
  cherry: { n: 'Thạch anh đào', c: '#f4545c', l: '#ff9aa0', t: 'star' },
  cookie: { n: 'Bánh quy sô-cô-la', c: '#d39a5c', d: '#5b331d', t: 'chip' },
  waffle: { n: 'Bánh quế', c: '#dd9444', d: '#b36b25', t: 'waffle' },
  matcha: { n: 'Bánh trà xanh', c: '#8fb944', d: '#e6f2c0', t: 'chip' },
  velvet: { n: 'Bánh nhung đỏ', c: '#d8303c', t: 'spr', p: 1 },
  pump: { n: 'Bánh quế bí đỏ', c: '#ff8235', d: '#d85e17', t: 'waffle' },
  butter: { n: 'Bánh bơ', c: '#f2c474', d: '#cf9641', t: 'chip' },
  straw: { n: 'Kem dâu', c: '#ff9dbb', d: '#e6466f', t: 'chip', p: 1 },
  taro: { n: 'Kem khoai môn', c: '#bd98f0', l: '#efe2ff', t: 'star', p: 1 },
  vani: { n: 'Kem vani', c: '#fbeaa6', t: 'spr', p: 1 },
  oreo: { n: 'Kem bánh quy đen', c: '#50475a', t: 'spr', p: 1, w: 1 },
  icem: { n: 'Kem bạc hà', c: '#7be8c8', d: '#4a2c20', t: 'chip', p: 1 },
  soda: { n: 'Kem soda', c: '#5dbdf5', l: '#d8f1ff', t: 'star', p: 1 },
  marsh: { n: 'Kẹo dẻo', c: '#ffe3ec', d: '#ff9dbb', t: 'chip', p: 1 },
  neon: { n: 'Kẹo neon', c: '#35e0ad', l: '#d6fff2', t: 'star' },
  mars: { n: 'Kẹo sao Hỏa', c: '#ff7440', d: '#cf4a1c', t: 'chip' },
  galaxy: { n: 'Kẹo ngân hà', c: '#3a2a78', t: 'galaxy', p: 1, w: 1 },
  nebula: { n: 'Kẹo tinh vân', c: '#ff74c4', t: 'spr', p: 1 },
  comet: { n: 'Kẹo sao chổi', c: '#4db8fb', l: '#e2f5ff', t: 'star' },
  moon: { n: 'Kẹo mặt trăng', c: '#f1ecff', d: '#c3b5ea', t: 'chip' },
  sun: { n: 'Kẹo mặt trời', c: '#ffd52e', d: '#f2a71b', t: 'chip' },
  plum: { n: 'Kẹo tiểu hành tinh', c: '#9a56f0', d: '#7434c8', t: 'chip' },
  mystery: { n: 'Hộp bí ẩn', c: '#7440dc', t: 'mystery', w: 1 }
};
const topMat = {};
function flavorMat(k) {
  if (topMat[k]) return topMat[k];
  const f = FL[k], map = canvasTex(256, 256, g => { g.fillStyle = f.c; g.fillRect(0, 0, 256, 256); DECO[f.t](g, f); });
  map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(f.t === 'rainbow' ? .2 : .5, f.t === 'rainbow' ? .2 : .5);
  return topMat[k] = [new THREE.MeshStandardMaterial({ map, roughness: .4 }), M(f.c)];
}
// Khuôn mặt
const faceMat = {};
function face(mood, light) {
  const k = mood + light; if (faceMat[k]) return faceMat[k];
  const map = canvasTex(256, 160, g => {
    const ink = light ? '#fff3e6' : '#33182a', L = 72, R = 184, y = 62; g.lineCap = g.lineJoin = 'round'; g.lineWidth = 9; g.strokeStyle = ink;
    const arc = (x, y, r, a, b) => { g.beginPath(); g.arc(x, y, r, a, b); g.stroke(); };
    g.fillStyle = '#ff5f8a88'; for (const x of [38, 218]) { g.beginPath(); g.ellipse(x, 96, 19, 12, 0, 0, TAU); g.fill(); }
    const smile = () => { g.fillStyle = light ? '#1d0b18' : ink; g.beginPath(); g.arc(128, 86, 24, 0, Math.PI); g.closePath(); g.fill(); g.stroke(); dot(g, 128, 104, 9, '#ff6f8f'); };
    const eye = (x, r) => { dot(g, x, y, r + 5, '#33182a'); dot(g, x, y, r, '#fff'); dot(g, x + 3, y + 3, r * .55, '#33182a'); dot(g, x + 7, y - 3, r * .2, '#fff'); };
    if (mood === 'happy') { arc(L, y + 8, 19, Math.PI * 1.1, TAU * .95); arc(R, y + 8, 19, Math.PI * 1.1, TAU * .95); smile(); }
    if (mood === 'awake') { eye(L, 21); eye(R, 21); arc(128, 84, 17, .15 * Math.PI, .85 * Math.PI); }
    if (mood === 'wow') { eye(L, 27); eye(R, 27); g.fillStyle = light ? '#1d0b18' : ink; g.beginPath(); g.ellipse(128, 106, 13, 17, 0, 0, TAU); g.fill(); g.stroke(); }
    if (mood === 'sleep') { arc(L, y - 4, 20, .1 * Math.PI, .9 * Math.PI); arc(R, y - 4, 20, .1 * Math.PI, .9 * Math.PI); arc(128, 86, 10, .1 * Math.PI, .9 * Math.PI); }
    if (mood === 'scared') { eye(L, 25); eye(R, 25); g.beginPath(); g.moveTo(98, 108); for (let i = 1; i < 7; i++) g.lineTo(98 + i * 10, i % 2 ? 97 : 110); g.stroke(); }
    if (mood === 'dizzy') { for (const x of [L, R]) { dot(g, x, y, 28, '#fff'); g.strokeStyle = '#33182a'; g.lineWidth = 6; g.beginPath(); for (let a = 0; a < 15; a += .3) g.lineTo(x + Math.cos(a) * a * 1.7, y + Math.sin(a) * a * 1.7); g.stroke(); } g.strokeStyle = ink; arc(128, 122, 15, 1.15 * Math.PI, 1.85 * Math.PI); }
  });
  return faceMat[k] = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
}
const G = {
  ball: new THREE.SphereGeometry(1, 20, 14), pearl: new THREE.SphereGeometry(1, 9, 7), cyl: new THREE.CylinderGeometry(1, 1, 1, 28), rod: new THREE.CylinderGeometry(1, 1, 1, 10),
  box: new THREE.BoxGeometry(1, 1, 1), plane: new THREE.PlaneGeometry(1, 1), cone: new THREE.ConeGeometry(1, 1, 24), dome: new THREE.SphereGeometry(1, 20, 10, 0, TAU, 0, Math.PI / 2),
  torus: new THREE.TorusGeometry(1, .42, 14, 32), thin: new THREE.TorusGeometry(1, .12, 8, 40)
};
function mesh(geo, mat, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx, parent) {
  const m = new THREE.Mesh(geo, typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = m.receiveShadow = true; if (parent) parent.add(m); return m;
}
// Đường viền của một khối nhiều ô
function outline(cells, inset) {
  const has = new Set(cells.map(String)), nx = {}, H = (r, c) => has.has(r + ',' + c);
  const e = (a, b, c, d) => nx[a + ',' + b] = [c, d];
  for (const [r, c] of cells) { if (!H(r - 1, c)) e(c, -r, c + 1, -r); if (!H(r, c + 1)) e(c + 1, -r, c + 1, -r - 1); if (!H(r + 1, c)) e(c + 1, -r - 1, c, -r - 1); if (!H(r, c - 1)) e(c, -r - 1, c, -r); }
  const s = Object.keys(nx)[0].split(',').map(Number), pts = []; let p = s;
  do { pts.push(p); p = nx[p]; } while (p[0] !== s[0] || p[1] !== s[1]);
  const n = pts.length, out = [];
  pts.forEach((q, i) => { const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], d1 = [q[0] - a[0], q[1] - a[1]], d2 = [b[0] - q[0], b[1] - q[1]];
    if (d1[0] !== d2[0] || d1[1] !== d2[1]) out.push({ x: q[0] + inset * (d1[1] + d2[1]), y: q[1] - inset * (d1[0] + d2[0]), d1, d2 }); });
  return out;
}
const dims = cells => [Math.max(...cells.map(a => a[0])) + 1, Math.max(...cells.map(a => a[1])) + 1];
const TH = .52;
// Tạo một bạn kẹo nằm trên mặt bàn (x: cột, z: hàng, y: lên)
function makeBody(cells, fk, hat) {
  const f = FL[fk], g = new THREE.Group(), [h, w] = dims(cells), ox = -w / 2, oz = -h / 2, sh = new THREE.Shape(), R = .17;
  outline(cells, .12).forEach((v, i) => { const a = [v.x - v.d1[0] * R, v.y - v.d1[1] * R]; i ? sh.lineTo(...a) : sh.moveTo(...a); sh.quadraticCurveTo(v.x, v.y, v.x + v.d2[0] * R, v.y + v.d2[1] * R); });
  const geo = new THREE.ExtrudeGeometry(sh, { depth: TH - .2, bevelEnabled: true, bevelSize: .09, bevelThickness: .1, bevelSegments: 4, curveSegments: 5 });
  geo.translate(ox, -oz, .1); geo.rotateX(-Math.PI / 2);
  const body = mesh(geo, flavorMat(fk), 0, 0, 0, 1, 1, 1, g); body.userData.own = 1;
  if (f.p) {
    const o = outline(cells, .15), pts = [];
    o.forEach((a, i) => { const b = o[(i + 1) % o.length], L = Math.hypot(b.x - a.x, b.y - a.y), n = Math.round(L / .2); for (let k = 0; k < n; k++) pts.push([a.x + (b.x - a.x) * k / n, a.y + (b.y - a.y) * k / n]); });
    const im = new THREE.InstancedMesh(G.pearl, M(fk === 'galaxy' ? '#cfc2ff' : '#fffaf2'), pts.length), m = new THREE.Matrix4();
    pts.forEach(([x, y], i) => im.setMatrixAt(i, m.makeScale(.1, .1, .1).setPosition(x + ox, TH - .02, -y + oz))); im.castShadow = true; im.frustumCulled = false; g.add(im);
  }
  const runs = r => { const cs = cells.filter(a => a[0] === r).map(a => a[1]).sort((a, b) => a - b), out = []; cs.forEach(c => { const l = out[out.length - 1]; l && l[1] === c - 1 ? l[1] = c : out.push([c, c]); }); return out; };
  let fr = 0, run = runs(0)[0];
  for (let r = 0; r < h; r++) { const q = runs(r).find(a => a[1] > a[0]); if (q) { fr = r; run = q; break; } }
  const fx = (run[0] + run[1] + 1) / 2 + ox, fw = run[1] > run[0] ? 1.25 : .8;
  const fm = new THREE.Mesh(G.plane, face('awake', f.w || 0)); fm.rotation.x = -Math.PI / 2; fm.scale.set(fw, fw * .625, 1); fm.position.set(fx, TH + .012, fr + .5 + oz); fm.renderOrder = 2; g.add(fm);
  const limbs = new THREE.Group(); g.add(limbs);
  const arm = (x, s) => { const a = mesh(G.rod, f.c, x + s * .1, .26, fr + .55 + oz, .06, .3, .06, limbs); a.rotation.z = Math.PI / 2; mesh(G.ball, f.c, x + s * .28, .26, fr + .5 + oz, .11, .11, .11, limbs); };
  arm(run[0] + ox, -1); arm(run[1] + 1 + ox, 1);
  const br = runs(h - 1)[0], bm = (br[0] + br[1] + 1) / 2 + ox, sp = br[1] > br[0] ? .42 : .2;
  for (const s of [-1, 1]) { const l = mesh(G.rod, f.c, bm + s * sp, .26, h + oz + .06, .075, .28, .075, limbs); l.rotation.x = Math.PI / 2; mesh(G.ball, f.c, bm + s * sp, .26, h + oz + .2, .1, .1, .1, limbs); }
  const tr = runs(0)[0], H = new THREE.Group(); H.position.set((tr[0] + tr[1] + 1) / 2 + ox - .12, .26, oz); limbs.add(H);
  if (hat === 'leaf') { const s = mesh(G.rod, '#4caf50', 0, 0, -.12, .035, .26, .035, H); s.rotation.x = Math.PI / 2; mesh(G.ball, '#58c85c', -.15, 0, -.3, .17, .05, .09, H).rotation.y = -.5; mesh(G.ball, '#58c85c', .15, 0, -.32, .17, .05, .09, H).rotation.y = .5; }
  if (hat === 'flower') { for (let i = 0; i < 5; i++) mesh(G.ball, '#fff', Math.cos(i * TAU / 5) * .12, .08, -.08 + Math.sin(i * TAU / 5) * .12, .09, .06, .09, H); mesh(G.ball, '#ffd23f', 0, .13, -.08, .07, .06, .07, H); }
  if (hat === 'cap') { const d = mesh(G.dome, '#ee3b3b', 0, 0, .03, .33, .34, .25, H); d.rotation.x = -Math.PI / 2; for (const [x, z] of [[0, -.18], [-.16, -.1], [.17, -.09]]) mesh(G.ball, '#fff', x, .17, z, .05, .05, .05, H); }
  if (hat === 'santa') { const d = mesh(G.cone, '#f0434f', 0, 0, -.18, .22, .36, .2, H); d.rotation.x = -Math.PI / 2; mesh(G.ball, '#fff', 0, 0, -.02, .27, .15, .08, H); mesh(G.ball, '#fff', 0, 0, -.38, .09, .09, .09, H); }
  if (hat === 'ant') for (const s of [-1, 1]) { const a = mesh(G.rod, '#ffd23f', s * .14, 0, -.14, .028, .32, .028, H); a.rotation.x = Math.PI / 2; mesh(G.ball, '#ffd23f', s * .14, 0, -.32, .08, .08, .08, H); }
  g.userData = { face: fm, limbs, light: f.w || 0, w, h };
  return g;
}
const setMood = (b, m) => { b.userData.face.material = face(m, b.userData.light); };
const freeTree = o => o.traverse(m => { if (m.userData.own && m.geometry) m.geometry.dispose(); if (m.isInstancedMesh) m.dispose(); });
const zMat = new THREE.SpriteMaterial({ map: canvasTex(64, 64, g => { g.font = '800 54px "Baloo 2",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 12; g.lineJoin = 'round'; g.strokeStyle = '#2a1540'; g.strokeText('z', 32, 32); g.fillStyle = '#fff'; g.fillText('z', 32, 32); }), depthTest: false, transparent: true });

// Đồ trang trí
const swirl = (a, b) => canvasTex(128, 128, g => { g.fillStyle = a; g.fillRect(0, 0, 128, 128); g.strokeStyle = b; g.lineWidth = 9; g.beginPath(); for (let t = 0; t < 21; t += .2) g.lineTo(64 + Math.cos(t) * t * 3, 64 + Math.sin(t) * t * 3); g.stroke(); });
const stripeTex = (a, b, n) => { const t = canvasTex(64, 64, g => { g.fillStyle = a; g.fillRect(0, 0, 64, 64); g.fillStyle = b; g.beginPath(); g.moveTo(0, 0); g.lineTo(32, 0); g.lineTo(64, 32); g.lineTo(64, 64); g.fill(); g.beginPath(); g.moveTo(0, 32); g.lineTo(32, 64); g.lineTo(0, 64); g.fill(); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(n, 1); return t; };
const T = {}; const lazy = (k, f) => T[k] || (T[k] = f());
const starShape = (() => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? .52 : 1; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } return new THREE.ExtrudeGeometry(s, { depth: .22, bevelSize: .1, bevelThickness: .1, bevelSegments: 3 }); })();
const DEC = {
  lolly(g, a = '#ff5d7e') { const m = lazy('lol' + a, () => new THREE.MeshStandardMaterial({ map: swirl('#fff', a), roughness: .3 })); const d = mesh(G.cyl, [M(a), m, m], 0, .9, 0, .9, .3, .9, g); d.rotation.x = 1.0; const s = mesh(G.rod, '#fff', 0, .2, 1.1, .08, 1.6, .08, g); s.rotation.x = 1.45; },
  blue(g) { DEC.lolly(g, '#4cc9f0'); },
  donut(g) { mesh(G.torus, '#e8b069', 0, .4, 0, .75, .75, .75, g).rotation.x = Math.PI / 2; mesh(G.torus, '#ff7fb5', 0, .52, 0, .74, .74, .72, g).rotation.x = Math.PI / 2; for (let i = 0; i < 14; i++) { const a = i * .9, r = .6 + (i % 3) * .14; const s = mesh(G.rod, CANDY[i % 6], Math.cos(a) * r, .84, Math.sin(a) * r, .035, .16, .035, g); s.rotation.set(1.57, 0, a * 3); } },
  cane(g) { const m = lazy('cane', () => new THREE.MeshStandardMaterial({ map: stripeTex('#fff', '#f0434f', 9), roughness: .3 })); class C extends THREE.Curve { getPoint(t, o = V()) { const L = 2.2, u = t * (L + 1.9); return u < L ? o.set(0, u, 0) : o.set(.6 - Math.cos((u - L) / .6) * .6, L + Math.sin((u - L) / .6) * .6, 0); } } const geo = lazy('caneG', () => new THREE.TubeGeometry(new C(), 40, .24, 12)); const c = mesh(geo, m, 0, .3, 1, 1, 1, 1, g); c.rotation.set(-1.25, 0, .35); },
  wrap(g, a = '#ffc52e') { mesh(G.ball, a, 0, .45, 0, .5, .45, .45, g); for (const s of [-1, 1]) { const c = mesh(G.cone, a === '#ffc52e' ? '#ff9f2e' : a, s * .68, .42, 0, .35, .5, .35, g); c.rotation.z = s * Math.PI / 2; } },
  brella(g) { for (let i = 0; i < 8; i++) { const geo = lazy('br' + i, () => new THREE.ConeGeometry(1.5, .7, 5, 1, false, i * TAU / 8, TAU / 8)); mesh(geo, i % 2 ? '#fff' : '#ff5d6c', 0, 1.3, 0, 1, 1, 1, g); } mesh(G.ball, '#ffd23f', 0, 1.7, 0, .12, .12, .12, g); mesh(G.rod, '#fff', 0, .6, 0, .06, 1.3, .06, g); },
  star(g) { const s = mesh(starShape, '#ff9257', 0, .1, 0, .7, .7, .7, g); s.rotation.x = -Math.PI / 2; for (let i = 0; i < 5; i++) mesh(G.ball, '#ffd9b0', Math.sin(i * TAU / 5) * .33, .32, Math.cos(i * TAU / 5) * .33, .06, .06, .06, g); },
  maca(g) { mesh(G.dome, '#ff9cc4', 0, .52, 0, .7, .4, .7, g); mesh(G.cyl, '#fff3f8', 0, .43, 0, .64, .2, .64, g); mesh(G.cyl, '#ff9cc4', 0, .18, 0, .7, .3, .7, g); },
  balls(g) { mesh(G.ball, '#ff4f7b', -.5, .5, .2, .5, .5, .5, g); mesh(G.ball, '#ffd23f', .1, .5, -.5, .5, .5, .5, g); mesh(G.ball, '#52d273', .55, .5, .3, .5, .5, .5, g); },
  puff(g, a = '#ff9ccb') { mesh(G.rod, '#fff', 0, .5, 0, .1, 1.1, .1, g); for (const [x, y, z, r] of [[0, 1.5, 0, .62], [-.5, 1.25, .1, .45], [.5, 1.3, .1, .47], [.1, 1.2, .45, .45], [-.1, 1.95, 0, .42], [.35, 1.75, .25, .36], [-.35, 1.75, .2, .36]]) mesh(G.ball, M(a, { roughness: .9 }), x, y, z, r, r, r, g); },
  puffb(g) { DEC.puff(g, '#9fd0ff'); },
  shroom(g) { mesh(G.cyl, '#fff2dc', 0, .35, 0, .26, .7, .26, g); mesh(G.dome, '#ee4040', 0, .6, 0, .75, .6, .75, g); for (let i = 0; i < 5; i++) mesh(G.ball, '#fff', Math.cos(i * 1.25) * .5, .93, Math.sin(i * 1.25) * .5, .11, .09, .11, g); },
  snow(g) { mesh(G.ball, '#fff', 0, .6, 0, .7, .65, .7, g); mesh(G.ball, '#fff', 0, 1.5, 0, .48, .48, .48, g); mesh(G.cyl, '#f0434f', 0, 1.12, 0, .45, .16, .45, g); mesh(G.cyl, '#2f6fe0', 0, 1.93, 0, .5, .07, .5, g); mesh(G.cyl, '#2f6fe0', 0, 2.15, 0, .32, .45, .32, g); mesh(G.cone, '#ff9f43', 0, 1.5, .6, .08, .35, .08, g).rotation.x = Math.PI / 2; for (const s of [-1, 1]) mesh(G.ball, '#33182a', s * .17, 1.6, .43, .06, .06, .06, g); },
  cone(g) { const q = new THREE.Group(); mesh(G.cone, '#e5a354', 0, -.7, 0, .5, 1.5, .5, q).rotation.x = Math.PI; mesh(G.ball, '#ff9dbb', 0, .2, 0, .55, .5, .55, q); mesh(G.ball, '#fff0b5', 0, .75, 0, .46, .44, .46, q); mesh(G.ball, '#7be8c8', 0, 1.22, 0, .38, .36, .38, q); mesh(G.ball, '#f0434f', 0, 1.62, 0, .14, .14, .14, q); q.position.y = .5; q.rotation.x = -1.2; g.add(q); },
  pop(g) { mesh(G.box, '#ff8fb6', 0, .25, .1, .8, .4, .7, g); mesh(G.cyl, '#5dcff5', 0, .25, -.3, .4, .4, .5, g); mesh(G.box, '#f0c98b', 0, .25, .75, .2, .12, .7, g); },
  planet(g) { mesh(G.ball, '#ffab4a', 0, .9, 0, .75, .75, .75, g); const r = mesh(G.thin, '#ffe08a', 0, .9, 0, 1.2, 1.2, .3, g); r.rotation.set(1.2, .3, 0); },
  rocket(g) { const q = new THREE.Group(); mesh(G.cyl, '#fff', 0, .3, 0, .42, 1.2, .42, q); mesh(G.cone, '#ff4f6d', 0, 1.25, 0, .42, .7, .42, q); mesh(G.ball, '#4cc9f0', 0, .5, .36, .2, .2, .12, q); for (const s of [-1, 1]) mesh(G.box, '#ff4f6d', s * .48, -.2, 0, .25, .5, .12, q); mesh(G.cone, '#ffc52e', 0, -.6, 0, .28, .6, .28, q).rotation.x = Math.PI; q.rotation.set(-1.1, 0, -.5); q.position.y = .6; g.add(q); }
};
const deco = (k, x, y, z, s, parent) => { const g = new THREE.Group(); DEC[k](g); g.position.set(x, y, z); g.scale.setScalar(s); parent.add(g); return g; };
// Dụng cụ cắt
const TOOL = {
  knife(g) { mesh(G.box, M('#e9eef3', { metalness: .25, roughness: .3 }), -.55, .16, 0, 2, .06, .5, g); mesh(G.cyl, M('#e9eef3', { metalness: .25, roughness: .3 }), -1.55, .16, 0, .25, .06, .25, g); mesh(G.box, '#ffd23f', .5, .18, 0, .14, .2, .46, g); const h = mesh(G.rod, '#ff5d6c', 1.15, .18, 0, .15, 1.2, .15, g); h.rotation.z = Math.PI / 2; },
  wheel(g) { mesh(G.cyl, '#ffe28a', -.6, .2, 0, .5, .12, .5, g); for (let i = 0; i < 12; i++) mesh(G.ball, '#ffe28a', -.6 + Math.cos(i * TAU / 12) * .52, .2, Math.sin(i * TAU / 12) * .52, .12, .07, .12, g); mesh(G.cyl, '#7cc142', -.6, .28, 0, .13, .1, .13, g); const h = mesh(G.rod, '#7cc142', .65, .25, 0, .14, 1.1, .14, g); h.rotation.z = Math.PI / 2; mesh(G.box, '#fff', 0, .25, 0, .8, .07, .07, g); },
  skate(g) { mesh(G.box, '#f0566a', 0, .3, .1, 1.1, .4, .42, g); mesh(G.ball, '#f0566a', -.55, .3, .1, .28, .2, .21, g); mesh(G.box, '#f0566a', .3, .3, -.35, .5, .4, .6, g); mesh(G.box, '#fff', .3, .32, -.7, .62, .46, .22, g); mesh(G.box, '#dfe8f2', -.05, .2, .45, 1.6, .1, .1, g); },
  wand(g) { const s = mesh(starShape, '#ffe23f', -.7, .15, 0, .55, .55, .6, g); s.rotation.x = -Math.PI / 2; const h = mesh(G.rod, '#fff', .45, .2, 0, .08, 1.5, .08, g); h.rotation.z = Math.PI / 2; mesh(G.ball, '#ff4fa3', 1.25, .2, 0, .15, .15, .15, g); }
};
