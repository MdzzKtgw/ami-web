// Semua gambar piksel dan bunga digambar dengan kode
const kanvas = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
const G = {};
{
  // sprite piksel: fn(rect, bulat, ctx); garis tepi gelap otomatis
  const sprite = (w, h, fn) => {
    const c = kanvas(w, h), x = c.getContext("2d");
    const R = (a, b, p, q, col) => { x.fillStyle = col; x.fillRect(a, b, p, q); };
    const O = (cx, cy, r, col, ry = r) => { for (let j = -ry; j <= ry; j++) { const s = Math.round(r * Math.sqrt(Math.max(0, 1 - (j / ry) ** 2))); R(Math.round(cx - s), Math.round(cy + j), s * 2 + 1, 1, col); } };
    fn(R, O, x);
    const d = x.getImageData(0, 0, w, h), isi = (a, b) => a >= 0 && b >= 0 && a < w && b < h && d.data[(b * w + a) * 4 + 3] > 0;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (!isi(i, j) && (isi(i - 1, j) || isi(i + 1, j) || isi(i, j - 1) || isi(i, j + 1))) R(i, j, 1, 1, "#1f1430");
    return c.toDataURL();
  };
  G.piringan = sprite(56, 56, (R) => {
    for (let j = 0; j < 56; j++) for (let i = 0; i < 56; i++) {
      const a = i - 27.5, b = j - 27.5, d = Math.hypot(a, b), k = Math.abs(Math.atan2(b, a) + Math.PI / 4) % Math.PI;
      if (d < 26.5) R(i, j, 1, 1, d < 2 ? "#fff" : d < 8 ? "#d3202e" : d < 9.5 ? "#ff5a5a" : k < .32 && (d | 0) % 3 ? "#5b5668" : (d | 0) % 4 ? "#1c1824" : "#322c3e");
    }
  });
  G.kamera = sprite(56, 50, (R, O) => {
    R(18, 3, 20, 10, "#6d6a7a"); R(22, 6, 12, 5, "#2c2937"); R(4, 12, 48, 34, "#5a5768"); R(4, 12, 48, 5, "#8d8a9c"); R(4, 38, 48, 8, "#3b3848"); R(7, 9, 8, 4, "#d3202e"); R(42, 19, 7, 5, "#fff6c9");
    O(28, 29, 14, "#22202c"); O(28, 29, 12, "#9996a8"); O(28, 29, 10, "#22202c"); O(28, 29, 7, "#3d5d9c"); O(28, 29, 4, "#16203c"); R(24, 24, 4, 3, "#dff0ff");
  });
  G.surat = sprite(56, 54, (R, O, x) => {
    for (let j = 0; j < 14; j++) R(4 + (24 - j * 1.8 | 0) * 0 + Math.max(0, 23 - j * 2), 6 + j, 50 - 2 * Math.max(0, 23 - j * 2) - 2, 1, "#e59ab8");
    R(10, 4, 36, 34, "#fff"); [9, 14, 19].forEach((y) => R(15, y, 26, 2, "#8b7f95")); R(4, 20, 6, 30, "#f9bfd4"); R(46, 20, 6, 30, "#f9bfd4");
    for (let j = 0; j < 16; j++) { R(4, 20 + j, 3 + j * 1.6 | 0, 1, "#f9bfd4"); const s = 3 + j * 1.6 | 0; R(52 - s, 20 + j, s, 1, "#f9bfd4"); }
    R(4, 36, 48, 14, "#ffd3e2"); for (let j = 0; j < 22; j++) { const s = j; R(27 - s, 28 + j, 2 * s + 2, 1, "#ffd3e2"); R(27 - s, 28 + j, 2, 1, "#c96a8c"); R(27 + s, 28 + j, 2, 1, "#c96a8c"); }
    R(25, 25, 3, 3, "#e0496f"); R(29, 25, 3, 3, "#e0496f"); R(25, 27, 7, 2, "#e0496f"); R(27, 29, 3, 2, "#e0496f");
  });
  G.kotak = sprite(50, 50, (R) => {
    R(2, 2, 46, 46, "#3f86bd"); R(2, 2, 46, 4, "#8fd0f2"); R(2, 2, 4, 46, "#8fd0f2"); R(44, 6, 4, 42, "#245a87"); R(6, 44, 42, 4, "#245a87"); [[8, 8], [38, 8], [8, 38], [38, 38]].forEach(([a, b]) => { R(a, b, 4, 4, "#d9f1ff"); R(a + 1, b + 1, 3, 3, "#245a87"); });
    ["01110", "11011", "00011", "00110", "00100", "00000", "00100"].forEach((r, j) => [...r].forEach((v, i) => { if (v > 0) { R(15 + i * 4 + 1, 11 + j * 4 + 2, 4, 4, "#1c4468"); } })); ["01110", "11011", "00011", "00110", "00100", "00000", "00100"].forEach((r, j) => [...r].forEach((v, i) => { if (v > 0) R(15 + i * 4, 11 + j * 4, 4, 4, "#fff"); }));
  });

  G.jam = sprite(56, 56, (R, O) => {
    O(28, 28, 26, "#f6efdf"); O(28, 28, 24, "#fffaf0"); O(28, 28, 22, "#3b2b3f"); O(28, 28, 20, "#fffaf0");
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r0 = i % 3 === 0 ? 15 : 17; R(Math.round(28 + Math.sin(a) * r0) - 1, Math.round(28 - Math.cos(a) * r0) - 1, 2, 2, "#3b2b3f"); }
    R(27, 12, 2, 16, "#d3202e"); R(27, 12, 2, 9, "#d3202e"); R(28, 27, 12, 2, "#d3202e");
    O(28, 28, 3, "#d3202e"); R(26, 26, 4, 4, "#ff8a9a");
  });
  G.hati = sprite(56, 54, (R) => {
    for (let j = 0; j < 54; j++) for (let i = 0; i < 56; i++) {
      const x = (i - 27.5) / 26, y = -(j - 30) / 26;
      if (Math.pow(x * x + y * y - 1, 3) - x * x * y * y * y < 0) R(i, j, 1, 1, j < 22 ? "#ff5f86" : "#e0335f");
    }
    R(16, 14, 4, 3, "#ffd0dc"); R(13, 18, 3, 4, "#ffd0dc");
  });
  G.gulungan = sprite(56, 54, (R, O) => {
    R(10, 8, 36, 38, "#fffaf0"); R(10, 8, 36, 4, "#e2d6c0"); R(10, 42, 36, 4, "#e2d6c0");
    R(4, 12, 8, 30, "#f0e6d2"); R(44, 12, 8, 30, "#f0e6d2"); R(4, 12, 8, 4, "#d9cbb2"); R(44, 12, 8, 4, "#d9cbb2");
    [16, 22, 28].forEach((y) => R(16, y, 24, 2, "#9b8f7d"));
    O(38, 36, 7, "#d3202e"); O(38, 36, 5, "#ff5a5a"); O(38, 36, 2, "#ffd0d0");
    R(15, 34, 14, 2, "#9b8f7d"); R(15, 39, 10, 2, "#9b8f7d");
  });

  const kue = (api) => sprite(56, 70, (R, O) => {
    O(28, 63, 26, "#c6c2d2", 4); O(28, 61, 25, "#ecebf3", 3);
    [[8, 46, 40, 15], [14, 32, 28, 15], [19, 20, 18, 13]].forEach(([a, b, w, h], k) => { R(a, b, w, h, "#f3dcb4"); R(a, b + h - 5, w, 3, "#8a4a35"); R(a + w - 4, b, 4, h, "#dcb98a"); R(a - 1, b, w + 2, 4, "#fffaf2"); for (let i = 0; i < w; i += 6) R(a + i, b + 3, 4, 2 + (i * 7 + k) % 3, "#fffaf2"); for (let i = 3; i < w - 3; i += 7) R(a + i, b + 8, 1, 2, ["#ff7aa8", "#6cb8f0", "#ffc93c"][(i + k) % 3]); });
    O(23, 18, 2, "#d3202e"); O(33, 18, 2, "#d3202e"); R(26, 8, 4, 12, "#ffd76b"); R(26, 11, 4, 2, "#ff7aa8"); R(26, 15, 4, 2, "#ff7aa8");
    if (api) { R(26, 3, 4, 5, "#ff8a2a"); R(27, 1, 2, 6, "#ffd23f"); } else { R(27, 6, 2, 2, "#5b4b52"); }
  });
  G.kue = kue(true); G.kueMati = kue(false);
  G.topi = sprite(42, 50, (R, O) => { for (let j = 0; j < 38; j++) { const s = j * .5 | 0; R(20 - s, 8 + j, 2 * s + 2, 1, "#f2c92e"); R(20 + s - (s / 3 | 0), 8 + j, (s / 3 | 0) + 2, 1, "#d3a51d"); } [[20, 20], [15, 30], [25, 31], [11, 39], [20, 39], [29, 40]].forEach(([a, b]) => R(a, b, 3, 3, "#ff6f91")); R(1, 44, 40, 4, "#e2513d"); O(21, 6, 4, "#fff3b8"); });
  G.balon = ["#f48fb8", "#b79bf0", "#8fd6b4"].map((w) => sprite(26, 52, (R, O) => { O(12, 14, 10, w, 12); O(8, 9, 2, "#ffffffcc", 3); R(11, 27, 4, 2, w); [0, 1, 1, 0, -1, -1, 0, 1, 1, 0].forEach((d, i) => R(12 + d, 29 + i * 2, 1, 2, "#6b5a7a")); }));
  G.bintang = ["#e8433f", "#f59a2a", "#3f72d8", "#2f9e57", "#b65ad0", "#ffe07a"].map((w) => sprite(15, 15, (R) => ["0000001000000", "0000011100000", "0000011100000", "0111111111110", "0011111111100", "0001111111000", "0001111111000", "0011111111100", "0011100011100", "0110000000110"].forEach((r, j) => [...r].forEach((v, i) => v > 0 && R(i + 1, j + 2, 1, 1, w)))));
  G.pita = sprite(60, 30, (R) => { [["#f08ab4", 4], ["#8a78d8", 20], ["#e8c23c", 34]].forEach(([w, a], k) => { for (let i = 0; i < 14; i++) R(a + (k ? i : Math.round(Math.sin(i * .9) * 2)), k ? 5 + Math.round(Math.sin(i * .7) * 3) + k * 2 : 3 + i, 2, 2, w); }); for (let j = 0; j < 12; j++) R(46 + j, 8 + j / 2 | 0, 1 + (12 - j) / 2, 12 - j, "#7ed3d6"); [[14, 20], [28, 22], [40, 3], [24, 2]].forEach(([a, b]) => R(a, b, 3, 3, "#ffc93c")); });

  // hutan piksel mengikuti ukuran layar
  G.hutan = (cv) => {
    const s = Math.max(3, Math.round(Math.max(innerWidth, innerHeight) / 300)), W = cv.width = Math.ceil(innerWidth / s), H = cv.height = Math.ceil(innerHeight / s), x = cv.getContext("2d");
    let n = 11; const acak = () => (n = (n * 16807) % 2147483647) / 2147483647, R = (a, b, w, h, c) => { x.fillStyle = c; x.fillRect(a | 0, b | 0, Math.ceil(w), Math.ceil(h)); };
    ["#6fb6e2", "#82c3e9", "#97d0ee", "#aedbf2", "#c5e3f4", "#d6e2f5"].forEach((c, i) => R(0, H * i / 8, W, H / 8 + 1, c));
    const tanah = H * .78;
    for (let i = 0; i < W; i++) { const h = H * .16 * (Math.sin(i / W * 5 + 1) * .5 + .8) + Math.sin(i / 9) * 2; R(i, tanah - h, 1, h, "#c3b4e2"); const g = H * .09 * (Math.sin(i / W * 7 + 4) * .5 + 1); R(i, tanah - g, 1, g, "#d9cdf0"); }
    const awan = (a, b, w, c) => { for (let k = 0; k < 6; k++) R(a + k * w / 7, b - (k % 3) * 4, w / 4, 9 + (k * 5) % 8, c); };
    [[-.05, .03, "#f3aed0"], [.2, .02, "#fbd0e4"], [.02, .1, "#fff"], [.62, .03, "#f3aed0"], [.85, .02, "#fbd0e4"], [.76, .1, "#fff"], [.45, .17, "#ffffffb0"]].forEach(([a, b, c]) => awan(W * a, H * b, Math.max(50, W * .22), c));
    const pohon = (cx, dasar, t, c) => { const b = t * .14; R(cx - 2, dasar - b, 5, b + 2, "#7a4a63"); const N = Math.floor((t - b) / 3); for (let i = 0; i < N; i++) { const w = 2 + i * t * .62 / N + (i % 4) * 1.2; R(cx - w / 2, dasar - t + i * 3, w, 3, c[i % 2]); R(cx + w * .2, dasar - t + i * 3, w * .3, 3, c[2]); } };
    const hj = ["#3a9a55", "#56b566", "#2b7f4a"], tl = ["#2f8783", "#449f98", "#246c6e"], ug = ["#b07ccb", "#c998dd", "#9763b8"];
    R(0, tanah, W, H, "#9ad27c");
    [[.0, .42, hj], [.1, .5, hj], [.9, .6, ug], [1, .46, ug], [.2, .42, tl], [.27, .5, ug], [.78, .36, hj], [.7, .27, tl]].forEach(([a, h, c]) => (W > H * .8 || a < .15 || a > .85) && pohon(W * a, tanah + 4 + acak() * 8, H * h, c));
    for (let i = 0; i < W * H / 90; i++) R(acak() * W, tanah + acak() * (H - tanah), 2, 1, ["#b5e394", "#83c069", "#c9efad"][i % 3]);
    for (let i = 0; i < W / 9; i++) { const a = acak() * W, b = tanah + 8 + acak() * (H - tanah - 10), c = ["#ff8fb8", "#fff", "#ffd95c"][i % 3]; R(a - 1, b, 3, 1, c); R(a, b - 1, 1, 3, c); }
  };

  // bunga
  const bunga = (fn) => { const c = kanvas(240, 240), x = c.getContext("2d"); x.translate(120, 120); x.lineJoin = "round"; fn(x); return c; };
  const kelopak = (x, sudut, r0, p, l, c1, c2, garis, lancip) => {
    x.save(); x.rotate(sudut); x.translate(0, -r0); const g = x.createLinearGradient(0, 0, 0, -p); g.addColorStop(0, c1); g.addColorStop(1, c2);
    x.beginPath(); x.moveTo(0, 0); if (lancip) { x.bezierCurveTo(-l, -p * .35, -l * .6, -p * .8, 0, -p); x.bezierCurveTo(l * .6, -p * .8, l, -p * .35, 0, 0); } else { x.bezierCurveTo(-l * 1.1, -p * .3, -l, -p, 0, -p); x.bezierCurveTo(l, -p, l * 1.1, -p * .3, 0, 0); }
    x.fillStyle = g; x.shadowColor = "#4a102033"; x.shadowBlur = 7; x.fill(); x.shadowBlur = 0; x.strokeStyle = garis; x.lineWidth = 1.2; x.stroke();
    x.globalAlpha = .35; for (const k of [-.3, 0, .3]) { x.beginPath(); x.moveTo(0, -4); x.quadraticCurveTo(l * k, -p * .4, l * k * .9, -p * .8); x.stroke(); } x.restore();
  };
  const titik = (x, r, n, w) => { for (let i = 0; i < n; i++) { const a = i * 2.4, d = r * Math.sqrt(i / n); x.fillStyle = w[i % w.length]; x.beginPath(); x.arc(Math.cos(a) * d, Math.sin(a) * d, 2.6, 0, 7); x.fill(); } };
  const mawar = (a, b, c) => bunga((x) => { for (let k = 0; k < 6; k++) { const r = 108 - k * 17, n = 8 - k; for (let i = 0; i < n; i++) kelopak(x, i / n * 6.283 + k * .55, 0, r, r * .62, k > 3 ? c : b, k % 2 ? a : b, c); } x.strokeStyle = c; x.lineWidth = 2.5; x.beginPath(); for (let t = 0; t < 14; t += .2) x.lineTo(Math.cos(t) * t * 1.1, Math.sin(t) * t * 1.1); x.stroke(); });
  const aster = (n, p, l, a, b, g, inti, r, lap = 1) => bunga((x) => { for (let k = 0; k < lap; k++) for (let i = 0; i < n; i++) kelopak(x, (i + k / 2) / n * 6.283, r * .6, p - k * 16, l, b, a, g, l < 14); x.fillStyle = inti[0]; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); titik(x, r - 2, r * 3, inti); });
  G.bunga = [
    mawar("#f7a48f", "#ef7f70", "#c94f4c"), mawar("#fbc6c0", "#f3a0a0", "#d06f78"), mawar("#ffd9b0", "#f8b37f", "#d98350"), mawar("#e8606a", "#cf3f50", "#8f2036"),
    aster(18, 88, 13, "#ffffff", "#f3ead8", "#cdbfa6", ["#e9a820", "#ffd04a", "#c98412"], 26), aster(20, 78, 13, "#ffd23f", "#f09a1a", "#c47a10", ["#5a3217", "#7a4a22", "#3a1e0c"], 38, 2),
    aster(9, 84, 28, "#f7a8b8", "#e56a88", "#b8456a", ["#e9a820", "#ffd04a"], 20, 2), aster(16, 84, 13, "#f7b04f", "#e2652a", "#b4461a", ["#8a3a14", "#c4641f"], 24, 2),
    bunga((x) => { for (let i = 0; i < 60; i++) { const a = i * 2.4, d = 88 * Math.sqrt((60 - i) / 60); x.save(); x.translate(Math.cos(a) * d, Math.sin(a) * d); const w = [["#a9bdf0", "#7f97dc"], ["#c3b6f0", "#9a8ad8"], ["#b9d3f5", "#86aee0"]][i % 3]; for (let k = 0; k < 4; k++) kelopak(x, k * 1.571 + i, 0, 23, 13, w[1], w[0], "#6074b8"); x.fillStyle = "#fdf6c9"; x.beginPath(); x.arc(0, 0, 3, 0, 7); x.fill(); x.restore(); } }),
    bunga((x) => { for (let i = 0; i < 6; i++) kelopak(x, i * 1.047 + (i % 2) * .05, 0, 112, 34, "#f0a35c", "#fff1e2", "#d9a07a", true); for (let i = 0; i < 6; i++) { x.save(); x.rotate(i * 1.047); x.fillStyle = "#b4502e"; for (let k = 0; k < 9; k++) x.fillRect((k % 3 - 1) * 7, -24 - k * 5, 2.4, 2.4); x.rotate(.5); x.strokeStyle = "#b9c46a"; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(6, -25, 0, -48); x.stroke(); x.fillStyle = "#8a3a1c"; x.fillRect(-5, -53, 11, 5); x.restore(); } }),
    bunga((x) => { for (let k = 0; k < 2; k++) for (let i = 0; i < 6 - k; i++) kelopak(x, i / (6 - k) * 6.283 + k, 0, 104 - k * 34, 46 - k * 10, "#4c3a9c", k ? "#8d78dc" : "#6f5cc8", "#3a2a80"); titik(x, 13, 20, ["#ffd04a", "#fff0b0"]); }),
    bunga((x) => { for (let i = 0; i < 7; i++) kelopak(x, i / 7 * 6.283, 0, 108, 24, "#5f8a52", i % 2 ? "#a3c088" : "#86ab70", "#4d7442", true); })
  ];
  G.buket = (cv, pilih) => {
    cv.width = 420; cv.height = 560; const x = cv.getContext("2d");
    x.strokeStyle = "#5f8a52"; x.lineWidth = 7; for (let i = -3; i < 4; i++) { x.beginPath(); x.moveTo(210 + i * 9, 420); x.lineTo(210 + i * 17, 555); x.stroke(); }
    const kertas = (p, c) => { x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fillStyle = c; x.fill(); };
    kertas([[50, 190], [370, 190], [235, 440], [185, 440]], "#c99a5e");
    const s = (b, a, y, u, r = 0) => { x.save(); x.translate(a, y); x.rotate(r); x.drawImage(G.bunga[b], -u / 2, -u / 2, u, u); x.restore(); };
    [[75, 200], [120, 90], [210, 50], [300, 90], [345, 200]].forEach(([a, b], i) => s(11, a, b, 150, i)); [[70, 150], [355, 150], [165, 60], [262, 58]].forEach(([a, b]) => s(4, a, b, 72));
    G.kepala = [[110, 165, 1], [310, 165, 1], [160, 105, 9], [262, 105, 0], [150, 225, 0], [272, 225, 1], [210, 165, 3]]; G.kepala.forEach(([a, b, k], i) => s(k, a, b, i === pilih ? 172 : 138, i));
    kertas([[45, 215], [120, 262], [210, 300], [238, 445], [182, 445]], "#dcb27a"); kertas([[375, 215], [300, 262], [185, 310], [182, 445], [238, 445]], "#e9c591");
    x.fillStyle = "#3f7f74"; x.fillRect(172, 428, 76, 20); for (const k of [-1, 1]) { x.beginPath(); x.ellipse(210 + k * 34, 438, 32, 16, k * .4, 0, 7); x.fill(); x.beginPath(); x.moveTo(210, 440); x.lineTo(210 + k * 44, 510); x.lineTo(210 + k * 22, 512); x.fill(); } x.fillStyle = "#2d655c"; x.beginPath(); x.arc(210, 438, 13, 0, 7); x.fill();
  };
}
