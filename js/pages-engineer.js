/* =========================================================================
   HydroLink Engineer / Admin Sistem Pages
   1. Beranda Engineer & Kesehatan Web   2. Monitoring Data & Pengiriman Platform
   3. Analitik Panen & Audit Trail       4. Manajemen Pengguna, Peran & Reset Sandi (WA)
   ========================================================================= */
(function (global) {
  'use strict';

  const S = () => global.HydroStore;
  const UI = () => global.HydroUI;
  const C = () => global.HydroCharts;

  let monitorFilter = 'SEMUA';
  let userRoleFilter = 'all';
  let selectedResetUsername = null;

  /* ---------------- 1. BERANDA ENGINEER & ADMIN SISTEM ---------------- */
  function renderDashboard() {
    const st = S().getState();
    const pendingUsers = st.users.filter((u) => u.status === 'Menunggu Verifikasi');
    const pendingResets = st.resetRequests.filter((r) => r.status === 'Menunggu Reset');
    const activeShip = st.orders.filter((o) => o.status !== 'DITERIMA').length;

    return `<main class="page-main"><div class="container">
      <div class="breadcrumb"><a href="#/engineer/dashboard">Beranda</a><span class="sep">/</span><span>Engineer Dashboard</span><span class="sep">/</span><span>Ringkasan Sistem</span></div>
      <div class="page-head">
        <div>
          <h1 class="page-title">Beranda Engineer &amp; Admin Sistem</h1>
          <p class="page-subtitle">Pusat kendali infrastruktur web, performa aplikasi, status layanan inti, dan antrean tugas admin</p>
        </div>
      </div>

      <div class="kpi-grid mb-3">
        <div class="kpi-card"><div><div class="kpi-label">Uptime Aplikasi Web</div><div class="kpi-value">99.9%</div><div class="kpi-foot">SLA Target &gt;99.5% · Server normal</div></div><div class="kpi-icon">${UI().ICONS.shield}</div></div>
        <div class="kpi-card"><div><div class="kpi-label">Waktu Muat Rata-rata</div><div class="kpi-value">1.2 dtk</div><div class="kpi-foot">Target &lt;3.0 detik (Lolos Uji)</div></div><div class="kpi-icon">${UI().ICONS.clock}</div></div>
        <div class="kpi-card"><div><div class="kpi-label">Total Pengguna Terdaftar</div><div class="kpi-value">${st.users.length} Akun</div><div class="kpi-foot muted">${pendingUsers.length} menunggu verifikasi</div></div><div class="kpi-icon">${UI().ICONS.users}</div></div>
        <div class="kpi-card"><div><div class="kpi-label">Pesanan Berjalan</div><div class="kpi-value">${activeShip} Transaksi</div><div class="kpi-foot muted">Total ${st.orders.length} order di sistem</div></div><div class="kpi-icon">${UI().ICONS.truck}</div></div>
      </div>

      <div class="dash-grid-main-side mb-3">
        <section class="card">
          <div class="card-header">
            <h2 class="card-title">Aktivitas Transaksi &amp; Kunjungan Web (7 Hari Terakhir)</h2>
            <span class="badge badge-pine">7 Hari Terakhir</span>
          </div>
          ${C().dualTrafficChart(st.charts.weeklyTraffic)}
          <div class="flex justify-between mt-2 flex-wrap gap-2" style="font-size:12px;color:var(--text-muted)">
            <span>Rata-rata Kunjungan: <strong class="text-primary">1.890 sesi/hari</strong></span>
            <span>Rata-rata Transaksi: <strong class="text-primary">33 order/hari</strong></span>
            <span>Konversi Berhasil: <strong class="text-ok">96.4%</strong></span>
          </div>
        </section>

        <section class="card">
          <h2 class="card-title mb-2">Peringatan &amp; Tugas Admin</h2>
          <div class="flex-col gap-2">
            <div class="task-alert">
              <div>
                <div class="fw-800">${pendingUsers.length} Akun Baru Menunggu Verifikasi</div>
                <div class="text-secondary" style="font-size:12px">${pendingUsers.length ? pendingUsers.map((u) => S().escapeHtml(u.name)).join(', ') : 'Semua akun sudah diverifikasi.'}</div>
              </div>
              <a href="#/engineer/users" class="btn btn-gold btn-sm">Verifikasi</a>
            </div>
            <div class="task-alert">
              <div>
                <div class="fw-800">${pendingResets.length} Permintaan Reset Sandi WA</div>
                <div class="text-secondary" style="font-size:12px">${pendingResets.length ? pendingResets.map((r) => S().escapeHtml(r.username)).join(', ') : 'Tidak ada permintaan reset tertunda.'}</div>
              </div>
              <a href="#/engineer/users" class="btn btn-pine btn-sm">Proses Reset</a>
            </div>
            <div class="task-alert ok">
              <div>
                <div class="fw-800">Backup Basis Data Terjadwal</div>
                <div class="text-secondary" style="font-size:12px">Otomatis setiap hari pukul 02.00 WIB</div>
              </div>
              <span class="badge badge-ok">Sukses</span>
            </div>
          </div>
        </section>
      </div>

      <div class="dash-grid-main-side">
        <section class="card">
          <h2 class="card-title mb-2">Status Layanan Aplikasi Web</h2>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Nama Layanan</th><th>Tipe Komponen</th><th>Latensi</th><th>Uptime</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td class="fw-700">Database Utama (MySQL)</td><td>Basis Data Relasional</td><td>8 ms</td><td>99.98%</td><td><span class="badge badge-ok">Normal / Aktif</span></td></tr>
                <tr><td class="fw-700">API Server (Laravel / MVC)</td><td>Backend Core Engine</td><td>24 ms</td><td>99.94%</td><td><span class="badge badge-ok">Normal / Aktif</span></td></tr>
                <tr><td class="fw-700">Layanan QR Code &amp; Traceability</td><td>Generator Label Otomatis</td><td>12 ms</td><td>100.0%</td><td><span class="badge badge-ok">Normal / Aktif</span></td></tr>
                <tr><td class="fw-700">Autentikasi &amp; Keamanan (Bcrypt)</td><td>Manajemen Sesi &amp; Enkripsi</td><td>15 ms</td><td>100.0%</td><td><span class="badge badge-ok">Normal / Aktif</span></td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="card">
          <h2 class="card-title mb-2">Aksi Cepat Admin</h2>
          <div class="flex-col gap-2">
            <a href="#/engineer/users" class="btn btn-pine w-full">Manajemen Hak Akses &amp; Peran</a>
            <a href="#/engineer/analitik" class="btn btn-outline w-full">Audit Log &amp; Keamanan Server</a>
            <button class="btn btn-outline w-full" onclick="window.print()">${UI().ICONS.printer} Ekspor Laporan Sistem (PDF)</button>
            <button class="btn btn-gold w-full" id="btn-cfg-bcrypt">Konfigurasi Enkripsi Bcrypt</button>
          </div>
        </section>
      </div>
    </div></main>`;
  }

  function bindDashboard() {
    const cfg = document.getElementById('btn-cfg-bcrypt');
    if (cfg) {
      cfg.onclick = () => {
        UI().openModal({
          title: 'Konfigurasi Keamanan & Enkripsi (Produksi)',
          bodyHtml: `
            <div class="alert alert-ok mb-2"><span>✓</span><div>Standar non-fungsional Proyek HydroLink (Bab 2.3): kata sandi produksi dienkripsi menggunakan <strong>Bcrypt (Cost Factor 12)</strong>.</div></div>
            <p class="text-secondary" style="font-size:13px">Catatan: Pada versi prototipe frontend statis (<code>file://</code>), penyimpanan memakai <code>localStorage</code> untuk simulasi interaktif tanpa backend server. Saat migrasi ke Laravel/Node.js, aktifkan hashing <code>Hash::make()</code> / <code>bcrypt</code>.</p>`,
          footerHtml: `<button class="btn btn-pine" onclick="HydroUI.closeModal()">Mengerti</button>`,
        });
      };
    }
  }

  /* ---------------- 2. MONITORING DATA & PENGIRIMAN PLATFORM ---------------- */
  function renderMonitoring() {
    const st = S().getState();
    const counts = {
      SEMUA: st.orders.length,
      DIPROSES: st.orders.filter((o) => o.status === 'DIPROSES').length,
      DIKIRIM: st.orders.filter((o) => o.status === 'DIKIRIM').length,
      DITERIMA: st.orders.filter((o) => o.status === 'DITERIMA').length,
    };
    const filtered = monitorFilter === 'SEMUA' ? st.orders : st.orders.filter((o) => o.status === monitorFilter);

    return `<main class="page-main"><div class="container">
      <div class="breadcrumb"><a href="#/engineer/dashboard">Admin Platform</a><span class="sep">/</span><span>Data &amp; Pengiriman</span></div>
      <div class="page-head">
        <div>
          <h1 class="page-title">Monitoring Data &amp; Pengiriman Platform</h1>
          <p class="page-subtitle">Memantau seluruh transaksi &amp; pengiriman fisik lintas kelompok tani (pengganti modul sensor IoT sesuai lingkup MVP)</p>
        </div>
        <button class="btn btn-pine" id="btn-export-ship">${UI().ICONS.download} Unduh Rekap Pengiriman (CSV)</button>
      </div>

      <section class="card mb-3">
        <div class="flex items-center justify-between gap-2 flex-wrap mb-3">
          <div class="filter-pills">
            ${Object.keys(counts).map((k) => `
              <button class="pill-btn ${monitorFilter === k ? 'active' : ''}" data-mon-filter="${k}">${k === 'SEMUA' ? 'Semua Pengiriman' : k} (${counts[k]})</button>`).join('')}
          </div>
          <input class="input" id="search-mon" placeholder="Cari No. Pengiriman, Petani, atau Buyer..." style="max-width:280px" />
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>No. Pengiriman</th><th>Mitra Tani</th><th>Pembeli B2B</th><th>Komoditas &amp; Berat</th><th>Tanggal Kirim</th><th>Status</th><th>Aksi</th></tr></thead>
            <tbody id="mon-tbody">
              ${filtered.map((o) => `
                <tr>
                  <td class="mono fw-700">#${o.id}</td>
                  <td>${S().escapeHtml(o.farmerName)}</td>
                  <td>${S().escapeHtml(o.buyerName)}</td>
                  <td>${S().escapeHtml(o.commoditySummary)}</td>
                  <td>${S().formatDateID(o.shipDate)}</td>
                  <td>${UI().shippingBadge(o.status)}</td>
                  <td><button class="btn btn-outline btn-sm" data-mon-detail="${o.id}">Lihat Detail</button></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <div class="dash-grid-3">
        <div class="kpi-card"><div><div class="kpi-label">Total Mitra Tani</div><div class="kpi-value">248 Kelompok</div><div class="kpi-foot muted">Aktif di 12 Wilayah</div></div><div class="kpi-icon">${UI().ICONS.users}</div></div>
        <div class="kpi-card"><div><div class="kpi-label">Total Produk Aktif</div><div class="kpi-value">${st.products.length} Komoditas</div><div class="kpi-foot muted">Tersertifikasi QC &amp; QR</div></div><div class="kpi-icon">${UI().ICONS.leaf}</div></div>
        <div class="kpi-card"><div><div class="kpi-label">Total QR Traceability Terbit</div><div class="kpi-value">14.850 Label</div><div class="kpi-foot">98.2% Lolos QC &amp; Ketertelusuran</div></div><div class="kpi-icon">${UI().ICONS.qr}</div></div>
      </div>
    </div></main>`;
  }

  function bindMonitoring(rerender) {
    document.querySelectorAll('[data-mon-filter]').forEach((btn) => {
      btn.onclick = () => {
        monitorFilter = btn.getAttribute('data-mon-filter');
        rerender();
      };
    });
    const search = document.getElementById('search-mon');
    if (search) {
      search.addEventListener('input', () => {
        const q = search.value.toLowerCase();
        document.querySelectorAll('#mon-tbody tr').forEach((tr) => {
          tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none';
        });
      });
    }
    document.querySelectorAll('[data-mon-detail]').forEach((btn) => {
      btn.onclick = () => {
        const o = S().getState().orders.find((x) => x.id === btn.getAttribute('data-mon-detail'));
        if (!o) return;
        UI().openModal({
          title: `Detail Monitoring #${o.id}`,
          subtitle: `${o.farmerName} → ${o.buyerName}`,
          bodyHtml: `
            ${UI().renderStepper(o.status)}
            <div class="mt-3" style="font-size:13px;line-height:1.8">
              <div><strong>Invoice:</strong> <span class="mono">${o.invoiceId}</span> (${o.paymentStatus})</div>
              <div><strong>Komoditas:</strong> ${S().escapeHtml(o.commoditySummary)}</div>
              <div><strong>Total Nilai:</strong> <strong class="text-gold">${S().formatRupiah(S().computeOrderTotals(o).total)}</strong></div>
              <div><strong>Alamat Tujuan:</strong> ${S().escapeHtml(o.deliveryAddress)}</div>
            </div>`,
          footerHtml: `<button class="btn btn-outline" onclick="HydroUI.closeModal()">Tutup</button>`,
        });
      };
    });
    document.getElementById('btn-export-ship').onclick = () => {
      const rows = S().getState().orders.map((o) => [o.id, o.farmerName, o.buyerName, o.commoditySummary, o.shipDate, o.status]);
      UI().downloadCSV('monitoring-pengiriman-hydrolink.csv', ['No Pengiriman', 'Mitra Tani', 'Pembeli B2B', 'Komoditas', 'Tanggal', 'Status'], rows);
    };
  }

  /* ---------------- 3. ANALITIK PANEN & AUDIT TRAIL ---------------- */
  function renderAnalitik() {
    const st = S().getState();
    const donutData = [
      { label: 'Selada Romaine', value: 35 },
      { label: 'Pak Choy / Daun', value: 22 },
      { label: 'Terong Ungu', value: 15 },
      { label: 'Tomat Cherry', value: 12 },
      { label: 'Timun Jepang', value: 10 },
      { label: 'Lainnya', value: 6 },
    ];

    return `<main class="page-main"><div class="container">
      <div class="breadcrumb"><a href="#/engineer/dashboard">Beranda</a><span class="sep">/</span><span>Analitik Panen &amp; Audit Log</span></div>
      <div class="page-head">
        <div>
          <h1 class="page-title">Analitik Panen &amp; Log Aktivitas Sistem</h1>
          <p class="page-subtitle">Evaluasi menyeluruh platform, serapan pasar B2B, distribusi komoditas, serta Audit Trail keamanan</p>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-outline" onclick="window.print()">${UI().ICONS.printer} Cetak Laporan PDF</button>
          <button class="btn btn-pine" id="btn-export-audit">${UI().ICONS.download} Ekspor Audit CSV</button>
        </div>
      </div>

      <div class="kpi-grid mb-3">
        <div class="kpi-card"><div><div class="kpi-label">Total Akumulasi Panen</div><div class="kpi-value">18.450 kg</div><div class="kpi-foot">+14.2% Bulan Ini</div></div><div class="kpi-icon">${UI().ICONS.leaf}</div></div>
        <div class="kpi-card"><div><div class="kpi-label">Serapan Pasar B2B</div><div class="kpi-value">96.4%</div><div class="kpi-foot">Target &gt;95% Terlampaui</div></div><div class="kpi-icon">${UI().ICONS.chart}</div></div>
        <div class="kpi-card"><div><div class="kpi-label">Rata-rata Grade A/A+</div><div class="kpi-value">89.5%</div><div class="kpi-foot">Standar Mutu MyGAP</div></div><div class="kpi-icon">${UI().ICONS.award}</div></div>
        <div class="kpi-card"><div><div class="kpi-label">Estimasi Waste / Non-Standar</div><div class="kpi-value">3.6%</div><div class="kpi-foot">Di Bawah Batas Toleransi 5%</div></div><div class="kpi-icon">${UI().ICONS.shield}</div></div>
      </div>

      <div class="dash-grid-main-side mb-3">
        <section class="card">
          <h2 class="card-title mb-2">Tren Hasil Panen Mingguan vs Penyerapan B2B</h2>
          ${C().harvestComboChart(st.charts.weeklyHarvest)}
        </section>
        <section class="card">
          <h2 class="card-title mb-2">Distribusi Komoditas Panen</h2>
          ${C().commodityDonut(donutData)}
        </section>
      </div>

      <section class="card">
        <h2 class="card-title mb-2">Log Aktivitas Web &amp; Keamanan (Audit Trail)</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Waktu</th><th>Pengguna / Peran</th><th>Aktivitas</th><th>Status</th></tr></thead>
            <tbody>
              ${st.auditLogs.slice(0, 15).map((l) => `
                <tr>
                  <td class="mono" style="white-space:nowrap">${S().escapeHtml(l.time)}</td>
                  <td class="fw-600">${S().escapeHtml(l.actor)}</td>
                  <td>${S().escapeHtml(l.action)}</td>
                  <td><span class="badge ${l.status === 'BERHASIL' ? 'badge-ok' : 'badge-warn'}">${l.status}</span></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>
    </div></main>`;
  }

  function bindAnalitik() {
    document.getElementById('btn-export-audit').onclick = () => {
      const rows = S().getState().auditLogs.map((l) => [l.time, l.actor, l.action, l.status]);
      UI().downloadCSV('audit-trail-hydrolink.csv', ['Waktu', 'Pengguna / Peran', 'Aktivitas', 'Status'], rows);
    };
  }

  /* ---------------- 4. MANAJEMEN PENGGUNA, PERAN & RESET SANDI (WA) ---------------- */
  function renderUsers() {
    const st = S().getState();
    const filtered = userRoleFilter === 'all' ? st.users : st.users.filter((u) => u.role === userRoleFilter);
    const pendingVerify = st.users.filter((u) => u.status === 'Menunggu Verifikasi').length;
    const pendingResets = st.resetRequests.filter((r) => r.status === 'Menunggu Reset').length;

    const selected =
      st.users.find((u) => u.username === selectedResetUsername) ||
      st.users.find((u) => st.resetRequests.some((r) => r.username === u.username && r.status === 'Menunggu Reset')) ||
      st.users[0];
    selectedResetUsername = selected?.username || null;
    const previewTemp = S().generateTempPassword();

    return `<main class="page-main"><div class="container">
      <div class="breadcrumb"><a href="#/engineer/dashboard">Engineer</a><span class="sep">/</span><span>Manajemen Pengguna</span></div>
      <div class="page-head">
        <div>
          <h1 class="page-title">Manajemen Pengguna, Peran &amp; Reset Sandi (WA)</h1>
          <p class="page-subtitle">Kelola otorisasi Buyer B2B, Admin Tani, Engineer, verifikasi akun baru, serta reset sandi manual via WhatsApp</p>
        </div>
        <button class="btn btn-gold" id="btn-add-user">+ Tambah Akun / Peran Baru</button>
      </div>

      <div class="dash-grid-main-side">
        <section class="card">
          <div class="flex items-center justify-between gap-2 flex-wrap mb-3">
            <div class="filter-pills">
              <button class="pill-btn ${userRoleFilter === 'all' ? 'active' : ''}" data-ur-filter="all">Semua (${st.users.length})</button>
              <button class="pill-btn ${userRoleFilter === 'buyer' ? 'active' : ''}" data-ur-filter="buyer">Buyer B2B</button>
              <button class="pill-btn ${userRoleFilter === 'admin_tani' ? 'active' : ''}" data-ur-filter="admin_tani">Admin Tani</button>
              <button class="pill-btn ${userRoleFilter === 'engineer' ? 'active' : ''}" data-ur-filter="engineer">Engineer</button>
            </div>
            <input class="input" id="search-user" placeholder="Cari username / perusahaan / WA..." style="max-width:240px" />
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Username</th><th>Nama Perusahaan / Pengguna</th><th>Peran</th><th>No. WA PJ</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody id="user-tbody">
                ${filtered.map((u) => {
                  const hasReq = st.resetRequests.some((r) => r.username === u.username && r.status === 'Menunggu Reset');
                  return `<tr class="${u.username === selectedResetUsername ? 'tr-selected' : ''}">
                    <td class="mono fw-700">${S().escapeHtml(u.username)}${hasReq ? `<div class="badge badge-warn mt-1">Minta Reset WA</div>` : ''}</td>
                    <td><strong>${S().escapeHtml(u.name)}</strong><div class="text-muted" style="font-size:11px">${S().escapeHtml(u.category)}</div></td>
                    <td><span class="badge ${u.role === 'engineer' ? 'badge-pine' : u.role === 'admin_tani' ? 'badge-info' : 'badge-gold'}">${S().roleLabel(u.role)}</span></td>
                    <td class="mono">${S().escapeHtml(u.phone)}</td>
                    <td><span class="badge ${u.status === 'Aktif' ? 'badge-ok' : 'badge-warn'}">${u.status}</span></td>
                    <td>
                      <div class="table-actions">
                        ${u.status !== 'Aktif' ? `<button class="btn btn-pine btn-sm" data-verify-user="${u.username}">Verifikasi</button>` : ''}
                        <button class="btn btn-gold btn-sm" data-pick-reset="${u.username}">Reset Sandi (WA)</button>
                      </div>
                    </td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <aside class="flex-col gap-3">
          ${selected ? `
          <section class="card card-gold-soft">
            <h3 class="card-title mb-1">Konfirmasi Reset Sandi Manual</h3>
            <p class="card-subtitle mb-2">Prosedur lupa sandi manual terintegrasi WA PJ terdaftar</p>
            <div style="font-size:13px;display:flex;flex-direction:column;gap:5px;margin-bottom:12px">
              <div><strong>User Terpilih:</strong> <span class="mono">${S().escapeHtml(selected.username)}</span></div>
              <div><strong>Perusahaan:</strong> ${S().escapeHtml(selected.name)}</div>
              <div><strong>PJ / Kontak WA:</strong> ${S().escapeHtml(selected.pic)} (${S().escapeHtml(selected.phone)})</div>
            </div>
            <div class="field mb-2">
              <label for="temp-pw-box">Sandi Sementara (Otomatis)</label>
              <div class="flex gap-2">
                <input class="input mono fw-800" id="temp-pw-box" value="${previewTemp}" />
                <button type="button" class="btn btn-outline btn-sm" id="btn-regen-pw">Acak</button>
              </div>
            </div>
            <button class="btn btn-wa w-full" id="btn-exec-reset" data-uname="${selected.username}">${UI().ICONS.wa} Buat Sandi Sementara &amp; Kirim WA</button>
            <div id="reset-done-box" class="mt-2"></div>
            <p class="field-hint mt-2">Setelah login menggunakan sandi sementara, pengguna wajib mengganti password baru.</p>
          </section>` : ''}

          <section class="card">
            <h3 class="card-title mb-2">Ringkasan Aktivitas Akun</h3>
            <div class="market-row"><span>Total Akun Terdaftar</span><strong>${st.users.length}</strong></div>
            <div class="market-row"><span>Akun Menunggu Verifikasi</span><strong class="text-warn">${pendingVerify} Akun</strong></div>
            <div class="market-row"><span>Permintaan Reset Sandi WA</span><strong class="text-gold">${pendingResets} Antrean</strong></div>
          </section>
        </aside>
      </div>
    </div></main>`;
  }

  function bindUsers(rerender) {
    document.querySelectorAll('[data-ur-filter]').forEach((btn) => {
      btn.onclick = () => {
        userRoleFilter = btn.getAttribute('data-ur-filter');
        rerender();
      };
    });
    const search = document.getElementById('search-user');
    if (search) {
      search.addEventListener('input', () => {
        const q = search.value.toLowerCase();
        document.querySelectorAll('#user-tbody tr').forEach((tr) => {
          tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none';
        });
      });
    }
    document.querySelectorAll('[data-verify-user]').forEach((btn) => {
      btn.onclick = () => {
        const uname = btn.getAttribute('data-verify-user');
        const u = S().getState().users.find((x) => x.username === uname);
        if (u) {
          u.status = 'Aktif';
          S().logAudit('engineer (Admin Sistem)', `Memverifikasi & mengaktifkan akun ${uname}`);
          S().save();
          UI().toast(`Akun ${uname} sekarang Aktif dan dapat login!`);
          rerender();
        }
      };
    });
    document.querySelectorAll('[data-pick-reset]').forEach((btn) => {
      btn.onclick = () => {
        selectedResetUsername = btn.getAttribute('data-pick-reset');
        rerender();
      };
    });
    const regen = document.getElementById('btn-regen-pw');
    if (regen) {
      regen.onclick = () => {
        document.getElementById('temp-pw-box').value = S().generateTempPassword();
      };
    }
    const execBtn = document.getElementById('btn-exec-reset');
    if (execBtn) {
      execBtn.onclick = () => {
        const uname = execBtn.getAttribute('data-uname');
        const tempPw = document.getElementById('temp-pw-box').value.trim();
        if (!tempPw || tempPw.length < 6) return UI().toast('Sandi sementara terlalu pendek.', 'error');
        const res = S().issueTempPassword(uname, tempPw);
        if (!res.ok) return UI().toast(res.message, 'error');
        const msg = `Halo ${res.user.pic} (${res.user.name}),\nBerikut sandi sementara akun HydroLink Anda setelah verifikasi WA:\nUsername: ${res.user.username}\nSandi Sementara: ${tempPw}\n\nSilakan login lalu segera ganti dengan sandi baru.`;
        const waUrl = S().buildWAUrl(res.user.phone, msg);
        document.getElementById('reset-done-box').innerHTML = `
          <div class="alert alert-ok" style="font-size:12px">
            <span>✓</span>
            <div>Password <strong>${res.user.username}</strong> sudah diubah ke <code class="mono">${tempPw}</code>!<br/>
              <a href="${waUrl}" target="_blank" rel="noopener" class="fw-700" style="text-decoration:underline">Klik untuk buka WhatsApp &amp; kirim →</a>
            </div>
          </div>`;
        UI().toast(`Sandi sementara untuk ${uname} berhasil diaktifkan.`);
      };
    }
    document.getElementById('btn-add-user').onclick = () => {
      UI().openModal({
        title: 'Tambah Akun / Peran Baru',
        bodyHtml: `
          <div class="form-grid">
            <div class="field"><label>Username (tanpa spasi)</label><input class="input" id="nu-username" placeholder="katering_barokah" /></div>
            <div class="field"><label>Peran</label><select class="select" id="nu-role"><option value="buyer">Buyer B2B</option><option value="admin_tani">Admin Tani / Petani</option><option value="engineer">Engineer / Admin Sistem</option></select></div>
            <div class="field span-2"><label>Nama Perusahaan / Kelompok Tani</label><input class="input" id="nu-name" placeholder="Katering Barokah" /></div>
            <div class="field"><label>Nama PJ</label><input class="input" id="nu-pic" placeholder="Rini Kusuma" /></div>
            <div class="field"><label>No. WA</label><input class="input" id="nu-phone" placeholder="081234567890" /></div>
            <div class="field span-2"><label>Password Awal (min. 8 huruf &amp; angka)</label><input class="input" id="nu-pw" value="hydro2026" /></div>
          </div>`,
        footerHtml: `<button class="btn btn-outline" onclick="HydroUI.closeModal()">Batal</button><button class="btn btn-gold" id="nu-save">Simpan Akun</button>`,
      });
      document.getElementById('nu-save').onclick = () => {
        const username = document.getElementById('nu-username').value.trim().toLowerCase();
        const pw = document.getElementById('nu-pw').value;
        if (!username || /\s/.test(username)) return UI().toast('Username tidak valid.', 'error');
        if (!S().validatePassword(pw).valid) return UI().toast('Password minimal 8 karakter huruf & angka.', 'error');
        if (S().getState().users.some((x) => x.username === username)) return UI().toast('Username sudah ada.', 'error');
        S().getState().users.unshift({
          id: 'USR-' + (S().getState().users.length + 10),
          username,
          password: pw,
          role: document.getElementById('nu-role').value,
          name: document.getElementById('nu-name').value.trim() || username,
          pic: document.getElementById('nu-pic').value.trim() || '-',
          category: 'Ditambahkan Admin',
          location: 'Yogyakarta',
          address: '-',
          phone: document.getElementById('nu-phone').value.replace(/\D/g, ''),
          status: 'Aktif',
          mustChangePassword: false,
          createdAt: S().todayISO(),
        });
        S().logAudit('engineer (Admin Sistem)', `Menambah pengguna baru ${username}`);
        S().save();
        UI().closeModal();
        UI().toast(`Akun ${username} berhasil dibuat.`);
        rerender();
      };
    };
  }

  global.HydroPagesEngineer = {
    renderDashboard, bindDashboard,
    renderMonitoring, bindMonitoring,
    renderAnalitik, bindAnalitik,
    renderUsers, bindUsers,
  };
})(window);
