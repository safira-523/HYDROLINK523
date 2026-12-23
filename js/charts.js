/* =========================================================================
   HydroLink Lightweight Pure-SVG Charts (100% Offline, Responsive)
   ========================================================================= */
(function (global) {
  'use strict';

  function isDark() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function palette() {
    return isDark()
      ? {
          text: '#C5CFC8',
          muted: '#8FA396',
          grid: 'rgba(212,175,55,0.12)',
          pine: '#2E6F46',
          pineDeep: '#4B9B65',
          gold: '#D4AF37',
          goldSoft: '#E5A93B',
          slate: '#475E50',
        }
      : {
          text: '#485A4F',
          muted: '#6C7D72',
          grid: '#E7E0CC',
          pine: '#1A3A2A',
          pineDeep: '#2E5A36',
          gold: '#D4AF37',
          goldSoft: '#E5A93B',
          slate: '#B8C4BC',
        };
  }

  function barCashflow(data) {
    const p = palette();
    const w = 440, h = 215, padL = 38, padR = 14, padT = 16, padB = 34;
    const maxVal = Math.max(...data.map((d) => Math.max(d.income, d.expense))) * 1.18;
    const iw = w - padL - padR;
    const ih = h - padT - padB;
    const groupW = iw / data.length;
    const barW = Math.min(18, groupW * 0.34);

    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const val = (maxVal / 4) * i;
      const y = padT + ih - (val / maxVal) * ih;
      grid += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${p.grid}" stroke-dasharray="3 3"/>`;
      grid += `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" fill="${p.muted}" font-size="10">${Math.round(val)}jt</text>`;
    }

    let bars = '';
    data.forEach((d, idx) => {
      const cx = padL + idx * groupW + groupW / 2;
      const hIn = (d.income / maxVal) * ih;
      const hEx = (d.expense / maxVal) * ih;
      bars += `<rect x="${cx - barW - 2}" y="${padT + ih - hIn}" width="${barW}" height="${hIn}" rx="4" fill="${p.pine}"><title>${d.month} Pemasukan: Rp ${d.income} jt</title></rect>`;
      bars += `<rect x="${cx + 2}" y="${padT + ih - hEx}" width="${barW}" height="${hEx}" rx="4" fill="${p.gold}"><title>${d.month} Pengeluaran: Rp ${d.expense} jt</title></rect>`;
      bars += `<text x="${cx}" y="${h - 12}" text-anchor="middle" fill="${p.text}" font-size="11" font-weight="600">${d.month}</text>`;
    });

    return `<div class="chart-box">
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="Grafik Arus Kas Bulanan">
        ${grid}${bars}
      </svg>
      <div class="chart-legend">
        <span><i class="legend-dot" style="background:${p.pine}"></i>Pemasukan</span>
        <span><i class="legend-dot" style="background:${p.gold}"></i>Pengeluaran</span>
      </div>
    </div>`;
  }

  function dualTrafficChart(data) {
    const p = palette();
    const w = 580, h = 230, padL = 44, padR = 40, padT = 18, padB = 34;
    const iw = w - padL - padR;
    const ih = h - padT - padB;
    const maxV = Math.max(...data.map((d) => d.visits)) * 1.15;
    const maxT = Math.max(...data.map((d) => d.tx)) * 1.2;
    const stepX = iw / data.length;
    const barW = Math.min(34, stepX * 0.48);

    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const y = padT + ih - (ih / 4) * i;
      grid += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${p.grid}" stroke-dasharray="3 3"/>`;
      grid += `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" fill="${p.muted}" font-size="10">${Math.round((maxV / 4) * i)}</text>`;
      grid += `<text x="${w - padR + 6}" y="${y + 4}" text-anchor="start" fill="${p.gold}" font-size="10">${Math.round((maxT / 4) * i)}</text>`;
    }

    let bars = '';
    let pts = [];
    data.forEach((d, i) => {
      const cx = padL + i * stepX + stepX / 2;
      const bh = (d.visits / maxV) * ih;
      const ty = padT + ih - (d.tx / maxT) * ih;
      bars += `<rect x="${cx - barW / 2}" y="${padT + ih - bh}" width="${barW}" height="${bh}" rx="6" fill="${p.pine}" opacity="0.88"><title>${d.day}: ${d.visits} kunjungan</title></rect>`;
      bars += `<text x="${cx}" y="${h - 12}" text-anchor="middle" fill="${p.text}" font-size="11" font-weight="600">${d.day}</text>`;
      pts.push([cx, ty, d]);
    });

    const linePath = pts.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt[0]},${pt[1]}`).join(' ');
    const dots = pts.map(([x, y, d]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${p.gold}" stroke="#fff" stroke-width="1.5"><title>${d.day}: ${d.tx} transaksi</title></circle>`).join('');

    return `<div class="chart-box">
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="Grafik Kunjungan dan Transaksi">
        ${grid}${bars}
        <path d="${linePath}" fill="none" stroke="${p.gold}" stroke-width="2.6" stroke-linejoin="round"/>
        ${dots}
      </svg>
      <div class="chart-legend">
        <span><i class="legend-dot" style="background:${p.pine}"></i>Kunjungan Web (Sesi)</span>
        <span><i class="legend-dot" style="background:${p.gold}"></i>Transaksi Selesai</span>
      </div>
    </div>`;
  }

  function harvestComboChart(data) {
    const p = palette();
    const w = 560, h = 230, padL = 44, padR = 40, padT = 22, padB = 34;
    const iw = w - padL - padR;
    const ih = h - padT - padB;
    const maxKg = 5000;
    const stepX = iw / data.length;
    const barW = Math.min(46, stepX * 0.55);

    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const y = padT + ih - (ih / 4) * i;
      grid += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${p.grid}" stroke-dasharray="3 3"/>`;
      grid += `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" fill="${p.muted}" font-size="10">${Math.round((maxKg / 4) * i)}</text>`;
      grid += `<text x="${w - padR + 6}" y="${y + 4}" text-anchor="start" fill="${p.gold}" font-size="10">${92 + i * 2}%</text>`;
    }

    let bars = '';
    let pts = [];
    data.forEach((d, i) => {
      const cx = padL + i * stepX + stepX / 2;
      const bh = (d.kg / maxKg) * ih;
      const ly = padT + ih - ((d.absorb - 92) / 8) * ih;
      bars += `<rect x="${cx - barW / 2}" y="${padT + ih - bh}" width="${barW}" height="${bh}" rx="6" fill="${p.pine}"><title>${d.week}: ${d.kg} kg</title></rect>`;
      bars += `<text x="${cx}" y="${padT + ih - bh - 5}" text-anchor="middle" fill="${p.text}" font-size="10" font-weight="700">${d.kg.toLocaleString('id-ID')} kg</text>`;
      bars += `<text x="${cx}" y="${h - 12}" text-anchor="middle" fill="${p.text}" font-size="11" font-weight="600">${d.week}</text>`;
      pts.push([cx, ly, d]);
    });

    const linePath = pts.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt[0]},${pt[1]}`).join(' ');
    const dots = pts.map(([x, y, d]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${p.gold}" stroke="#fff" stroke-width="1.5"><title>${d.week}: Serapan ${d.absorb}%</title></circle><text x="${x}" y="${y - 9}" text-anchor="middle" fill="${p.gold}" font-size="10" font-weight="800">${d.absorb}%</text>`).join('');

    return `<div class="chart-box">
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="Tren Panen Mingguan vs Penyerapan B2B">
        ${grid}${bars}
        <path d="${linePath}" fill="none" stroke="${p.gold}" stroke-width="2.5"/>
        ${dots}
      </svg>
      <div class="chart-legend">
        <span><i class="legend-dot" style="background:${p.pine}"></i>Volume Panen (kg)</span>
        <span><i class="legend-dot" style="background:${p.gold}"></i>Penyerapan B2B (%)</span>
      </div>
    </div>`;
  }

  function commodityDonut(items) {
    const colors = ['#1A3A2A', '#2E5A36', '#D4AF37', '#E5A93B', '#5E8C61', '#97A89C'];
    const total = items.reduce((a, b) => a + b.value, 0);
    const r = 58, cx = 75, cy = 75, circ = 2 * Math.PI * r;
    let offset = 0;
    let arcs = '';
    items.forEach((it, idx) => {
      const frac = it.value / total;
      const len = frac * circ;
      arcs += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${colors[idx % colors.length]}" stroke-width="24" stroke-dasharray="${len} ${circ - len}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cy})"><title>${it.label}: ${it.value}%</title></circle>`;
      offset += len;
    });
    const legend = items.map((it, idx) =>
      `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12px;padding:3px 0">
        <span><i class="legend-dot" style="background:${colors[idx % colors.length]};border-radius:50%"></i>${it.label}</span>
        <strong>${it.value}%</strong>
      </div>`
    ).join('');

    return `<div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;justify-content:center">
      <svg width="150" height="150" viewBox="0 0 150 150" role="img" aria-label="Distribusi Komoditas Panen">
        ${arcs}
        <text x="75" y="72" text-anchor="middle" fill="${palette().text}" font-size="14" font-weight="800">100%</text>
        <text x="75" y="88" text-anchor="middle" fill="${palette().muted}" font-size="9.5">Panen B2B</text>
      </svg>
      <div style="flex:1;min-width:160px">${legend}</div>
    </div>`;
  }

  function sparkline(values, color = '#D4AF37') {
    const w = 96, h = 28;
    const min = Math.min(...values), max = Math.max(...values);
    const range = max - min || 1;
    const pts = values.map((v, i) => {
      const x = (i / (values.length - 1)) * (w - 6) + 3;
      const y = h - 4 - ((v - min) / range) * (h - 8);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">
      <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }

  global.HydroCharts = {
    barCashflow,
    dualTrafficChart,
    harvestComboChart,
    commodityDonut,
    sparkline,
  };
})(window);
