# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Pemilik Usaha (Customer / Primary)**: Pelaku UMKM dan pemilik bisnis lokal di Indonesia (dimulai dari niche klinik kecantikan/kesehatan & jasa) yang membutuhkan kehadiran online profesional dan halaman penawaran siap konversi tanpa keahlian teknis, coding, atau proses brief agency yang rumit.
- **Pengunjung Halaman Publik (Visitor)**: Calon pelanggan yang mengakses landing page bisnis via smartphone/desktop untuk melihat penawaran, lokasi, dan melakukan reservasi/pembelian via WhatsApp atau form booking.
- **Admin Platform / Superadmin (Internal)**: Tim pengelola platform yang memantau akun, langganan, pembayaran Midtrans, audit log aktivitas, serta melakukan moderasi/suspend/takedown situs yang melanggar pedoman.

## Product Purpose

Instan[page] adalah platform SaaS untuk membuat landing page bisnis yang cepat, relevan, dan siap konversi dalam hitungan menit melalui alur 3 langkah (pilih jenis usaha → layout → warna). Menghasilkan halaman dengan copywriting terarah yang dapat disunting secara visual (Puck) dan dipublikasikan ke URL SSR dinamis yang cepat dan teroptimasi SEO.

**North Star Metric**: Jumlah halaman pelanggan yang berstatus aktif/go-live dan digunakan untuk transaksi/jualan.

## Positioning

"Lebih cepat dari agency, lebih pas dari marketplace template generik." Instan[page] mengeliminasi hambatan pembuatan konten kosong (lorem ipsum) dengan menyediakan ContentPack spesifik per industri sejak awal proses pembuatan.

## Operating Context

- **Ekosistem Pasar Indonesia**: Target audiens terbiasa bertransaksi melalui WhatsApp (`wa.me`) dan saluran pembayaran lokal (QRIS, Virtual Account, e-wallet via Midtrans).
- **Mobile-First Consumption**: Mayoritas pengunjung mengakses landing page melalui koneksi seluler, mewajibkan performa tinggi (LCP < 2.5s) dan tombol CTA WhatsApp yang mudah dijangkau.
- **Pengelolaan Berbasis Web**: Pengguna mengelola situs, leads, pengaturan domain/slug, dan langganan melalui dashboard web responsif.

## Capabilities and Constraints

### Confirmed Capabilities
- **3-Step Wizard**: Alur terpandu memilih Niche/Jenis Usaha, Layout Section, dan Tema Warna.
- **Visual Page Editor (Puck)**: Drag-and-drop block, inline text editing, dan pengaturan global (Site Settings untuk WhatsApp, Maps, brand info) dengan autosave draft ke PostgreSQL.
- **Media Management**: Pengunggahan aset gambar ke object storage (MinIO S3-compatible) dengan pencatatan metadata terpusat di tabel `Media`.
- **Dynamic SSR Publishing**: Publikasi instan ke `instan.page/<slug>` dan custom domain dengan caching & revalidasi on-demand.
- **Lead Capture & WhatsApp Integration**: Form kontak/booking menyimpan data lead ke database, mengirim notifikasi email ke pemilik, dan menyediakan direct response deep-link `wa.me`.
- **Subscription & Payment (Midtrans)**: Manajemen paket berbayar, verifikasi webhook otomatis, dan pencatatan invoice.
- **Plan Gating & Downgrade Selection**: Pembatasan kuota situs aktif sesuai paket, serta pemilihan situs online saat downgrade paket langganan (`offline_downgraded`).
- **Superadmin Moderation**: Peninjauan seluruh situs dengan kemampuan suspend dan instant takedown (pembersihan cache SSR seketika).
- **Akun & Kepatuhan UU PDP**: Verifikasi perubahan email, ubah password, permohonan hapus akun, dan ekspor data pribadi format JSON/ZIP.

### Technical & Scope Constraints
- **Tanpa WhatsApp Business API resmi di v1**: Hanya menggunakan deep-link direct URL `wa.me`.
- **Tanpa AI builder/generator otomatis di v1**.
- **Bahasa antarmuka aplikasi**: Bahasa Indonesia untuk v1 (dukungan multi-bahasa EN dicatat di backlog).
- **Definisi Niche/Layout/Tema**: Dikelola secara deklaratif dalam kode (ContentPack), bukan tabel database dinamis.
- **Infrastruktur Target**: Self-hosted Next.js standalone di VPS Debian + Nginx + PostgreSQL + MinIO.

### Terminology Rules
- Wajib menggunakan istilah **"landing page"** (bukan "website builder").
- Penulisan baku: **"siap dipromosikan"** (bukan "siap di promosikan"), **"dipakai"** (bukan "di pakai").
- Istilah tiket: **"Ticketing" / "Tiket"** (bukan "Tiketing").

## Brand Commitments

- **Brand Identity**: Instan[page]
- **Voice & Tone**: Ramah, praktis, bahasa Indonesia sehari-hari, profesional tanpa kaku. Menghindari klaim berlebihan dan urgensi buatan.
- **Palet Warna Shell Aplikasi**:
  - Primary / Text: Deep Forest (`#12352A`)
  - Secondary / Accent: Emerald (`#1E9E6A`) & Emerald Light (`#34C285`)
  - Background: Ivory (`#F7F4EC`)
  - Surface: White / Warm (`#FFFFFF`)
  - Muted: Forest 60% (`#5B6B63`)
- **Tipografi Shell**: Plus Jakarta Sans (Headings 600–800, Body 400–500).
- **Dua Sistem Visual (Pemisahan Mutlak)**:
  1. *Shell Aplikasi* (marketing, dashboard, editor) konsisten memakai identitas brand di atas.
  2. *Halaman Publik Pelanggan* menerapkan tema warna dan tipografi independen yang dipilih pengguna lewat wizard / editor (melalui token CSS `--ip-*`).

## Evidence on Hand

- Spesifikasi arsitektur, ERD, dan kontrak endpoint lengkap di `docs/core/` (`config.md`, `requirements.md`, `features.md`, `tech-stack.md`, `architecture.md`, `design.md`, `database.md`, `api-contract.md`, `phases.md`).
- Skema database Prisma di `prisma/schema.prisma` mencakup User, Account, Site, Media, Lead, Subscription, Invoice, dan ActivityLog.
- Implementasi komponen editor Puck dan utility token Tailwind 4.
- Tidak ada testimoni, metrik pengguna, atau logo partner fiktif yang boleh di-hardcode ke antarmuka marketing.

## Product Principles

1. **Time-to-Publish over Infinite Customization**: Mengutamakan alur kerja cepat agar pengguna segera memiliki halaman siap konversi, bukan kebebasan layout tanpa batas yang membingungkan.
2. **Mobile-First & WhatsApp-Centric**: Menjadikan kecepatan muat di perangkat seluler dan kemudahan kontak WhatsApp sebagai prioritas utama konversi pengunjung.
3. **Strict Separation of Shell and Customer Sites**: Shell aplikasi menjaga citra brand Instan[page], sedangkan halaman publik pelanggan sepenuhnya menjadi milik identitas bisnis masing-masing.
4. **Niche-Relevant Content Out of the Box**: Memberikan struktur dan copywriting relevan per industri sejak langkah pertama wizard, menghindari kekosongan desain.

## Accessibility & Inclusion

- Memenuhi standar WCAG AA untuk kontras teks di seluruh antarmuka shell aplikasi dan tema default.
- Target sentuh minimum 44px pada interaksi layar sentuh / mobile.
- Aksesibilitas navigasi keyboard pada form, dashboard, dan kontrol utama editor Puck.
- Semua elemen ikon interaktif dilengkapi `aria-label` dan gambar memiliki alt text deskriptif.
