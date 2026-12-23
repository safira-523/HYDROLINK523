/* =========================================================================
   HydroLink Buyer / Pembeli Bisnis Pages
   1. Beranda Buyer (Katalog)  2. Detail Produk & Riwayat Mutu (QC + QR)
   3. Kontrak & Pesanan Saya (2 Tabel Terpisah)  4. Detail Transaksi & Invoice
   ========================================================================= */
(function (global) {
  'use strict';

  const S = () => global.HydroStore;
  const UI = () => global.HydroUI;
  const C = () => global.HydroCharts;

  let buyerCategory = 'Semua Sayur';
  let buyerSearch = '';

  /* ---------------- 1. BERANDA BUYER (HOME & KATALOG) ---------------- */
  function renderHome(user) {
    const st = S().getState();
    const myOrders = st.orders.filter((o) => o.buyerUsername === user.username);
    const activeShipment = myOrders.find((o) => o.status !== 'DITERIMA') || st.orders[0];

    const filtered = st.products.filter((p) => {
      const catOk =
        buyerCategory === 'Semua Sayur' ||
        (buyerCategory === 'Terlaris' ? p.bestseller : p.category === buyerCategory);
      const qOk = !buyerSearch || p.name.toLowerCase().includes(buyerSearch.toLowerCase()) || p.farm.toLowerCase().includes(buyerSearch.toLowerCase());
      return catOk && qOk;
    });

    return `<main class="page-main"><div class="container">
      <!-- Hero Banner -->
      <section class="buyer-hero">
        <div style="max-width:560px">
          <div class="hero-pill" style="margin-bottom:10px">Selamat datang, ${S().escapeHtml(user.name)}</div>
          <h1 style="margin:0 0 8px;font-family:var(--font-serif);font-size:clamp(22px,3vw,32px);line-height:1.2">Pasokan Hidroponik B2B Segar &amp; Transparan Langsung Dari Petani</h1>
          <p style="margin:0 0 16px;font-size:13.5px;color:rgba(249,245,235,0.82)">Pesan sayur berkualitas Grade A/A+ dengan ketertelusuran QR Code &amp; kontrak pasokan rutin tanpa input berulang.</p>
          <div class="flex gap-2 flex-wrap">
            <button class="btn btn-gold" data-scroll="buyer-catalog">Cari Hasil Panen</button>
            <button type="button" class="btn btn-outline-light" data-open-wa="kontrak">${UI().ICONS.wa} Daftar Langganan (via WA)</button>
          </div>
        </div>
        <div class="buyer-hero-stats">
          <div class="buyer-hero-stat"><strong>98%</strong><span>Penyerapan Panen</span></div>
          <div class="buyer-hero-stat"><strong>0.5 jam</strong><span>Ketertelusuran QC</span></div>
          <div class="buyer-hero-stat"><strong>50+</strong><span>Mitra Kelompok Tani</span></div>
        </div>
      </section>

      <div class="dash-grid-buyer" id="buyer-catalog">
        <section>
          <div class="card card-sm mb-3">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <div class="filter-pills">
                ${['Semua Sayur', 'Daun', 'Buah', 'Akar & Umbi', 'Terlaris'].map((cat) => `
                  <button class="pill-btn ${buyerCategory === cat ? 'active' : ''}" data-bcat="${cat}">${cat}</button>`).join('')}
              </div>
              <input class="input" id="buyer-search-input" value="${S().escapeHtml(buyerSearch)}" placeholder="Cari komoditas atau kebun..." style="max-width:230px;padding:7px 12px" />
            </div>
          </div>

          <div class="product-grid-3">
            ${filtered.map((p) => `
              <article class="product-card">
                <div class="product-thumb">
                  <img src="${p.image}" alt="${S().escapeHtml(p.name)}" loading="lazy" />
                  <span class="grade-tag">${UI().gradeBadge(p.grade)}</span>
                  <span class="cert-tag">MyGAP · QR</span>
                </div>
                <div class="product-body">
                  <h3 class="product-title">${S().escapeHtml(p.name)}</h3>
                  <div class="product-price">${S().formatRupiah(p.pricePerKg)} <span class="text-muted" style="font-size:12px;font-weight:500">/kg</span></div>
                  <div class="product-meta">
                    <span>${S().escapeHtml(p.farm.split(' - ')[0])}</span>
                    <span>★ ${p.rating} · ${p.stockKg} kg</span>
                  </div>
                  <div class="product-actions">
                    <a href="#/buyer/product/${p.id}" class="btn btn-outline btn-sm">Lihat Detail</a>
                    <a href="#/buyer/product/${p.id}" class="btn btn-gold btn-sm">Pesan</a>
                  </div>
                </div>
              </article>`).join('')}
          </div>
          ${!filtered.length ? `<div class="card empty-state mt-2">Tidak ada produk yang cocok dengan pencarian Anda.</div>` : ''}
        </section>

        <aside class="flex-col gap-3">
          ${activeShipment ? `
          <section class="card">
            <div class="flex items-center justify-between mb-1">
              <h3 class="card-title" style="font-size:14.5px">Status Pengiriman Aktif</h3>
              <a href="#/buyer/invoice/${activeShipment.id}" class="text-gold fw-700" style="font-size:12px">Detail →</a>
            </div>
            <div class="mono text-muted" style="font-size:11.5px">#${activeShipment.id} · ${S().escapeHtml(activeShipment.buyerName)}</div>
            ${UI().renderStepper(activeShipment.status)}
            <div class="text-muted text-center" style="font-size:11.5px">Jadwal: ${S().escapeHtml(activeShipment.deliverySchedule)}</div>
          </section>` : ''}

          <section class="card card-gold-soft">
            <h3 class="card-title mb-1" style="font-size:14.5px">Hubungi Admin Tani</h3>
            <p class="text-secondary" style="margin:0 0 12px;font-size:12.5px">Ingin berlangganan rutin mingguan atau bulanan? Diskusikan kebutuhan stok &amp; harga kontrak langsung dengan admin.</p>
            <div class="flex-col gap-2">
              <button type="button" class="btn btn-wa btn-sm w-full" data-open-wa="kontrak">${UI().ICONS.wa} Hubungi via WhatsApp</button>
              <a class="btn btn-pine btn-sm w-full" href="mailto:${st.adminEmail}?subject=Negosiasi%20Kontrak%20B2B%20-%20${encodeURIComponent(user.name)}">Kirim Email Negosiasi</a>
            </div>
          </section>

          <section class="card">
            <h3 class="card-title mb-2" style="font-size:14.5px">Tren Harga Pasar B2B</h3>
            ${st.charts.priceTrend.map((t) => `
              <div class="market-row">
                <div><div class="fw-700" style="font-size:12.5px">${t.name}</div><div class="text-muted" style="font-size:11px">Rp ${t.values[t.values.length - 1]}.000/kg</div></div>
                ${C().sparkline(t.values)}
              </div>`).join('')}
          </section>
        </aside>
      </div>
    </div></main>`;
  }

  function bindHome(rerender) {
    document.querySelectorAll('[data-bcat]').forEach((btn) => {
      btn.onclick = () => {
        buyerCategory = btn.getAttribute('data-bcat');
        rerender();
      };
    });
    const search = document.getElementById('buyer-search-input');
    if (search) {
      search.addEventListener('change', () => {
        buyerSearch = search.value;
        rerender();
      });
    }
  }

  /* ---------------- 2. DETAIL PRODUK & RIWAYAT MUTU (QC + QR) ---------------- */
  function renderProductDetail(user, productId) {
    const st = S().getState();
    const p = st.products.find((x) => x.id === productId) || st.products[0];
    const qrPayload = `HYDROLINK|${p.batchId}|${p.name}|${p.grade}|${p.harvestDate}|${p.cert}`;
    const qrSvg = global.HydroQR.renderSVG(qrPayload, 118);

    return `<main class="page-main"><div class="container">
      <div class="breadcrumb"><a href="#/buyer/home">Beranda</a><span class="sep">/</span><a href="#/buyer/home">Katalog Produk</a><span class="sep">/</span><span>${S().escapeHtml(p.name)}</span></div>
      <div class="page-head">
        <div>
          <h1 class="page-title">Detail Produk &amp; Riwayat Mutu (Traceability)</h1>
          <p class="page-subtitle">Informasi lengkap mutu, sertifikasi MyGAP, parameter QC air, dan riwayat ketertelusuran panen</p>
        </div>
      </div>

      <div class="detail-split">
        <!-- Left Product Card -->
        <section class="card">
          <div class="flex gap-2 flex-wrap mb-2">
            ${UI().gradeBadge(p.grade + ' (Premium)')}
            <span class="badge badge-pine">✓ ${S().escapeHtml(p.cert)}</span>
          </div>
          <div class="detail-photo mb-3"><img src="${p.image}" alt="${S().escapeHtml(p.name)}" /></div>
          <h2 style="margin:0 0 6px;font-size:22px;font-weight:800">${S().escapeHtml(p.name)} Hidroponik (${S().escapeHtml(p.grade)})</h2>
          <p class="text-secondary" style="margin:0 0 14px;font-size:13.5px">${S().escapeHtml(p.description)}</p>

          <div class="form-grid" style="font-size:13px;background:var(--bg-surface-muted);padding:12px;border-radius:12px;border:1px solid var(--border)">
            <div><span class="text-muted">Produsen / Asal Kebun</span><div class="fw-700">${S().escapeHtml(p.farm)}</div></div>
            <div><span class="text-muted">Tanggal Panen</span><div class="fw-700">${S().formatDateID(p.harvestDate)}</div></div>
            <div><span class="text-muted">Metode Budidaya</span><div class="fw-700">${S().escapeHtml(p.method)}</div></div>
            <div><span class="text-muted">Stok Tersedia</span><div class="fw-700 text-ok">${p.stockKg} kg</div></div>
            <div class="span-2"><span class="text-muted">Kemasan B2B</span><div class="fw-700">${S().escapeHtml(p.packaging)}</div></div>
          </div>

          <div class="flex items-center justify-between gap-3 mt-3 flex-wrap">
            <div>
              <div class="product-price" style="font-size:24px">${S().formatRupiah(p.pricePerKg)} <span class="text-muted" style="font-size:13px;font-weight:500">/ kg</span></div>
              <div class="text-muted" style="font-size:11.5px">Min. order ${p.minOrderKg} kg</div>
            </div>
            <div class="flex items-center gap-2">
              <div class="qty-stepper">
                <button type="button" id="qty-minus">−</button>
                <input type="number" id="qty-input" value="${Math.max(p.minOrderKg, 100)}" min="${p.minOrderKg}" max="${p.stockKg}" />
                <button type="button" id="qty-plus">+</button>
              </div>
              <span class="fw-700">kg</span>
            </div>
          </div>
          <div class="text-right mt-1 fw-800 text-gold" id="qty-estimate">Estimasi: ${S().formatRupiah(p.pricePerKg * Math.max(p.minOrderKg, 100))}</div>

          <div class="flex gap-2 mt-3 flex-wrap">
            <button class="btn btn-gold btn-lg" style="flex:1" id="btn-order-now" data-pid="${p.id}">Pesan Sekarang / Buat Kontrak</button>
            <button type="button" class="btn btn-wa btn-lg" data-open-wa="order" data-wa-product="${S().escapeHtml(p.name + ' (' + p.grade + ')')}" data-wa-batch="${S().escapeHtml(p.batchId)}">${UI().ICONS.wa} Hubungi Petani / WA</button>
          </div>
        </section>

        <!-- Right Traceability Panel -->
        <aside class="flex-col gap-3">
          <section class="card">
            <h3 class="card-title mb-1">Riwayat Mutu &amp; Ketertelusuran (QC Log)</h3>
            <p class="card-subtitle mb-3">Parameter kualitas panen Batch <strong class="mono">#${p.batchId}</strong></p>

            <div class="qc-metrics-row mb-3">
              <div class="qc-metric"><strong>${p.ph}</strong><span>pH Air Terakhir</span></div>
              <div class="qc-metric"><strong>${p.ec} mS/cm</strong><span>Kadar Nutrisi (EC)</span></div>
              <div class="qc-metric"><strong>${p.waterTemp}°C</strong><span>Suhu Air Nutrisi</span></div>
            </div>

            <div class="timeline">
              ${p.qcLogs.map((l) => `
                <div class="timeline-item">
                  <div class="timeline-date">${S().escapeHtml(l.date)}</div>
                  <div class="fw-700">${S().escapeHtml(l.title)}</div>
                  <div class="text-secondary" style="font-size:12.5px">${S().escapeHtml(l.note)}</div>
                </div>`).join('')}
            </div>
          </section>

          <section class="card card-gold-soft">
            <h3 class="card-title mb-2">QR Code Keterlusuran B2B</h3>
            <div class="flex items-center gap-3 flex-wrap">
              <div class="qr-box">${qrSvg}</div>
              <div style="flex:1;min-width:180px;font-size:12.5px">
                <div><strong>Batch ID:</strong> <span class="mono">#${p.batchId}</span></div>
                <div><strong>Lokasi:</strong> ${S().escapeHtml(p.greenhouse)}</div>
                <div><strong>Suhu Simpan:</strong> ${S().escapeHtml(p.storageTemp)}</div>
                <div><strong>Sertifikasi:</strong> ${S().escapeHtml(p.cert)}</div>
                <div class="flex gap-2 mt-2 flex-wrap">
                  <button class="btn btn-pine btn-sm" id="btn-dl-cert">${UI().ICONS.printer} Unduh Sertifikat Mutu (PDF)</button>
                </div>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div></main>`;
  }

  function bindProductDetail(user, productId) {
    const p = S().getState().products.find((x) => x.id === productId) || S().getState().products[0];
    const qtyInput = document.getElementById('qty-input');
    const estEl = document.getElementById('qty-estimate');
    if (!qtyInput) return;

    const refreshEst = () => {
      const q = Math.max(p.minOrderKg, Math.min(p.stockKg, Number(qtyInput.value) || p.minOrderKg));
      qtyInput.value = q;
      estEl.textContent = `Estimasi: ${S().formatRupiah(q * p.pricePerKg)} (sebelum ongkir & PPN 11%)`;
    };

    document.getElementById('qty-minus').onclick = () => {
      qtyInput.value = Math.max(p.minOrderKg, (Number(qtyInput.value) || p.minOrderKg) - 10);
      refreshEst();
    };
    document.getElementById('qty-plus').onclick = () => {
      qtyInput.value = Math.min(p.stockKg, (Number(qtyInput.value) || p.minOrderKg) + 10);
      refreshEst();
    };
    qtyInput.addEventListener('change', refreshEst);

    document.getElementById('btn-dl-cert').onclick = () => {
      UI().openQRLabelModal({
        batchId: p.batchId,
        commodity: p.name,
        volumeKg: p.stockKg,
        farmer: p.farm,
        harvestDate: p.harvestDate,
        grade: p.grade,
        ph: p.ph,
        ec: p.ec,
        storageTemp: p.storageTemp,
        cert: p.cert,
      });
    };

    document.getElementById('btn-order-now').onclick = () => {
      const qtyKg = Number(qtyInput.value) || p.minOrderKg;
      UI().openModal({
        title: 'Konfirmasi Pemesanan / Kontrak B2B',
        subtitle: `${p.name} (${p.grade}) · ${qtyKg} kg · Estimasi ${S().formatRupiah(qtyKg * p.pricePerKg)}`,
        bodyHtml: `
          <div class="field mb-2">
            <label>Skema Pemesanan</label>
            <select class="select" id="ord-type">
              <option value="once">Pesanan Satu Kali (TOP 14 Hari)</option>
              <option value="contract">Buat Kontrak Berlangganan Rutin (Repeat Order)</option>
            </select>
          </div>
          <div class="field mb-2" id="ord-freq-wrap" style="display:none">
            <label>Frekuensi Pengiriman Rutin</label>
            <select class="select" id="ord-freq">
              <option>Mingguan (Tiap Selasa)</option>
              <option>Mingguan (Tiap Jumat)</option>
              <option>Bulanan (Tgl 1 & 15)</option>
            </select>
          </div>
          <div class="alert alert-info"><span>ℹ</span><div>Skema pembayaran otomatis menggunakan <strong>Term of Payment (TOP 14 Hari)</strong> melalui Virtual Account Bank Mandiri.</div></div>`,
        footerHtml: `<button class="btn btn-outline" onclick="HydroUI.closeModal()">Batal</button><button class="btn btn-gold" id="btn-confirm-order">Buat Pesanan &amp; Terbitkan Invoice</button>`,
      });
      const typeSel = document.getElementById('ord-type');
      typeSel.onchange = () => {
        document.getElementById('ord-freq-wrap').style.display = typeSel.value === 'contract' ? 'flex' : 'none';
      };
      document.getElementById('btn-confirm-order').onclick = () => {
        const isContract = typeSel.value === 'contract';
        const frequency = document.getElementById('ord-freq').value;
        const { order } = S().createOrder({ buyer: user, product: p, qtyKg, isContract, frequency });
        UI().closeModal();
        UI().toast(`Pesanan #${order.id} berhasil dibuat${isContract ? ' beserta kontrak rutin aktif!' : '!'}`);
        window.location.hash = `#/buyer/invoice/${order.id}`;
      };
    };
  }

  /* ---------------- 3. KONTRAK & PESANAN SAYA (2 TABEL TERPISAH) ---------------- */
  function renderOrders(user) {
    const st = S().getState();
    const myContracts = st.contracts.filter((c) => c.buyerUsername === user.username || st.contracts.indexOf(c) < 2);
    const myOrders = st.orders.filter((o) => o.buyerUsername === user.username);
    const displayOrders = myOrders.length ? myOrders : st.orders.slice(0, 3);

    return `<main class="page-main"><div class="container">
      <div class="breadcrumb"><a href="#/buyer/home">Beranda</a><span class="sep">/</span><span>Kontrak &amp; Pesanan Saya</span></div>
      <div class="page-head">
        <div>
          <h1 class="page-title">Kontrak &amp; Pesanan Saya</h1>
          <p class="page-subtitle">Pantau jadwal kontrak berlangganan rutin dan status pengiriman pesanan Anda</p>
        </div>
        <button type="button" class="btn btn-wa" data-open-wa="kontrak">${UI().ICONS.wa} Ajukan Kontrak Rutin Baru</button>
      </div>

      <!-- Tabel 1: Kontrak Berlangganan Aktif -->
      <section class="card mb-3">
        <div class="card-header">
          <div><h2 class="card-title">1. Daftar Kontrak Berlangganan Aktif</h2><p class="card-subtitle">Repeat order otomatis tanpa perlu input ulang manual</p></div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>ID Kontrak</th><th>Mitra Tani</th><th>Komoditas &amp; Volume</th><th>Frekuensi Rutin</th><th>Status Kontrak</th><th>Aksi</th></tr></thead>
            <tbody>
              ${myContracts.map((c) => `
                <tr>
                  <td class="mono fw-700">#${c.id}</td>
                  <td>${S().escapeHtml(c.farmerName)}</td>
                  <td>${S().escapeHtml(c.commodity)} (${c.volumeKg} kg)</td>
                  <td>${S().escapeHtml(c.frequency)}</td>
                  <td><span class="badge ${c.status === 'Aktif' ? 'badge-ok' : 'badge-neutral'}">${c.status}</span></td>
                  <td><button class="btn btn-outline btn-sm" data-con-detail="${c.id}">Lihat Detail</button></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- Tabel 2: Status Pengiriman & Pesanan Berjalan (1 kolom aksi: Lihat Detail) -->
      <section class="card">
        <div class="card-header">
          <div><h2 class="card-title">2. Status Pengiriman &amp; Pesanan Berjalan</h2><p class="card-subtitle">Pelacakan 3 status MVP: DIPROSES, DIKIRIM, DITERIMA</p></div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>No. Pengiriman</th><th>Mitra Tani</th><th>Komoditas &amp; Berat</th><th>Tanggal Kirim</th><th>Status Pengiriman</th><th>Aksi</th></tr></thead>
            <tbody>
              ${displayOrders.map((o) => `
                <tr>
                  <td class="mono fw-700">#${o.id}</td>
                  <td>${S().escapeHtml(o.farmerName)}</td>
                  <td>${S().escapeHtml(o.commoditySummary)}</td>
                  <td>${S().formatDateID(o.shipDate)}</td>
                  <td>${UI().shippingBadge(o.status)}</td>
                  <td><a href="#/buyer/invoice/${o.id}" class="btn btn-pine btn-sm">Lihat Detail</a></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>
    </div></main>`;
  }

  function bindOrders() {
    document.querySelectorAll('[data-con-detail]').forEach((btn) => {
      btn.onclick = () => {
        const c = S().getState().contracts.find((x) => x.id === btn.getAttribute('data-con-detail'));
        if (!c) return;
        UI().openModal({
          title: `Detail Kontrak #${c.id}`,
          subtitle: c.farmerName,
          bodyHtml: `
            <div style="font-size:13.5px;display:flex;flex-direction:column;gap:8px">
              <div><strong>Komoditas:</strong> ${S().escapeHtml(c.commodity)} (${c.volumeKg} kg)</div>
              <div><strong>Frekuensi:</strong> ${S().escapeHtml(c.frequency)}</div>
              <div><strong>Pengiriman Berikutnya:</strong> ${S().formatDateID(c.nextShipDate)}</div>
              <div><strong>Status:</strong> <span class="badge badge-ok">${c.status}</span></div>
            </div>`,
          footerHtml: `<button class="btn btn-outline" onclick="HydroUI.closeModal()">Tutup</button>`,
        });
      };
    });
  }

  /* ---------------- 4. DETAIL TRANSAKSI & TAGIHAN (INVOICE) ---------------- */
  function renderInvoice(orderId) {
    const st = S().getState();
    const o = st.orders.find((x) => x.id === orderId) || st.orders[0];
    const totals = S().computeOrderTotals(o);

    return `<main class="page-main"><div class="container">
      <div class="breadcrumb no-print"><a href="#/buyer/home">Beranda</a><span class="sep">/</span><a href="#/buyer/orders">Kontrak &amp; Pesanan</a><span class="sep">/</span><span>Detail Transaksi #${o.invoiceId}</span></div>
      <div class="page-head">
        <div>
          <h1 class="page-title">Detail Transaksi &amp; Tagihan Buyer</h1>
          <p class="page-subtitle">Rincian pesanan kontrak B2B, skema TOP 14 Hari, Virtual Account, dan pelacakan pengiriman 3 tahap</p>
        </div>
        <button class="btn btn-outline no-print" onclick="window.print()">${UI().ICONS.printer} Unduh Invoice (PDF)</button>
      </div>

      <div class="dash-grid-main-side">
        <div class="flex-col gap-3">
          <section class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">Rincian Pesanan #${o.invoiceId}</h2>
                <p class="card-subtitle">${S().escapeHtml(o.farmerName)} · Certified MyGAP</p>
              </div>
              ${UI().paymentBadge(o.paymentStatus)}
            </div>
            <div class="table-wrap mb-3">
              <table class="data-table">
                <thead><tr><th>Nama Komoditas</th><th>Kuantitas</th><th>Harga Satuan</th><th class="text-right">Total</th></tr></thead>
                <tbody>
                  ${o.items.map((it) => `
                    <tr>
                      <td><strong>${S().escapeHtml(it.name)}</strong><div class="mono text-muted" style="font-size:11px">Batch #${it.batchId}</div></td>
                      <td>${it.qtyKg} kg</td>
                      <td>${S().formatRupiah(it.unitPrice)} / kg</td>
                      <td class="text-right fw-700">${S().formatRupiah(it.qtyKg * it.unitPrice)}</td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
            <div style="max-width:340px;margin-left:auto">
              <div class="summary-row"><span>Subtotal</span><span>${S().formatRupiah(totals.subtotal)}</span></div>
              <div class="summary-row"><span>Biaya Pengiriman (Rantai Dingin)</span><span>${S().formatRupiah(totals.shipping)}</span></div>
              <div class="summary-row"><span>PPN (11%)</span><span>${S().formatRupiah(totals.tax)}</span></div>
              <div class="summary-row total"><span>Total Pembayaran</span><span class="text-gold">${S().formatRupiah(totals.total)}</span></div>
            </div>
          </section>

          <section class="card">
            <h3 class="card-title mb-2">Metode Pembayaran &amp; Informasi Bank</h3>
            <div class="alert alert-pine">
              <span>${UI().ICONS.wallet}</span>
              <div>
                <strong>Term of Payment (TOP 14 Hari / Piutang Usaha)</strong><br/>
                Jatuh Tempo: <strong>${S().formatDateID(o.dueDate)}</strong><br/>
                Bank Transfer Virtual Account Mandiri: <strong class="mono">${o.vaNumber}</strong><br/>
                <span class="text-muted" style="font-size:12px">Ketertelusuran produk: QR Code Verified · MyGAP Certified · Suhu Dingin 8–10°C</span>
              </div>
            </div>
          </section>
        </div>

        <aside class="flex-col gap-3">
          <section class="invoice-total-box">
            <div class="badge ${o.paymentStatus === 'Lunas' ? 'badge-ok' : 'badge-warn'} mb-2">${o.paymentStatus === 'Lunas' ? '✓ Pembayaran Terverifikasi' : '● Menunggu Pembayaran'}</div>
            <div style="font-size:12px;color:var(--text-on-pine-muted)">Jatuh Tempo: ${S().formatDateID(o.dueDate)}</div>
            <div class="invoice-total-amount">${S().formatRupiah(totals.total)}</div>
            <div class="flex-col gap-2 mt-3 no-print">
              ${o.paymentStatus !== 'Lunas'
                ? `<button class="btn btn-gold w-full" id="btn-confirm-pay" data-oid="${o.id}">Konfirmasi &amp; Bayar</button>`
                : `<div class="alert alert-ok" style="font-size:12px">${S().escapeHtml(o.paymentProof)}</div>`}
              <button class="btn btn-outline-light w-full" onclick="window.print()">${UI().ICONS.download} Unduh Invoice (PDF)</button>
              <button class="btn btn-outline-light w-full" id="btn-view-cert-inv">${UI().ICONS.qr} Lihat Sertifikat Mutu</button>
            </div>
          </section>

          <section class="card">
            <h3 class="card-title mb-1">Status Pengiriman &amp; Alur MVP</h3>
            <p class="card-subtitle mb-2">Pelacakan 3 tahap pengiriman</p>
            ${UI().renderStepper(o.status)}
            <div class="mt-3 pt-2" style="border-top:1px solid var(--border);font-size:12.5px">
              <div><strong>Jadwal Kirim:</strong> ${S().escapeHtml(o.deliverySchedule)}</div>
              <div class="mt-1"><strong>Alamat Tujuan:</strong> ${S().escapeHtml(o.deliveryAddress)}</div>
            </div>
          </section>
        </aside>
      </div>
    </div></main>`;
  }

  function bindInvoice(orderId, rerender) {
    const o = S().getState().orders.find((x) => x.id === orderId) || S().getState().orders[0];
    const payBtn = document.getElementById('btn-confirm-pay');
    if (payBtn) {
      payBtn.onclick = () => {
        UI().openModal({
          title: `Konfirmasi Pembayaran #${o.invoiceId}`,
          subtitle: `Virtual Account Mandiri: ${o.vaNumber}`,
          bodyHtml: `
            <div class="field mb-2">
              <label>Nomor Referensi / Catatan Bukti Transfer</label>
              <input class="input" id="pay-ref" value="Transfer Mandiri Ref #MDR-${Math.floor(1000000 + Math.random() * 8999999)}" />
            </div>
            <p class="field-hint">Simulasi MVP: mengklik Konfirmasi akan memperbarui status tagihan menjadi <strong>Lunas</strong> di dashboard Admin Tani &amp; Buyer.</p>`,
          footerHtml: `<button class="btn btn-outline" onclick="HydroUI.closeModal()">Batal</button><button class="btn btn-gold" id="btn-do-pay">Konfirmasi Sudah Dibayar</button>`,
        });
        document.getElementById('btn-do-pay').onclick = () => {
          S().markOrderPaid(o.id, document.getElementById('pay-ref').value.trim());
          UI().closeModal();
          UI().toast(`Pembayaran #${o.invoiceId} berhasil dikonfirmasi Lunas!`);
          rerender();
        };
      };
    }
    const certBtn = document.getElementById('btn-view-cert-inv');
    if (certBtn) {
      certBtn.onclick = () => {
        const bId = o.items[0]?.batchId;
        const b = S().getState().harvestBatches.find((x) => x.batchId === bId) || S().getState().harvestBatches[0];
        UI().openQRLabelModal(b);
      };
    }
  }

  global.HydroPagesBuyer = {
    renderHome, bindHome,
    renderProductDetail, bindProductDetail,
    renderOrders, bindOrders,
    renderInvoice, bindInvoice,
  };
})(window);
