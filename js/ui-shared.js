/* =========================================================================
   HydroLink Shared UI Components (Icons, Header, Footer, Modals, Toasts, QR)
   ========================================================================= */
(function (global) {
  'use strict';

  const S = () => global.HydroStore;

  const ICONS = {
    leaf: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    sun: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    menu: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
    check: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    shield: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    qr: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zm4 4h3v3h-3zm0-4h3m-3 7v0"/></svg>`,
    truck: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>`,
    wallet: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>`,
    award: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    users: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    box: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>`,
    eye: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    printer: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
    download: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    wa: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    clock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    chart: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`,
    logout: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  };

  function brandLogo(size = 22) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M18 4C10.5 10.5 7 17 9.5 24c1.8 5 7.5 7.6 12.6 6.2 6-1.6 10.1-8.5 8.8-15.6C29.7 8.4 23.2 5.4 18 4Z" fill="#D4AF37"/>
      <path d="M18 10v18M18 17c-3-1.2-5-3.4-5.7-5.8M18 21c3-1.2 5-3.4 5.7-5.8" stroke="#14271D" stroke-width="2.1" stroke-linecap="round"/>
      <circle cx="18" cy="10" r="2" fill="#F9F5EB"/>
    </svg>`;
  }

  function shippingBadge(status) {
    if (status === 'DITERIMA') return `<span class="badge badge-ok">● DITERIMA</span>`;
    if (status === 'DIKIRIM') return `<span class="badge badge-info">● DIKIRIM</span>`;
    return `<span class="badge badge-warn">● DIPROSES</span>`;
  }

  function paymentBadge(status) {
    if (status === 'Lunas') return `<span class="badge badge-ok">Lunas</span>`;
    if (status === 'Lewat Jatuh Tempo') return `<span class="badge badge-danger">Lewat Jatuh Tempo</span>`;
    return `<span class="badge badge-warn">Belum Jatuh Tempo</span>`;
  }

  function gradeBadge(grade) {
    if (String(grade).includes('A+')) return `<span class="badge badge-gold">${S().escapeHtml(grade)}</span>`;
    return `<span class="badge badge-ok">${S().escapeHtml(grade)}</span>`;
  }

  function renderStepper(status) {
    const steps = ['DIPROSES', 'DIKIRIM', 'DITERIMA'];
    const idx = Math.max(0, steps.indexOf(status));
    return `<div class="stepper">
      ${steps.map((st, i) => {
        const cls = i < idx ? 'done' : i === idx ? 'active' : '';
        return `<div class="step-node ${cls}">
          <div class="step-dot">${i < idx ? '✓' : i + 1}</div>
          <div class="step-label">${st}</div>
        </div>`;
      }).join('')}
    </div>`;
  }

  function toast(message, type = 'success') {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `<span style="margin-top:1px">${type === 'error' ? '✕' : type === 'warning' ? '⚠' : '✓'}</span><div>${S().escapeHtml(message)}</div>`;
    root.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3400);
  }

  function openModal({ title, subtitle = '', bodyHtml, footerHtml = '', size = '' }) {
    const root = document.getElementById('modal-root');
    if (!root) return;
    root.innerHTML = `
      <div class="modal-backdrop" id="active-modal-backdrop">
        <div class="modal-panel ${size}" role="dialog" aria-modal="true">
          <div class="modal-head">
            <div>
              <h3 class="modal-title">${S().escapeHtml(title)}</h3>
              ${subtitle ? `<p class="page-subtitle">${S().escapeHtml(subtitle)}</p>` : ''}
            </div>
            <button class="modal-close" id="active-modal-close" aria-label="Tutup">✕</button>
          </div>
          <div class="modal-body">${bodyHtml}</div>
          ${footerHtml ? `<div class="modal-foot">${footerHtml}</div>` : ''}
        </div>
      </div>`;
    const close = () => closeModal();
    document.getElementById('active-modal-close').onclick = close;
    document.getElementById('active-modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'active-modal-backdrop') close();
    });
  }

  function closeModal() {
    const root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
  }

  function openQRLabelModal(batch) {
    const qrPayload = `HYDROLINK|${batch.batchId}|${batch.commodity}|${batch.grade}|${batch.harvestDate}|${batch.cert || 'MyGAP'}`;
    const svg = global.HydroQR.renderSVG(qrPayload, 136, '#14271D', '#FFFFFF');
    openModal({
      title: 'Label QR Code Traceability',
      subtitle: `Batch #${batch.batchId} — Siap cetak untuk ditempel di keranjang pengiriman B2B`,
      bodyHtml: `
        <div class="qr-sticker" id="printable-qr">
          <div class="qr-sticker-head">
            <span>HYDROLINK TRACEABILITY LABEL</span>
            <span>${S().escapeHtml(batch.grade)}</span>
          </div>
          <div class="qr-sticker-body">
            <div class="qr-box">${svg}</div>
            <div style="flex:1">
              <div class="qr-meta-row"><span>Batch ID</span><strong class="mono">${S().escapeHtml(batch.batchId)}</strong></div>
              <div class="qr-meta-row"><span>Komoditas</span><strong>${S().escapeHtml(batch.commodity)}</strong></div>
              <div class="qr-meta-row"><span>Volume</span><strong>${S().escapeHtml(batch.volumeKg || '-')} kg</strong></div>
              <div class="qr-meta-row"><span>Petani</span><strong>${S().escapeHtml(batch.farmer || 'Kelompok Tani Makmur')}</strong></div>
              <div class="qr-meta-row"><span>Tgl Panen</span><strong>${S().formatDateID(batch.harvestDate)}</strong></div>
              <div class="qr-meta-row"><span>Nutrisi QC</span><strong>pH ${batch.ph} · EC ${batch.ec}</strong></div>
              <div class="qr-meta-row"><span>Suhu Simpan</span><strong>${S().escapeHtml(batch.storageTemp || '8–10°C')}</strong></div>
              <div class="qr-meta-row"><span>Sertifikat</span><strong>${S().escapeHtml(batch.cert || 'MyGAP')}</strong></div>
            </div>
          </div>
        </div>
        <p class="field-hint mt-2">Pindai QR code di atas dengan kamera HP untuk menampilkan string ID batch ketertelusuran HydroLink.</p>`,
      footerHtml: `
        <button class="btn btn-outline" onclick="HydroUI.closeModal()">Tutup</button>
        <button class="btn btn-gold" onclick="window.print()">${ICONS.printer} Cetak Label / Simpan PDF</button>`,
    });
  }

  function downloadCSV(filename, headers, rows) {
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const csv = [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))].join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast(`File ${filename} berhasil diunduh.`);
  }

  function renderHeader(currentRoute, user) {
    const theme = S().getTheme();
    const isDark = theme === 'dark';

    let links = [];
    if (!user) {
      links = [
        { label: 'Beranda', hash: '#/landing' },
        { label: 'Katalog Produk', hash: '#/landing', anchor: 'katalog' },
        { label: 'Keunggulan Kami', hash: '#/landing', anchor: 'keunggulan' },
        { label: 'Tentang Kami', hash: '#/landing', anchor: 'tentang' },
        { label: 'Cara Kerja B2B', hash: '#/landing', anchor: 'alur' },
      ];
    } else if (user.role === 'admin_tani') {
      links = [
        { label: 'Beranda Petani', hash: '#/admin/dashboard' },
        { label: 'Input Panen', hash: '#/admin/input-panen' },
        { label: 'Riwayat Mutu & QR', hash: '#/admin/mutu-qr' },
        { label: 'Kontrak & Pesanan', hash: '#/admin/kontrak-pesanan' },
        { label: 'Keuangan & Piutang', hash: '#/admin/keuangan' },
      ];
    } else if (user.role === 'engineer') {
      links = [
        { label: 'Beranda Admin', hash: '#/engineer/dashboard' },
        { label: 'Data & Pengiriman', hash: '#/engineer/monitoring' },
        { label: 'Analitik & Log', hash: '#/engineer/analitik' },
        { label: 'Manajemen Pengguna', hash: '#/engineer/users' },
      ];
    } else {
      links = [
        { label: 'Beranda', hash: '#/buyer/home' },
        { label: 'Katalog Produk', hash: '#/buyer/home', anchor: 'buyer-catalog' },
        { label: 'Kontrak & Pesanan', hash: '#/buyer/orders' },
        { label: 'Riwayat Mutu & QR', hash: '#/buyer/product/PRD-01' },
      ];
    }

    const navHtml = links.map((l) => {
      const active = currentRoute === l.hash || (l.hash === '#/buyer/product/PRD-01' && currentRoute.startsWith('#/buyer/product'));
      return `<a href="${l.hash}" ${l.anchor ? `data-scroll="${l.anchor}"` : ''} class="nav-link ${active && !l.anchor ? 'active' : ''}">
        ${active && !l.anchor ? '<span class="nav-dot"></span>' : ''}${l.label}
      </a>`;
    }).join('');

    const rightHtml = !user
      ? `
        <button class="theme-toggle" id="btn-theme-toggle" title="Ganti Tema Terang / Gelap" aria-label="Ganti Tema">
          ${isDark ? ICONS.sun : ICONS.moon}
        </button>
        <a href="#/login" class="btn btn-outline-light btn-sm">Masuk / Login</a>
        <a href="#/register" class="btn btn-gold btn-sm">Daftar Akun Baru</a>`
      : `
        ${user.role === 'engineer' ? `<span class="status-chip-header"><span class="pulse-dot"></span>Sistem Aktif (99.9%)</span>` : ''}
        <button class="theme-toggle" id="btn-theme-toggle" title="Ganti Tema Terang / Gelap" aria-label="Ganti Tema">
          ${isDark ? ICONS.sun : ICONS.moon}
        </button>
        <div class="user-pill" title="${S().escapeHtml(user.name)}">
          <div class="user-avatar">${S().escapeHtml(user.name.slice(0, 2).toUpperCase())}</div>
          <div class="user-pill-meta">
            <span class="user-pill-name">${S().escapeHtml(user.name.length > 22 ? user.name.slice(0, 20) + '…' : user.name)}</span>
            <span class="user-pill-role">${S().escapeHtml(S().roleLabel(user.role))}</span>
          </div>
        </div>
        <button class="btn btn-outline-light btn-sm" id="btn-logout" title="Keluar">${ICONS.logout}</button>`;

    return `<header class="site-header no-print">
      <div class="container header-inner">
        <a href="${user ? S().roleHomeRoute(user.role) : '#/landing'}" class="brand">
          <span class="brand-mark">${brandLogo(22)}</span>
          <span>Hydro<span class="accent">Link</span></span>
        </a>
        <nav class="nav-links" id="main-nav">${navHtml}</nav>
        <div class="header-actions">
          ${rightHtml}
          <button class="mobile-menu-btn" id="btn-mobile-menu" aria-label="Menu">${ICONS.menu}</button>
        </div>
      </div>
    </header>`;
  }

  function buildWATemplates(ctx = {}) {
    const u = S().getSession();
    const nama = ctx.name || (u ? u.pic : '[Nama Anda]');
    const usaha = ctx.company || (u ? u.name : '[Nama Perusahaan / Hotel / Resto]');
    const produk = ctx.product || '[Nama Komoditas, mis. Selada Romaine Grade A+]';
    const qty = ctx.qty ? `${ctx.qty} kg` : '[Jumlah, mis. 100 kg]';
    const batch = ctx.batchId ? ` (Batch #${ctx.batchId})` : '';

    return {
      tanya: {
        label: 'Tanya Produk',
        title: 'Template Chat: Tanya Produk & Info B2B',
        text: `Halo Admin HydroLink, salam kenal!\n\nSaya ${nama} dari ${usaha}.\nSaya ingin bertanya mengenai ketersediaan produk hidroponik, daftar harga grosir B2B, standar mutu (Grade A/A+), serta area pengiriman.\n\nMohon informasinya ya, terima kasih!`,
      },
      order: {
        label: 'Order / Pesan',
        title: 'Template Chat: Pemesanan Hasil Panen',
        text: `Halo Admin Tani HydroLink!\n\nSaya ingin melakukan pemesanan B2B dengan rincian awal:\n• Nama / PJ: ${nama}\n• Perusahaan: ${usaha}\n• Komoditas: ${produk}${batch}\n• Perkiraan Volume: ${qty}\n• Tanggal Dibutuhkan: [Isi Tanggal Kirim]\n• Alamat Kirim: [Isi Kota / Alamat Gudang]\n\nMohon info stok, total harga (termasuk ongkir), dan konfirmasi pesanan. Terima kasih!`,
      },
      kontrak: {
        label: 'Kontrak Rutin',
        title: 'Template Chat: Pengajuan Kontrak Berlangganan',
        text: `Halo Admin Tani HydroLink!\n\nSaya ${nama} dari ${usaha} tertarik mengajukan *Kontrak Pasokan Rutin (Repeat Order)*:\n• Komoditas Utama: ${produk}\n• Estimasi Kebutuhan: ${qty} per pengiriman\n• Frekuensi: [Mingguan / 2x Seminggu / Bulanan]\n• Lokasi Pengiriman: [Isi Alamat]\n• Skema Pembayaran: Term of Payment (TOP 14 Hari)\n\nBoleh dibantu penawaran harga kontrak dan jadwal diskusi selanjutnya? Terima kasih!`,
      },
      reset: {
        label: 'Reset Sandi',
        title: 'Template Chat: Permintaan Reset Sandi Manual',
        text: `Halo Admin HydroLink, saya membutuhkan bantuan reset kata sandi manual.\n\n• Username / Perusahaan: ${u ? u.username : '[Isi Username / Perusahaan]'}\n• Nomor WA PJ Terdaftar: ${u ? u.phone : '[Isi Nomor WA Terdaftar]'}\n\nMohon bantu verifikasi dan kirimkan sandi sementara. Terima kasih!`,
      },
    };
  }

  function openWATemplateModal(defaultKey = 'tanya', ctx = {}) {
    const adminWA = S().getState().adminWA || '085385797108';
    const templates = buildWATemplates(ctx);
    let activeKey = templates[defaultKey] ? defaultKey : 'tanya';

    const renderBody = () => `
      <div class="alert alert-pine mb-3" style="font-size:12.5px">
        <span>${ICONS.wa}</span>
        <div>Tujuan WhatsApp Admin HydroLink: <strong class="mono">${S().escapeHtml(adminWA)}</strong><br/>Pilih jenis pesan di bawah, silakan ubah bagian dalam tanda <code>[ ... ]</code> sebelum dikirim.</div>
      </div>
      <div class="filter-pills mb-2">
        ${Object.entries(templates).map(([k, t]) => `
          <button type="button" class="pill-btn ${activeKey === k ? 'active' : ''}" data-watab="${k}">${t.label}</button>`).join('')}
      </div>
      <div class="field mt-2">
        <label id="wa-tpl-title" for="wa-tpl-text">${templates[activeKey].title}</label>
        <textarea class="textarea" id="wa-tpl-text" rows="8" style="line-height:1.55">${S().escapeHtml(templates[activeKey].text)}</textarea>
      </div>`;

    openModal({
      title: 'Hubungi Admin HydroLink via WhatsApp',
      subtitle: 'Gunakan template pesan siap pakai agar tim kami dapat merespons lebih cepat',
      bodyHtml: renderBody(),
      footerHtml: `
        <button type="button" class="btn btn-outline" id="btn-copy-wa-tpl">Salin Template</button>
        <a class="btn btn-wa" id="btn-launch-wa-tpl" target="_blank" rel="noopener" href="${S().buildWAUrl(adminWA, templates[activeKey].text)}">${ICONS.wa} Kirim ke WhatsApp Admin</a>`,
    });

    const syncActions = () => {
      const ta = document.getElementById('wa-tpl-text');
      const launch = document.getElementById('btn-launch-wa-tpl');
      if (ta && launch) {
        launch.href = S().buildWAUrl(adminWA, ta.value);
      }
    };

    const bindTabs = () => {
      const ta = document.getElementById('wa-tpl-text');
      const ttl = document.getElementById('wa-tpl-title');
      if (ta) ta.addEventListener('input', syncActions);
      document.querySelectorAll('[data-watab]').forEach((btn) => {
        btn.onclick = () => {
          activeKey = btn.getAttribute('data-watab');
          document.querySelectorAll('[data-watab]').forEach((b) => b.classList.toggle('active', b === btn));
          if (ttl) ttl.textContent = templates[activeKey].title;
          if (ta) ta.value = templates[activeKey].text;
          syncActions();
        };
      });
    };

    bindTabs();
    const copyBtn = document.getElementById('btn-copy-wa-tpl');
    if (copyBtn) {
      copyBtn.onclick = async () => {
        const ta = document.getElementById('wa-tpl-text');
        const text = ta ? ta.value : '';
        try {
          await navigator.clipboard.writeText(text);
          toast('Template chat berhasil disalin!');
        } catch (e) {
          if (ta) { ta.select(); document.execCommand('copy'); }
          toast('Template chat disalin (fallback).');
        }
      };
    }
  }

  function renderFooter() {
    const adminWA = S().getState().adminWA || '085385797108';
    return `<footer class="site-footer no-print">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand mb-2">
              <span class="brand-mark">${brandLogo(20)}</span>
              <span>Hydro<span class="accent">Link</span></span>
            </div>
            <p style="margin:8px 0 0;font-size:13px;line-height:1.6">
              Platform agribisnis hidroponik B2B berbasis web yang menghubungkan petani hidroponik langsung dengan pembeli usaha melalui ketertelusuran mutu QR Code dan kontrak pasokan rutin.
            </p>
          </div>
          <div>
            <h4 class="footer-title">Navigasi</h4>
            <ul class="footer-links">
              <li><a href="#/landing">Beranda Publik</a></li>
              <li><a href="#/register">Daftar Buyer B2B</a></li>
              <li><a href="#/login">Masuk Akun</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-title">Layanan B2B</h4>
            <ul class="footer-links">
              <li>Traceability &amp; QC Log</li>
              <li>Kontrak Pasokan Rutin</li>
              <li>Term of Payment 14 Hari</li>
              <li>Label QR Code Batch</li>
            </ul>
          </div>
          <div>
            <h4 class="footer-title">Kontak &amp; Bantuan</h4>
            <p style="margin:0 0 10px;font-size:13px">Boyolali &amp; Yogyakarta, Indonesia<br/>WA Admin: <strong class="mono">${S().escapeHtml(adminWA)}</strong><br/>${S().escapeHtml(S().getState().adminEmail)}</p>
            <div class="flex gap-2 flex-wrap">
              <button type="button" class="btn btn-wa btn-sm" data-open-wa="tanya">${ICONS.wa} WhatsApp Admin</button>
              <button class="btn btn-outline-light btn-sm" id="btn-reset-demo" title="Kembalikan data contoh awal">Reset Demo</button>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 HydroLink · Kelompok 3 Manut Rafi (MPTI Universitas Islam Indonesia).</span>
          <span>Deep Pine &amp; Gold Amber · Versi MVP 1.0</span>
        </div>
      </div>
    </footer>`;
  }

  function bindShellEvents(onRerender) {
    const themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) {
      themeBtn.onclick = () => {
        const next = S().toggleTheme();
        toast(`Mode ${next === 'dark' ? 'Gelap (Deepest Pine Night)' : 'Terang (Deep Pine & Cream)'} aktif.`, 'info');
        onRerender();
      };
    }
    const logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) {
      logoutBtn.onclick = () => {
        S().logout();
        toast('Anda telah keluar dari akun.', 'info');
        window.location.hash = '#/login';
      };
    }
    const mobileBtn = document.getElementById('btn-mobile-menu');
    const nav = document.getElementById('main-nav');
    if (mobileBtn && nav) {
      mobileBtn.onclick = () => nav.classList.toggle('open');
    }
    const resetBtn = document.getElementById('btn-reset-demo');
    if (resetBtn) {
      resetBtn.onclick = () => {
        if (confirm('Kembalikan seluruh data demo (akun, panen, pesanan, kontrak, audit log) ke kondisi awal?')) {
          S().resetDemo();
          toast('Data demo berhasil direset ke kondisi awal.', 'success');
          window.location.hash = '#/landing';
          onRerender();
        }
      };
    }
    // Smooth anchor scroll inside landing/buyer pages
    document.querySelectorAll('[data-scroll]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const id = el.getAttribute('data-scroll');
        const target = document.getElementById(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (nav) nav.classList.remove('open');
        }
      });
    });

    // Global WA template modal triggers
    document.querySelectorAll('[data-open-wa]').forEach((el) => {
      el.addEventListener('click', () => {
        const tab = el.getAttribute('data-open-wa') || 'tanya';
        const product = el.getAttribute('data-wa-product') || '';
        const batchId = el.getAttribute('data-wa-batch') || '';
        const qtyEl = document.getElementById('qty-input');
        const qty = el.hasAttribute('data-wa-product') && qtyEl ? qtyEl.value : '';
        openWATemplateModal(tab, { product, batchId, qty });
      });
    });
  }

  global.HydroUI = {
    ICONS,
    brandLogo,
    shippingBadge,
    paymentBadge,
    gradeBadge,
    renderStepper,
    toast,
    openModal,
    closeModal,
    openQRLabelModal,
    openWATemplateModal,
    downloadCSV,
    renderHeader,
    renderFooter,
    bindShellEvents,
  };
})(window);
