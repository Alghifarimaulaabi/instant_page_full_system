<!-- GENERATED from docs/core/ on 2026-07-28 by devpilot — do not hand-edit.
     Regenerate with /devpilot docs prd. -->
# Product Requirements Document — Instan[page] Full System

| | |
|---|---|
| Version | 2 (generated 2026-07-28) |
| Source | docs/core/ |
| Status | Generated document |

## 1. Overview

Instan[page] adalah platform SaaS untuk membuat landing page bisnis yang cepat, profesional, dan siap konversi bagi UMKM Indonesia (dimulai dari niche klinik). Alurnya sederhana: pilih **jenis usaha → layout → warna**, sistem langsung menyusun halaman berisi teks relevan, lalu pemilik usaha menyuntingnya sendiri lewat editor visual (Puck) dan mempublikasikannya ke URL nyata dalam hitungan menit. Positioning produk: lebih cepat dari agency, lebih pas dari marketplace template generik.

## 2. Problem statement

Pemilik UMKM membutuhkan kehadiran online, tetapi terhambat oleh keterbatasan waktu, keterampilan desain, dan proses brief yang rumit. Solusi yang ada terbelah antara agency (mahal, lambat) dan template marketplace generik (butuh perakitan sendiri, kurang pas). Instan[page] mengisi celah itu dengan halaman siap pakai per-niche yang bisa disunting dan dipublikasikan sendiri tanpa skill teknis.

## 3. Goals & success metrics

| Goal | Metric |
|---|---|
| Halaman customer benar-benar go-live dan dipakai jualan (North Star) | Jumlah halaman berstatus `published` yang aktif menerima kunjungan/lead |
| Konversi cepat dari daftar ke halaman jadi | Waktu median dari registrasi hingga publish pertama |
| Halaman publik cepat & mobile-friendly | LCP < 2.5s pada 4G |
| Monetisasi berjalan | Jumlah langganan aktif (Midtrans) |
| Nilai berkelanjutan bagi pemilik | Jumlah lead yang masuk per situs |
| Moderasi & Kepatuhan Hukum (UU PDP) | 0 insiden kebocoran data & penanganan cepat takedown konten melanggar pedoman |

## 4. Users & personas

- **Pemilik usaha (customer)** — mis. pemilik klinik yang ingin punya landing page profesional tanpa menyewa desainer. Butuh alur yang mudah dimengerti, hasil yang langsung terlihat, penyuntingan slug kustom & halaman, penerimaan lead, pengelolaan akun & langganan.
- **Pengunjung halaman publik (visitor)** — calon pasien/pelanggan yang membuka halaman (umumnya dari mobile) dan ingin cepat menghubungi bisnis via WhatsApp atau mengisi form booking.
- **Admin platform / Superadmin (internal)** — memantau akun, langganan, pembayaran, audit log aktivitas, serta memoderasi/men-suspend & takedown situs yang melanggar pedoman konten.

## 5. Features

### Must have
- **Autentikasi & Akun** — registrasi/login email + Google (Auth.js), sesi persisten, guard rute, role superadmin.
- **Manajemen Akun & UU PDP (FR-16)** — ganti email (verifikasi), ganti password, permohonan hapus akun, dan ekspor data pribadi (JSON/ZIP) sesuai UU No. 27 Tahun 2022.
- **Wizard 3 langkah** — jenis usaha (teks) → layout (susunan) → tema warna; menyusun data Puck awal.
- **Editor Puck** — drag-drop block, inline text, Site Settings global (WhatsApp/Maps/brand), autosave draft ke DB.
- **Upload gambar ke object storage (MinIO) + DB Media (`daffa.md`)** — gambar disimpan di MinIO + metadata tercatat di tabel `Media`.
- **Publish (FR-6) & render publik SSR** — modal pre-publish slug edit, validasi keunikan slug, dialog konfirmasi publish, `draftData` → `publishedData`, halaman live di `instan.page/<slug>`, di-cache & revalidate saat publish.
- **Dashboard klien** — kelola banyak situs (list, edit, preview, publish/unpublish, duplikat, arsip), overview metrik, settings akun.
- **Lead capture** — form publik → Lead DB + notifikasi email + tombol balas `wa.me`; leads dashboard + export CSV.
- **Payment & billing (Midtrans) + Downgrade Selection (FR-12)** — checkout Snap, webhook terverifikasi, aktivasi langganan, invoice, plan gating, serta alur pemilihan situs aktif saat downgrade paket.
- **Admin Platform & Moderasi Konten (FR-15 & NFR-7)** — panel Superadmin untuk memantau situs, suspend & instant takedown publikasi situs yang melanggar pedoman, serta penelusuran viewer `ActivityLog`.
- **Situs marketing** — home, fitur, harga, about, faq, legal.
- **SEO** — metadata, Open Graph, robots/sitemap untuk halaman publik.

### Should have
- **Perluasan niche/tema** — menambah ContentPack & tema di luar klinik (via kode).
- **Settings akun & default bisnis** di dashboard.

### Could have
- **Custom domain** — pasang domain sendiri (CNAME/A ke VPS) dengan verifikasi + TLS otomatis (sub-fase akhir v1).

## 6. Design direction

Gaya visual **friendly & professional** — hangat dan ramah UMKM namun tetap rapi, membangun kepercayaan tanpa kesan korporat kaku. Marketing memakai layout lapang (spacious), sedangkan dashboard/editor padat informasi (compact). Fully responsive, mobile-first. Penting: ada **dua sistem visual** — shell aplikasi memakai palet brand, sedangkan halaman publik pelanggan memakai tema yang mereka pilih di wizard. Detail lengkap di `docs/core/design.md`.

| Aspect | Choice |
|---|---|
| Visual style | Friendly & professional |
| Primary palette | Deep Forest #12352A / Emerald #1E9E6A / Emerald light #34C285 (bg Ivory #F7F4EC) |
| Color mode | Light (dark mode aplikasi = backlog) |
| Target devices | Fully responsive, mobile-first |

## 7. Timeline summary

Rencana dibagi menjadi 10 fase dependency-aware (estimasi perencanaan, bukan komitmen; total ±254 mandays lintas 5 divisi):

1. Fondasi proyek & design system → 2. Database, Auth, Audit Log & Manajemen Akun → 3. Wizard + Editor terintegrasi DB & Media → 4. Publish flow (pre-publish slug edit) & SSR publik → 5. Dashboard klien, Settings UU PDP & Admin Moderasi → 6. Lead capture → 7. Payment, billing & Downgrade Selection → 8. Situs marketing → 9. Custom domain → 10. Deploy VPS, Moderasi hardening & E2E.

Detail per-divisi dan paralelisasi ada di `docs/formal/gantt` (regenerate via `/devpilot docs gantt`).

## 8. Risks & assumptions

- **Self-hosting VPS** menambah beban DevOps (Nginx, TLS, backup, monitoring) dibanding PaaS — diasumsikan pemilik siap mengelolanya.
- **Otomasi TLS custom domain** (Phase 9) adalah bagian paling kompleks secara infrastruktur; berisiko molor dan sengaja ditempatkan di akhir.
- **Render publik & Moderasi Takedown**: Takedown situs oleh Superadmin harus secara konsisten membersihkan cache tag SSR agar konten yang disuspend langsung berhenti dirender secara publik.
- **Ketergantungan Midtrans** untuk pembayaran; sandbox dipakai hingga produksi siap.
- **puckData sebagai JSONB** diasumsikan cukup fleksibel; perubahan skema komponen Puck perlu strategi migrasi konten.

## 9. Out of scope

- WhatsApp Business API (kirim/terima pesan otomatis) — v1 hanya `wa.me` deep-link.
- AI page builder / generator konten otomatis.
- Marketplace template pihak ketiga / multi-vendor.
- Multi-bahasa UI (EN) — ditunda ke backlog.
- Aplikasi mobile native.
- Kolaborasi multi-user per situs / role granular dalam satu akun (selain peran Superadmin platform).
- Editor kode kustom (HTML/CSS mentah) oleh customer.
