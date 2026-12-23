/* =========================================================================
   HydroLink Admin Tani / Petani Pages
   1. Dashboard Utama  2. Input Data Panen  3. Riwayat Mutu & QR
   4. Kontrak & Pesanan B2B  5. Keuangan, Piutang & Cashflow
   ========================================================================= */
(function (global) {
  'use strict';

  const S = () => global.HydroStore;
  const UI = () => global.HydroUI;
  const C = () => global.HydroCharts;

  let selectedBatchId = null;
  let invoiceFilter = 'Semua';

  /* ---------------- 1. DASHBOARD UTAMA ---------------- */
  function renderDashboard() {
    const st = S().getState();
    const totalHarvestKg = st.harvestBatches.reduce((a, b) => a + Number(b.volumeKg || 0), 0);
    const activeContracts = st.contracts.filter((c) => c.status === 'Aktif').length;
    const totalAR = st.orders.filter((o) => o.paymentStatus !== 'Lunas').reduce((a, o) => a + S().computeOrderTotals(o).total, 0);
    const pendingOrders = st.orders.filter((o) => o.status !== 'DITERIMA');

    return `<main class="page-main"><div class="container">
      <div class="page-head">
        <div>
          <h1 class="page-title">Beranda Admin Tani / Petani</h1>
          <p class="page-subtitle">Pusat kendali operasional petani: produksi, kontrak aktif, piutang, jadwal panen, dan Quick Action</p>
        </div>
      </div>

      <div class="kpi-grid mb-3">
        <div class="kpi-card">
          <div><div class="kpi-label">Total Panen Tercatat</div><div class="kpi-value">${totalHarvestKg.toLocaleString('id-ID')} kg</div><div class="kpi-foot">+12% dibanding bulan lalu</div></div>
          <div class="kpi-icon">${UI().ICONS.leaf}</div>
        </div>
        <div class="kpi-card">
          <div><div class="kpi-label">Pesanan &amp; Kontrak Aktif</div><div class="kpi-value">${activeContracts} Kontrak</div><div class="kpi-foot muted">${pendingOrders.length} pengiriman berjalan</div></div>
          <div class="kpi-icon">${UI().ICONS.box}</div>
        </div>
        <div class="kpi-card">
          <div><div class="kpi-label">Total Piutang Berjalan</div><div class="kpi-value">${S().formatRupiah(totalAR)}</div><div class="kpi-foot warn">TOP 14 Hari B2B</div></div>
          <div class="kpi-icon">${UI().ICONS.wallet}</div>
        </div>
        <div class="kpi-card">
          <div><div class="kpi-label">Estimasi Siap Panen (7 Hari)</div><div class="kpi-value">850 kg</div><div class="kpi-foot muted">Selada &amp; Terong Ungu</div></div>
          <div class="kpi-icon">${UI().ICONS.clock}</div>
        </div>
      </div>

      <div class="hero-quick-bar mb-3">
        <div>
          <div class="fw-800" style="font-size:15px">Hero Quick Action Operasional</div>
          <div style="font-size:12.5px;color:var(--text-on-pine-muted)">Catat panen baru untuk langsung menerbitkan ID Batch &amp; QR Code Traceability B2B</div>
        </div>
        <div class="flex gap-2 flex-wrap">
          <a href="#/admin/input-panen" class="btn btn-gold">+ Input Data Panen Baru</a>
          <button class="btn btn-outline-light" id="btn-add-schedule">+ Catat Jadwal Tanam</button>
        </div>
      </div>

      <div class="dash-grid-main-side">
        <div class="flex-col gap-3">
          <section class="card">
            <div class="card-header">
              <div><h2 class="card-title">Pesanan B2B &amp; Kontrak Menunggu Pengiriman</h2><p class="card-subtitle">Status MVP: DIPROSES → DIKIRIM → DITERIMA</p></div>
              <a href="#/admin/kontrak-pesanan" class="btn btn-outline btn-sm">Kelola Semua</a>
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>No. Pengiriman</th><th>Buyer</th><th>Tanggal</th><th>Berat</th><th>Status</th><th>Aksi</th></tr></thead>
                <tbody>
                  ${pendingOrders.slice(0, 5).map((o) => `
                    <tr>
                      <td class="mono fw-700">#${o.id}</td>
                      <td>${S().escapeHtml(o.buyerName)}</td>
                      <td>${S().formatDateID(o.shipDate)}</td>
                      <td>${o.totalWeightKg} kg</td>
                      <td>${UI().shippingBadge(o.status)}</td>
                      <td>
                        <div class="table-actions">
                          ${o.status === 'DIPROSES'
                            ? `<button class="btn btn-pine btn-sm" data-advance="${o.id}|DIKIRIM">Kirim</button>`
                            : `<button class="btn btn-outline btn-sm" data-advance="${o.id}|DITERIMA">Tandai Diterima</button>`}
                          <button class="btn btn-gold btn-sm" data-qr-order="${o.id}">${UI().ICONS.qr}</button>
                        </div>
                      </td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </section>

          <section class="card">
            <div class="card-header">
              <div><h2 class="card-title">Status Panen &amp; Kualitas (Traceability)</h2></div>
              <a href="#/admin/mutu-qr" class="btn btn-outline btn-sm">Buka Riwayat Mutu</a>
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Batch ID</th><th>Komoditas</th><th>Grade</th><th>pH / EC</th><th>Status Label</th></tr></thead>
                <tbody>
                  ${st.harvestBatches.slice(0, 4).map((b) => `
                    <tr>
                      <td class="mono fw-700">${b.batchId}</td>
                      <td>${S().escapeHtml(b.commodity)} (${b.volumeKg} kg)</td>
                      <td>${UI().gradeBadge(b.grade)}</td>
                      <td>pH ${b.ph} · EC ${b.ec}</td>
                      <td><span class="badge ${b.labelStatus === 'Sudah Dicetak' ? 'badge-ok' : 'badge-warn'}">${b.labelStatus}</span></td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <aside class="flex-col gap-3">
          <section class="card card-gold-soft">
            <h3 class="card-title mb-1">Harga Pasar B2B Terkini</h3>
            <p class="card-subtitle mb-2">Acuan per kilogram Grade A / A+</p>
            ${st.products.slice(0, 4).map((p) => `
              <div class="market-row">
                <div><strong>${S().escapeHtml(p.name)}</strong><div class="text-muted" style="font-size:11px">Stok: ${p.stockKg} kg</div></div>
                <strong class="text-gold">${S().formatRupiah(p.pricePerKg)}</strong>
              </div>`).join('')}
          </section>

          <section class="card">
            <h3 class="card-title mb-2">Jadwal Perawatan Nutrisi &amp; Panen</h3>
            ${st.schedules.map((sc) => `
              <div class="market-row">
                <div>
                  <div class="fw-600" style="font-size:12.5px">${S().escapeHtml(sc.title)}</div>
                  <div class="text-muted" style="font-size:11px">${S().formatDateID(sc.date)} · ${S().escapeHtml(sc.type)}</div>
                </div>
              </div>`).join('')}
          </section>

          <section class="card card-pine">
            <h3 class="card-title mb-1" style="color:var(--gold-300)">Panduan &amp; Tips Budidaya</h3>
            <p style="margin:0;font-size:12.5px;color:var(--text-on-pine-muted)">Jaga pH air nutrisi Selada di rentang <strong>5.8–6.3</strong> dan EC <strong>1.6–2.0 mS/cm</strong> untuk mempertahankan mutu Grade A+ tanpa tip-burn.</p>
          </section>
        </aside>
      </div>
    </div></main>`;
  }

  function bindDashboard(rerender) {
    document.querySelectorAll('[data-advance]').forEach((btn) => {
      btn.onclick = () => {
        const [id, next] = btn.getAttribute('data-advance').split('|');
        S().updateOrderStatus(id, next);
        UI().toast(`Status pengiriman #${id} diubah menjadi ${next}.`);
        rerender();
      };
    });
    document.querySelectorAll('[data-qr-order]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-qr-order');
        const o = S().getState().orders.find((x) => x.id === id);
        if (!o) return;
        const firstBatch = o.items[0]?.batchId || 'HL-20261220-ROM-01';
        const b = S().getState().harvestBatches.find((x) => x.batchId === firstBatch) || S().getState().harvestBatches[0];
        UI().openQRLabelModal(b);
      };
    });
    const addSch = document.getElementById('btn-add-schedule');
    if (addSch) {
      addSch.onclick = () => {
        UI().openModal({
          title: 'Catat Jadwal Tanam / Perawatan',
          bodyHtml: `
            <div class="field mb-2"><label>Aktivitas</label><input class="input" id="sch-title" placeholder="Contoh: Cek EC Greenhouse Blok C" /></div>
            <div class="form-grid">
              <div class="field"><label>Tanggal</label><input class="input" type="date" id="sch-date" value="${S().addDaysISO(S().todayISO(), 2)}" /></div>
              <div class="field"><label>Jenis</label><select class="select" id="sch-type"><option>Perawatan Nutrisi</option><option>Panen</option><option>Penyemaian</option><option>Sanitasi</option></select></div>
            </div>`,
          footerHtml: `<button class="btn btn-outline" onclick="HydroUI.closeModal()">Batal</button><button class="btn btn-gold" id="btn-save-sch">Simpan Jadwal</button>`,
        });
        document.getElementById('btn-save-sch').onclick = () => {
          const t = document.getElementById('sch-title').value.trim();
          if (!t) return UI().toast('Isi nama aktivitas terlebih dahulu.', 'error');
          S().getState().schedules.unshift({
            id: 'SCH-' + Date.now(),
            title: t,
            date: document.getElementById('sch-date').value,
            type: document.getElementById('sch-type').value,
          });
          S().save();
          UI().closeModal();
          UI().toast('Jadwal perawatan berhasil ditambahkan.');
          rerender();
        };
      };
    }
  }

  /* ---------------- 2. INPUT DATA PANEN BARU ---------------- */
  function renderInputPanen() {
    const today = S().todayISO();
    const previewId = `HL-${today.replace(/-/g, '')}-SEL-0${S().getState().harvestBatches.length + 1}`;
    const previewQr = global.HydroQR.renderSVG(`HYDROLINK|${previewId}|Selada Romaine|Grade A+|${today}|MyGAP`, 112);

    return `<main class="page-main"><div class="container">
      <div class="breadcrumb"><a href="#/admin/dashboard">Beranda</a><span class="sep">/</span><span>Input Data Panen Baru</span></div>
      <div class="page-head">
        <div>
          <h1 class="page-title">Input Data Panen &amp; Kualitas Hasil Hidroponik</h1>
          <p class="page-subtitle">Mencatat volume, tanggal panen, mutu, dan parameter lingkungan untuk QR Code otomatis ketertelusuran B2B</p>
        </div>
      </div>

      <div class="dash-grid-main-side">
        <form class="card" id="form-harvest">
          <h2 class="card-title mb-2">Informasi Dasar Panen</h2>
          <div class="form-grid mb-3">
            <div class="field">
              <label for="hv-commodity">Komoditas &amp; Varietas <span class="req">*</span></label>
              <select class="select" id="hv-commodity">
                <option value="Selada Romaine">Selada Romaine / Lactuca sativa</option>
                <option value="Terong Ungu">Terong Ungu / Solanum melongena</option>
                <option value="Tomat Cherry">Tomat Cherry Ruby</option>
                <option value="Wortel Hidroponik">Wortel Hidroponik Kuroda</option>
                <option value="Timun Jepang (Kyuri)">Timun Jepang (Kyuri)</option>
                <option value="Jagung Manis">Jagung Manis Bonanza</option>
              </select>
            </div>
            <div class="field">
              <label for="hv-volume">Volume Hasil Panen (kg) <span class="req">*</span></label>
              <input class="input" type="number" id="hv-volume" min="1" value="250" required />
            </div>
            <div class="field">
              <label for="hv-date">Tanggal Panen <span class="req">*</span></label>
              <input class="input" type="date" id="hv-date" value="${today}" required />
            </div>
            <div class="field">
              <label for="hv-method">Metode Budidaya</label>
              <select class="select" id="hv-method">
                <option value="NFT">NFT (Nutrient Film Technique)</option>
                <option value="DFT">DFT (Deep Flow Technique)</option>
                <option value="Dutch Bucket">Dutch Bucket (Bato Bucket)</option>
                <option value="Drip Substrat">Drip Substrat Cocopeat</option>
              </select>
            </div>
            <div class="field span-2">
              <label for="hv-greenhouse">Lokasi Greenhouse</label>
              <input class="input" id="hv-greenhouse" value="Greenhouse Blok B - Boyolali" />
            </div>
          </div>

          <h2 class="card-title mb-2">Kualitas &amp; Ketertelusuran (Quality Control)</h2>
          <div class="form-grid mb-3">
            <div class="field">
              <label for="hv-grade">Grade Hasil Panen</label>
              <select class="select" id="hv-grade">
                <option value="Grade A+">Grade A+ (Premium)</option>
                <option value="Grade A">Grade A (Standar B2B)</option>
                <option value="Grade B">Grade B (Retail Umum)</option>
              </select>
            </div>
            <div class="field">
              <label for="hv-ec">Kadar Nutrisi Air / EC (mS/cm)</label>
              <input class="input" type="number" step="0.1" id="hv-ec" value="1.8" />
            </div>
            <div class="field">
              <label for="hv-ph">pH Air Terakhir</label>
              <input class="input" type="number" step="0.1" id="hv-ph" value="6.2" />
            </div>
            <div class="field">
              <label for="hv-temp">Suhu Air (°C)</label>
              <input class="input" type="number" step="0.1" id="hv-temp" value="24.5" />
            </div>
            <div class="field span-2">
              <label for="hv-packaging">Tipe Kemasan B2B</label>
              <input class="input" id="hv-packaging" value="Keranjang Plastik Perforasi 10 kg" />
            </div>
            <div class="field span-2">
              <label for="hv-photo">Unggah Foto Hasil Panen / Dokumen QC (Opsional)</label>
              <label class="upload-box" for="hv-photo">
                <div id="hv-photo-label" class="text-secondary">Klik untuk memilih gambar (.jpg / .png) — pratinjau langsung</div>
                <input type="file" id="hv-photo" accept="image/*" style="display:none" />
              </label>
            </div>
          </div>

          <div class="card card-gold-soft mb-3" style="padding:14px">
            <div class="flex items-center gap-3 flex-wrap">
              <div class="qr-box" id="live-qr-preview">${previewQr}</div>
              <div>
                <div class="badge badge-pine mb-1">QR Code Ketertelusuran Otomatis</div>
                <div class="mono fw-800" id="live-batch-text">Batch #${previewId}</div>
                <div class="text-secondary" id="live-batch-meta" style="font-size:12.5px">Selada Romaine · Grade A+ · 250 kg · Tani Makmur</div>
              </div>
            </div>
          </div>

          <div class="flex gap-2 flex-wrap">
            <button type="submit" class="btn btn-gold btn-lg" id="btn-save-print-qr">Simpan &amp; Cetak Label QR</button>
            <button type="button" class="btn btn-pine btn-lg" id="btn-save-draft">Simpan sebagai Draft</button>
            <a href="#/admin/dashboard" class="btn btn-outline btn-lg">Batal</a>
          </div>
        </form>

        <aside class="flex-col gap-3">
          <section class="card">
            <h3 class="card-title mb-2">Standar Mutu B2B HydroLink</h3>
            <ul style="margin:0;padding-left:18px;font-size:13px;color:var(--text-secondary);line-height:1.7">
              <li><strong>Grade A+</strong>: pH 5.8–6.4, EC stabil, daun/buah seragam bebas cacat fisik.</li>
              <li><strong>Grade A</strong>: Memenuhi standar visual hotel/supermarket, toleransi ukuran &lt;5%.</li>
              <li>Setiap input otomatis menambah stok katalog Buyer B2B bila bukan Draft.</li>
            </ul>
          </section>
          <section class="card card-pine">
            <h3 class="card-title mb-1" style="color:var(--gold-300)">Tips Label QR Code</h3>
            <p style="margin:0;font-size:12.5px;color:var(--text-on-pine-muted)">Tempelkan stiker QR di sisi luar keranjang perforasi agar mudah dipindai tim QC gudang pembeli.</p>
          </section>
        </aside>
      </div>
    </div></main>`;
  }

  function bindInputPanen(rerender) {
    const form = document.getElementById('form-harvest');
    if (!form) return;

    const updateLiveQR = () => {
      const commodity = document.getElementById('hv-commodity').value;
      const vol = document.getElementById('hv-volume').value || '0';
      const dt = document.getElementById('hv-date').value || S().todayISO();
      const grade = document.getElementById('hv-grade').value;
      const code = commodity.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase();
      const batchId = `HL-${dt.replace(/-/g, '')}-${code}-0${S().getState().harvestBatches.length + 1}`;
      document.getElementById('live-batch-text').textContent = `Batch #${batchId}`;
      document.getElementById('live-batch-meta').textContent = `${commodity} · ${grade} · ${vol} kg · Kelompok Tani Makmur`;
      document.getElementById('live-qr-preview').innerHTML = global.HydroQR.renderSVG(`HYDROLINK|${batchId}|${commodity}|${grade}|${dt}|MyGAP`, 112);
    };

    ['hv-commodity', 'hv-volume', 'hv-date', 'hv-grade'].forEach((id) => {
      document.getElementById(id).addEventListener('input', updateLiveQR);
      document.getElementById(id).addEventListener('change', updateLiveQR);
    });

    const photoInput = document.getElementById('hv-photo');
    let photoName = '';
    photoInput.addEventListener('change', () => {
      const f = photoInput.files[0];
      if (f) {
        photoName = f.name;
        document.getElementById('hv-photo-label').innerHTML = `<strong>✓ Foto dipilih:</strong> ${S().escapeHtml(f.name)}`;
      }
    });

    const collect = (isDraft) => ({
      commodity: document.getElementById('hv-commodity').value,
      volumeKg: document.getElementById('hv-volume').value,
      harvestDate: document.getElementById('hv-date').value,
      method: document.getElementById('hv-method').value,
      greenhouse: document.getElementById('hv-greenhouse').value,
      grade: document.getElementById('hv-grade').value,
      ph: document.getElementById('hv-ph').value,
      ec: document.getElementById('hv-ec').value,
      waterTemp: document.getElementById('hv-temp').value,
      packaging: document.getElementById('hv-packaging').value,
      photoPreview: photoName,
      isDraft,
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const batch = S().addHarvestBatch(collect(false));
      selectedBatchId = batch.batchId;
      UI().toast(`Data panen #${batch.batchId} tersimpan & stok katalog diperbarui!`);
      UI().openQRLabelModal(batch);
      window.location.hash = '#/admin/mutu-qr';
    });

    document.getElementById('btn-save-draft').onclick = () => {
      const batch = S().addHarvestBatch(collect(true));
      UI().toast(`Draft panen #${batch.batchId} berhasil disimpan.`, 'info');
      window.location.hash = '#/admin/mutu-qr';
      rerender();
    };
  }

  /* ---------------- 3. RIWAYAT MUTU & QR ---------------- */
  function renderMutuQR() {
    const st = S().getState();
    const batches = st.harvestBatches;
    const active = batches.find((b) => b.batchId === selectedBatchId) || batches[0];
    selectedBatchId = active?.batchId || null;
    const gradeAPct = Math.round((batches.filter((b) => String(b.grade).includes('A')).length / (batches.length || 1)) * 100);
    const qrSvg = active ? global.HydroQR.renderSVG(`HYDROLINK|${active.batchId}|${active.commodity}|${active.grade}|${active.harvestDate}|${active.cert}`, 132) : '';

    return `<main class="page-main"><div class="container">
      <div class="breadcrumb"><a href="#/admin/dashboard">Beranda</a><span class="sep">/</span><span>Riwayat Mutu &amp; QR</span></div>
      <div class="page-head">
        <div>
          <h1 class="page-title">Riwayat Mutu, Grade &amp; Label QR Code</h1>
          <p class="page-subtitle">Verifikasi kualitas hasil panen, riwayat ketertelusuran (QC), dan cetak label QR untuk pengiriman B2B</p>
        </div>
        <a href="#/admin/input-panen" class="btn btn-gold">+ Input Data Panen</a>
      </div>

      <div class="dash-grid-main-side">
        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Daftar Batch Panen &amp; Verifikasi Mutu (QC)</h2>
            <input class="input" id="search-batch" placeholder="Cari Batch ID / Komoditas..." style="max-width:240px" />
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>ID Batch</th><th>Komoditas</th><th>Tanggal</th><th>Grade / QC</th><th>Sertifikasi</th><th>Status Label</th><th>Aksi</th></tr></thead>
              <tbody id="batch-tbody">
                ${batches.map((b) => `
                  <tr class="${b.batchId === selectedBatchId ? 'tr-selected' : ''}" data-batch-row="${b.batchId}">
                    <td class="mono fw-700">${b.batchId}</td>
                    <td><strong>${S().escapeHtml(b.commodity)}</strong><div class="text-muted" style="font-size:11px">${b.volumeKg} kg</div></td>
                    <td>${S().formatDateID(b.harvestDate)}</td>
                    <td>${UI().gradeBadge(b.grade)}<div class="text-muted" style="font-size:11px">pH ${b.ph} · EC ${b.ec}</div></td>
                    <td><span class="badge badge-pine">${S().escapeHtml(b.cert)}</span></td>
                    <td><span class="badge ${b.labelStatus === 'Sudah Dicetak' ? 'badge-ok' : b.labelStatus === 'Draft QC' ? 'badge-neutral' : 'badge-warn'}">${b.labelStatus}</span></td>
                    <td>
                      <div class="table-actions">
                        <button class="btn btn-outline btn-sm" data-select-batch="${b.batchId}">Lihat Detail</button>
                        <button class="btn btn-gold btn-sm" data-print-batch="${b.batchId}">Cetak QR</button>
                      </div>
                    </td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <aside class="flex-col gap-3">
          ${active ? `
          <section class="card">
            <h3 class="card-title mb-2">Preview Label QR Traceability</h3>
            <div class="qr-sticker">
              <div class="qr-sticker-head"><span>HYDROLINK TRACEABILITY</span><span>${S().escapeHtml(active.grade)}</span></div>
              <div style="text-align:center;margin:8px 0"><div class="qr-box">${qrSvg}</div></div>
              <div class="qr-meta-row"><span>Batch ID</span><strong class="mono">${active.batchId}</strong></div>
              <div class="qr-meta-row"><span>Komoditas</span><strong>${S().escapeHtml(active.commodity)}</strong></div>
              <div class="qr-meta-row"><span>Petani</span><strong>${S().escapeHtml(active.farmer)}</strong></div>
              <div class="qr-meta-row"><span>Tgl Panen</span><strong>${S().formatDateID(active.harvestDate)}</strong></div>
              <div class="qr-meta-row"><span>Suhu Simpan</span><strong>${S().escapeHtml(active.storageTemp)}</strong></div>
              <div class="qr-meta-row"><span>Sertifikat</span><strong>${S().escapeHtml(active.cert)}</strong></div>
            </div>
            <div class="flex-col gap-2 mt-3">
              <button class="btn btn-gold w-full" id="btn-print-active-qr">${UI().ICONS.printer} Cetak Label (Thermal / Sticker)</button>
              <button class="btn btn-pine w-full" id="btn-approve-active-qc">${UI().ICONS.check} Tandai Sudah Dicetak &amp; Lolos QC</button>
            </div>
          </section>` : ''}

          <section class="card">
            <h3 class="card-title mb-2">Metrik Kualitas Pekan Ini</h3>
            <div class="qc-metrics-row">
              <div class="qc-metric"><strong>${batches.length}</strong><span>Total Batch</span></div>
              <div class="qc-metric"><strong>${gradeAPct}%</strong><span>Grade A/A+</span></div>
              <div class="qc-metric"><strong>MyGAP</strong><span>Sertifikasi</span></div>
            </div>
          </section>
        </aside>
      </div>
    </div></main>`;
  }

  function bindMutuQR(rerender) {
    document.querySelectorAll('[data-select-batch]').forEach((btn) => {
      btn.onclick = () => {
        selectedBatchId = btn.getAttribute('data-select-batch');
        rerender();
      };
    });
    document.querySelectorAll('[data-print-batch]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-print-batch');
        const b = S().getState().harvestBatches.find((x) => x.batchId === id);
        if (b) {
          b.labelStatus = 'Sudah Dicetak';
          S().save();
          UI().openQRLabelModal(b);
          rerender();
        }
      };
    });
    const printBtn = document.getElementById('btn-print-active-qr');
    if (printBtn) {
      printBtn.onclick = () => {
        const b = S().getState().harvestBatches.find((x) => x.batchId === selectedBatchId);
        if (b) UI().openQRLabelModal(b);
      };
    }
    const approveBtn = document.getElementById('btn-approve-active-qc');
    if (approveBtn) {
      approveBtn.onclick = () => {
        const b = S().getState().harvestBatches.find((x) => x.batchId === selectedBatchId);
        if (b) {
          b.labelStatus = 'Sudah Dicetak';
          b.qcApproved = true;
          S().logAudit('admintani (Admin Tani)', `Verifikasi mutu & cetak label QR #${b.batchId}`);
          UI().toast(`Batch #${b.batchId} ditandai Lolos QC & Sudah Dicetak.`);
          rerender();
        }
      };
    }
    const search = document.getElementById('search-batch');
    if (search) {
      search.addEventListener('input', () => {
        const q = search.value.toLowerCase();
        document.querySelectorAll('#batch-tbody tr').forEach((tr) => {
          tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none';
        });
      });
    }
  }

  /* ---------------- 4. KONTRAK & PESANAN B2B ---------------- */
  function renderKontrakPesanan() {
    const st = S().getState();
    return `<main class="page-main"><div class="container">
      <div class="breadcrumb"><a href="#/admin/dashboard">Beranda</a><span class="sep">/</span><span>Manajemen Kontrak &amp; Pesanan</span></div>
      <div class="page-head">
        <div>
          <h1 class="page-title">Manajemen Kontrak &amp; Pengiriman B2B</h1>
          <p class="page-subtitle">Kelola kontrak pelanggan berlangganan rutin serta pantau status pengiriman hasil panen (MVP 3 Status)</p>
        </div>
        <button class="btn btn-gold" id="btn-new-contract">+ Tambah Kontrak Baru</button>
      </div>

      <section class="card mb-3">
        <div class="card-header">
          <div><h2 class="card-title">1. Daftar Kontrak Pelanggan Berlangganan Aktif (Rutin)</h2><p class="card-subtitle">Menampilkan buyer dengan repeat order terjadwal</p></div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>ID Kontrak</th><th>Nama Pembeli B2B</th><th>Komoditas &amp; Volume</th><th>Frekuensi Rutin</th><th>Jadwal Kirim Berikutnya</th><th>Status</th><th>Aksi</th></tr></thead>
            <tbody>
              ${st.contracts.map((c) => `
                <tr>
                  <td class="mono fw-700">#${c.id}</td>
                  <td>${S().escapeHtml(c.buyerName)}</td>
                  <td>${S().escapeHtml(c.commodity)} (${c.volumeKg} kg)</td>
                  <td>${S().escapeHtml(c.frequency)}</td>
                  <td>${S().formatDateID(c.nextShipDate)}</td>
                  <td><span class="badge ${c.status === 'Aktif' ? 'badge-ok' : 'badge-neutral'}">${c.status}</span></td>
                  <td>
                    <div class="table-actions">
                      <button class="btn btn-outline btn-sm" data-toggle-con="${c.id}">${c.status === 'Aktif' ? 'Jeda' : 'Aktifkan'}</button>
                      <button class="btn btn-danger-outline btn-sm" data-del-con="${c.id}">Hapus</button>
                    </div>
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="card">
        <div class="card-header">
          <div><h2 class="card-title">2. Status Pengiriman &amp; Pesanan Berjalan (Alur MVP)</h2><p class="card-subtitle">Perbarui status sesuai alur: DIPROSES → DIKIRIM → DITERIMA</p></div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>No. Pengiriman</th><th>Pembeli B2B</th><th>Komoditas &amp; Berat</th><th>Tanggal Kirim</th><th>Status Pengiriman</th><th>Ubah Status / Aksi</th></tr></thead>
            <tbody>
              ${st.orders.map((o) => `
                <tr>
                  <td class="mono fw-700">#${o.id}</td>
                  <td>${S().escapeHtml(o.buyerName)}</td>
                  <td>${S().escapeHtml(o.commoditySummary)}</td>
                  <td>${S().formatDateID(o.shipDate)}</td>
                  <td>${UI().shippingBadge(o.status)}</td>
                  <td>
                    <div class="table-actions">
                      <select class="select" style="padding:5px 8px;font-size:12px;width:130px" data-order-status="${o.id}">
                        <option value="DIPROSES" ${o.status === 'DIPROSES' ? 'selected' : ''}>DIPROSES</option>
                        <option value="DIKIRIM" ${o.status === 'DIKIRIM' ? 'selected' : ''}>DIKIRIM</option>
                        <option value="DITERIMA" ${o.status === 'DITERIMA' ? 'selected' : ''}>DITERIMA</option>
                      </select>
                      <button class="btn btn-outline btn-sm" data-order-detail="${o.id}">Lihat Detail</button>
                    </div>
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>
    </div></main>`;
  }

  function bindKontrakPesanan(rerender) {
    document.getElementById('btn-new-contract').onclick = () => {
      UI().openModal({
        title: 'Tambah Kontrak Berlangganan B2B Baru',
        bodyHtml: `
          <div class="form-grid">
            <div class="field span-2"><label>Nama Perusahaan Buyer</label><input class="input" id="nc-buyer" placeholder="Contoh: Hotel Nusantara Yogyakarta" /></div>
            <div class="field"><label>Komoditas</label><select class="select" id="nc-com">${S().getState().products.map((p) => `<option>${p.name}</option>`).join('')}</select></div>
            <div class="field"><label>Volume (kg)</label><input class="input" type="number" id="nc-vol" value="150" min="10" /></div>
            <div class="field"><label>Frekuensi Rutin</label><select class="select" id="nc-freq"><option>Mingguan (Tiap Selasa)</option><option>Mingguan (Tiap Jumat)</option><option>Bulanan (Tgl 1 & 15)</option><option>Bulanan (Tgl 10)</option></select></div>
            <div class="field"><label>Jadwal Kirim Pertama</label><input class="input" type="date" id="nc-date" value="${S().addDaysISO(S().todayISO(), 7)}" /></div>
          </div>`,
        footerHtml: `<button class="btn btn-outline" onclick="HydroUI.closeModal()">Batal</button><button class="btn btn-gold" id="nc-save">Simpan Kontrak</button>`,
      });
      document.getElementById('nc-save').onclick = () => {
        const buyerName = document.getElementById('nc-buyer').value.trim();
        if (!buyerName) return UI().toast('Nama perusahaan wajib diisi.', 'error');
        const id = 'CON-' + (Math.floor(Math.random() * 900) + 1100);
        S().getState().contracts.unshift({
          id,
          buyerUsername: 'manual_b2b',
          buyerName,
          farmerName: 'Kelompok Tani Makmur (Pak Rafi)',
          commodity: document.getElementById('nc-com').value,
          volumeKg: Number(document.getElementById('nc-vol').value) || 100,
          frequency: document.getElementById('nc-freq').value,
          nextShipDate: document.getElementById('nc-date').value,
          status: 'Aktif',
        });
        S().logAudit('admintani (Admin Tani)', `Menambah kontrak rutin baru #${id} untuk ${buyerName}`);
        S().save();
        UI().closeModal();
        UI().toast(`Kontrak #${id} berhasil ditambahkan.`);
        rerender();
      };
    };

    document.querySelectorAll('[data-toggle-con]').forEach((btn) => {
      btn.onclick = () => {
        const c = S().getState().contracts.find((x) => x.id === btn.getAttribute('data-toggle-con'));
        if (c) {
          c.status = c.status === 'Aktif' ? 'Dijeda' : 'Aktif';
          S().save();
          UI().toast(`Kontrak #${c.id} menjadi ${c.status}.`);
          rerender();
        }
      };
    });
    document.querySelectorAll('[data-del-con]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-del-con');
        if (!confirm(`Hapus kontrak #${id}?`)) return;
        S().getState().contracts = S().getState().contracts.filter((x) => x.id !== id);
        S().save();
        UI().toast(`Kontrak #${id} dihapus.`, 'info');
        rerender();
      };
    });
    document.querySelectorAll('[data-order-status]').forEach((sel) => {
      sel.onchange = () => {
        const id = sel.getAttribute('data-order-status');
        S().updateOrderStatus(id, sel.value);
        UI().toast(`Status pengiriman #${id} diperbarui menjadi ${sel.value}.`);
        rerender();
      };
    });
    document.querySelectorAll('[data-order-detail]').forEach((btn) => {
      btn.onclick = () => {
        const o = S().getState().orders.find((x) => x.id === btn.getAttribute('data-order-detail'));
        if (!o) return;
        const t = S().computeOrderTotals(o);
        UI().openModal({
          title: `Detail Pengiriman #${o.id}`,
          subtitle: `${o.buyerName} · Invoice #${o.invoiceId}`,
          bodyHtml: `
            ${UI().renderStepper(o.status)}
            <div class="mt-3" style="font-size:13px">
              <div><strong>Alamat:</strong> ${S().escapeHtml(o.deliveryAddress)}</div>
              <div><strong>Jadwal:</strong> ${S().escapeHtml(o.deliverySchedule)}</div>
              <div><strong>Komoditas:</strong> ${S().escapeHtml(o.commoditySummary)}</div>
              <div><strong>Total Tagihan (TOP 14 Hari):</strong> <strong class="text-gold">${S().formatRupiah(t.total)}</strong> (${o.paymentStatus})</div>
            </div>`,
          footerHtml: `<button class="btn btn-outline" onclick="HydroUI.closeModal()">Tutup</button>`,
        });
      };
    });
  }

  /* ---------------- 5. KEUANGAN, PIUTANG & CASHFLOW ---------------- */
  function renderKeuangan() {
    const st = S().getState();
    const orders = st.orders;
    const paidOrders = orders.filter((o) => o.paymentStatus === 'Lunas');
    const unpaidOrders = orders.filter((o) => o.paymentStatus !== 'Lunas');
    const overdueOrders = orders.filter((o) => o.paymentStatus === 'Lewat Jatuh Tempo');
    const sum = (arr) => arr.reduce((a, o) => a + S().computeOrderTotals(o).total, 0);

    const filtered = invoiceFilter === 'Semua' ? orders : orders.filter((o) => o.paymentStatus === invoiceFilter);

    return `<main class="page-main"><div class="container">
      <div class="breadcrumb"><a href="#/admin/dashboard">Beranda</a><span class="sep">/</span><span>Keuangan &amp; Piutang</span></div>
      <div class="page-head">
        <div>
          <h1 class="page-title">Keuangan, Piutang &amp; Cashflow Petani</h1>
          <p class="page-subtitle">Pantau arus kas, status pembayaran B2B (TOP 14 Hari), jatuh tempo tagihan, dan rekapan pendapatan</p>
        </div>
        <button class="btn btn-pine" id="btn-export-finance">${UI().ICONS.download} Unduh Rekap Keuangan (CSV)</button>
      </div>

      <div class="kpi-grid mb-3">
        <div class="kpi-card"><div><div class="kpi-label">Total Pendapatan (Semua Invoice)</div><div class="kpi-value">${S().formatRupiah(sum(orders))}</div><div class="kpi-foot">+15% dibanding bulan lalu</div></div><div class="kpi-icon">${UI().ICONS.chart}</div></div>
        <div class="kpi-card"><div><div class="kpi-label">Total Piutang Berjalan</div><div class="kpi-value">${S().formatRupiah(sum(unpaidOrders))}</div><div class="kpi-foot warn">Term of Payment 14 Hari</div></div><div class="kpi-icon">${UI().ICONS.wallet}</div></div>
        <div class="kpi-card"><div><div class="kpi-label">Piutang Jatuh Tempo</div><div class="kpi-value">${S().formatRupiah(sum(overdueOrders))}</div><div class="kpi-foot danger">${overdueOrders.length} tagihan lewat jatuh tempo</div></div><div class="kpi-icon">${UI().ICONS.clock}</div></div>
        <div class="kpi-card"><div><div class="kpi-label">Pembayaran Diterima</div><div class="kpi-value">${S().formatRupiah(sum(paidOrders))}</div><div class="kpi-foot">${paidOrders.length} transaksi lunas</div></div><div class="kpi-icon">${UI().ICONS.check}</div></div>
      </div>

      <div class="dash-grid-main-side">
        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Daftar Piutang &amp; Status Tagihan B2B</h2>
            <div class="filter-pills">
              ${['Semua', 'Belum Jatuh Tempo', 'Lewat Jatuh Tempo', 'Lunas'].map((f) => `
                <button class="pill-btn ${invoiceFilter === f ? 'active' : ''}" data-inv-filter="${f}">${f}</button>`).join('')}
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>No. Invoice</th><th>Pembeli B2B</th><th>Jumlah Tagihan</th><th>Jatuh Tempo</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                ${filtered.map((o) => {
                  const tot = S().computeOrderTotals(o).total;
                  const waReminder = S().buildWAUrl(st.adminWA, `Halo ${o.buyerName}, pengingat ramah dari HydroLink terkait tagihan #${o.invoiceId} sebesar ${S().formatRupiah(tot)} dengan jatuh tempo ${S().formatDateID(o.dueDate)}. VA Mandiri: ${o.vaNumber}. Terima kasih.`);
                  return `<tr>
                    <td class="mono fw-700">${o.invoiceId}</td>
                    <td>${S().escapeHtml(o.buyerName)}</td>
                    <td class="fw-700">${S().formatRupiah(tot)}</td>
                    <td>${S().formatDateID(o.dueDate)}</td>
                    <td>${UI().paymentBadge(o.paymentStatus)}</td>
                    <td>
                      <div class="table-actions">
                        ${o.paymentStatus === 'Lunas'
                          ? `<button class="btn btn-outline btn-sm" data-view-proof="${o.id}">Bukti Transfer</button>`
                          : `<a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="${waReminder}">${UI().ICONS.wa} Pengingat</a>
                             <button class="btn btn-gold btn-sm" data-mark-paid="${o.id}">Tandai Lunas</button>`}
                      </div>
                    </td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <aside class="flex-col gap-3">
          <section class="card">
            <h3 class="card-title mb-2">Grafik Arus Kas Bulanan (Cashflow)</h3>
            ${C().barCashflow(st.charts.cashflow)}
            <div class="alert alert-ok mt-2" style="font-size:12px"><span>✓</span><div>Margin bersih rata-rata kelompok tani: <strong>38.4%</strong></div></div>
          </section>
          <section class="card card-gold-soft">
            <h3 class="card-title mb-2">Pengingat Tagihan Mendatang</h3>
            ${unpaidOrders.length
              ? unpaidOrders.map((o) => `<div class="market-row"><div><strong>${S().escapeHtml(o.buyerName)}</strong><div class="text-muted" style="font-size:11px">Jatuh tempo ${S().formatDateID(o.dueDate)}</div></div><strong class="text-warn">${S().formatRupiah(S().computeOrderTotals(o).total)}</strong></div>`).join('')
              : `<div class="text-ok fw-600">Semua tagihan sudah lunas!</div>`}
          </section>
        </aside>
      </div>
    </div></main>`;
  }

  function bindKeuangan(rerender) {
    document.querySelectorAll('[data-inv-filter]').forEach((btn) => {
      btn.onclick = () => {
        invoiceFilter = btn.getAttribute('data-inv-filter');
        rerender();
      };
    });
    document.querySelectorAll('[data-mark-paid]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-mark-paid');
        S().markOrderPaid(id, `Diverifikasi manual oleh Admin Tani (${S().nowTimestampID()})`);
        UI().toast('Pembayaran berhasil ditandai Lunas!');
        rerender();
      };
    });
    document.querySelectorAll('[data-view-proof]').forEach((btn) => {
      btn.onclick = () => {
        const o = S().getState().orders.find((x) => x.id === btn.getAttribute('data-view-proof'));
        if (!o) return;
        UI().openModal({
          title: `Bukti Pembayaran #${o.invoiceId}`,
          bodyHtml: `<div class="alert alert-ok"><span>✓</span><div><strong>Status: Lunas</strong><br/>${S().escapeHtml(o.paymentProof)}</div></div>`,
          footerHtml: `<button class="btn btn-outline" onclick="HydroUI.closeModal()">Tutup</button>`,
        });
      };
    });
    document.getElementById('btn-export-finance').onclick = () => {
      const rows = S().getState().orders.map((o) => [
        o.invoiceId, o.buyerName, o.shipDate, o.dueDate, S().computeOrderTotals(o).total, o.paymentStatus,
      ]);
      UI().downloadCSV('rekap-keuangan-hydrolink.csv', ['No Invoice', 'Pembeli B2B', 'Tanggal Kirim', 'Jatuh Tempo', 'Total (Rp)', 'Status'], rows);
    };
  }

  global.HydroPagesAdmin = {
    renderDashboard, bindDashboard,
    renderInputPanen, bindInputPanen,
    renderMutuQR, bindMutuQR,
    renderKontrakPesanan, bindKontrakPesanan,
    renderKeuangan, bindKeuangan,
  };
})(window);
