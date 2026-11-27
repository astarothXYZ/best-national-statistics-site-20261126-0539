// Pembangun grafik SVG mandiri (tanpa pustaka): grafik garis, batang, donat,
// dan batang horizontal. Semua grafik digambar dari data yang diteruskan dan
// menyertakan label nilai, sumbu, dan judul yang bisa dibaca layar.

const NAVY = '#0b2a4a';
const TEAL = '#0e7c7b';
const AMBER = '#e8a33d';
const SLATE = '#5a6b7a';
const GRID = '#e3e0d6';
const PALETTE = ['#0e7c7b', '#0b2a4a', '#e8a33d', '#4a90b8', '#7fb069', '#c1666b', '#8a6fb8', '#5a6b7a', '#2a9d8f'];

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function niceMax(max) {
  if (max <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * pow;
}

// Grafik garis dengan area: series = [{year, value}], unit = suffix nilai.
export function lineChart(series, { width = 640, height = 300, unit = '', color = TEAL, yLabel = '' } = {}) {
  const padL = 52, padR = 16, padT = 18, padB = 34;
  const w = width - padL - padR, h = height - padT - padB;
  const vals = series.map((p) => p.value);
  const max = niceMax(Math.max(...vals) * 1.08);
  const min = Math.min(0, Math.min(...vals) * 0.92);
  const x = (i) => padL + (w * i) / (series.length - 1 || 1);
  const y = (v) => padT + h - ((v - min) / (max - min)) * h;
  const ticks = 4;
  let g = '';
  for (let t = 0; t <= ticks; t++) {
    const v = min + ((max - min) * t) / ticks;
    const yy = y(v);
    g += `<line x1="${padL}" y1="${yy}" x2="${padL + w}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>`;
    g += `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="${SLATE}">${v.toLocaleString('id-ID', { maximumFractionDigits: 1 })}</text>`;
  }
  const pts = series.map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${padL},${y(min)} ${pts} ${x(series.length - 1)},${y(min)}`;
  let labels = '';
  series.forEach((p, i) => {
    labels += `<circle cx="${x(i)}" cy="${y(p.value)}" r="4" fill="${color}" stroke="#fff" stroke-width="1.5"/>`;
    labels += `<text x="${x(i)}" y="${y(p.value) - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="${NAVY}">${p.value.toLocaleString('id-ID', { maximumFractionDigits: 2 })}${unit}</text>`;
    labels += `<text x="${x(i)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="${SLATE}">${p.year}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik garis ${esc(yLabel)}" width="100%" style="display:block">`
    + `<polygon points="${area}" fill="${color}" opacity="0.12"/>`
    + `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`
    + g + labels + '</svg>';
}

// Grafik batang vertikal: series = [{year, value}].
export function barChart(series, { width = 640, height = 300, unit = '', color = TEAL, yLabel = '' } = {}) {
  const padL = 52, padR = 16, padT = 26, padB = 34;
  const w = width - padL - padR, h = height - padT - padB;
  const max = niceMax(Math.max(...series.map((p) => p.value)) * 1.12);
  const y = (v) => padT + h - (v / max) * h;
  const slot = w / series.length;
  const bw = Math.min(64, slot * 0.62);
  let g = '';
  for (let t = 0; t <= 4; t++) {
    const v = (max * t) / 4;
    g += `<line x1="${padL}" y1="${y(v)}" x2="${padL + w}" y2="${y(v)}" stroke="${GRID}" stroke-width="1"/>`;
    g += `<text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="${SLATE}">${v.toLocaleString('id-ID', { maximumFractionDigits: 1 })}</text>`;
  }
  let bars = '';
  series.forEach((p, i) => {
    const cx = padL + slot * i + slot / 2;
    const barColor = i === series.length - 1 ? AMBER : color;
    bars += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${y(p.value).toFixed(1)}" width="${bw}" height="${(padT + h - y(p.value)).toFixed(1)}" rx="3" fill="${barColor}"/>`;
    bars += `<text x="${cx}" y="${y(p.value) - 7}" text-anchor="middle" font-size="12" font-weight="700" fill="${NAVY}">${p.value.toLocaleString('id-ID', { maximumFractionDigits: 2 })}${unit}</text>`;
    bars += `<text x="${cx}" y="${height - 10}" text-anchor="middle" font-size="11" fill="${SLATE}">${p.year}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang ${esc(yLabel)}" width="100%" style="display:block">` + g + bars + '</svg>';
}

// Grafik donat: items = [{sector, share}], dengan legenda.
export function donutChart(items, { width = 300, height = 300, unit = '%' } = {}) {
  const cx = width / 2, cy = height / 2, r = Math.min(width, height) / 2 - 14, inner = r * 0.62;
  const total = items.reduce((s, it) => s + it.share, 0);
  let a0 = -Math.PI / 2;
  let paths = '';
  items.forEach((it, i) => {
    const frac = it.share / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${PALETTE[i % PALETTE.length]}" stroke="#fff" stroke-width="1.5"><title>${esc(it.sector)}: ${it.share.toLocaleString('id-ID')}${unit}</title></path>`;
    a0 = a1;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik donat" width="100%" style="display:block">${paths}`
    + `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="13" fill="${SLATE}">Total</text>`
    + `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="17" font-weight="700" fill="${NAVY}">100%</text></svg>`;
}

// Batang horizontal dengan label: items = [{label, value, unit}].
export function hbarChart(items, { width = 640, unit = '', color = TEAL, maxValue = null } = {}) {
  const rowH = 34, padL = 170, padR = 70, padT = 8;
  const height = padT + items.length * rowH + 8;
  const max = maxValue ?? Math.max(...items.map((it) => it.value)) * 1.05;
  const w = width - padL - padR;
  let rows = '';
  items.forEach((it, i) => {
    const y = padT + i * rowH;
    const bw = Math.max(2, (it.value / max) * w);
    rows += `<text x="${padL - 10}" y="${y + 19}" text-anchor="end" font-size="12" fill="${NAVY}">${esc(it.label)}</text>`;
    rows += `<rect x="${padL}" y="${y + 6}" width="${bw.toFixed(1)}" height="18" rx="3" fill="${i === 0 ? AMBER : color}"/>`;
    rows += `<text x="${padL + bw + 8}" y="${y + 20}" font-size="12" font-weight="700" fill="${NAVY}">${it.value.toLocaleString('id-ID', { maximumFractionDigits: 1 })}${unit}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang horizontal" width="100%" style="display:block">${rows}</svg>`;
}

// Legenda donat sebagai daftar HTML.
export function donutLegend(items) {
  return '<ul class="legend">' + items.map((it, i) =>
    `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>${esc(it.sector)} <strong>${it.share.toLocaleString('id-ID')}%</strong></li>`).join('') + '</ul>';
}
