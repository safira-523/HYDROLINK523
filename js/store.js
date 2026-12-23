/* =========================================================================
   HydroLink Store — Persistent localStorage State, RBAC & Business Logic
   ========================================================================= */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'hydrolink_mvp_state_v1';
  const SESSION_KEY = 'hydrolink_mvp_session_v1';
  const THEME_KEY = 'hydrolink_mvp_theme_v1';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function formatRupiah(num) {
    const n = Math.round(Number(num) || 0);
    return 'Rp ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function formatDateID(iso) {
    if (!iso) return '-';
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const parts = String(iso).split('-');
    if (parts.length !== 3) return iso;
    return `${parseInt(parts[2], 10)} ${months[parseInt(parts[1], 10) - 1] || parts[1]} ${parts[0]}`;
  }

  function nowTimestampID() {
    const d = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const pad = (x) => String(x).padStart(2, '0');
    return `${pad(d.getDate())} ${months[d.getMonth()]} ${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }

  function todayISO() {
    const d = new Date();
    const pad = (x) => String(x).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function addDaysISO(iso, days) {
    const d = iso ? new Date(iso + 'T00:00:00') : new Date();
    d.setDate(d.getDate() + days);
    const pad = (x) => String(x).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function validatePassword(pw) {
    const s = String(pw || '');
    const minLen = s.length >= 8;
    const hasLetter = /[A-Za-z]/.test(s);
    const hasNumber = /\d/.test(s);
    return { valid: minLen && hasLetter && hasNumber, minLen, hasLetter, hasNumber };
  }

  function computeOrderTotals(order) {
    const subtotal = (order.items || []).reduce((acc, it) => acc + (Number(it.qtyKg) * Number(it.unitPrice)), 0);
    const shipping = Number(order.shippingCost) || 0;
    const tax = Math.round(subtotal * 0.11); // PPN 11%
    return { subtotal, shipping, tax, total: subtotal + shipping + tax };
  }

  function buildWAUrl(phone, message) {
    let digits = String(phone || global.HydroSeed.adminWA).replace(/\D/g, '');
    if (digits.startsWith('0')) digits = '62' + digits.slice(1);
    if (!digits.startsWith('62')) digits = '62' + digits;
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }

  function generateTempPassword() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let out = 'HL-';
    for (let i = 0; i < 7; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  // Load state
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.users && parsed.products && parsed.orders) {
          // Selalu sinkronkan nomor WA admin terbaru agar perubahan config langsung aktif meski ada cache localStorage
          if (!parsed.adminWA || parsed.adminWA === '6281234567890') {
            parsed.adminWA = global.HydroSeed.adminWA;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
          }
          return parsed;
        }
      }
    } catch (e) { /* fallback to seed */ }
    const seed = clone(global.HydroSeed);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }

  let state = loadState();

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const sess = JSON.parse(raw);
      const user = state.users.find((u) => u.username === sess.username);
      return user || null;
    } catch (e) {
      return null;
    }
  }

  function setSession(user, remember = true) {
    const payload = JSON.stringify({ username: user.username, role: user.role, loginAt: nowTimestampID() });
    if (remember) {
      localStorage.setItem(SESSION_KEY, payload);
      sessionStorage.removeItem(SESSION_KEY);
    } else {
      sessionStorage.setItem(SESSION_KEY, payload);
      localStorage.removeItem(SESSION_KEY);
    }
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  }

  function getTheme() {
    return localStorage.getItem(THEME_KEY) || 'light';
  }

  function applyTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem(THEME_KEY, t);
    return t;
  }

  function logAudit(actor, action, status = 'BERHASIL') {
    state.auditLogs.unshift({
      id: 'AUD-' + (Math.floor(Math.random() * 900) + 100),
      time: nowTimestampID(),
      actor,
      action,
      status,
    });
    if (state.auditLogs.length > 60) state.auditLogs.length = 60;
    saveState();
  }

  function roleHomeRoute(role) {
    if (role === 'admin_tani') return '#/admin/dashboard';
    if (role === 'engineer') return '#/engineer/dashboard';
    return '#/buyer/home';
  }

  function roleLabel(role) {
    if (role === 'admin_tani') return 'Admin Tani / Petani';
    if (role === 'engineer') return 'Engineer / Admin Sistem';
    return 'Buyer B2B';
  }

  const Store = {
    getState: () => state,
    save: saveState,
    resetDemo: () => {
      state = clone(global.HydroSeed);
      saveState();
      clearSession();
    },

    // Theme
    getTheme,
    applyTheme,
    toggleTheme: () => applyTheme(getTheme() === 'dark' ? 'light' : 'dark'),

    // Helpers
    formatRupiah,
    formatDateID,
    todayISO,
    addDaysISO,
    nowTimestampID,
    escapeHtml,
    validatePassword,
    computeOrderTotals,
    buildWAUrl,
    generateTempPassword,
    roleHomeRoute,
    roleLabel,

    // Auth
    getSession,
    login(username, password, remember = true) {
      const uname = String(username || '').trim();
      const user = state.users.find((u) => u.username.toLowerCase() === uname.toLowerCase());
      if (!user) return { ok: false, message: 'Username tidak ditemukan. Pastikan ejaan sudah benar.' };
      if (user.password !== password) {
        logAudit(`${uname} (Anonim)`, 'Percobaan login gagal — kata sandi tidak sesuai', 'PERINGATAN');
        return { ok: false, message: 'Kata sandi salah. Silakan coba lagi atau gunakan fitur Lupa Password.' };
      }
      if (user.status === 'Menunggu Verifikasi') {
        logAudit(`${user.username} (${roleLabel(user.role)})`, 'Percobaan login ditolak — akun menunggu verifikasi admin', 'PERINGATAN');
        return { ok: false, message: 'Akun Anda masih Menunggu Verifikasi manual oleh Admin Tani/Engineer via WhatsApp.' };
      }
      setSession(user, remember);
      logAudit(`${user.username} (${roleLabel(user.role)})`, 'Login berhasil ke sistem HydroLink', 'BERHASIL');
      return { ok: true, user };
    },
    logout() {
      const u = getSession();
      if (u) logAudit(`${u.username} (${roleLabel(u.role)})`, 'Logout dari sistem HydroLink', 'BERHASIL');
      clearSession();
    },

    // Register Buyer
    registerBuyer(payload) {
      const uname = payload.username.trim().toLowerCase();
      if (/\s/.test(uname)) return { ok: false, message: 'Username tidak boleh mengandung spasi.' };
      if (state.users.some((u) => u.username.toLowerCase() === uname)) {
        return { ok: false, message: 'Username sudah terdaftar. Gunakan username lain.' };
      }
      const pwCheck = validatePassword(payload.password);
      if (!pwCheck.valid) {
        return { ok: false, message: 'Password wajib minimal 8 karakter campuran huruf dan angka.' };
      }
      const user = {
        id: 'USR-' + String(state.users.length + 1).padStart(3, '0'),
        username: uname,
        password: payload.password,
        role: 'buyer',
        name: payload.company.trim(),
        pic: payload.pic.trim(),
        category: payload.category,
        location: payload.location || 'Yogyakarta',
        address: payload.address.trim(),
        phone: payload.phone.replace(/\D/g, ''),
        status: 'Menunggu Verifikasi',
        mustChangePassword: false,
        createdAt: todayISO(),
      };
      state.users.unshift(user);
      logAudit(`${user.username} (Buyer Baru)`, `Pendaftaran akun buyer baru: ${user.name} (${user.category})`, 'PERINGATAN');
      saveState();
      return { ok: true, user };
    },

    // Change password after reset
    changePassword(username, newPw) {
      const pwCheck = validatePassword(newPw);
      if (!pwCheck.valid) return { ok: false, message: 'Password baru minimal 8 karakter campuran huruf dan angka.' };
      const u = state.users.find((x) => x.username === username);
      if (!u) return { ok: false, message: 'Pengguna tidak ditemukan.' };
      u.password = newPw;
      u.mustChangePassword = false;
      logAudit(`${u.username} (${roleLabel(u.role)})`, 'Mengganti kata sandi sementara dengan sandi baru', 'BERHASIL');
      saveState();
      return { ok: true };
    },

    // Forgot password ticket (synced with Engineer dashboard)
    submitResetRequest({ identifier, phone }) {
      const cleanPhone = String(phone || '').replace(/\D/g, '');
      const cleanId = String(identifier || '').trim().toLowerCase();
      const matched = state.users.find(
        (u) => u.username.toLowerCase() === cleanId || u.name.toLowerCase().includes(cleanId)
      );
      const req = {
        id: 'RST-' + String(state.resetRequests.length + 1).padStart(2, '0'),
        username: matched ? matched.username : cleanId,
        company: matched ? matched.name : identifier.trim(),
        phone: cleanPhone,
        requestedAt: nowTimestampID(),
        status: 'Menunggu Reset',
      };
      state.resetRequests.unshift(req);
      logAudit(`${req.username}`, `Permintaan reset sandi manual via WA (no: ${cleanPhone})`, 'PERINGATAN');
      saveState();
      return req;
    },

    // Engineer executes manual password reset
    issueTempPassword(username, tempPw) {
      const u = state.users.find((x) => x.username === username);
      if (!u) return { ok: false, message: 'Akun tidak ditemukan.' };
      const actor = getSession();
      u.password = tempPw;
      u.mustChangePassword = true;
      state.resetRequests.forEach((r) => {
        if (r.username === username && r.status === 'Menunggu Reset') {
          r.status = 'Selesai Direset';
        }
      });
      logAudit(`${actor ? actor.username : 'engineer'} (Admin Sistem)`, `Reset sandi manual via WA untuk akun ${username}`, 'BERHASIL');
      saveState();
      return { ok: true, user: u, tempPw };
    },

    // Harvest batch creation (Admin Tani)
    addHarvestBatch(data) {
      const code = (data.commodity || 'PRD').replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase() || 'HRV';
      const dateCompact = (data.harvestDate || todayISO()).replace(/-/g, '');
      const seq = String(state.harvestBatches.length + 1).padStart(2, '0');
      const batchId = `HL-${dateCompact}-${code}-${seq}`;
      const batch = {
        batchId,
        productId: data.productId || 'PRD-01',
        commodity: data.commodity,
        volumeKg: Number(data.volumeKg) || 100,
        harvestDate: data.harvestDate || todayISO(),
        method: data.method || 'NFT',
        greenhouse: data.greenhouse || 'Greenhouse Blok B - Boyolali',
        grade: data.grade || 'Grade A+',
        ph: Number(data.ph) || 6.2,
        ec: Number(data.ec) || 1.8,
        waterTemp: Number(data.waterTemp) || 24.5,
        cert: 'MyGAP Certified',
        packaging: data.packaging || 'Keranjang Plastik Perforasi 10 kg',
        labelStatus: data.isDraft ? 'Draft QC' : 'Siap Cetak Label',
        qcApproved: !data.isDraft,
        farmer: 'Kelompok Tani Makmur',
        storageTemp: '8–10°C',
        photoPreview: data.photoPreview || '',
      };
      state.harvestBatches.unshift(batch);

      // Also bump product stock if matches existing commodity
      const prod = state.products.find((p) => p.name.toLowerCase() === data.commodity.toLowerCase());
      if (prod && !data.isDraft) {
        prod.stockKg += batch.volumeKg;
        prod.batchId = batchId;
        prod.ph = batch.ph;
        prod.ec = batch.ec;
        prod.waterTemp = batch.waterTemp;
        prod.qcLogs.unshift({
          date: formatDateID(batch.harvestDate),
          title: `Panen Baru & QC (${batch.grade})`,
          note: `Batch #${batchId} · ${batch.volumeKg} kg · pH ${batch.ph}, EC ${batch.ec} mS/cm`,
        });
      }

      const actor = getSession();
      logAudit(
        `${actor ? actor.username : 'admintani'} (Admin Tani)`,
        `${data.isDraft ? 'Simpan draft' : 'Input'} data panen #${batchId} (${batch.commodity} ${batch.volumeKg} kg)`,
        'BERHASIL'
      );
      saveState();
      return batch;
    },

    // Create Buyer Order (and optional recurring contract)
    createOrder({ buyer, product, qtyKg, isContract, frequency }) {
      const idNum = String(Date.now()).slice(-6);
      const orderId = `SHIP-${todayISO().replace(/-/g, '')}-${idNum.slice(-2)}`;
      const invoiceId = `INV-${todayISO().replace(/-/g, '')}-${idNum.slice(-2)}`;
      const shippingCost = qtyKg >= 200 ? 300000 : 180000;
      const order = {
        id: orderId,
        invoiceId,
        buyerUsername: buyer.username,
        buyerName: buyer.name,
        farmerName: product.farm,
        commoditySummary: `${product.name} (${qtyKg} kg)`,
        totalWeightKg: qtyKg,
        shipDate: todayISO(),
        dueDate: addDaysISO(todayISO(), 14), // TOP 14 Hari
        status: 'DIPROSES',
        paymentStatus: 'Belum Jatuh Tempo',
        vaNumber: `8824-1026-${idNum.slice(-4)}-0001`,
        deliverySchedule: isContract ? frequency : 'Pengiriman Satu Kali (TOP 14 Hari)',
        deliveryAddress: buyer.address || 'Alamat Buyer Terdaftar',
        shippingCost,
        items: [
          {
            name: `${product.name} (${product.grade})`,
            qtyKg,
            unitPrice: product.pricePerKg,
            batchId: product.batchId,
          },
        ],
        paymentProof: '',
      };
      state.orders.unshift(order);
      product.stockKg = Math.max(0, product.stockKg - qtyKg);

      let createdContract = null;
      if (isContract) {
        createdContract = {
          id: 'CON-' + (Math.floor(Math.random() * 900) + 1100),
          buyerUsername: buyer.username,
          buyerName: buyer.name,
          farmerName: product.farm,
          commodity: product.name,
          volumeKg: qtyKg,
          frequency: frequency || 'Mingguan (Tiap Selasa)',
          nextShipDate: addDaysISO(todayISO(), 7),
          status: 'Aktif',
        };
        state.contracts.unshift(createdContract);
      }

      logAudit(
        `${buyer.username} (Buyer B2B)`,
        `Membuat ${isContract ? 'kontrak & pesanan' : 'pesanan'} #${orderId} (${product.name} ${qtyKg} kg)`,
        'BERHASIL'
      );
      saveState();
      return { order, contract: createdContract };
    },

    // Update shipment status (strictly MVP: DIPROSES -> DIKIRIM -> DITERIMA)
    updateOrderStatus(orderId, newStatus) {
      const allowed = ['DIPROSES', 'DIKIRIM', 'DITERIMA'];
      if (!allowed.includes(newStatus)) return false;
      const o = state.orders.find((x) => x.id === orderId);
      if (!o) return false;
      o.status = newStatus;
      const actor = getSession();
      logAudit(
        `${actor ? actor.username : 'admintani'} (${actor ? roleLabel(actor.role) : 'Admin Tani'})`,
        `Memperbarui status pengiriman #${orderId} menjadi ${newStatus}`,
        'BERHASIL'
      );
      saveState();
      return true;
    },

    // Buyer or Admin confirms payment
    markOrderPaid(orderId, proofNote) {
      const o = state.orders.find((x) => x.id === orderId);
      if (!o) return false;
      o.paymentStatus = 'Lunas';
      o.paymentProof = proofNote || `Transfer Virtual Account ${o.vaNumber} (${nowTimestampID()})`;
      const actor = getSession();
      logAudit(
        `${actor ? actor.username : 'system'} (${actor ? roleLabel(actor.role) : 'Sistem'})`,
        `Konfirmasi pembayaran Lunas untuk invoice #${o.invoiceId}`,
        'BERHASIL'
      );
      saveState();
      return true;
    },

    logAudit,
  };

  global.HydroStore = Store;
})(window);
