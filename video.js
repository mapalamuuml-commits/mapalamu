/* ===== Galeri Video MAPALAMU – video.js =====
   Tambah video: salin satu blok { ... } di VIDEO, lalu ubah isinya.
   - Video file : isi src:"assets/videos/nama.mp4" (maks ~25 MB per file untuk unggah lewat web GitHub)
   - YouTube    : isi yt:"KODE_VIDEO" (bagian setelah v= pada alamat YouTube), kosongkan src
   - poster     : gambar sampul (opsional), mis. "assets/images/video-1-poster.jpg"
   - kat        : kategori untuk filter (Ekspedisi, Kegiatan, Dokumentasi, dll.) */
const VIDEO = [
  { t: "Video MAPALAMU (ganti judul)", d: "Tanggal – isi di sini", kat: "Dokumentasi", s: "Deskripsi singkat video – isi di sini.", src: "assets/videos/video-1.mp4", poster: "assets/images/video-1-poster.jpg", yt: "" }
];

(function () {
  const wrap = document.getElementById("video"), bar = document.getElementById("vidFilter");
  if (!wrap) return;
  const B = "../";
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  let cur = "Semua";
  const media = v => v.yt
    ? `<div class="vid-frame"><iframe src="https://www.youtube.com/embed/${v.yt}" title="${esc(v.t)}" loading="lazy" allowfullscreen></iframe></div>`
    : `<video controls playsinline preload="metadata" ${v.poster ? `poster="${B + v.poster}"` : ""} src="${B + v.src}"></video>`;
  function run() {
    const l = VIDEO.filter(v => cur === "Semua" || v.kat === cur);
    wrap.innerHTML = l.map(v => `<article class="card vid-card">${media(v)}<div class="bd"><span class="tag">${esc(v.kat)}</span><span class="date">${esc(v.d)}</span><h3>${esc(v.t)}</h3><p>${esc(v.s)}</p></div></article>`).join("") || `<p class="empty">Belum ada video di kategori ini.</p>`;
  }
  if (bar) {
    const cats = ["Semua", ...new Set(VIDEO.map(v => v.kat))];
    bar.innerHTML = cats.map((c, i) => `<button class="chip ${i ? "" : "on"}" data-c="${c}">${c}</button>`).join("");
    bar.querySelectorAll(".chip").forEach(b => b.onclick = () => { bar.querySelectorAll(".chip").forEach(x => x.classList.remove("on")); b.classList.add("on"); cur = b.dataset.c; run(); });
  }
  run();
})();
