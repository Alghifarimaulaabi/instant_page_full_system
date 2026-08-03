<!-- GENERATED from docs/core/ on 2026-07-28 by devpilot — do not hand-edit.
     Regenerate with /devpilot docs srs. -->
# Software Requirements Specification — Instan[page] Full System

| | |
|---|---|
| Version | 2 (generated 2026-07-28) |
| Source | docs/core/ |
| Status | Generated document |

## 1. Introduction

### 1.1 Purpose
Dokumen ini menspesifikasikan kebutuhan perangkat lunak untuk Instan[page] Full System — platform SaaS pembuat landing page untuk UMKM Indonesia. Dokumen ditujukan untuk tim pengembang (Frontend, Backend, UI/UX, QA, DevOps) dan pemangku kepentingan sebagai acuan implementasi yang dapat ditelusuri.

### 1.2 Scope
Sistem memungkinkan pemilik usaha membuat landing page melalui wizard 3 langkah (jenis usaha → layout → warna), menyuntingnya di editor visual (Puck), dan mempublikasikannya ke URL nyata (`instan.page/<slug>`) yang dirender SSR dari database. Termasuk dalam lingkup: autentikasi, manajemen akun & UU PDP, persistensi situs multi-user, pelacakan metadata media MinIO, pencatatan log aktivitas, publish dengan pre-publish slug edit, render publik SSR, dashboard klien, lead capture, pembayaran/langganan (Midtrans) dengan alur downgrade site selection, moderasi platform & takedown superadmin, situs marketing, dan custom domain (sub-fase akhir). Di luar lingkup: WhatsApp Business API, AI builder, marketplace, i18n EN, aplikasi mobile native, editor kode mentah.

### 1.3 Definitions & abbreviations
| Term | Meaning |
|---|---|
| ContentPack | Kumpulan teks awal landing page untuk satu niche (didefinisikan di kode) |
| Layout | Preset susunan section, universal lintas niche |
| Tema | Preset warna/font (token `--ip-*`), universal lintas niche |
| puckData | Struktur data JSON editor Puck (disimpan JSONB) |
| draftData / publishedData | Snapshot puckData saat diedit / saat dipublikasikan |
| Slug | Identifier URL publik situs (bisa diedit sebelum publish) |
| Plan gating | Pembatasan fitur/kuota berdasarkan paket langganan |
| Downgrade Selection | Alur pemilihan situs yang tetap online saat client menurunkan paket langganan |
| Superadmin | Administrator platform dengan hak akses moderasi & takedown situs |
| UU PDP | Undang-Undang Perlindungan Data Pribadi (UU No. 27 Tahun 2022) |
| MinIO | Object storage S3-compatible (self-host) |
| Media | Tabel metadata berkas gambar yang tersimpan di MinIO |
| ActivityLog | Tabel histori pencatatan aktivitas pengguna dan audit moderasi |

## 2. Overall description

### 2.1 Product perspective
Aplikasi Next.js 16 (App Router, `standalone`) berjalan sebagai Node service di belakang Nginx (TLS, reverse proxy, routing custom domain) pada VPS Debian. Data pada PostgreSQL via Prisma; gambar pada MinIO (disertai metadata di DB Media); pembayaran via Midtrans (Snap + webhook); email via SMTP. Jalur render halaman publik bersifat read-only dan terpisah dari jalur edit, dengan cache berbasis tag yang di-revalidate saat publish atau di-purge instant saat terjadi takedown moderasi. Diagram lengkap ada di `docs/core/architecture.md`.

### 2.2 User classes
- **Pemilik usaha (customer)** — membuat, menyunting slug & halaman, mempublikasikan landing page; menerima lead; mengelola akun & langganan.
- **Pengunjung halaman publik (visitor)** — membuka halaman cepat & mobile-friendly, menghubungi bisnis via WhatsApp/form booking.
- **Admin platform / Superadmin (internal)** — memantau akun, langganan, pembayaran, audit log aktivitas, serta memoderasi/men-suspend & takedown situs yang melanggar pedoman konten.

### 2.3 Operating environment
- **Runtime:** Next.js 16 + React 19 + Puck 0.20, Node service (systemd/PM2).
- **Data:** PostgreSQL 16 (Prisma), MinIO (gambar + DB Media metadata).
- **Proxy/TLS:** Nginx + Let's Encrypt (Certbot).
- **Integrasi:** Midtrans (payment), SMTP (email).
- **Environments:** development (Docker Compose lokal, Midtrans sandbox), staging (Midtrans sandbox), production (VPS Debian, Midtrans production, backup + monitoring).

### 2.4 Constraints
- Self-host penuh di VPS (tanpa Vercel/Supabase); tanpa vendor lock.
- Model publish wajib dynamic SSR + cache (bukan snapshot statis).
- Bahasa UI v1: Indonesia saja.
- Niche/layout/tema/ContentPack di kode, bukan data user.
- Payment hanya Midtrans; lead hanya `wa.me` (tanpa WA Business API).
- Kepatuhan hukum: UU PDP untuk ekspor data dan permohonan hapus akun.
- Keamanan: input divalidasi di boundary, query parameterized (Prisma), secret via env, otorisasi per-request, role superadmin terisolasi, output di-escape, webhook Midtrans diverifikasi signature.

## 3. Functional requirements

| ID | Requirement | Related feature |
|---|---|---|
| FR-1 | Registrasi & login email/password + Google (Auth.js), sesi persisten | Autentikasi & Akun |
| FR-2 | Wizard 3 langkah: jenis usaha → layout → tema warna | Wizard & Editor |
| FR-3 | Menyusun data Puck awal dari ContentPack + layout + tema | Wizard & Editor |
| FR-4 | Editor Puck (drag-drop, inline text, Site Settings global) + autosave draft ke DB | Wizard & Editor |
| FR-5 | Upload gambar ke object storage (MinIO) + pencatatan metadata di tabel `Media` | Wizard & Editor |
| FR-6 | Publish: pre-publish slug edit, validasi keunikan, modal konfirmasi, draft→published | Publish & Render |
| FR-7 | Render SSR `instan.page/<slug>` dari `publishedData`, cache + revalidate | Publish & Render |
| FR-8 | Kelola banyak situs: daftar, edit, preview, publish/unpublish, duplikat, arsip | Dashboard Klien |
| FR-9 | Form booking/kontak → Lead DB + notif email + tombol `wa.me` | Lead Capture |
| FR-10 | Lihat & ekspor (CSV) lead beserta status | Lead Capture |
| FR-11 | Langganan via Midtrans, webhook, aktivasi paket, invoice | Payment & Billing |
| FR-12 | Plan gating & Downgrade Selection (pilihan situs aktif saat downgrade) | Payment & Billing |
| FR-13 | Custom domain (CNAME/A), verifikasi + TLS otomatis (sub-fase akhir) | Custom Domain |
| FR-14 | Situs marketing (home, fitur, harga, about, faq, legal) | Situs Marketing |
| FR-15 | Admin platform (Superadmin): moderasi situs, suspend & instant takedown | Admin Moderasi |
| FR-16 | Manajemen akun: ubah email/password, hapus akun, ekspor data UU PDP | Autentikasi & Akun |

## 4. Non-functional requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-1 | Performa | Halaman publik LCP < 2.5s pada 4G; hit umum tidak menyentuh DB (cache by tag) |
| NFR-2 | Keamanan | Validasi input di boundary; Prisma parameterized; tanpa secret hardcoded; otorisasi per-request; escape output (XSS); verifikasi signature webhook Midtrans |
| NFR-3 | Ketersediaan | Uptime target 99% halaman publik; backup Postgres harian; halaman publik tetap tampil meski dashboard/editor down |
| NFR-4 | Responsif & aksesibilitas | Mobile-first; kontras teks WCAG AA; target sentuh ≥ 44px |
| NFR-5 | SEO | Meta title/description, Open Graph, robots/sitemap benar |
| NFR-6 | Maintainability | Niche/layout/tema baru via file kode tanpa migrasi DB |
| NFR-7 | Moderasi & Audit | Takedown oleh Superadmin berdampak instant pada cache SSR; histori aktivitas dicatat di `ActivityLog` |

## 5. External interfaces

### 5.1 User interface
Gaya visual friendly & professional; palet brand Deep Forest #12352A / Emerald #1E9E6A / Ivory #F7F4EC dengan Plus Jakarta Sans; color mode light; fully responsive, mobile-first. Terdapat dua sistem visual terpisah: shell aplikasi (dashboard, editor, panel admin) memakai palet brand, sedangkan halaman publik pelanggan memakai tema pilihan pelanggan (token `--ip-*`). Aksesibilitas: WCAG AA, target sentuh ≥ 44px, `aria-label` pada tombol ikon.

### 5.2 APIs
Route Handlers Next.js dengan envelope `{ success, data, error, meta }`. Endpoint utama:
- Auth: `/api/auth/*`
- User Account & UU PDP: `PATCH /api/user/email`, `PATCH /api/user/password`, `POST /api/user/export-data`, `POST /api/user/delete-request`
- Sites & Publish: `GET /api/sites/check-slug`, `POST/GET /api/sites`, `GET/PUT /api/sites/:id`, `POST /api/sites/:id/publish`
- Media & ActivityLog: `POST /api/uploads`, `GET /api/sites/:id/media`, `DELETE /api/media/:id`, `GET /api/activity-logs`
- Leads: `POST /api/leads`, `GET /api/sites/:id/leads`, `PATCH /api/leads/:id`
- Billing & Downgrade: `POST /api/billing/checkout`, `POST /api/billing/downgrade-selection`, `POST /api/webhooks/midtrans`
- Admin Moderasi: `GET /api/admin/sites`, `POST /api/admin/sites/:id/suspend`, `POST /api/admin/sites/:id/unsuspend`

## 6. Data requirements

PostgreSQL via Prisma; `puckData` disimpan sebagai JSONB. Entitas inti:

```mermaid
erDiagram
    USER ||--o{ SITE : owns
    USER ||--o{ SUBSCRIPTION : has
    USER ||--o{ ACTIVITY_LOG : logs
    SITE ||--o{ LEAD : receives
    SITE ||--o{ MEDIA : stores
    SITE ||--o| CUSTOM_DOMAIN : maps
    SUBSCRIPTION ||--o{ INVOICE : bills
```

- **User** — akun (email, passwordHash, role: user/superadmin, deletionRequestedAt) + tabel Auth.js.
- **Site** — `slug`, `title`, `status` (draft, published, archived, offline_downgraded, suspended), `suspendedReason`, `suspendedAt`, `draftData`, `publishedData`, timestamps.
- **Media** — metadata berkas di MinIO (filename, originalName, url, mimeType, size, uploadedAt).
- **ActivityLog** — catatan riwayat aktivitas & moderasi (userId, activity, details, createdAt).
- **Lead** — submission form publik (name, phone, message, payload, status).
- **Subscription / Invoice** — paket & pembayaran Midtrans.
- **CustomDomain** — pemetaan domain + status verifikasi.

Detail kolom, constraint, dan migration log di `docs/core/database.md`.
