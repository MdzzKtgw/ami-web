{
  const $ = (s) => document.querySelector(s), T = DATA[DATA.acara], tenang = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt()};`), layar = (id) => document.querySelectorAll(".layar").forEach((l) => l.classList.toggle("on", l.id === id));
  const acak = (a, b) => a + Math.random() * (b - a);

  // musik
  const au = $("#musik"); let lg = 0;
  const pasang = (i) => { lg = (i + DATA.lagu.length) % DATA.lagu.length; au.src = "musik/" + DATA.lagu[lg][0]; };
  const main = () => au.play().catch(() => {});
  const segar = () => { document.body.classList.toggle("putar", !au.paused); $("#judul").textContent = DATA.lagu[lg][1]; document.querySelectorAll(".daftar button").forEach((b, i) => b.classList.toggle("on", i === lg)); };
  pasang(0); au.volume = .85; ["play", "pause"].forEach((e) => au.addEventListener(e, segar)); au.addEventListener("ended", () => { pasang(lg + 1); main(); });
  $("#pemutar").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const m = +b.dataset.m; if (m) { pasang(lg + m); main(); } else if (au.paused) main(); else au.pause(); };

  // amplop lalu bunga
  const bg = $("#bunga"); let sibuk = false;
  const mekar = () => {
    bg.hidden = false; const cv = bg.querySelector("canvas"), d = Math.min(devicePixelRatio || 1, 1.5), W = cv.width = innerWidth * d, H = cv.height = innerHeight * d, x = cv.getContext("2d");
    const u = Math.max(110, Math.min(innerWidth, innerHeight) * .24) * d, R = Math.hypot(W, H) / 2 + u * .4, n = Math.min(420, Math.ceil(Math.PI * R * R / (u * u * .16)));
    const b = Array.from({ length: n }, (_, i) => { const r = R * Math.sqrt(i / n), a = i * 2.39996; return { x: W / 2 + Math.cos(a) * r, y: H / 2 + Math.sin(a) * r, r, k: i % 9 === 4 ? 11 : Math.floor(Math.random() * 11), s: u * acak(.8, 1.3), q: acak(0, 6), t: r / R * 2.1 + acak(0, .25) }; }).filter((p) => Math.abs(p.x - W / 2) < W / 2 + u && Math.abs(p.y - H / 2) < H / 2 + u).reverse();
    const t0 = performance.now();
    const gbr = (now) => {
      const t = tenang ? 9 : (now - t0) / 1000; x.clearRect(0, 0, W, H);
      for (const p of b) { const k = Math.min(1, (t - p.t) / .7); if (k <= 0) continue; const e = 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2, z = p.s * e; x.setTransform(1, 0, 0, 1, p.x, p.y); x.rotate(p.q + (1 - k) * 1.5); x.drawImage(G.bunga[p.k], -z / 2, -z / 2, z, z); }
      x.setTransform(1, 0, 0, 1, 0, 0); if (t < 3.2) requestAnimationFrame(gbr); else { bg.classList.add("siap"); bg.focus({ preventScroll: true }); }
    };
    requestAnimationFrame(gbr);
  };
  $("#buka").onclick = () => { if (sibuk) return; sibuk = true; main(); $("#buka").classList.add("buka"); setTimeout(mekar, tenang ? 0 : 1100); };
  const lanjut = () => { if (!bg.classList.contains("siap") || bg.style.opacity === "0") return; layar("tanya"); jendela(0); bg.style.opacity = 0; setTimeout(() => (bg.hidden = true), 900); };
  bg.onclick = lanjut; bg.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lanjut(); } };

  // jendela retro
  const bingkai = (isi, n) => { const w = document.createElement("div"); w.className = "win"; w.style.translate = `${(n - 1) * 16}px ${(n - 1) * 18}px`; w.innerHTML = `<div class="bar" aria-hidden="true"><i>_</i><i>x</i></div><div class="dl">${isi}</div>`; $("#jendela").append(w); return w; };
  const jendela = (n) => {
    document.querySelectorAll(".win .tb").forEach((t) => (t.inert = true)); const k = Math.max(0, 1 - n * .3), akhir = n >= T.tanya.length - 1;
    const w = bingkai(`<img class="px hias" src="${G.pita}" alt=""><img class="px kue" src="${G.kue}" alt="Kue"><p>${esc(T.tanya[n])}</p><div class="tb"><button class="ya" style="font-size:${16 + n * 4}px;min-height:${46 + n * 6}px;min-width:${112 + n * 26}px">Mau</button>${akhir ? "" : `<button class="tdk" style="scale:${k + .1}">Nggak</button>`}</div>`, n);
    w.querySelector(".ya").onclick = () => muat(n); const t = w.querySelector(".tdk"); if (t) t.onclick = () => jendela(n + 1); w.querySelector(".ya").focus({ preventScroll: true });
  };
  const muat = () => {
    $("#jendela").textContent = ""; const w = bingkai('<div class="muat"><p>Menyiapkan hadiah kamu</p><div><b></b></div></div>', 1), b = w.querySelector("b"); let p = 0;
    const id = setInterval(() => { p = Math.min(100, p + acak(5, 15)); b.style.width = p + "%"; if (p === 100) { clearInterval(id); setTimeout(dunia, 300); } }, tenang ? 20 : 130);
  };

  // dunia piksel
  G.hutan($("#hutan")); addEventListener("resize", () => G.hutan($("#hutan")));
  $("#balon").innerHTML = Array.from({ length: 7 }, (_, i) => `<img class="px" src="${G.balon[i % 3]}" alt="" style="left:${4 + i * 14}%;animation-duration:${14 + i * 3 % 11}s;animation-delay:${-i * 3.7}s">`).join("");
  const benda = [["piringan", "Lagu"], ["kamera", "Foto"], ["surat", "Surat"], ["kotak", "Rahasia"], ["jam", "Cerita"], ["hati", "Alasan"], ["gulungan", "Janji"]];
  $("#benda").innerHTML = benda.map(([g, n], i) => `<button data-i="${i}" style="animation-delay:${i * .14}s"><img class="px" src="${G[g]}" alt=""><span>${n}</span></button>`).join("");
  const dunia = () => { layar("dunia"); $("#spanduk").innerHTML = T.spanduk.map((s) => `<span>${esc(s)}</span>`).join(""); konfeti(50); const buka = () => { $("#dunia").classList.add("isi"); $("#lagi").hidden = false; }; const id = setTimeout(buka, 4200); $("#spanduk").onclick = () => { clearTimeout(id); buka(); }; };
  $("#benda").onclick = (e) => { const b = e.target.closest("button"); if (b) panel(+b.dataset.i, b); };

  // panel
  let asal, ketik; const isi = $("#isi");
  const tutup = () => { clearInterval(ketik); $("#panel").hidden = true; document.body.classList.remove("buka"); asal?.focus(); };
  $("#tutupPanel").onclick = tutup; $("#panel").onclick = (e) => { if (e.target.id === "panel") tutup(); };
  const panel = (i, b) => { asal = b; clearInterval(ketik); $("#pj").textContent = ["Lagu buat kamu", T.buku, "Sepucuk surat", "Permohonan kecil", "Cerita kita", "Alasan aku sayang kamu", "Janji aku"][i]; [lagu, buku, surat, kue, cerita, alasan, janji][i](); $("#panel").hidden = false; document.body.classList.add("buka"); isi.scrollTop = 0; $("#tutupPanel").focus(); };
  const lagu = () => {
    isi.innerHTML = `<div class="lagu"><div class="daftar"><div><img src="foto/${DATA.fotoUtama}" alt="Foto Ami"><span><h3>Lagu buat kamu</h3><p>dari ${esc(DATA.pengirim)}, ${DATA.lagu.length} lagu</p></span></div>${DATA.lagu.map(([, j], i) => `<button><span>${esc(j)}</span><img class="sampul" src="musik/sampul-${i + 1}.jpg" alt=""></button>`).join("")}</div><img class="px piring" src="${G.piringan}" alt="Piringan hitam"></div>`;
    isi.querySelectorAll(".daftar button").forEach((b, i) => (b.onclick = () => { if (i === lg && !au.paused) au.pause(); else { if (i !== lg) pasang(i); main(); } })); segar();
  };
  const buku = () => {
    const hal = []; DATA.bulan.forEach((b, k) => { const f = DATA.foto.filter((p) => p[1] === k); for (let i = 0; i < f.length; i += 6) hal.push([b, f.slice(i, i + 6)]); });
    isi.innerHTML = `<div class="buku"><div class="album" tabindex="0" aria-label="Album foto">${hal.map(([, f]) => `<div class="hal">${f.map(([n], i) => `<button data-f="${n}" aria-label="Perbesar foto"><img loading="lazy" src="foto/${n}" alt="Foto Ami" style="rotate:${[-3, 2, -1.5, 2.5, -2, 3][i]}deg"></button>`).join("")}</div>`).join("")}</div><div class="navb"><button aria-label="Halaman sebelumnya">←</button><span></span><button aria-label="Halaman berikutnya">→</button></div></div>`;
    const a = isi.querySelector(".album"), [k, n] = isi.querySelectorAll(".navb button"), l = isi.querySelector(".navb span"), kini = () => Math.round(a.scrollLeft / (a.clientWidth || 1)), ke = (d) => a.scrollTo({ left: (kini() + d) * a.clientWidth, behavior: tenang ? "auto" : "smooth" });
    const lb = () => { const i = Math.min(hal.length - 1, kini()); l.textContent = `${hal[i][0]}, ${i + 1} dari ${hal.length}`; k.style.opacity = i ? 1 : .3; n.style.opacity = i < hal.length - 1 ? 1 : .3; };
    k.onclick = () => ke(-1); n.onclick = () => ke(1); a.onscroll = lb; a.onkeydown = (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); ke(d); } }; a.onclick = (e) => { const b = e.target.closest("button"); if (b) besar(b.dataset.f); }; lb();
  };
  const surat = () => {
    isi.innerHTML = '<div class="surat"></div>'; const w = isi.firstChild, p = [...T.surat, DATA.pengirim]; let i = 0, j = 0, el;
    const baris = () => { w.querySelector(".ket")?.classList.remove("ket"); el = document.createElement("p"); el.className = "ket" + (i === p.length - 1 ? " ttd" : ""); w.append(el); };
    const semua = () => { clearInterval(ketik); w.textContent = ""; p.forEach((s, k) => { const e = document.createElement("p"); e.textContent = s; if (k === p.length - 1) e.className = "ttd"; w.append(e); }); };
    if (tenang) return semua(); baris(); w.onclick = semua;
    ketik = setInterval(() => { el.textContent = p[i].slice(0, ++j); if (j >= p[i].length + 8) { if (++i >= p.length) return semua(); j = 0; baris(); } isi.scrollTop = isi.scrollHeight; }, 34);
  };
  const kue = () => {
    const n = DATA.katasifat.length;
    isi.innerHTML = `<div class="kue2"><div class="lingkar"><img class="f" src="foto/${DATA.fotoUtama}" alt="Foto Ami"><img class="px topi" src="${G.topi}" alt="">${DATA.katasifat.map((s, i) => { const kn = i >= n / 2, r = i % (n / 2); return `<span class="sifat" style="left:${kn ? 130 + (r % 2) * 8 : -30 - (r % 2) * 8}%;top:${8 + r * 22}%">${esc(s)}</span>`; }).join("")}${[[8, -4], [60, -14], [-10, 24], [108, 72], [112, 28], [84, 106]].map(([a, b], i) => `<img class="px bt" src="${G.bintang[i % 5]}" alt="" style="left:${a}%;top:${b}%">`).join("")}<button aria-label="Tiup lilin"><img class="px" src="${G.kue}" alt=""></button></div><p>${esc(T.kaki)}</p><p id="tiup" aria-live="polite" style="font-weight:400">${esc(T.ajak)}</p></div>`;
    const b = isi.querySelector(".lingkar button"); b.onclick = () => { b.firstChild.src = G.kueMati; $("#tiup").textContent = T.selesai; konfeti(120);  };
  };

  const cerita = () => {
    isi.innerHTML = `<div class="cerita">${DATA.cerita.map(([bab, judul, teks], i) => `<article style="animation-delay:${i * .12}s"><span class="bab">${esc(bab)}</span><h3>${esc(judul)}</h3><p>${esc(teks)}</p></article>`).join("")}</div>`;
  };
  const alasan = () => {
    const n = DATA.alasan.length;
    isi.innerHTML = `<div class="alasan"><button class="kartu" aria-live="polite"><p>${esc(DATA.alasan[0])}</p><span class="n">1 / ${n}</span></button><p class="petunjuk">ketuk kartunya buat lihat alasan berikutnya</p></div>`;
    const k = isi.querySelector(".kartu"), t = k.querySelector("p"), c = k.querySelector(".n");
    let i = 0;
    k.onclick = () => { i = (i + 1) % n; t.textContent = DATA.alasan[i]; c.textContent = `${i + 1} / ${n}`; k.classList.remove("ganti"); void k.offsetWidth; k.classList.add("ganti"); };
  };
  const janji = () => {
    isi.innerHTML = `<div class="janji"><div class="lembar"><h3>Perjanjian kecil</h3><p class="sub">antara aku dan ${esc(DATA.penerima)}</p><ol>${DATA.janji.map((s) => `<li>${esc(s)}</li>`).join("")}</ol><p class="ttd">— ${esc(DATA.pengirim)}</p><i class="segel" aria-hidden="true">♥</i></div></div>`;
  };

  const besar = (f) => { $("#besar img").src = "foto/" + f; $("#besar").hidden = false; }; $("#besar").onclick = () => ($("#besar").hidden = true);

  // buket dan bintang
  const hp = $("#hp"); const tutupHp = () => { hp.hidden = true; $("#lagi").focus(); };
  $("#lagi").onclick = () => { if (!hp.hidden) return tutupHp(); hp.innerHTML = '<div class="tab"><button class="on">Buket</button><button>Bintang</button><button class="x" aria-label="Tutup">×</button></div><div id="hpi"></div>'; const b = hp.querySelectorAll(".tab button"); [buket, langit].forEach((f, i) => (b[i].onclick = () => { b[i].classList.add("on"); b[1 - i].classList.remove("on"); f(); })); b[2].onclick = tutupHp; hp.hidden = false; buket(); b[0].focus(); };
  const buket = () => { $("#hpi").innerHTML = '<canvas role="button" tabindex="0" aria-label="Buket bunga, ketuk untuk pesan"></canvas><p aria-live="polite"></p>'; const c = $("#hpi canvas"), p = $("#hpi p"); G.buket(c, -1); p.textContent = `Buket dari ${DATA.pengirim}. Ketuk bunganya.`; let k = -1; const pilih = (i) => { k = i; G.buket(c, i); p.textContent = "Aku suka: " + DATA.buket[i % DATA.buket.length].toLowerCase(); }; c.onclick = (e) => { const r = c.getBoundingClientRect(), a = (e.clientX - r.left) / r.width * 420, b = (e.clientY - r.top) / r.height * 560; let m = 0, dm = 1e9; G.kepala.forEach(([u, v], i) => { const d = Math.hypot(u - a, v - b); if (d <= dm) { dm = d; m = i; } }); pilih(dm < 90 ? m : (k + 1) % 7); }; c.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pilih((k + 1) % 7); } }; };
  const langit = () => {
    const n = DATA.bintang.length, garis = Array.from({ length: 721 }, (_, i) => { const a = i / 720 * Math.PI * 2; return [50 + 2.35 * 16 * Math.sin(a) ** 3, 47 - 2.3 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]; }), jarak = [0];
    garis.forEach((p, i) => i && jarak.push(jarak[i - 1] + Math.hypot(p[0] - garis[i - 1][0], p[1] - garis[i - 1][1]))); // bintang berjarak sama
    const t = DATA.bintang.map((_, i) => garis[jarak.findIndex((d) => d >= jarak[720] * i / n)]);
    $("#hpi").innerHTML = `<svg class="g" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="${t.map((p) => p.join()).join(" ")}"/></svg>${t.map(([a, b], i) => `<button class="bn" style="left:${a}%;top:${b}%" aria-label="Bintang ${i + 1}"><img class="px" src="${G.bintang[5]}" alt=""></button>`).join("")}<span class="teng">Ketuk bintangnya satu-satu</span>`; let s = 0;
    $("#hpi").querySelectorAll(".bn").forEach((b, i) => (b.onclick = () => { if (b.classList.contains("on")) return besar(DATA.bintang[i]); b.classList.add("on"); const g = b.firstChild; g.classList.remove("px"); g.src = "foto/" + DATA.bintang[i]; g.alt = "Foto Ami"; if (++s === n) { $("#hpi .teng").textContent = "Semua bintangnya kamu"; konfeti(100); } else $("#hpi .teng").textContent = `${s} dari ${n} bintang nyala`; }));
  };

  // efek kecil
  const konfeti = (n) => { if (tenang) return; for (let i = 0; i < n; i++) { const c = document.createElement("i"); c.className = "cf"; c.style.cssText = `left:${acak(0, 100)}%;background:${["#ff6f91", "#ffc93c", "#6cb8f0", "#8fd6b4", "#b79bf0"][i % 5]};animation-delay:${acak(0, 1)}s;--x:${acak(-80, 80)}px`; document.body.append(c); setTimeout(() => c.remove(), 4200); } };
  if (!tenang) addEventListener("pointerdown", (e) => { for (let i = 0; i < 3; i++) { const h = document.createElementNS("http://www.w3.org/2000/svg", "svg"); h.setAttribute("class", "hati"); h.setAttribute("viewBox", "0 0 24 24"); h.innerHTML = '<path d="M12 21C-4 10 5 1 12 8C19 1 28 10 12 21Z"/>'; h.style.cssText = `left:${e.clientX - 10}px;top:${e.clientY - 10}px;--x:${acak(-50, 50)}px;--r:${acak(-40, 40)}deg`; document.body.append(h); setTimeout(() => h.remove(), 1000); } });
  addEventListener("keydown", (e) => { if (e.key !== "Escape") return; if (!$("#besar").hidden) $("#besar").hidden = true; else if (!hp.hidden) tutupHp(); else if (!$("#panel").hidden) tutup(); });
}
