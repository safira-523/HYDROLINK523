/* =========================================================================
   HydroLink Public Pages — Landing Page, Register Buyer, Login & WA Reset
   ========================================================================= */
(function (global) {
  'use strict';

  const S = () => global.HydroStore;
  const UI = () => global.HydroUI;

  function renderLanding() {
    const state = S().getState();
    const previewProducts = state.products.slice(0, 4);

    return `<main class="page-main"><div class="container">
      <!-- HERO -->
      <section class="hero-landing">
        <div class="hero-landing-inner">
          <div class="hero-pill">${UI().ICONS.award} Platform Agribisnis Hidroponik B2B · Sayur Segar Terlengkap &amp; Terpercaya</div>
          <h1>Pasokan Hidroponik B2B Terbesar, Terpercaya &amp; Terjamin Mutunya</h1>
          <p class="hero-desc">
            Berdiri sejak 2015 — menghubungkan ratusan petani hidroponik terverifikasi langsung dengan pembeli usaha (restoran, hotel, rumah sakit, supermarket, dan katering). Jaminan ketertelusuran mutu QR Code &amp; kontrak pasokan segar.
          </p>
          <div class="flex items-center justify-center gap-2 flex-wrap" style="justify-content:center">
            <button class="btn btn-gold btn-lg" data-scroll="katalog">Lihat Katalog Produk</button>
            <button type="button" class="btn btn-outline-light btn-lg" data-open-wa="tanya">${UI().ICONS.wa} Hubungi Admin via WA</button>
          </div>
        </div>
        <div class="hero-stats-grid">
          <div class="hero-stat"><div class="hero-stat-num">11+ Tahun</div><div class="hero-stat-label">Pengalaman Agribisnis Hidroponik</div></div>
          <div class="hero-stat"><div class="hero-stat-num">Ratusan Petani</div><div class="hero-stat-label">Mitra Petani Tersertifikasi MyGAP</div></div>
          <div class="hero-stat"><div class="hero-stat-num">876+ Usaha</div><div class="hero-stat-label">Bermitra Kontrak Rutin B2B</div></div>
          <div class="hero-stat"><div class="hero-stat-num">Grade A / A+</div><div class="hero-stat-label">Ketertelusuran QR Code &amp; QC Log</div></div>
        </div>
      </section>

      <!-- AWARD -->
      <section class="award-banner" id="tentang">
        <div class="award-icon">${UI().ICONS.award}</div>
        <div>
          <div class="fw-800" style="font-size:15.5px">Penghargaan Mitra Belanja Agribisnis Terpercaya Nasional</div>
          <div class="text-secondary" style="font-size:13px">
            <strong>Siapa Kami:</strong> HydroLink adalah platform agribisnis hidroponik B2B berbasis web yang dikembangkan untuk memastikan mutu pangan transparan, penyerapan panen &gt;95%, serta kestabilan arus kas petani.
          </div>
        </div>
      </section>

      <!-- 4 KEUNGGULAN -->
      <section id="keunggulan">
        <div class="section-heading">
          <div>
            <h2>4 Keunggulan Utama HydroLink</h2>
            <p class="page-subtitle">Standar pasokan modern yang dirancang khusus untuk kebutuhan dapur bisnis &amp; retail segar</p>
          </div>
        </div>
        <div class="features-4-grid">
          <div class="feature-card">
            <div class="feature-icon">${UI().ICONS.shield}</div>
            <h3 class="card-title mb-1">11+ Tahun Terpercaya</h3>
            <p class="text-secondary" style="margin:0;font-size:13px">Konsistensi rantai dingin dan standar panen terbaik untuk sektor HORECA dan rumah sakit.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">${UI().ICONS.users}</div>
            <h3 class="card-title mb-1">Ratusan Petani Handal</h3>
            <p class="text-secondary" style="margin:0;font-size:13px">Terhubung langsung dengan kelompok tani hidroponik terlatih tanpa rantai perantara panjang.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">${UI().ICONS.box}</div>
            <h3 class="card-title mb-1">Kepastian Kontrak Rutin</h3>
            <p class="text-secondary" style="margin:0;font-size:13px">Repeat order otomatis mingguan atau bulanan lengkap dengan skema Term of Payment 14 Hari.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">${UI().ICONS.qr}</div>
            <h3 class="card-title mb-1">Mutu &amp; Traceability QR</h3>
            <p class="text-secondary" style="margin:0;font-size:13px">Setiap keranjang dilengkapi QR Code unik berisi log pH, EC, suhu air, grade, dan sertifikasi.</p>
          </div>
        </div>
      </section>

      <!-- ALUR KERJA 3 LANGKAH -->
      <section id="alur" class="mt-4">
        <div class="section-heading">
          <div>
            <h2>Alur Kerja Singkat (3 Langkah B2B)</h2>
            <p class="page-subtitle">Mulai pasokan hidroponik rutin untuk bisnis Anda dalam hitungan menit</p>
          </div>
        </div>
        <div class="steps-3-grid">
          <div class="step-card">
            <div class="step-num-badge">1</div>
            <h3 class="card-title mb-1">Lihat Katalog &amp; Mutu</h3>
            <p class="text-secondary" style="margin:0;font-size:13px">Jelajahi etalase komoditas segar, periksa grade (A/A+), metode budidaya, dan standar QC tiap batch panen.</p>
          </div>
          <div class="step-card">
            <div class="step-num-badge">2</div>
            <h3 class="card-title mb-1">Daftar sebagai Buyer B2B</h3>
            <p class="text-secondary" style="margin:0;font-size:13px">Lengkapi data usaha &amp; nomor WA Penanggung Jawab. Admin Tani akan memverifikasi akun Anda secara manual.</p>
          </div>
          <div class="step-card">
            <div class="step-num-badge">3</div>
            <h3 class="card-title mb-1">Pesan &amp; Lacak Pengiriman</h3>
            <p class="text-secondary" style="margin:0;font-size:13px">Buat pesanan atau kontrak rutin, cek tagihan TOP 14 Hari, dan lacak progres (DIPROSES → DIKIRIM → DITERIMA).</p>
          </div>
        </div>
      </section>

      <!-- ETALASE KATALOG PRATINJAU (READ-ONLY) -->
      <section id="katalog" class="mt-4">
        <div class="section-heading">
          <div>
            <h2>Etalase Hasil Panen Mode Pratinjau</h2>
            <p class="page-subtitle">Mode lihat saja untuk pengunjung umum — masuk atau daftar untuk melihat harga B2B &amp; memesan</p>
          </div>
          <a href="#/register" class="btn btn-pine btn-sm">Daftar Akun Buyer →</a>
        </div>
        <div class="product-grid-4">
          ${previewProducts.map((p) => `
            <article class="product-card">
              <div class="product-thumb">
                <img src="${p.image}" alt="${S().escapeHtml(p.name)}" loading="lazy" />
                <span class="grade-tag">${UI().gradeBadge(p.grade)}</span>
                <span class="cert-tag">QR Traceable</span>
              </div>
              <div class="product-body">
                <h3 class="product-title">${S().escapeHtml(p.name)}</h3>
                <div class="text-muted" style="font-size:12px">${S().escapeHtml(p.farm)}</div>
                <div class="alert alert-pine" style="padding:8px 10px;font-size:12px">
                  Daftar atau masuk untuk cek harga grosir B2B &amp; stok terkini.
                </div>
                <a href="#/login" class="btn btn-pine btn-sm w-full" style="margin-top:auto">Masuk untuk Memesan</a>
              </div>
            </article>
          `).join('')}
        </div>
      </section>
    </div></main>`;
  }

  function renderRegister() {
    const state = S().getState();
    const categories = state.businessCategories;
    return `<main class="page-main"><div class="container">
      <div class="breadcrumb"><a href="#/landing">Beranda</a><span class="sep">/</span><span>Daftar Akun Buyer Baru</span></div>
      <div class="register-split">
        <section class="card" style="padding:26px">
          <h1 class="page-title">Daftar Akun Buyer Baru HydroLink</h1>
          <p class="page-subtitle mb-3">Daftarkan bisnis Anda untuk akses harga grosir B2B, kontrak rutin, dan jaminan mutu hidroponik.</p>

          <form id="form-register" novalidate>
            <div class="form-grid">
              <div class="field span-2">
                <label for="reg-company">Nama Perusahaan / Lembaga <span class="req">*</span></label>
                <input class="input" id="reg-company" required placeholder="Contoh: PT Jogja Hotel Bersama" />
              </div>
              <div class="field span-2">
                <label for="reg-address">Alamat Detail Kantor / Gudang <span class="req">*</span></label>
                <input class="input" id="reg-address" required placeholder="Jl. Malioboro No. 120, Danurejan, Kota Yogyakarta" />
              </div>
              <div class="field">
                <label for="reg-pic">Nama Penanggung Jawab (PJ) <span class="req">*</span></label>
                <input class="input" id="reg-pic" required placeholder="Contoh: Budi Santoso" />
              </div>
              <div class="field">
                <label for="reg-phone">Nomor WhatsApp PJ (Hanya Angka) <span class="req">*</span></label>
                <input class="input" id="reg-phone" required inputmode="numeric" placeholder="081234567890" />
                <div id="reg-phone-msg" class="field-hint">Dipakai untuk konfirmasi akun &amp; reset sandi manual via WA.</div>
              </div>
              <div class="field">
                <label for="reg-category">Bidang Usaha / Kategori Bisnis <span class="req">*</span></label>
                <select class="select" id="reg-category" required>
                  <option value="">— Pilih Bidang Usaha —</option>
                  ${categories.map((c) => `<option value="${S().escapeHtml(c)}">${S().escapeHtml(c)}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label for="reg-location">Kota / Wilayah Operasional</label>
                <input class="input" id="reg-location" placeholder="Contoh: Yogyakarta" value="Yogyakarta" />
              </div>
              <div class="field">
                <label for="reg-username">Username Akun (Tanpa Spasi) <span class="req">*</span></label>
                <input class="input" id="reg-username" required placeholder="hotel_jogja_bersama" />
                <div id="reg-username-msg" class="field-hint">Huruf kecil, angka, atau garis bawah (_).</div>
              </div>
              <div class="field">
                <label for="reg-password">Password (Min. 8 karakter, huruf &amp; angka) <span class="req">*</span></label>
                <div class="input-group">
                  <input class="input" type="password" id="reg-password" required placeholder="Masukkan password kuat" />
                  <button type="button" class="input-action" id="reg-toggle-pw" aria-label="Lihat password">${UI().ICONS.eye}</button>
                </div>
                <div id="reg-pw-msg" class="field-hint">Minimal 8 karakter campuran huruf dan angka.</div>
              </div>
            </div>

            <div class="alert alert-warn mt-3">
              <span>ℹ</span>
              <div>Akun baru akan berstatus <strong>Menunggu Verifikasi</strong>. Admin Tani akan menghubungi nomor WhatsApp PJ terdaftar untuk aktivasi kontrak &amp; pengiriman B2B.</div>
            </div>

            <div class="flex items-center gap-3 mt-3 flex-wrap">
              <button type="submit" class="btn btn-gold btn-lg">Daftar Akun Baru</button>
              <span class="text-secondary">Sudah punya akun? <a href="#/login" class="text-gold fw-700" style="text-decoration:underline">Masuk di sini</a></span>
            </div>
          </form>
        </section>

        <aside class="register-side">
          <div class="badge badge-gold mb-2">Mitra Belanja Hidroponik Terpercaya</div>
          <h2 style="margin:6px 0 8px;font-family:var(--font-serif);font-size:24px;line-height:1.25">Peringkat Ke-2 Terbesar Se-Indonesia</h2>
          <p style="margin:0;font-size:13px;color:var(--text-on-pine-muted)">Sejak 2015 — lebih dari 11 tahun melayani kebutuhan pangan segar B2B.</p>
          <ul class="trust-list">
            <li><span class="text-gold">✓</span><span>Ratusan mitra petani hidroponik handal dan terverifikasi.</span></li>
            <li><span class="text-gold">✓</span><span>Kontrak rutin mingguan/bulanan &amp; jaminan pasokan stabil.</span></li>
            <li><span class="text-gold">✓</span><span>QR Code Traceability mutu (MyGAP &amp; Prima-3) tiap pengiriman.</span></li>
            <li><span class="text-gold">✓</span><span>Skema pembayaran fleksibel Term of Payment (TOP 14 Hari).</span></li>
          </ul>
          <button type="button" class="btn btn-wa w-full mt-2" data-open-wa="tanya">${UI().ICONS.wa} Tanya Admin via WhatsApp</button>
        </aside>
      </div>
    </div></main>`;
  }

  function bindRegister() {
    const form = document.getElementById('form-register');
    if (!form) return;
    const phoneInput = document.getElementById('reg-phone');
    const phoneMsg = document.getElementById('reg-phone-msg');
    const userInput = document.getElementById('reg-username');
    const userMsg = document.getElementById('reg-username-msg');
    const pwInput = document.getElementById('reg-password');
    const pwMsg = document.getElementById('reg-pw-msg');
    const togglePw = document.getElementById('reg-toggle-pw');

    togglePw.onclick = () => {
      pwInput.type = pwInput.type === 'password' ? 'text' : 'password';
    };

    const validatePhoneLive = () => {
      const val = phoneInput.value;
      if (!val) {
        phoneInput.classList.remove('is-invalid', 'is-valid');
        phoneMsg.className = 'field-hint';
        phoneMsg.textContent = 'Dipakai untuk konfirmasi akun & reset sandi manual via WA.';
        return false;
      }
      const ok = /^\d{9,15}$/.test(val);
      phoneInput.classList.toggle('is-invalid', !ok);
      phoneInput.classList.toggle('is-valid', ok);
      phoneMsg.className = ok ? 'field-ok' : 'field-error';
      phoneMsg.textContent = ok ? '✓ Nomor WA valid (hanya angka)' : '✕ Gunakan hanya angka (9–15 digit tanpa spasi/simbol).';
      return ok;
    };

    const validateUserLive = () => {
      const val = userInput.value;
      if (!val) {
        userInput.classList.remove('is-invalid', 'is-valid');
        userMsg.className = 'field-hint';
        userMsg.textContent = 'Huruf kecil, angka, atau garis bawah (_).';
        return false;
      }
      const hasSpace = /\s/.test(val);
      const ok = !hasSpace && val.length >= 4;
      userInput.classList.toggle('is-invalid', !ok);
      userInput.classList.toggle('is-valid', ok);
      userMsg.className = ok ? 'field-ok' : 'field-error';
      userMsg.textContent = hasSpace ? '✕ Username tidak boleh mengandung spasi.' : ok ? '✓ Username valid tanpa spasi' : '✕ Minimal 4 karakter tanpa spasi.';
      return ok;
    };

    const validatePwLive = () => {
      const val = pwInput.value;
      if (!val) {
        pwInput.classList.remove('is-invalid', 'is-valid');
        pwMsg.className = 'field-hint';
        pwMsg.textContent = 'Minimal 8 karakter campuran huruf dan angka.';
        return false;
      }
      const r = S().validatePassword(val);
      pwInput.classList.toggle('is-invalid', !r.valid);
      pwInput.classList.toggle('is-valid', r.valid);
      pwMsg.className = r.valid ? 'field-ok' : 'field-error';
      pwMsg.textContent = r.valid
        ? '✓ Password kuat (memenuhi kriteria MVP)'
        : '✕ Sandi harus minimal 8 karakter dan berupa campuran huruf dan angka!';
      return r.valid;
    };

    phoneInput.addEventListener('input', validatePhoneLive);
    userInput.addEventListener('input', validateUserLive);
    pwInput.addEventListener('input', validatePwLive);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const company = document.getElementById('reg-company').value.trim();
      const address = document.getElementById('reg-address').value.trim();
      const pic = document.getElementById('reg-pic').value.trim();
      const category = document.getElementById('reg-category').value;
      const location = document.getElementById('reg-location').value.trim();

      const okPhone = validatePhoneLive();
      const okUser = validateUserLive();
      const okPw = validatePwLive();
      if (!company || !address || !pic || !category || !okPhone || !okUser || !okPw) {
        UI().toast('Mohon lengkapi seluruh kolom bertanda merah dengan benar.', 'error');
        return;
      }

      const res = S().registerBuyer({
        company, address, pic,
        phone: phoneInput.value,
        category, location,
        username: userInput.value,
        password: pwInput.value,
      });
      if (!res.ok) {
        UI().toast(res.message, 'error');
        return;
      }

      const waMsg = `Halo Admin Tani HydroLink, saya telah mendaftar akun Buyer B2B:\nPerusahaan: ${company}\nUsername: ${res.user.username}\nBidang Usaha: ${category}\nPJ: ${pic} (${res.user.phone})\nMohon bantu aktivasi akun kami.`;
      UI().openModal({
        title: 'Pendaftaran Berhasil Dikirim!',
        subtitle: 'Akun Anda sekarang berstatus Menunggu Verifikasi oleh Admin Tani / Engineer.',
        bodyHtml: `
          <div class="alert alert-ok mb-2"><span>✓</span><div>Username <strong>${S().escapeHtml(res.user.username)}</strong> telah tersimpan di sistem dan muncul di antrean verifikasi Engineer.</div></div>
          <p class="text-secondary" style="font-size:13px">Untuk mempercepat aktivasi, kirim pesan konfirmasi ke Admin Tani via WhatsApp:</p>`,
        footerHtml: `
          <a class="btn btn-wa" target="_blank" rel="noopener" href="${S().buildWAUrl(S().getState().adminWA, waMsg)}">${UI().ICONS.wa} Konfirmasi via WhatsApp</a>
          <a class="btn btn-pine" href="#/login" onclick="HydroUI.closeModal()">Ke Halaman Login</a>`,
      });
    });
  }

  function renderLogin() {
    return `<main class="page-main"><div class="auth-center-wrap">
      <div class="login-card">
        <div class="text-center mb-3">
          <div class="flex items-center justify-center gap-2 mb-2" style="justify-content:center">
            <span class="brand-mark" style="background:var(--pine-800)">${UI().brandLogo(22)}</span>
            <span style="font-size:21px;font-weight:800">Hydro<span class="text-gold">Link</span></span>
          </div>
          <h1 style="margin:4px 0;font-size:22px;font-weight:800">Masuk Ke Akun Anda</h1>
          <p class="page-subtitle">Masuk menggunakan username dan password terdaftar</p>
        </div>

        <form id="form-login">
          <div class="field mb-2">
            <label for="login-username">Username / Nama Pengguna</label>
            <input class="input" id="login-username" required autocomplete="username" placeholder="Contoh: supermarket_hydrolink / admintani" />
          </div>
          <div class="field mb-2">
            <label for="login-password">Password</label>
            <div class="input-group">
              <input class="input" type="password" id="login-password" required autocomplete="current-password" placeholder="Masukkan password Anda" />
              <button type="button" class="input-action" id="login-toggle-pw" aria-label="Lihat password">${UI().ICONS.eye}</button>
            </div>
          </div>
          <div class="flex items-center justify-between mb-3" style="font-size:12.5px">
            <label class="flex items-center gap-1" style="cursor:pointer;font-weight:600">
              <input type="checkbox" id="login-remember" checked /> Ingat Saya
            </label>
            <button type="button" id="btn-forgot-pw" class="btn-ghost" style="color:var(--gold-text);font-weight:700;padding:2px 4px">Lupa Password?</button>
          </div>
          <div id="login-error-box" class="alert alert-danger mb-2" style="display:none"></div>
          <button type="submit" class="btn btn-gold btn-lg w-full">Masuk Ke Sistem</button>
        </form>

        <p class="text-center mt-3" style="font-size:13px">
          Belum punya akun? <a href="#/register" class="text-gold fw-700" style="text-decoration:underline">Daftar sebagai Buyer Baru</a>
        </p>

        <div class="alert alert-pine mt-2 text-center" style="justify-content:center;font-size:12px">
          Sistem otomatis mendeteksi peran akun Anda (Buyer, Admin Tani, atau Engineer).
        </div>

        <!-- Quick-fill demo credentials (sesuai dokumen desain hal. 11) -->
        <div class="demo-creds-box">
          <div class="fw-700 text-secondary" style="font-size:11.5px;text-transform:uppercase;letter-spacing:0.04em">Akun Login Awal (Klik untuk Isi Cepat)</div>
          <button type="button" class="demo-cred-btn" data-fill="admintani|admintani123">
            <span><strong>Admin Tani / Petani</strong></span>
            <span class="mono text-muted">admintani / admintani123</span>
          </button>
          <button type="button" class="demo-cred-btn" data-fill="engineer|engineer123">
            <span><strong>Engineer / Admin Sistem</strong></span>
            <span class="mono text-muted">engineer / engineer123</span>
          </button>
          <button type="button" class="demo-cred-btn" data-fill="supermarket_hydrolink|manutrafi">
            <span><strong>Buyer B2B (Uji Coba)</strong></span>
            <span class="mono text-muted">supermarket_hydrolink / manutrafi</span>
          </button>
        </div>
      </div>
    </div></main>`;
  }

  function bindLogin() {
    const form = document.getElementById('form-login');
    if (!form) return;
    const pwInput = document.getElementById('login-password');
    const errBox = document.getElementById('login-error-box');

    document.getElementById('login-toggle-pw').onclick = () => {
      pwInput.type = pwInput.type === 'password' ? 'text' : 'password';
    };

    document.querySelectorAll('.demo-cred-btn').forEach((btn) => {
      btn.onclick = () => {
        const [u, p] = btn.getAttribute('data-fill').split('|');
        document.getElementById('login-username').value = u;
        pwInput.value = p;
        errBox.style.display = 'none';
      };
    });

    document.getElementById('btn-forgot-pw').onclick = () => {
      UI().openModal({
        title: 'Lupa Password? Reset Manual via Admin Tani / WA',
        subtitle: 'Sesuai alur keamanan MVP HydroLink, verifikasi reset dilakukan manual ke nomor WA PJ terdaftar.',
        bodyHtml: `
          <div class="alert alert-info mb-3">
            <span>ℹ</span>
            <div>Masukkan <strong>Username / Nama Perusahaan</strong> &amp; <strong>Nomor WA terdaftar</strong>. Klik tombol di bawah untuk mencatat permintaan ke Dashboard Admin &amp; membuka WhatsApp otomatis.</div>
          </div>
          <div class="field mb-2">
            <label for="rst-id">Username / Nama Perusahaan <span class="req">*</span></label>
            <input class="input" id="rst-id" placeholder="Contoh: hotel_jogja_bersama" />
          </div>
          <div class="field">
            <label for="rst-phone">Nomor WA Penanggung Jawab Terdaftar <span class="req">*</span></label>
            <input class="input" id="rst-phone" inputmode="numeric" placeholder="081234567890" />
          </div>
          <div id="rst-feedback" class="mt-2"></div>`,
        footerHtml: `
          <button class="btn btn-outline" onclick="HydroUI.closeModal()">Tutup</button>
          <button class="btn btn-wa" id="btn-send-wa-reset">${UI().ICONS.wa} Minta Reset ke Admin via WA</button>`,
      });

      document.getElementById('btn-send-wa-reset').onclick = () => {
        const idVal = document.getElementById('rst-id').value.trim();
        const phVal = document.getElementById('rst-phone').value.trim();
        const fb = document.getElementById('rst-feedback');
        if (!idVal || phVal.replace(/\D/g, '').length < 8) {
          fb.innerHTML = `<div class="alert alert-danger">Mohon isi Username/Perusahaan dan Nomor WA yang valid.</div>`;
          return;
        }
        const req = S().submitResetRequest({ identifier: idVal, phone: phVal });
        const msg = `Halo Admin HydroLink, saya meminta reset kata sandi manual.\n\n• ID Tiket: ${req.id}\n• Username / Perusahaan: ${idVal}\n• Nomor WA PJ Terdaftar: ${phVal}\n\nMohon bantu verifikasi dan kirimkan sandi sementara. Terima kasih!`;
        const waUrl = S().buildWAUrl(S().getState().adminWA, msg);
        fb.innerHTML = `<div class="alert alert-ok">Tiket <strong>${req.id}</strong> telah dikirim ke Dashboard Engineer! Kirim pesan otomatis ke WA Admin (<strong>${S().escapeHtml(S().getState().adminWA)}</strong>) dengan tombol di bawah.</div>
          <a class="btn btn-wa btn-sm mt-2" target="_blank" rel="noopener" href="${waUrl}">${UI().ICONS.wa} Buka Chat WhatsApp Admin</a>`;
        UI().toast('Permintaan reset sandi WA berhasil dicatat di Dashboard Engineer.');
      };
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const uname = document.getElementById('login-username').value;
      const pw = pwInput.value;
      const remember = document.getElementById('login-remember').checked;
      const res = S().login(uname, pw, remember);
      if (!res.ok) {
        errBox.textContent = res.message;
        errBox.style.display = 'flex';
        return;
      }
      errBox.style.display = 'none';

      if (res.user.mustChangePassword) {
        UI().openModal({
          title: 'Ganti Kata Sandi Sementara',
          subtitle: 'Anda masuk menggunakan sandi sementara hasil reset WA. Buat sandi baru demi keamanan.',
          bodyHtml: `
            <div class="field">
              <label for="new-pw-input">Kata Sandi Baru (min. 8 karakter, huruf &amp; angka)</label>
              <input class="input" type="password" id="new-pw-input" placeholder="Masukkan sandi baru" />
              <div id="new-pw-err" class="field-error mt-1"></div>
            </div>`,
          footerHtml: `
            <button class="btn btn-gold" id="btn-save-new-pw">Simpan Sandi Baru &amp; Lanjut</button>`,
        });
        document.getElementById('btn-save-new-pw').onclick = () => {
          const val = document.getElementById('new-pw-input').value;
          const out = S().changePassword(res.user.username, val);
          if (!out.ok) {
            document.getElementById('new-pw-err').textContent = out.message;
            return;
          }
          UI().closeModal();
          UI().toast('Sandi baru berhasil disimpan!');
          window.location.hash = S().roleHomeRoute(res.user.role);
        };
        return;
      }

      UI().toast(`Selamat datang, ${res.user.name}!`);
      window.location.hash = S().roleHomeRoute(res.user.role);
    });
  }

  global.HydroPagesPublic = {
    renderLanding,
    renderRegister,
    bindRegister,
    renderLogin,
    bindLogin,
  };
})(window);
