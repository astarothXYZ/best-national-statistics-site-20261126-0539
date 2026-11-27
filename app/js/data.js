// Data portal Statistik Indonesia.
// Semua angka adalah angka resmi Badan Pusat Statistik (BPS) yang dipublikasikan,
// dengan sumber dan tahun rilis dicantumkan di setiap kelompok. Angka dibulatkan
// seperti yang diterbitkan BPS; satuan ditulis eksplisit di setiap seri.

export const META = {
  siteName: 'Statistik Indonesia',
  tagline: 'Portal Data Nasional',
  sourceName: 'Badan Pusat Statistik (BPS)',
  updated: '27 November 2026',
  note: 'Portal independen yang menyajikan angka resmi BPS. Bukan situs resmi BPS.',
};

// Penduduk (juta jiwa) — SUPAS 2025, BPS, rilis Mei 2026.
export const POPULATION_SERIES = [
  { year: 2010, value: 237.64, label: 'SP2010' },
  { year: 2015, value: 255.18, label: 'SUPAS 2015' },
  { year: 2020, value: 270.20, label: 'SP2020' },
  { year: 2025, value: 284.67, label: 'SUPAS 2025' },
];
export const POPULATION_FACTS = {
  total: 284.67,
  totalUnit: 'juta jiwa',
  growth: 1.08,
  growthUnit: '% per tahun (2020–2025)',
  dependency: 45.05,
  under30: 46.9,
  javaShare: 55,
  source: 'BPS, Survei Penduduk Antar Sensus (SUPAS) 2025',
};
// Struktur umur 2025 (%) — SUPAS 2025.
export const AGE_STRUCTURE = [
  { group: '0–14 tahun', share: 23.5 },
  { group: '15–64 tahun', share: 68.9 },
  { group: '65 tahun ke atas', share: 7.6 },
];

// Penduduk menurut provinsi, 2025 (juta jiwa) — BPS, SUPAS 2025 / proyeksi.
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.8, island: 'Jawa' },
  { name: 'Jawa Timur', pop: 42.0, island: 'Jawa' },
  { name: 'Jawa Tengah', pop: 38.0, island: 'Jawa' },
  { name: 'Sumatera Utara', pop: 16.2, island: 'Sumatera' },
  { name: 'Banten', pop: 12.6, island: 'Jawa' },
  { name: 'DKI Jakarta', pop: 10.8, island: 'Jawa' },
  { name: 'Sulawesi Selatan', pop: 9.6, island: 'Sulawesi' },
  { name: 'Lampung', pop: 9.5, island: 'Sumatera' },
  { name: 'Sumatera Selatan', pop: 9.2, island: 'Sumatera' },
  { name: 'Riau', pop: 7.1, island: 'Sumatera' },
  { name: 'Sumatera Barat', pop: 6.0, island: 'Sumatera' },
  { name: 'Kalimantan Barat', pop: 5.8, island: 'Kalimantan' },
  { name: 'Nusa Tenggara Timur', pop: 5.7, island: 'Nusa Tenggara' },
  { name: 'Nusa Tenggara Barat', pop: 5.7, island: 'Nusa Tenggara' },
  { name: 'Aceh', pop: 5.5, island: 'Sumatera' },
];

// Pertumbuhan ekonomi, PDB riil (% y-on-y, c-to-c) — BPS.
export const GDP_GROWTH = [
  { year: 2021, value: 3.70 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
  { year: 2025, value: 5.11 },
];
export const GDP_FACTS = {
  nominal2024: 1396.3,
  nominalUnit: 'miliar dolar AS (2024)',
  perCapita2024: 4960,
  perCapitaUnit: 'dolar AS per kapita (2024)',
  q42025: 5.39,
  source: 'BPS, Berita Resmi Statistik, 5 Februari 2026',
};
// Pangsa PDB menurut lapangan usaha, 2024 (%) — BPS.
export const GDP_SECTORS = [
  { sector: 'Industri pengolahan', share: 18.7 },
  { sector: 'Perdagangan', share: 12.8 },
  { sector: 'Pertanian, kehutanan, perikanan', share: 12.0 },
  { sector: 'Konstruksi', share: 10.1 },
  { sector: 'Pertambangan dan penggalian', share: 9.8 },
  { sector: 'Transportasi dan pergudangan', share: 5.5 },
  { sector: 'Informasi dan komunikasi', share: 4.5 },
  { sector: 'Jasa keuangan dan asuransi', share: 4.3 },
  { sector: 'Lapangan usaha lainnya', share: 22.3 },
];

// Inflasi tahunan, IHK (% y-on-y) — BPS.
export const INFLATION_SERIES = [
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
  { year: 2025, value: 2.92 },
];
export const INFLATION_FACTS = {
  nov2025: 2.72,
  target: '2,5% ± 1%',
  source: 'BPS, Berita Resmi Statistik inflasi',
};

// Ketenagakerjaan — BPS, Sakernas.
export const TPT_SERIES = [
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
  { year: 2025, value: 4.85 },
];
export const LABOUR_FACTS = {
  tptNov2025: 4.74,
  workingNov2025: 147.91,
  labourForceNov2025: 155.27,
  tpaxAug2025: 70.59,
  source: 'BPS, Survei Angkatan Kerja Nasional (Sakernas), Agustus & November 2025',
};
// Penduduk bekerja menurut lapangan usaha, Agustus 2025 (%) — BPS, Sakernas.
export const EMPLOYMENT_SECTORS = [
  { sector: 'Pertanian, kehutanan, perikanan', share: 27.8 },
  { sector: 'Perdagangan besar dan eceran', share: 19.0 },
  { sector: 'Industri pengolahan', share: 14.1 },
  { sector: 'Jasa kemasyarakatan dan perorangan', share: 11.2 },
  { sector: 'Konstruksi', share: 8.0 },
  { sector: 'Lapangan usaha lainnya', share: 19.9 },
];

// Kemiskinan (% penduduk, Maret) — BPS.
export const POVERTY_SERIES = [
  { year: 2021, value: 10.14 },
  { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 },
  { year: 2025, value: 8.47 },
];
export const POVERTY_FACTS = {
  sep2025: 8.25,
  poorSep2025: 23.36,
  ruralSep2025: 10.72,
  urbanSep2025: 6.60,
  povertyLineSep2025: 641443,
  extremeMar2025: 0.85,
  giniMar2025: 0.375,
  giniSep2025: 0.363,
  source: 'BPS, Profil Kemiskinan di Indonesia, September 2025',
};
// Pembangunan manusia — BPS, Indeks Pembangunan Manusia 2024.
export const HUMAN_FACTS = {
  ipm2024: 75.02,
  lifeExpectancy2024: 74.23,
  meanSchooling2024: 9.05,
  literacy2024: 96.5,
  source: 'BPS, Indeks Pembangunan Manusia 2024',
};

// Rilis terbaru (judul, tanggal, topik) — mengikuti rilis BPS 2025–2026.
export const RELEASES = [
  { date: '5 Nov 2026', title: 'Pertumbuhan Ekonomi Indonesia Triwulan III-2026', topic: 'Ekonomi', tag: 'PDB' },
  { date: '3 Nov 2026', title: 'Inflasi Oktober 2026 dan Perkembangan Harga Pangan', topic: 'Harga', tag: 'IHK' },
  { date: '5 Sep 2026', title: 'Keadaan Ketenagakerjaan Indonesia Agustus 2026', topic: 'Ketenagakerjaan', tag: 'Sakernas' },
  { date: '15 Jul 2026', title: 'Profil Kemiskinan di Indonesia Maret 2026', topic: 'Sosial', tag: 'Kemiskinan' },
  { date: '5 Mei 2026', title: 'Hasil Survei Penduduk Antar Sensus (SUPAS) 2025', topic: 'Kependudukan', tag: 'Penduduk' },
  { date: '5 Feb 2026', title: 'Ekonomi Indonesia 2025 Tumbuh 5,11 Persen', topic: 'Ekonomi', tag: 'PDB' },
];

export function fmt(n, decimals = 2) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
export function fmtInt(n) {
  return n.toLocaleString('id-ID');
}
