/* ===== MAPALAMU – script.js (Vanilla JS) =====
   Edit data di bagian DATA untuk mengganti konten. Ganti gambar: isi properti "img" dengan path file asli,
   contoh: img:"assets/images/gallery/foto1.jpg". Jika kosong, placeholder otomatis dipakai. */
const B = document.body.dataset.base || "";   // "" untuk root, "../" untuk /pages
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- ALAMAT SOSMED & PETA (ganti dengan yang asli) ---------- */
const SOSMED = {
  wa:        "6285166270154",                      // nomor WhatsApp penerima pesan (format 62...)
  instagram: "https://www.instagram.com/mapalamuuml?jplx=Nzg0cXB3bXFpancz&utm_source=qr",
  facebook:  "https://www.facebook.com/share/1A5jHS5xcW/?mibextid=wwXIfr",          // ganti dengan link halaman Facebook MAPALAMU
  tiktok:    "https://www.tiktok.com/@mapalamu.uml?is_from_webapp=1&sender_device=pc",
  youtube:   "https://www.youtube.com/",           // ganti dengan link kanal YouTube MAPALAMU
  peta:      "https://www.google.com/maps?q=-0.9365501,122.807682&z=17&output=embed",
  petaLink:  "https://maps.app.goo.gl/53ZD1KFTUXoNRQHk9"
};

/* ---------- DATA (placeholder – mudah diedit) ---------- */
const NAV = [
  ["Beranda", "index.html"],
  ["Profil Organisasi", [["Tentang MAPALAMU","pages/profil.html"],["Sejarah Organisasi","pages/sejarah.html"],["Visi dan Misi","pages/profil.html#visi"],["Pendiri Organisasi","pages/pendiri.html"],["Struktur Pengurus","pages/pengurus.html"],["Divisi MAPALAMU","pages/divisi.html"]]],
  ["Kegiatan", [["PEDIKSABA","pages/kegiatan.html#PEDIKSABA"],["PEMANTAPAN","pages/kegiatan.html#PEMANTAPAN"],["EKSPEDISI","pages/kegiatan.html#EKSPEDISI"],["MUBES","pages/kegiatan.html#MUBES"],["MILAD","pages/kegiatan.html#MILAD"],["Pendidikan dan Pelatihan","pages/artikel.html"]]],
  ["Ekspedisi", [["Ekspedisi Gunung","pages/ekspedisi.html#Gunung Hutan"],["Ekspedisi Caving","pages/ekspedisi.html#Caving"],["Ekspedisi Rock Climbing","pages/ekspedisi.html#Rock Climbing"],["Ekspedisi Konservasi","pages/ekspedisi.html#Konservasi"],["Laporan Perjalanan","pages/ekspedisi.html"]]],
  ["Media", [["Berita Organisasi","pages/artikel.html"],["Artikel dan Materi","pages/artikel.html"],["Galeri Foto","pages/galeri.html"],["Galeri Video","pages/video.html"]]],
  ["Arsip Organisasi", [["Arsip Surat","pages/arsip.html#surat"],["Arsip SK","pages/arsip.html#sk"],["Program Kerja","pages/arsip.html#proker"],["Laporan Pertanggungjawaban","pages/arsip.html#lpj"],["Arsip Kepengurusan","pages/arsip.html#pengurus"]]],
  ["Kontak", "pages/kontak.html"]
];
const DIV = [
  ["⛰️","Gunung Hutan","Pendakian, navigasi darat, dan survival di hutan serta gunung."],
  ["🕳️","Caving / Susur Gua","Penelusuran dan pemetaan gua dengan teknik aman."],
  ["🧗","Rock Climbing","Panjat tebing dan teknik tali."],
  ["🌱","Konservasi SDA","Penanaman, edukasi, dan pelestarian lingkungan."],
  ["⛑️","Search and Rescue","Pencarian, pertolongan, dan manajemen bencana."],
  ["🤿","Diving","Penyelaman dan pelestarian ekosistem perairan."]
];
/* Foto kegiatan: taruh di assets/images/kegiatan/ lalu isi img. Kosongkan img:"" jika belum ada foto. */
const KEG = [
  { t: "PEDIKSABA",  kat: "PEDIKSABA",  d: "12 Okt (contoh)", s: "Pembentukan karakter mahasiswa pecinta alam.", img: "assets/images/kegiatan/pediksaba.jpg" },
  { t: "PEMANTAPAN", kat: "PEMANTAPAN", d: "05 Okt (contoh)", s: "Peningkatan kapasitas anggota.",               img: "assets/images/kegiatan/pemantapan.jpg" },
  { t: "EKSPEDISI",  kat: "EKSPEDISI",  d: "28 Sep (contoh)", s: "Menjelajahi alam Banggai.",                    img: "assets/images/kegiatan/ekspedisi.jpg" },
  { t: "MUBES XIX",  kat: "MUBES",      d: "Tanggal 24 November 2026", s: "Musyawarah Besar ke-XIX MAPALAMU.",            img: "assets/images/kegiatan/mubes-xix.jpg" },
  { t: "MILAD",      kat: "MILAD",      d: "20 Jul (contoh)", s: "Perayaan Milad MAPALAMU.",                     img: "assets/images/kegiatan/milad.jpg" }
];
const EXP = [
  {n:"Ekspedisi Gunung (contoh)",kat:"Gunung Hutan",lok:"Lokasi – isi di sini",tgl:"Tanggal – isi di sini",tim:"Nama tim",s:"Deskripsi perjalanan placeholder."},
  {n:"Susur Gua (contoh)",kat:"Caving",lok:"Lokasi – isi di sini",tgl:"Tanggal – isi di sini",tim:"Nama tim",s:"Deskripsi perjalanan placeholder."},
  {n:"Latihan Panjat (contoh)",kat:"Rock Climbing",lok:"Lokasi – isi di sini",tgl:"Tanggal – isi di sini",tim:"Nama tim",s:"Deskripsi perjalanan placeholder."},
  {n:"Aksi Penanaman (contoh)",kat:"Konservasi",lok:"Lokasi – isi di sini",tgl:"Tanggal – isi di sini",tim:"Nama tim",s:"Deskripsi kegiatan placeholder."},
  {n:"Operasi SAR (contoh)",kat:"SAR",lok:"Lokasi – isi di sini",tgl:"Tanggal – isi di sini",tim:"Nama tim",s:"Deskripsi kegiatan placeholder."},
  {n:"Penyelaman (contoh)",kat:"Diving",lok:"Lokasi – isi di sini",tgl:"Tanggal – isi di sini",tim:"Nama tim",s:"Deskripsi kegiatan placeholder."}
];
const ART = [
  ["Pentingnya Konservasi Alam untuk Masa Depan","Konservasi","10 Okt 2026"],
  ["Dasar Navigasi Darat: Peta dan Kompas","Navigasi Darat","02 Okt 2026"],
  ["Prinsip Survival di Hutan","Survival","25 Sep 2026"],
  ["Pengenalan Mountaineering","Mountaineering","18 Sep 2026"],
  ["Keselamatan dalam Caving","Caving","05 Sep 2026"],
  ["Teknik Dasar Rock Climbing","Rock Climbing","28 Agu 2026"],
  ["Dasar Search and Rescue","Search and Rescue","15 Agu 2026"],
  ["Pengantar Diving","Diving","01 Agu 2026"]
].map(a=>({t:a[0],kat:a[1],d:a[2]+" (contoh)",s:"Ringkasan artikel placeholder – ganti dengan isi artikel asli."}));
const GAL = [["Gunung Hutan",2026],["Caving",2026],["Rock Climbing",2025],["Konservasi",2025],["Gunung Hutan",2025],["SAR",2024],["Diving",2024],["Konservasi",2026]]
  .map((g,i)=>({kat:g[0],th:g[1],cap:`Dokumentasi ${g[0]} ${g[1]} (contoh)`,img:""}));

/* ---------- Placeholder gambar (SVG data-URI) ---------- */
function ph(label, i = 0, w = 640, h = 400) {
  const hue = 105 + (i * 23) % 70;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='hsl(${hue},45%,22%)'/><stop offset='1' stop-color='hsl(${hue + 30},40%,48%)'/></linearGradient></defs><rect width='100%' height='100%' fill='url(#g)'/><path d='M0 ${h}L${w * .3} ${h * .45}L${w * .5} ${h * .7}L${w * .72} ${h * .3}L${w} ${h}Z' fill='#0b1a10' opacity='.45'/><text x='50%' y='45%' fill='#fff' opacity='.85' font-family='sans-serif' font-size='${w / 22}' text-anchor='middle'>${label.replace(/&/g, "dan").replace(/</g, "")}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}
const imgTag = (o, i, alt) => { const f = ph(alt, i); return `<img src="${o.img ? B + o.img : f}" alt="Foto: ${alt}" loading="lazy" onerror="this.onerror=null;this.src='${f.replace(/'/g, "%27")}'">`; };

/* ---------- Header & Footer ---------- */
function buildHeader() {
  /* Ikon tab browser (favicon): memakai logo di assets/images/Logo-Mapalamu.jpg */
  if (!$("link[rel=icon]")) { const ic = document.createElement("link"); ic.rel = "icon"; ic.type = "image/jpeg"; ic.href = B + "assets/images/Logo-Mapalamu.jpg"; document.head.appendChild(ic); }
  const cur = location.pathname.split("/").pop() || "index.html";
  const items = NAV.map(([label, t]) => Array.isArray(t)
    ? `<li class="has-dd"><button aria-haspopup="true" aria-expanded="false">${label}<i class="caret"></i></button><ul class="dd">${t.map(([l, h]) => `<li><a href="${B + h}">${l}</a></li>`).join("")}</ul></li>`
    : `<li><a href="${B + t}" class="${t.endsWith(cur) ? "active" : ""}">${label}</a></li>`).join("");
  $("#site-header").innerHTML = `
  <div class="topbar"><div class="container"><span>📅 1 Desember 2007</span><span>📍 Luwuk, Sulawesi Tengah</span></div></div>
  <div class="site-header"><div class="container">
    <a class="brand" href="${B}index.html"><img src="${B}assets/images/Logo-Mapalamu.jpg" alt="Logo MAPALAMU" onerror="this.style.visibility='hidden'"><span><b>MAPALAMU</b><small>Mahasiswa Pecinta Alam<br>Universitas Muhammadiyah Luwuk</small></span></a>
    <button class="burger" aria-label="Buka menu" aria-expanded="false"><span></span><span></span><span></span></button>
    <ul class="nav">${items}</ul></div></div>`;
  $("#site-footer").innerHTML = `
  <section class="cta"><div class="container"><h2>Jelajahi Alam, Kembangkan Potensi, dan Jadilah Bagian dari <em>MAPALAMU</em>.</h2><a class="btn btn-gold" href="${B}pages/kontak.html">Bergabung Sekarang</a></div></section>
  <footer><div class="container"><div class="grid">
    <div><h4>MAPALAMU</h4><p>Mahasiswa Pecinta Alam<br>Universitas Muhammadiyah Luwuk</p></div>
    <div><h4>Sekretariat</h4><p>Universitas Muhammadiyah Luwuk<br>Jl. KH Ahmad Dahlan No. 79, Luwuk<br>Kab. Banggai, Sulawesi Tengah</p></div>
    <div><h4>Ikuti Kami</h4><p><a href="${SOSMED.instagram}" target="_blank" rel="noopener">Instagram</a> · <a href="${SOSMED.youtube}" target="_blank" rel="noopener">YouTube</a> · <a href="${SOSMED.facebook}" target="_blank" rel="noopener">Facebook</a> · <a href="${SOSMED.tiktok}" target="_blank" rel="noopener">TikTok</a></p></div>
    <div><h4>Navigasi Cepat</h4><p><a href="${B}index.html">Beranda</a> | <a href="${B}pages/profil.html">Profil</a> | <a href="${B}pages/kegiatan.html">Kegiatan</a> | <a href="${B}pages/galeri.html">Galeri</a> | <a href="${B}pages/kontak.html">Kontak</a></p></div>
  </div><p class="copy">© 2026 MAPALAMU. All Rights Reserved.</p></div></footer>
  <button id="toTop" aria-label="Kembali ke atas">↑</button>`;
}

/* ---------- Navbar: dropdown, hamburger ---------- */
function initNav() {
  const nav = $(".nav"), burger = $(".burger");
  burger.onclick = () => { const on = nav.classList.toggle("show"); burger.classList.toggle("on", on); burger.setAttribute("aria-expanded", on); };
  const closeAll = () => $$(".has-dd").forEach(d => { d.classList.remove("open"); $("button", d).setAttribute("aria-expanded", "false"); });
  $$(".has-dd > button").forEach(b => b.onclick = e => {
    e.stopPropagation(); const li = b.parentElement, was = li.classList.contains("open"); closeAll();
    if (!was) { li.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
  });
  document.addEventListener("click", e => { if (!e.target.closest(".nav")) closeAll(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeAll(); } });
  $$(".dd a").forEach(a => a.addEventListener("click", () => { closeAll(); nav.classList.remove("show"); burger.classList.remove("on"); }));
  /* panah atas/bawah di dalam dropdown */
  $$(".dd").forEach(dd => dd.addEventListener("keydown", e => {
    const l = $$("a", dd), i = l.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); l[(i + 1) % l.length].focus(); }
    if (e.key === "ArrowUp") { e.preventDefault(); l[(i - 1 + l.length) % l.length].focus(); }
  }));
  $$(".has-dd > button").forEach(b => b.addEventListener("keydown", e => { if (e.key === "ArrowDown") { b.parentElement.classList.add("open"); $(".dd a", b.parentElement).focus(); } }));
}


/* ---------- DATA PENGURUS 2026–2027 (edit nama di sini) ---------- */
const PENGURUS = {
  mpo: { judul: "Majelis Pengawas Organisasi (MPO)", ketua: "Rezaldi Ramadan Huda, S.A.P", sekretaris: "Ahmad M Nur. S.P",
    anggota: ["Akbar Djumaan, S.IP", "Ajin Sipahu, S.Agr", "Amar Ali, S.Kom", "Deddy Lisabu, S.H", "Muh.Fazry Daryanto"] },
  ph: { judul: "Pengurus Harian (PH)", anggota: [
    ["Ketua Umum", "Esra Natan Valentino Mombilia"],
    ["Sekretaris", "Nurianti Sadalia"],
    ["Bendahara", "Shindy Jesika Margareth Bainggeli", ["Amel Nur Fabilah"]] ] },
  bidang: [
    { nama: "KABID DIKLATSAR", kabid: "Teguh Aditadiyanto", anggota: ["Daniel Valentino M Dandela"] },
    { nama: "KABID KESEKRETARIATAN", kabid: "Yudha Prayogi", anggota: ["Zikrilah", "Sendy Rachel Tupan"] },
    { nama: "KABID HUMAS", kabid: "Desi Fajrianty", anggota: ["Tesa Wulandari", "Nur Aida"] },
    { nama: "KABID MEDIA & KOMUNIKASI", kabid: "Fasha Maulina Putri", anggota: ["Tiara Anggraini Setiawan", "Okray G Porenta Sasegade"] },
    { nama: "KABID KSDA", kabid: "Valentinus Sandri Angkona", anggota: ["Tri Indra Kirana Saluki", "Sri Elvira Mayur"] }
  ]
};
function renderPengurus() {
  const el = $("#strukturPengurus"); if (!el) return;
  const esc = t => t.replace(/&/g, "&amp;");
  el.innerHTML = `
  <h2 class="sec-title">${PENGURUS.ph.judul}</h2>
  <div class="grid g3">${PENGURUS.ph.anggota.map(([j, n, sub]) => `<div class="card reveal"><div class="bd"><span class="tag">${j}</span><h3>${n}</h3>${sub ? `<p class="date">Anggota ${j}</p><ul style="padding-left:18px;font-size:.9rem;color:#456">${sub.map(a => `<li>${a}</li>`).join("")}</ul>` : ""}</div></div>`).join("")}</div>
  <h2 class="sec-title" style="margin-top:36px">Bidang-Bidang</h2>
  <div class="grid g3">${PENGURUS.bidang.map(b => `<div class="card reveal"><div class="bd"><span class="tag">${esc(b.nama)}</span><h3>${b.kabid}</h3><p class="date">Anggota ${esc(b.nama.replace(/^KABID /, "Bidang "))}</p>
    <ul style="padding-left:18px;font-size:.9rem;color:#456">${b.anggota.map(a => `<li>${a}</li>`).join("")}</ul></div></div>`).join("")}</div>
  <h2 class="sec-title" style="margin-top:36px">${PENGURUS.mpo.judul}</h2>
  <div class="grid g3">
    <div class="card reveal"><div class="bd"><span class="tag">Ketua</span><h3>${PENGURUS.mpo.ketua}</h3></div></div>
    <div class="card reveal"><div class="bd"><span class="tag">Sekretaris</span><h3>${PENGURUS.mpo.sekretaris}</h3></div></div>
    <div class="card reveal"><div class="bd"><span class="tag">Anggota</span><p class="date">Anggota MPO</p>
      <ul style="padding-left:18px;font-size:.95rem;color:#456">${PENGURUS.mpo.anggota.map(a => `<li>${a}</li>`).join("")}</ul></div></div></div>`;
}

/* ---------- Renderer ---------- */
/* Modal detail: dipakai semua tombol "Selengkapnya" */
const MODAL = {}; let mid = 0;
const reg = (title, tag, date, text, icon = "") => { const k = "m" + (mid++); MODAL[k] = { title, tag, date, text, icon }; return k; };
const card = (img, tag, title, text, date, link = "#", key = "") => `<article class="card reveal">${img}<div class="bd">${tag ? `<span class="tag">${tag}</span>` : ""}${date ? `<span class="date">${date}</span>` : ""}<h3>${title}</h3><p>${text}</p><a class="more" href="${link}" ${key ? `data-m="${key}"` : ""}>Selengkapnya</a></div></article>`;
function openModal(o) {
  let m = $("#modal"); if (!m) { m = document.createElement("div"); m.id = "modal"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); document.body.appendChild(m);
    m.onclick = e => { if (e.target === m || e.target.closest(".modal-x")) m.classList.remove("on"); };
    document.addEventListener("keydown", e => { if (e.key === "Escape") m.classList.remove("on"); }); }
  m.innerHTML = `<div class="modal-box"><button class="modal-x" aria-label="Tutup">×</button>${o.icon ? `<div style="font-size:2.2rem">${o.icon}</div>` : ""}${o.tag ? `<span class="tag">${o.tag}</span>` : ""}<h3>${o.title}</h3>${o.date ? `<p class="date">${o.date}</p>` : ""}<p>${o.text}</p><p class="ph-note">Keterangan lengkap belum diisi – tambahkan di script.js.</p><button class="btn btn-green modal-x" style="margin-top:8px">Tutup</button></div>`;
  m.classList.add("on"); $(".modal-x", m).focus();
}
document.addEventListener("click", e => { const a = e.target.closest("[data-m]"); if (!a) return; e.preventDefault(); openModal(MODAL[a.dataset.m]); });
function filterBar(el, cats, cb, extra = "") {
  el.innerHTML = ["Semua", ...cats].map((c, i) => `<button class="chip ${i ? "" : "on"}" data-c="${c}">${c}</button>`).join("") + extra;
  $$(".chip", el).forEach(b => b.onclick = () => { $$(".chip", el).forEach(x => x.classList.remove("on")); b.classList.add("on"); cb(); });
}
const active = el => $(".chip.on", el)?.dataset.c || "Semua";

function renderAll() {
  const d = $("#divisi"); if (d) d.innerHTML = DIV.map(x => `<div class="card div-card reveal"><div class="ic">${x[0]}</div><h3>${x[1]}</h3><p>${x[2]}</p>${x[1] === "Gunung Hutan" ? `<a class="more" href="${B}pages/divisi-gunung-hutan.html">Selengkapnya</a>` : `<a class="more" href="#" data-m="${reg(x[1], "Divisi MAPALAMU", "", x[2], x[0])}">Selengkapnya</a>`}</div>`).join("");
  const k = $("#kegiatan"); if (k) {
    const home = k.dataset.limit, run = () => { const f = $("#kegFilter") ? active($("#kegFilter")) : "Semua";
      k.innerHTML = KEG.filter(x => f === "Semua" || x.kat === f).map((x, i) => card(imgTag(x, i, x.t), x.kat, x.t, x.s, x.d, "#", reg(x.t, x.kat, x.d, x.s))).join(""); observe(); };
    if ($("#kegFilter")) { filterBar($("#kegFilter"), KEG.map(x => x.kat), run); const h = decodeURIComponent(location.hash.slice(1)); if (h) { const b = $$("#kegFilter .chip").find(c => c.dataset.c === h); b?.click(); } }
    run(); }
  const e = $("#ekspedisi"); if (e) {
    const run = () => { const f = active($("#expFilter")); const l = EXP.filter(x => f === "Semua" || x.kat === f);
      e.innerHTML = l.map((x, i) => `<article class="card reveal">${imgTag({}, i + 3, x.n)}<div class="bd"><span class="tag">${x.kat}</span><h3>${x.n}</h3><p>📍 ${x.lok}<br>🗓️ ${x.tgl}<br>👥 ${x.tim}</p><p>${x.s}</p><a class="more" href="#" data-rep="${x.n}">Baca laporan lengkap</a></div></article>`).join("") || `<p class="empty">Belum ada ekspedisi di kategori ini.</p>`; observe();
      $$("[data-rep]", e).forEach(a => a.onclick = ev => { ev.preventDefault(); alert("Laporan lengkap \"" + a.dataset.rep + "\" belum diunggah. Tambahkan file PDF dan ubah tautan ini di script.js."); }); };
    filterBar($("#expFilter"), ["Gunung Hutan", "Caving", "Rock Climbing", "Konservasi", "SAR", "Diving"], run);
    const h = decodeURIComponent(location.hash.slice(1)); if (h) $$("#expFilter .chip").find(c => c.dataset.c === h)?.click();
    run(); }
  const a = $("#artikel"); if (a) {
    const lim = a.dataset.limit, cats = [...new Set(ART.map(x => x.kat))];
    const run = () => { const q = ($("#q")?.value || "").toLowerCase(), f = $("#artFilter") ? active($("#artFilter")) : "Semua";
      let l = ART.filter(x => (f === "Semua" || x.kat === f) && (x.t + x.s + x.kat).toLowerCase().includes(q)); if (lim) l = l.slice(0, +lim);
      a.innerHTML = l.map((x, i) => card(imgTag({}, i + 5, x.t), x.kat, x.t, x.s, x.d, "#", reg(x.t, x.kat, x.d, x.s))).join("") || `<p class="empty">Tidak ada artikel yang cocok. Coba kata kunci lain.</p>`; observe(); };
    if ($("#artFilter")) filterBar($("#artFilter"), cats, run); if ($("#q")) $("#q").oninput = run; run(); }
  const g = $("#galeri"); if (g) {
    const years = [...new Set(GAL.map(x => x.th))].sort().reverse(), lim = g.dataset.limit; let vis = [];
    const run = () => { const f = $("#galFilter") ? active($("#galFilter")) : "Semua", y = $("#year")?.value || "Semua";
      vis = GAL.filter(x => (f === "Semua" || x.kat === f) && (y === "Semua" || x.th == y)); if (lim) vis = vis.slice(0, +lim);
      g.innerHTML = vis.map((x, i) => `<figure data-i="${i}" tabindex="0" role="button" aria-label="Buka foto: ${x.cap}">${imgTag(x, i, x.kat)}<figcaption>${x.cap}</figcaption></figure>`).join("") || `<p class="empty">Tidak ada foto untuk filter ini.</p>`;
      $$("figure", g).forEach(f => { const open = () => lightbox(vis, +f.dataset.i); f.onclick = open; f.onkeydown = ev => { if (ev.key === "Enter") open(); }; }); };
    if ($("#galFilter")) { filterBar($("#galFilter"), [...new Set(GAL.map(x => x.kat))], run);
      $("#year").innerHTML = ["Semua", ...years].map(y => `<option>${y}</option>`).join(""); $("#year").onchange = run; }
    run(); }
}

/* ---------- Lightbox ---------- */
function lightbox(list, i) {
  let lb = $("#lb"); if (!lb) { lb = document.createElement("div"); lb.id = "lb"; lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-label", "Pratinjau foto");
    lb.innerHTML = `<button class="lb-btn lb-x" aria-label="Tutup">×</button><button class="lb-btn lb-prev" aria-label="Sebelumnya">‹</button><div><img alt=""><p></p></div><button class="lb-btn lb-next" aria-label="Berikutnya">›</button>`; document.body.appendChild(lb); }
  const show = n => { i = (n + list.length) % list.length; const o = list[i]; $("img", lb).src = o.img ? B + o.img : ph(o.kat, i, 1000, 640); $("img", lb).alt = o.cap; $("p", lb).textContent = o.cap + `  (${i + 1}/${list.length})`; };
  show(i); lb.classList.add("on");
  $(".lb-x", lb).onclick = () => lb.classList.remove("on"); $(".lb-prev", lb).onclick = () => show(i - 1); $(".lb-next", lb).onclick = () => show(i + 1);
  lb.onclick = e => { if (e.target === lb) lb.classList.remove("on"); };
  document.onkeydown = e => { if (!lb.classList.contains("on")) return; if (e.key === "Escape") lb.classList.remove("on"); if (e.key === "ArrowRight") show(i + 1); if (e.key === "ArrowLeft") show(i - 1); };
}

/* ---------- Hero slider (otomatis 5 detik, jeda saat disorot) ---------- */
function initHero() {
  const hero = $(".hero"); if (!hero) return;
  const slides = $$(".slide", hero), dots = $(".hero-dots", hero); let i = 0, t;
  slides.forEach((_, n) => { const b = document.createElement("button"); b.setAttribute("aria-label", "Foto " + (n + 1)); b.onclick = () => { go(n); play(); }; dots.appendChild(b); });
  const go = n => { i = (n + slides.length) % slides.length; slides.forEach((s, k) => s.classList.toggle("on", k === i)); $$("button", dots).forEach((b, k) => b.classList.toggle("on", k === i)); };
  const play = () => { clearInterval(t); if (!matchMedia("(prefers-reduced-motion:reduce)").matches) t = setInterval(() => go(i + 1), 5000); };
  $(".hero-prev", hero).onclick = () => { go(i - 1); play(); };
  $(".hero-next", hero).onclick = () => { go(i + 1); play(); };
  hero.onmouseenter = () => clearInterval(t); hero.onmouseleave = play;
  go(0); play();
}

/* ---------- Halaman Kontak: peta + sosmed ---------- */
function renderKontak() {
  const el = $("#kontakInfo"); if (!el) return;
  const L = (ic, judul, teks, url) => `<a class="kontak-card" href="${url}" target="_blank" rel="noopener"><span class="ic">${ic}</span><span><b>${judul}</b><small>${teks}</small></span></a>`;
  el.innerHTML = `<div class="kontak-grid">
    <div class="kontak-map"><iframe title="Peta lokasi sekretariat MAPALAMU" src="${SOSMED.peta}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>
    <div class="kontak-list">
      ${L("📍", "Lokasi Sekretariat", "Sekretariat MAPALAMU – buka di Google Maps", SOSMED.petaLink)}
      ${L("📘", "Facebook MAPALAMU", "Kunjungi halaman Facebook", SOSMED.facebook)}
      ${L("🎵", "TikTok MAPALAMU", "Tonton video kami", SOSMED.tiktok)}
      ${L("📸", "Instagram mapalamu", "Ikuti di Instagram", SOSMED.instagram)}
    </div></div>`;
}

/* ---------- Efek: reveal, counter, to-top, loader ---------- */
let io; function observe() { io ||= new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1 }); $$(".reveal:not(.in)").forEach(x => io.observe(x)); }
function counters() {
  $$("[data-count]").forEach(el => { const to = +el.dataset.count; new IntersectionObserver((es, ob) => { if (!es[0].isIntersecting) return; ob.disconnect(); let n = 0; const step = Math.max(1, Math.ceil(to / 50)); const t = setInterval(() => { n = Math.min(to, n + step); el.textContent = n; if (n >= to) clearInterval(t); }, 30); }).observe(el); });
}
function initTop() { const b = $("#toTop"); addEventListener("scroll", () => b.classList.toggle("on", scrollY > 400)); b.onclick = () => scrollTo({ top: 0 }); }
function initContact() {
  const f = $("form.contact"); if (!f) return;
  f.onsubmit = e => { e.preventDefault(); let ok = true; const v = (id, test, msg) => { const el = $("#" + id), er = $("#e-" + id); const bad = !test(el.value.trim()); er.textContent = bad ? msg : ""; if (bad) ok = false; };
    v("nama", s => s.length >= 3, "Isi nama minimal 3 huruf."); v("email", s => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s), "Masukkan alamat email yang valid."); v("pesan", s => s.length >= 10, "Pesan minimal 10 karakter.");
    if (ok) {
      const teks = `Halo MAPALAMU, saya ${$("#nama").value.trim()} (${$("#email").value.trim()}).\n\n${$("#pesan").value.trim()}`;
      window.open(`https://wa.me/${SOSMED.wa}?text=${encodeURIComponent(teks)}`, "_blank", "noopener");
      $(".ok").style.display = "block"; f.reset(); } };
}

document.addEventListener("DOMContentLoaded", () => {
  buildHeader(); initNav(); renderAll(); renderPengurus(); renderKontak(); initTop(); initHero(); initContact(); observe(); counters();
  $$(".hero .reveal, .section .reveal").forEach(x => x.classList.add("reveal"));
  addEventListener("load", () => $("#loader")?.classList.add("done")); setTimeout(() => $("#loader")?.classList.add("done"), 1500);
});
