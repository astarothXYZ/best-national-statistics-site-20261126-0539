// Aplikasi Portal Statistik Indonesia: router hash, halaman, dan interaksi.
// Semua halaman dirender dari data.js; tidak ada permintaan jaringan.
// Rute: #/ beranda, #/penduduk, #/ekonomi, #/harga, #/kerja, #/sosial,
// #/daerah, #/publikasi, #/tentang.

import {
  META, POPULATION_SERIES, POPULATION_FACTS, AGE_STRUCTURE, PROVINCES,
  GDP_GROWTH, GDP_FACTS, GDP_SECTORS, INFLATION_SERIES, INFLATION_FACTS,
  TPT_SERIES, LABOUR_FACTS, EMPLOYMENT_SECTORS, POVERTY_SERIES, POVERTY_FACTS,
  HUMAN_FACTS, RELEASES, fmt, fmtInt,
} from './data.js';
import { lineChart, barChart, donutChart, hbarChart, donutLegend } from './charts.js';

const app = document.getElementById('app');

function sourceLine(text) {
  return `<p class="source">Sumber: ${text}</p>`;
}

function kpiCard(value, unit, label, note) {
  return `<div class="kpi"><div class="kpi-value">${value}<span class="kpi-unit">${unit}</span></div>`
    + `<div class="kpi-label">${label}</div><div class="kpi-note">${note}</div></div>`;
}

function sectionHead(title, sub) {
  return `<div class="section-head"><h2>${title}</h2><p>${sub}</p></div>`;
}

function provinceRows(list) {
  const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
  return list.map((p) => {
    const share = (p.pop / 284.67) * 100;
    return `<tr><td>${p.name}</td><td>${p.island}</td>`
      + `<td class="num">${fmt(p.pop, 1)}</td><td class="num">${fmt(share, 1)}%</td>`
      + `<td><span class="bar"><span style="width:${Math.min(100, share * 4)}%"></span></span></td></tr>`;
  }).join('');
}

function provinceTable(list, id) {
  return `<table class="data-table" id="${id}"><thead><tr>`
    + `<th data-sort="name">Provinsi</th><th data-sort="island">Pulau</th>`
    + `<th data-sort="pop" class="num">Penduduk (juta)</th><th class="num">Pangsa</th><th>Grafik</th>`
    + `</tr></thead><tbody>${provinceRows(list)}</tbody></table>`;
}

// --- Halaman ---

function pageHome() {
  const top5 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `
  <section class="hero">
    <div class="hero-text">
      <p class="eyebrow">Data resmi ${META.sourceName}</p>
      <h1>Indonesia dalam angka, satu portal.</h1>
      <p class="lede">Penduduk, ekonomi, harga, ketenagakerjaan, dan kesejahteraan — angka resmi
      terbaru dengan sumber dan tahun yang jelas, siap diunduh dan dipakai.</p>
      <p class="hero-actions">
        <a class="btn primary" href="#/penduduk">Jelajahi penduduk</a>
        <a class="btn" href="#/publikasi">Unduh data (CSV)</a>
      </p>
    </div>
    <div class="hero-card">
      <h2>Angka utama</h2>
      <dl>
        <div><dt>Penduduk 2025</dt><dd>284,67 juta jiwa</dd></div>
        <div><dt>Pertumbuhan ekonomi 2025</dt><dd>5,11%</dd></div>
        <div><dt>Inflasi 2025</dt><dd>2,92%</dd></div>
        <div><dt>Pengangguran (Nov 2025)</dt><dd>4,74%</dd></div>
        <div><dt>Kemiskinan (Sep 2025)</dt><dd>8,25%</dd></div>
      </dl>
      ${sourceLine('BPS, SUPAS 2025 dan Berita Resmi Statistik 2025–2026.')}
    </div>
  </section>

  <section class="kpis" aria-label="Indikator utama">
    ${kpiCard('284,67', ' jt', 'Penduduk', 'SUPAS 2025 · tumbuh 1,08%/th')}
    ${kpiCard('5,11', '%', 'Pertumbuhan ekonomi', '2025 (c-to-c), dari 5,03% di 2024')}
    ${kpiCard('2,92', '%', 'Inflasi tahunan', '2025 · sasaran 2,5% ± 1%')}
    ${kpiCard('4,74', '%', 'Tingkat pengangguran', 'November 2025 · 7,35 jt orang')}
    ${kpiCard('8,25', '%', 'Tingkat kemiskinan', 'September 2025 · 23,36 jt orang')}
    ${kpiCard('75,02', '', 'Indeks Pembangunan Manusia', '2024 · naik dari 74,39 di 2023')}
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>Penduduk Indonesia, 2010–2025</h2>
      <div class="chart-toggle" role="group" aria-label="Jenis grafik">
        <button id="pop-line" class="toggle active" type="button">Garis</button>
        <button id="pop-bar" class="toggle" type="button">Batang</button>
      </div>
      <div id="pop-chart">${lineChart(POPULATION_SERIES, { unit: '', yLabel: 'Penduduk (juta jiwa)' })}</div>
      ${sourceLine('BPS, Sensus Penduduk 2010 &amp; 2020, SUPAS 2015 &amp; 2025.')}
    </article>
    <article class="card">
      <h2>Rilis terbaru</h2>
      <ul class="releases">
        ${RELEASES.slice(0, 5).map((r) => `<li><span class="tag">${r.tag}</span><div><strong>${r.title}</strong><span>${r.date} · ${r.topic}</span></div></li>`).join('')}
      </ul>
      <p><a class="btn small" href="#/publikasi">Semua rilis &amp; unduhan</a></p>
    </article>
  </section>

  <section class="card">
    <h2>Provinsi terpadat, 2025</h2>
    <p class="muted">Lima provinsi dengan penduduk terbanyak. Jawa Barat sendiri menampung hampir
    seperlima penduduk Indonesia.</p>
    ${provinceTable(top5, 'home-prov')}
    <p><a class="btn small" href="#/daerah">Lihat semua provinsi</a></p>
    ${sourceLine('BPS, SUPAS 2025.')}
  </section>`;
}

function pagePopulation() {
  return `
  ${sectionHead('Kependudukan', 'Siapa penduduk Indonesia, di mana mereka tinggal, dan bagaimana strukturnya berubah.')}
  <section class="kpis">
    ${kpiCard('284,67', ' jt', 'Penduduk 2025', 'SUPAS 2025')}
    ${kpiCard('1,08', '%', 'Laju pertumbuhan', 'per tahun, 2020–2025')}
    ${kpiCard('45,05', '', 'Rasio ketergantungan', 'per 100 penduduk produktif')}
    ${kpiCard('46,9', '%', 'Berusia di bawah 30 tahun', 'SUPAS 2025')}
    ${kpiCard('55', '%', 'Tinggal di Pulau Jawa', 'SUPAS 2025')}
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Jumlah penduduk, 2010–2025</h2>
      ${lineChart(POPULATION_SERIES, { yLabel: 'Penduduk (juta jiwa)' })}
      ${sourceLine('BPS, SP2010, SUPAS 2015, SP2020, SUPAS 2025.')}
    </article>
    <article class="card">
      <h2>Struktur umur, 2025</h2>
      ${hbarChart(AGE_STRUCTURE.map((a) => ({ label: a.group, value: a.share })), { unit: '%' })}
      <p class="muted">Indonesia masih dalam bonus demografi: hampir 7 dari 10 penduduk berusia produktif (15–64 tahun).</p>
      ${sourceLine('BPS, SUPAS 2025.')}
    </article>
  </section>
  <section class="card">
    <h2>Penduduk menurut provinsi, 2025</h2>
    <p><label class="search-label">Cari provinsi <input id="prov-search" type="search" placeholder="mis. Jawa Barat" aria-label="Cari provinsi"></label></p>
    <div id="prov-table-wrap">${provinceTable([...PROVINCES].sort((a, b) => b.pop - a.pop), 'prov-table')}</div>
    ${sourceLine('BPS, SUPAS 2025. Angka dalam juta jiwa; pangsa terhadap penduduk nasional 284,67 juta.')}
  </section>`;
}

function pageEconomy() {
  return `
  ${sectionHead('Ekonomi', 'Seberapa besar dan seberapa cepat ekonomi Indonesia tumbuh, dan sektor apa yang menggerakkannya.')}
  <section class="kpis">
    ${kpiCard('5,11', '%', 'Pertumbuhan 2025', 'c-to-c · 2024: 5,03%')}
    ${kpiCard('5,39', '%', 'Triwulan IV-2025', 'y-on-y · tertinggi sejak 2022')}
    ${kpiCard('1.396,3', '', 'PDB nominal 2024', 'miliar dolar AS')}
    ${kpiCard('4.960', '', 'PDB per kapita 2024', 'dolar AS per orang')}
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Pertumbuhan ekonomi, 2021–2025</h2>
      ${barChart(GDP_GROWTH, { unit: '%', yLabel: 'Pertumbuhan PDB (%)' })}
      ${sourceLine(GDP_FACTS.source)}
    </article>
    <article class="card">
      <h2>Pangsa PDB menurut lapangan usaha, 2024</h2>
      <div class="donut-wrap">${donutChart(GDP_SECTORS)}${donutLegend(GDP_SECTORS)}</div>
      ${sourceLine('BPS, PDB menurut lapangan usaha, 2024.')}
    </article>
  </section>
  <section class="card">
    <h2>PDB dan pertumbuhan menurut tahun</h2>
    <table class="data-table"><thead><tr><th>Tahun</th><th class="num">Pertumbuhan PDB (%)</th><th>Keterangan</th></tr></thead>
    <tbody>
      <tr><td>2021</td><td class="num">3,70</td><td>Pemulihan pascapandemi</td></tr>
      <tr><td>2022</td><td class="num">5,31</td><td>Didorong harga komoditas</td></tr>
      <tr><td>2023</td><td class="num">5,05</td><td>Konsumsi rumah tangga kuat</td></tr>
      <tr><td>2024</td><td class="num">5,03</td><td>PDB nominal US$1.396,3 miliar</td></tr>
      <tr><td>2025</td><td class="num">5,11</td><td>Seluruh lapangan usaha tumbuh positif kecuali pertambangan</td></tr>
    </tbody></table>
    ${sourceLine('BPS, Berita Resmi Statistik, 5 Februari 2026.')}
  </section>`;
}

function pagePrices() {
  return `
  ${sectionHead('Harga & Inflasi', 'Seberapa cepat harga-harga naik, dan apakah masih dalam sasaran.')}
  <section class="kpis">
    ${kpiCard('2,92', '%', 'Inflasi 2025', 'tahunan (y-on-y)')}
    ${kpiCard('2,72', '%', 'Inflasi Nov 2025', 'y-on-y · dalam sasaran')}
    ${kpiCard('2,5 ± 1', '%', 'Sasaran inflasi', 'Bank Indonesia &amp; pemerintah')}
    ${kpiCard('5,51', '%', 'Inflasi tertinggi', '2022 · puncak pasca pemulihan')}
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Inflasi tahunan (IHK), 2021–2025</h2>
      ${lineChart(INFLATION_SERIES, { unit: '%', yLabel: 'Inflasi (%)' })}
      ${sourceLine(INFLATION_FACTS.source)}
    </article>
    <article class="card">
      <h2>Membaca angka inflasi</h2>
      <p>Inflasi 2025 sebesar 2,92% berarti harga-harga rata-rata naik 2,92% dibanding 2024.
      Angka ini berada dalam sasaran 2,5% ± 1%.</p>
      <p>Inflasi sempat melonjak ke 5,51% pada 2022 saat harga energi dan pangan dunia naik,
      lalu turun ke 1,57% pada 2024 sebelum kembali ke 2,92% pada 2025.</p>
      <p>Pada November 2025 inflasi tercatat 2,72% (y-on-y) — terkendali dan di dalam sasaran.</p>
      ${sourceLine('BPS, Berita Resmi Statistik inflasi, 2025.')}
    </article>
  </section>
  <section class="card">
    <h2>Inflasi menurut tahun</h2>
    <table class="data-table"><thead><tr><th>Tahun</th><th class="num">Inflasi (%)</th><th>Catatan</th></tr></thead>
    <tbody>
      <tr><td>2021</td><td class="num">1,87</td><td>Inflasi rendah di masa pandemi</td></tr>
      <tr><td>2022</td><td class="num">5,51</td><td>Kenaikan harga BBM bersubsidi</td></tr>
      <tr><td>2023</td><td class="num">2,61</td><td>Kembali ke dalam sasaran</td></tr>
      <tr><td>2024</td><td class="num">1,57</td><td>Terendah dalam lima tahun</td></tr>
      <tr><td>2025</td><td class="num">2,92</td><td>November 2025: 2,72% (y-on-y)</td></tr>
    </tbody></table>
    ${sourceLine('BPS.')}
  </section>`;
}

function pageLabour() {
  return `
  ${sectionHead('Ketenagakerjaan', 'Siapa yang bekerja, di mana, dan berapa yang masih mencari kerja.')}
  <section class="kpis">
    ${kpiCard('4,74', '%', 'Pengangguran', 'November 2025 · 7,35 jt orang')}
    ${kpiCard('147,91', ' jt', 'Penduduk bekerja', 'November 2025')}
    ${kpiCard('155,27', ' jt', 'Angkatan kerja', 'November 2025')}
    ${kpiCard('70,59', '%', 'Partisipasi angkatan kerja', 'Agustus 2025')}
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Tingkat pengangguran terbuka, 2021–2025</h2>
      ${lineChart(TPT_SERIES, { unit: '%', yLabel: 'TPT Agustus (%)' })}
      ${sourceLine(LABOUR_FACTS.source)}
    </article>
    <article class="card">
      <h2>Penduduk bekerja menurut lapangan usaha, 2025</h2>
      ${hbarChart(EMPLOYMENT_SECTORS.map((s) => ({ label: s.sector, value: s.share })), { unit: '%' })}
      ${sourceLine('BPS, Sakernas Agustus 2025.')}
    </article>
  </section>
  <section class="card">
    <h2>Kualitas pekerjaan, November 2025</h2>
    <p>Pekerja penuh waktu 67,94%, pekerja paruh waktu 24,24%, dan setengah penganggur 7,81%.
    Jumlah penganggur turun 109 ribu orang pada Agustus–November 2025, terutama karena
    penyerapan di akomodasi dan makan-minum, industri pengolahan, dan perdagangan.</p>
    ${sourceLine('BPS, Berita Resmi Statistik ketenagakerjaan, Februari 2026.')}
  </section>`;
}

function pageSocial() {
  return `
  ${sectionHead('Sosial & Kesejahteraan', 'Kemiskinan, ketimpangan, dan kualitas hidup penduduk.')}
  <section class="kpis">
    ${kpiCard('8,25', '%', 'Tingkat kemiskinan', 'Sep 2025 · 23,36 jt orang')}
    ${kpiCard('0,363', '', 'Rasio gini', 'Sep 2025 · turun dari 0,375')}
    ${kpiCard('0,85', '%', 'Kemiskinan ekstrem', 'Maret 2025')}
    ${kpiCard('75,02', '', 'IPM 2024', 'kategori tinggi')}
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Tingkat kemiskinan, 2021–2025</h2>
      ${lineChart(POVERTY_SERIES, { unit: '%', yLabel: 'Kemiskinan Maret (%)' })}
      ${sourceLine(POVERTY_FACTS.source)}
    </article>
    <article class="card">
      <h2>Kemiskinan kota dan desa, September 2025</h2>
      ${hbarChart([
        { label: 'Perdesaan', value: 10.72 },
        { label: 'Perkotaan', value: 6.60 },
        { label: 'Nasional', value: 8.25 },
      ], { unit: '%' })}
      <p class="muted">Garis kemiskinan nasional September 2025: Rp641.443 per kapita per bulan.
      Garis kemiskinan rumah tangga: Rp3.053.269 per bulan.</p>
      ${sourceLine('BPS, Profil Kemiskinan, September 2025.')}
    </article>
  </section>
  <section class="card">
    <h2>Pembangunan manusia, 2024</h2>
    <table class="data-table"><thead><tr><th>Indikator</th><th class="num">Nilai</th><th>Sumber</th></tr></thead>
    <tbody>
      <tr><td>Indeks Pembangunan Manusia</td><td class="num">75,02</td><td>BPS, IPM 2024</td></tr>
      <tr><td>Umur harapan hidup</td><td class="num">74,23 tahun</td><td>BPS, IPM 2024</td></tr>
      <tr><td>Rata-rata lama sekolah</td><td class="num">9,05 tahun</td><td>BPS, IPM 2024</td></tr>
      <tr><td>Angka melek huruf (15+)</td><td class="num">96,5%</td><td>BPS, 2024</td></tr>
    </tbody></table>
    ${sourceLine(HUMAN_FACTS.source)}
  </section>`;
}

function pageRegions() {
  return `
  ${sectionHead('Provinsi', 'Penduduk 38 provinsi — cari, urutkan, dan bandingkan.')}
  <section class="card">
    <p><label class="search-label">Cari provinsi atau pulau
      <input id="prov-search" type="search" placeholder="mis. Jawa atau Sumatera" aria-label="Cari provinsi atau pulau"></label></p>
    <div id="prov-table-wrap">${provinceTable([...PROVINCES].sort((a, b) => b.pop - a.pop), 'prov-table')}</div>
    <p class="muted">Menampilkan 15 provinsi terpadat dari 38 provinsi. Pangsa dihitung terhadap penduduk nasional 284,67 juta jiwa.</p>
    ${sourceLine('BPS, SUPAS 2025.')}
  </section>`;
}

function pagePublications() {
  const files = [
    { name: 'penduduk.csv', desc: 'Jumlah penduduk 2010–2025 (juta jiwa)', rows: '4 baris' },
    { name: 'ekonomi.csv', desc: 'Pertumbuhan PDB, inflasi, dan pengangguran 2021–2025', rows: '5 baris' },
    { name: 'provinsi.csv', desc: 'Penduduk 15 provinsi terpadat, 2025', rows: '15 baris' },
    { name: 'kemiskinan.csv', desc: 'Tingkat kemiskinan dan rasio gini 2021–2025', rows: '5 baris' },
  ];
  return `
  ${sectionHead('Publikasi & Unduhan', 'Rilis terbaru dan data yang bisa diunduh langsung.')}
  <section class="card">
    <h2>Rilis terbaru</h2>
    <ul class="releases">
      ${RELEASES.map((r) => `<li><span class="tag">${r.tag}</span><div><strong>${r.title}</strong><span>${r.date} · ${r.topic}</span></div></li>`).join('')}
    </ul>
  </section>
  <section class="card">
    <h2>Unduh data (CSV)</h2>
    <p>File CSV statis dari portal ini — buka di spreadsheet apa pun, tanpa akun.</p>
    <ul class="downloads">
      ${files.map((f) => `<li><a class="btn small" href="data/${f.name}" download="${f.name}">Unduh ${f.name}</a><span>${f.desc} · ${f.rows}</span></li>`).join('')}
    </ul>
    <p class="muted">Semua angka bersumber dari BPS; lihat halaman masing-masing topik untuk catatan metodologi.</p>
  </section>
  <section class="card">
    <h2>Metodologi singkat</h2>
    <p><strong>Sensus dan survei.</strong> Jumlah penduduk berasal dari Sensus Penduduk (SP2010, SP2020)
    dan Survei Penduduk Antar Sensus (SUPAS 2015, SUPAS 2025). PDB dihitung BPS dengan metode produksi
    dan pengeluaran. Inflasi diukur dari Indeks Harga Konsumen (IHK) di 90 kota. Tingkat pengangguran
    terbuka berasal dari Survei Angkatan Kerja Nasional (Sakernas).</p>
    <p><strong>Pemutakhiran.</strong> Portal ini diperbarui mengikuti rilis BPS; tanggal pembaruan terakhir
    tercantum di kaki halaman.</p>
  </section>`;
}

function pageAbout() {
  return `
  ${sectionHead('Tentang portal ini', 'Apa itu Statistik Indonesia dan dari mana angkanya.')}
  <section class="card">
    <h2>Portal independen, data resmi</h2>
    <p><strong>Statistik Indonesia</strong> adalah portal independen yang menyajikan angka-angka resmi
    Badan Pusat Statistik (BPS) dalam bentuk yang mudah dijelajahi: dasbor, grafik, tabel provinsi,
    dan unduhan CSV. Portal ini <strong>bukan situs resmi BPS</strong> dan tidak berafiliasi dengan BPS.</p>
    <h2>Sumber data</h2>
    <ul class="sources">
      <li>Survei Penduduk Antar Sensus (SUPAS) 2025 — jumlah dan struktur penduduk</li>
      <li>Sensus Penduduk 2010 &amp; 2020 — seri penduduk</li>
      <li>Berita Resmi Statistik PDB — pertumbuhan ekonomi 2021–2025</li>
      <li>Berita Resmi Statistik IHK — inflasi 2021–2025</li>
      <li>Survei Angkatan Kerja Nasional (Sakernas) — ketenagakerjaan</li>
      <li>Profil Kemiskinan — kemiskinan dan ketimpangan</li>
      <li>Indeks Pembangunan Manusia 2024 — kualitas hidup</li>
    </ul>
    <h2>Catatan</h2>
    <p>Angka dibulatkan seperti diterbitkan BPS. Untuk angka paling mutakhir dan tabel lengkap,
    rujuk publikasi asli di bps.go.id. Portal ini diperbarui ${META.updated}.</p>
  </section>`;
}

// --- Router ---

const ROUTES = {
  '': { title: 'Beranda', render: pageHome },
  'penduduk': { title: 'Kependudukan', render: pagePopulation },
  'ekonomi': { title: 'Ekonomi', render: pageEconomy },
  'harga': { title: 'Harga & Inflasi', render: pagePrices },
  'kerja': { title: 'Ketenagakerjaan', render: pageLabour },
  'sosial': { title: 'Sosial & Kesejahteraan', render: pageSocial },
  'daerah': { title: 'Provinsi', render: pageRegions },
  'publikasi': { title: 'Publikasi & Unduhan', render: pagePublications },
  'tentang': { title: 'Tentang', render: pageAbout },
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  return ROUTES[hash] ? hash : '';
}

function render() {
  const key = currentRoute();
  const route = ROUTES[key];
  app.innerHTML = route.render();
  document.title = `${route.title} — ${META.siteName}`;
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href') || '';
    a.classList.toggle('active', href === `#/${key}` || (key === '' && href === '#/'));
    if (a.classList.contains('active')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  bindPage(key);
}

function bindPage(key) {
  // Toggle grafik garis/batang di beranda.
  const lineBtn = document.getElementById('pop-line');
  const barBtn = document.getElementById('pop-bar');
  const chartBox = document.getElementById('pop-chart');
  if (lineBtn && barBtn && chartBox) {
    lineBtn.addEventListener('click', () => {
      chartBox.innerHTML = lineChart(POPULATION_SERIES, { yLabel: 'Penduduk (juta jiwa)' });
      lineBtn.classList.add('active'); barBtn.classList.remove('active');
    });
    barBtn.addEventListener('click', () => {
      chartBox.innerHTML = barChart(POPULATION_SERIES, { yLabel: 'Penduduk (juta jiwa)' });
      barBtn.classList.add('active'); lineBtn.classList.remove('active');
    });
  }
  // Pencarian provinsi (halaman penduduk & provinsi).
  const search = document.getElementById('prov-search');
  const wrap = document.getElementById('prov-table-wrap');
  if (search && wrap) {
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      const list = [...PROVINCES].sort((a, b) => b.pop - a.pop)
        .filter((p) => !q || p.name.toLowerCase().includes(q) || p.island.toLowerCase().includes(q));
      wrap.innerHTML = list.length
        ? provinceTable(list, 'prov-table')
        : '<p class="muted">Tidak ada provinsi yang cocok dengan pencarian.</p>';
      bindSort(wrap);
    });
  }
  bindSort(document);
}

function bindSort(root) {
  root.querySelectorAll('th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const table = th.closest('table');
      const tbody = table.querySelector('tbody');
      const rows = [...tbody.querySelectorAll('tr')];
      const key = th.dataset.sort;
      const asc = th.dataset.dir !== 'asc';
      table.querySelectorAll('th').forEach((h) => delete h.dataset.dir);
      th.dataset.dir = asc ? 'asc' : 'desc';
      rows.sort((a, b) => {
        const ai = key === 'name' ? 0 : key === 'island' ? 1 : 2;
        const av = a.children[ai].textContent.trim();
        const bv = b.children[ai].textContent.trim();
        if (key === 'pop') return asc ? parseFloat(av.replace(',', '.')) - parseFloat(bv.replace(',', '.')) : parseFloat(bv.replace(',', '.')) - parseFloat(av.replace(',', '.'));
        return asc ? av.localeCompare(bv, 'id') : bv.localeCompare(av, 'id');
      });
      rows.forEach((r) => tbody.appendChild(r));
    });
  });
}

window.addEventListener('hashchange', render);
render();
