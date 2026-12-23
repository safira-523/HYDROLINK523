# HydroLink — Platform Agribisnis Hidroponik B2B (MVP Web)

Implementasi web interaktif **HydroLink** (Kelompok 3 Manut Rafi — MPTI UII) dengan tema warna **Deep Pine & Gold Amber** yang mendukung **Light Mode** dan **Dark Mode**. Dibangun menggunakan HTML5, CSS3, dan Vanilla JavaScript murni tanpa bundler sehingga dapat langsung dibuka di **VS Code** maupun **browser**.

## Cara Membuka di VS Code & Browser

1. Buka folder `D:\HYDROLINK WEB MANUTRAFI\hydrolink-web` di **VS Code**.
2. Pilih salah satu cara untuk menjalankan:
   - **Cara paling cepat (tanpa ekstensi):** klik dua kali file `index.html` di File Explorer, atau tekan `F5` di VS Code (konfigurasi `.vscode/launch.json` sudah tersedia).
   - **Dengan Live Server:** klik kanan `index.html` → **Open with Live Server** (otomatis membuka `http://localhost:5500`).

## Akun Login Awal (RBAC)

| Peran (Role) | Username | Password |
| --- | --- | --- |
| **Admin Tani / Petani** | `admintani` | `admintani123` |
| **Engineer / Admin Sistem** | `engineer` | `engineer123` |
| **Buyer B2B (Uji Coba)** | `supermarket_hydrolink` | `manutrafi` |

> Tombol **Isi Cepat** juga tersedia di halaman Login untuk mempermudah pengujian UAT semua peran.

## Struktur Folder

```text
hydrolink-web/
├── index.html              # Entry point utama (bisa dibuka langsung di browser)
├── assets/                 # Foto produk hidroponik & hero greenhouse
├── css/
│   ├── theme.css           # Token warna Light Mode & Dark Mode (Deep Pine & Gold Amber)
│   ├── components.css      # Header, tombol, kartu, tabel, form, modal, QR sticker, print PDF
│   └── pages.css           # Layout responsif per halaman
├── js/
│   ├── qrcode.js           # Generator QR Code SVG offline (tanpa CDN)
│   ├── data.js             # Database seeder realistis (akun, produk, batch, kontrak, order)
│   ├── store.js            # State localStorage, autentikasi RBAC, validasi & logika bisnis
│   ├── charts.js           # Grafik SVG offline (Cashflow, Traffic, Panen, Donut, Sparkline)
│   ├── ui-shared.js        # Ikon, Header/Footer, modal, toast, cetak QR, ekspor CSV
│   ├── pages-public.js     # Landing Page, Daftar Buyer Baru, Login & Lupa Sandi WA
│   ├── pages-admin.js      # Dashboard Petani, Input Panen, Mutu & QR, Kontrak, Keuangan
│   ├── pages-buyer.js      # Katalog Buyer, Detail Mutu QC/QR, Kontrak & Pesanan, Invoice
│   ├── pages-engineer.js   # Dashboard Engineer, Monitoring, Analitik/Audit, Manajemen User
│   └── app.js              # Hash Router + Role-Based Access Control
└── .vscode/                # Konfigurasi launch.json & settings.json
```

## Fitur Utama MVP yang Sudah Berjalan Interaktif

- **Mode Terang & Mode Gelap** persisten (`localStorage`).
- **Guest Flow:** Landing Page (Siapa Kami, Keunggulan, Alur 3 Langkah, Etalase Pratinjau), Pendaftaran Buyer B2B (validasi dropdown Bidang Usaha, username tanpa spasi, WA angka, password min. 8 karakter huruf+angka bertanda merah jika belum valid), Login & **Lupa Password Reset Manual via WhatsApp**.
- **Admin Tani / Petani:** Input panen baru + **QR Code live preview** (otomatis menambah stok katalog), Riwayat Mutu & cetak label QR thermal/PDF, Manajemen Kontrak Rutin & Pengiriman (3 status MVP: `DIPROSES`, `DIKIRIM`, `DITERIMA`), Keuangan & Piutang TOP 14 Hari + pengingat WA + grafik Cashflow + ekspor CSV.
- **Buyer B2B:** Katalog warna-warni dengan filter & pencarian, Detail Produk + QC Log (pH, EC, suhu air, MyGAP) + QR Code, pemesanan sekali atau kontrak rutin, Kontrak & Pesanan Saya (2 tabel terpisah), Detail Transaksi & Invoice (PPN 11%, VA Mandiri, TOP 14 Hari, konfirmasi bayar, cetak PDF).
- **Engineer / Admin Sistem:** Monitoring kesehatan layanan web, Monitoring Pengiriman lintas petani (aksi hanya `Lihat Detail`), Analitik Panen & Audit Trail real-time, Manajemen Pengguna + Verifikasi akun baru + **Reset Sandi Manual via WA** yang langsung mengubah kata sandi akun terkait & memaksa ganti sandi saat login berikutnya.
- **Reset Demo:** Tombol `Reset Demo` di footer mengembalikan seluruh data `localStorage` ke kondisi awal.
