/* ===== MAPALAMU – pengurus.js =====
   Data Struktur Pengurus & Pendiri. Edit nama, nama lapangan (lap), NRA di sini.
   FOTO: taruh di assets/images/pengurus/ (pendiri: assets/images/pendiri/).
   Nama file otomatis = nama lapangan huruf kecil, spasi jadi "-", contoh: tambora.jpg, figuer-of-eight.jpg.
   Jika belum punya nama lapangan, pakai nama lengkap (contoh: yudha-prayogi.jpg).
   Mau nama file lain? Tambahkan properti foto:"namafile.jpg" pada orang tersebut.
   Isi kosong ("") akan tampil sebagai [isi]. */
const ORG = {
  mpo: [
    { jabatan: "Ketua", nama: "Rezaldi Ramadan Huda, S.A.P", lap: "", nra: "" },
    { jabatan: "Sekretaris", nama: "Ahmad M Nur. S.P", lap: "", nra: "" },
    { jabatan: "Anggota", nama: "Akbar Djumaan, S.IP", lap: "", nra: "" },
    { jabatan: "Anggota", nama: "Ajin Sipahu, S.Agr", lap: "", nra: "" },
    { jabatan: "Anggota", nama: "Amar Ali, S.Kom", lap: "", nra: "" },
    { jabatan: "Anggota", nama: "Deddy Lisabu, S.H", lap: "", nra: "" },
    { jabatan: "Anggota", nama: "Muh.Fazry Daryanto", lap: "", nra: "" }
  ],
  ketua: { jabatan: "Ketua Umum", nama: "Esra Natan Valentino Mombilia", lap: "Tambora", nra: "024.120.CPB" },
  sekretaris: { jabatan: "Sekretaris", nama: "Nurianti Sadalia", lap: "Anggrek", nra: "025.140.GSK", anggota: [] },
  bendahara: { jabatan: "Bendahara", nama: "Shindy Jesika Margareth", lap: "Savana", nra: "024.122.KSB",
    anggota: [{ jabatan: "Anggota", nama: "Amel Nur Fabilah", lap: "Kilat", nra: "026.143.AB" }] },
  bidang: [
        { bidang: "KABID DIKLATSAR", kabid: { nama: "Teguh Adityanto", lap: "Tebing", nra: "024.127.AB" },
      anggota: [
        { nama: "Daniel V M Dandela", lap: "Arus", nra: "024.124.AB" },
        { nama: "Fitra Ramadhani", lap: "Awan", nra: "026.142.AB" }] },
    { bidang: "KABID KESEKRETARIATAN", kabid: { nama: "Yudha Prayogi", lap: "", nra: "" },
      anggota: [{ nama: "Zikrilah", lap: "", nra: "Mangrove" }, { nama: "Sendy Rachel Tupan", lap: "Badai", nra: "" }] },
    { bidang: "KABID HUMAS", kabid: { nama: "Desi Fajrianty", lap: "", nra: "" },
      anggota: [{ nama: "Tesa Wulandari", lap: "Raflesia", nra: "" }, { nama: "Nur Aida", lap: "", nra: "" }] },
    { bidang: "KABID MEDIA & KOMUNIKASI", kabid: { nama: "Fasha Maulina Putri", lap: "", nra: "" },
      anggota: [{ nama: "Tiara Anggraini Setiawan", lap: "", nra: "" }, { nama: "Okray G Porenta Sasegade", lap: "", nra: "" }] },
    { bidang: "KABID KSDA", kabid: { nama: "Valentinus Sandri Angkona", lap: "", nra: "" },
      anggota: [{ nama: "Tri Indra Kirana Saluki", lap: "", nra: "" }, { nama: "Sri Elvira Mayur", lap: "", nra: "" }] }
  ]
};

/* alm:true = tampil sebagai Almarhum. info = informasi singkat tentang pendiri (isi sendiri). */
const PENDIRI = [
  { nama: "Moh. Apri Laode Riago, SH", lap: "Chalk Back", nra: "007.005.001 JKR", alm: false, info: "" },
  { nama: "Dr. Ade Putra Ode Amane, S.Sos.,M.Si", lap: "Karamantel", nra: "007.006.002 JKR", alm: false, info: "" },
  { nama: "Alm. Dr. Masrion Tahawali, S.Pdi.,M.Pd", lap: "Figuer Of Eight", nra: "007.007.003 JKR", alm: true, info: "" },
  { nama: "Meldy Batili, S.Agr", lap: "Weabing", nra: "007.008.004 JKR", alm: false, info: "" },
  { nama: "Dedi Said", lap: "Harnest", nra: "007.009.005 JKR", alm: false, info: "" },
  { nama: "Alm. Rudi, S.Pdi", lap: "Magnesium", nra: "007.010.006 JKR", alm: true, info: "" }
];

(function () {
  const B = "../";
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const AVATAR = "data:image/svg+xml;utf8," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' fill='#d7e6da'/><circle cx='60' cy='46' r='22' fill='#6e8f78'/><path d='M16 120c4-30 22-44 44-44s40 14 44 44z' fill='#6e8f78'/></svg>");
  const val = (v, ph) => v ? esc(v) : `<i class="isi">${ph}</i>`;
  const foto = (p, dir) => `${B}assets/images/${dir}/${p.foto || slug(p.lap || p.nama) + ".jpg"}`;
  const img = (p, dir) => `<img data-av src="${foto(p, dir)}" alt="Foto ${esc(p.nama)}" loading="lazy">`;

  /* kartu orang: size = lg | md | sm */
  const node = (p, dir, size, tag) => `<div class="org-node ${size === "sm" ? "" : "v"} ${size}">${img(p, dir)}
    <div class="org-txt">${tag ? `<span class="tag">${esc(tag)}</span>` : ""}<b class="org-nama">${val(p.nama, "[Nama lengkap]")}</b>
    <span class="org-meta">Nama Lapangan: ${val(p.lap, "[isi]")}</span><span class="org-meta">NRA: ${val(p.nra, "[isi]")}</span></div></div>`;
  const anggotaList = (list, dir) => list.map(a => node(a, dir, "sm", a.jabatan || "Anggota")).join("");

  function avatarFallback(root) {
    root.querySelectorAll("img[data-av]").forEach(i => {
      const fix = () => { i.src = AVATAR; };
      i.addEventListener("error", fix, { once: true });
      if (i.complete && i.naturalWidth === 0) fix();
    });
  }

  /* ---------- Struktur Pengurus ---------- */
  const chart = document.getElementById("orgChart");
  if (chart) {
    const D = "pengurus", o = ORG;
    chart.innerHTML = `
    <div class="org-legend" aria-label="Keterangan garis">
      <span><i class="cmd"></i><b>Garis Komando</b> – jalur perintah dan tanggung jawab dari Ketua Umum kepada pengurus harian dan bidang.</span>
      <span><i class="ins"></i><b>Garis Instruksi</b> – jalur arahan dan pengawasan dari Majelis Pengawas Organisasi kepada Ketua Umum.</span>
    </div>
    <section class="mpo-box" aria-label="Majelis Pengawas Organisasi"><h2>Majelis Pengawas Organisasi (MPO)</h2>
      <div class="mpo-grid">${o.mpo.map(p => node(p, D, "sm", p.jabatan)).join("")}</div></section>
    <div class="vline ins" role="img" aria-label="Garis instruksi dari MPO ke Ketua Umum"></div>
    <div class="ph-row">
      <div class="ph-sek">${node(o.sekretaris, D, "md", o.sekretaris.jabatan)}</div>
      <div class="hline ph-h1" role="img" aria-label="Garis komando"></div>
      <div class="ph-ket">${node(o.ketua, D, "lg", o.ketua.jabatan)}</div>
      <div class="hline ph-h2" role="img" aria-label="Garis komando"></div>
      <div class="ph-ben">${node(o.bendahara, D, "md", o.bendahara.jabatan)}</div>
      <div class="ph-bsek">${o.sekretaris.anggota.length ? `<div class="vline"></div>${anggotaList(o.sekretaris.anggota, D)}` : ""}</div>
      <div class="ph-bket"></div>
      <div class="ph-bben">${o.bendahara.anggota.length ? `<div class="vline"></div>${anggotaList(o.bendahara.anggota, D)}` : ""}</div>
    </div>
    <ul class="tree" aria-label="Bidang-bidang">${o.bidang.map(b => `<li>${node(b.kabid, D, "md", b.bidang)}
      ${b.anggota.length ? `<ul class="sub">${b.anggota.map(a => `<li>${node(a, D, "sm", "Anggota")}</li>`).join("")}</ul>` : ""}</li>`).join("")}</ul>`;
    avatarFallback(chart);
  }

  /* ---------- Pendiri ---------- */
  const pd = document.getElementById("pendiri");
  if (pd) {
    pd.innerHTML = PENDIRI.map(p => `<article class="pd-card">
      <div class="pd-foto ${p.alm ? "alm" : ""}"><img data-av src="${foto(p, "pendiri")}" alt="Foto ${esc(p.nama)}" loading="lazy">${p.alm ? `<span class="pd-alm">ALMARHUM</span>` : ""}</div>
      <div class="bd"><h3>${val(p.nama, "[Nama lengkap]")}</h3>
        <span class="tag">Nama Lapangan: ${val(p.lap, "[isi]")}</span>
        <span class="org-meta">NRA: ${val(p.nra, "[isi]")}</span>
        <p>${p.info ? esc(p.info) : `<i class="isi">[Informasi singkat tentang pendiri – isi di pengurus.js]</i>`}</p></div></article>`).join("");
    avatarFallback(pd);
  }
})();
