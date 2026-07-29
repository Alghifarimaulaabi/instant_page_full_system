# Requirements

## Objective

Instan[page] adalah platform SaaS untuk membuat landing page bisnis yang cepat, profesional, dan siap konversi bagi UMKM Indonesia (dimulai dari niche klinik). Pemilik usaha sering butuh kehadiran online tapi terhambat waktu, keterampilan desain, dan proses brief yang rumit. Instan[page] menyelesaikannya lewat alur pilih **jenis usaha → layout → warna** yang langsung menghasilkan halaman berisi teks relevan, lalu bisa disunting sendiri lewat editor visual (Puck) dan dipublikasikan ke URL nyata dalam hitungan menit. Positioning: lebih cepat dari agency, lebih pas dari marketplace template generik. North star metric: **jumlah halaman customer yang go-live dan dipakai untuk jualan**.

## Users

| User type | Needs |
|---|---|
| Pemilik usaha (customer) | Membuat, menyunting, dan mempublikasikan landing page tanpa skill teknis; menerima lead; kelola langganan. |
| Pengunjung halaman publik (visitor) | Membuka landing page yang cepat & mobile-friendly, menghubungi bisnis via WhatsApp / form booking. |
| Admin platform (internal) | Memantau akun, langganan, pembayaran, dan konten yang dipublikasikan. |

## Functional requirements

- **FR-1** — User dapat registrasi & login via email/password dan Google (Auth.js), dengan sesi persisten.
- **FR-2** — User dapat menjalankan wizard 3 langkah: pilih jenis usaha (menentukan teks awal), pilih layout (susunan section), pilih tema warna.
- **FR-3** — Sistem menyusun data Puck awal dari ContentPack niche + layout + tema terpilih.
- **FR-4** — User dapat menyunting halaman di editor Puck (drag-drop block, inline text, Site Settings global WhatsApp/Maps/brand) dengan autosave draft ke database.
- **FR-5** — User dapat mengunggah gambar; gambar disimpan di object storage (MinIO), bukan sebagai dataURL inline.
- **FR-6** — User dapat mempublikasikan halaman: `draftData` dipromosikan menjadi `publishedData` dengan status `published` dan slug unik.
- **FR-7** — Halaman publik dirender SSR di `instan.page/<slug>` dari `publishedData`, di-cache dan di-revalidate saat publish ulang.
- **FR-8** — User dapat mengelola banyak situs dari dashboard: daftar, edit, preview, publish/unpublish, duplikat, arsip.
- **FR-9** — Pengunjung dapat mengirim form booking/kontak; submission disimpan sebagai Lead, muncul di dashboard, memicu notifikasi email ke pemilik, dan menyediakan tombol balas `wa.me`.
- **FR-10** — User dapat melihat & mengekspor (CSV) daftar lead beserta status.
- **FR-11** — User dapat berlangganan paket via Midtrans; sistem menerima webhook pembayaran, mengaktifkan paket, dan mencatat invoice.
- **FR-12** — Kuota jumlah situs / fitur dibatasi sesuai paket aktif (plan gating).
- **FR-13** — User dapat memasang custom domain (CNAME/A ke VPS) dengan verifikasi dan TLS otomatis; halaman dirender pada domain tersebut. *(sub-fase akhir v1)*
- **FR-14** — Situs marketing (home, fitur, harga, about, faq, legal) tersedia sebagai halaman publik produk.

## Non-functional requirements

- **NFR-1 (Performa)** — Halaman publik LCP < 2.5s pada koneksi 4G; render SSR di-cache sehingga hit umum tidak menyentuh DB.
- **NFR-2 (Keamanan)** — Semua input divalidasi di boundary; query lewat Prisma (parameterized); tidak ada secret hardcoded (pakai env); otorisasi per-request (user hanya akses situs miliknya); output di-escape untuk cegah XSS; webhook Midtrans diverifikasi signature.
- **NFR-3 (Ketersediaan)** — Target uptime 99% untuk halaman publik; backup Postgres harian; halaman publik tetap tampil meski dashboard/editor down (jalur render terpisah dari jalur edit).
- **NFR-4 (Responsif & aksesibilitas)** — UI aplikasi & halaman publik responsif (mobile-first), kontras teks minimal WCAG AA, target sentuh ≥ 44px.
- **NFR-5 (SEO)** — Halaman publik punya meta title/description, Open Graph, dan `robots`/sitemap yang benar.
- **NFR-6 (Maintainability)** — Niche/layout/tema baru bisa ditambah lewat file kode tanpa migrasi DB.

## Out of scope

- WhatsApp Business API (kirim/terima pesan otomatis) — v1 hanya `wa.me` deep-link.
- AI page builder / generator otomatis konten.
- Marketplace template pihak ketiga / multi-vendor.
- Multi-bahasa UI (EN) — ditunda ke backlog.
- Aplikasi mobile native.
- Kolaborasi multi-user per situs / role granular dalam satu akun.
- Editor kode kustom (HTML/CSS mentah) oleh customer.
