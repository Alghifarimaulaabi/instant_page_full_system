# Execution Phases

<!-- Status: pending / in progress / done.
     Centang task SEGERA saat selesai, jangan dibatch.
     Setiap fase selesai dapat 1 commit checkpoint. -->

## Overview

| Phase | Name | Status | Checkpoint commit |
|---|---|---|---|
| 1 | Fondasi proyek & design system | pending | |
| 2 | Database, Auth & persistensi situs | pending | |
| 3 | Wizard + Editor terintegrasi DB | pending | |
| 4 | Publish & render publik (SSR) | pending | |
| 5 | Dashboard klien | pending | |
| 6 | Lead capture | pending | |
| 7 | Payment & billing (Midtrans) | pending | |
| 8 | Situs marketing | pending | |
| 9 | Custom domain | pending | |
| 10 | Deploy VPS & hardening | pending | |

## Phase 1 — Fondasi proyek & design system `[pending]`

**Goal:** Repo full-system berjalan dengan fondasi Next.js + Puck dari `instant-page` dan design token brand yang disatukan.
**Depends on:** —

- [ ✔ ] 1.1 Seed `instanpage-full-system` dari `instant-page` (Next.js 16, Puck config, wizard, domain layer); pastikan `next dev` & `next build` jalan
- [ ✔ ] 1.2 `git init` + commit awal + `.gitignore`
- [ ✔ ] 1.3 Petakan token `--ip-*` ke palet ivory/forest/emerald + Plus Jakarta Sans di `globals.css`
- [ ✔ ] 1.4 Siapkan `.env.example` (DATABASE_URL, AUTH_*, MINIO_*, MIDTRANS_*) dan dokumentasi variabel
- [ ✔ ] 1.5 Production hygiene: exclude docs/, CLAUDE.md, AGENTS.md, .claude/ dari build/deploy (bukan via .gitignore)
- [ ] 1.6 Docker Compose lokal untuk Postgres + MinIO (dev)

## Phase 2 — Database, Auth & persistensi situs `[done]`

**Goal:** User bisa daftar/login; Site tersimpan di Postgres dengan otorisasi kepemilikan.
**Depends on:** Phase 1

- [ ✔ ] 2.1 Prisma schema: User + tabel Auth.js (Account/Session/VerificationToken) + Site; migrasi awal
- [ ✔ ] 2.2 Integrasi Auth.js (email/password + Google, adapter Prisma)
- [ ✔ ] 2.3 Halaman login/register/forgot/reset + verifikasi email
- [ ✔ ] 2.4 Middleware guard rute `/dashboard` & `/editor`
- [ ✔ ] 2.5 Site API: `POST /api/sites`, `GET /api/sites`, `GET/PUT /api/sites/:id` dengan validasi (Zod) + cek kepemilikan
- [ ✔ ] 2.6 Test: otorisasi (user tak bisa akses situs orang lain), alur auth

## Phase 3 — Wizard + Editor terintegrasi DB `[pending]`

**Goal:** Wizard membuat Site nyata; editor Puck memuat & autosave draft ke DB; gambar ke MinIO.
**Depends on:** Phase 2

- [ ] 3.1 Wizard membuat Site via `POST /api/sites` (bukan hanya zustand lokal)
- [ ] 3.2 Editor memuat `draftData` dari DB & autosave debounced via `PUT /api/sites/:id`
- [ ] 3.3 `POST /api/uploads` → MinIO; ganti field image dataURL dengan URL storage
- [ ] 3.4 Indikator status simpan + penanganan error autosave
- [ ] 3.5 Test: buat→edit→reload konsisten dari DB

## Phase 4 — Publish & render publik (SSR) `[pending]`

**Goal:** Halaman live di `instan.page/<slug>` dari `publishedData`, dengan cache & revalidate.
**Depends on:** Phase 3

- [ ] 4.1 `POST /api/sites/:id/publish` (draft→published, slug unik, `revalidateTag`)
- [ ] 4.2 Route publik `app/[slug]/page.tsx` render `<Render>` Puck dari `publishedData` (cache by tag)
- [ ] 4.3 Guard: not-found untuk slug tak dikenal / status non-published; preview terautentikasi untuk draft
- [ ] 4.4 SEO: metadata dinamis, Open Graph, `robots`, sitemap
- [ ] 4.5 Unpublish + revalidate
- [ ] 4.6 Test: publish→akses publik→edit→republish→cache ter-refresh

## Phase 5 — Dashboard klien `[pending]`

**Goal:** Dashboard nyata (dari DB) untuk mengelola banyak situs.
**Depends on:** Phase 4

- [ ] 5.1 Port shell dashboard dari `instanpage_themes-main` ke Next.js (sidebar + drawer)
- [ ] 5.2 Overview: metrik ringkas + daftar situs terbaru
- [ ] 5.3 Manajemen situs: list/filter + aksi edit/preview/publish/unpublish/duplicate/archive (API pendukung)
- [ ] 5.4 Settings akun & default bisnis
- [ ] 5.5 Test: aksi situs & konsistensi state

## Phase 6 — Lead capture `[pending]`

**Goal:** Form booking di halaman publik menghasilkan Lead + notifikasi.
**Depends on:** Phase 4 (form ada di halaman publik), Phase 5 (tampil di dashboard)

- [ ] 6.1 Tabel Lead + migrasi
- [ ] 6.2 `POST /api/leads` (publik) + validasi + rate-limit/anti-spam
- [ ] 6.3 Notifikasi email ke pemilik (SMTP/Nodemailer) + tombol balas `wa.me`
- [ ] 6.4 Leads dashboard: list/filter/update status + export CSV
- [ ] 6.5 Test: submit→tersimpan→notif→muncul di dashboard

## Phase 7 — Payment & billing (Midtrans) `[pending]`

**Goal:** Langganan berbayar via Midtrans dengan plan gating.
**Depends on:** Phase 5

- [ ] 7.1 Tabel Subscription + Invoice + definisi paket (starter/growth/pro) & aturan kuota
- [ ] 7.2 `POST /api/billing/checkout` → Snap token Midtrans
- [ ] 7.3 `POST /api/webhooks/midtrans` (verifikasi signature, idempoten) → aktivasi langganan + invoice
- [ ] 7.4 Plan gating: batasi jumlah situs/publish sesuai paket
- [ ] 7.5 Billing dashboard: status paket, invoice, upgrade
- [ ] 7.6 Test: sandbox bayar→webhook→paket aktif→gating benar

## Phase 8 — Situs marketing `[pending]`

**Goal:** Halaman produk publik (home, fitur, harga, about, faq, legal).
**Depends on:** Phase 1 (design system)

- [ ] 8.1 Port halaman marketing dari prototype ke Next.js dengan design system terpadu
- [ ] 8.2 Hubungkan CTA ke alur auth/wizard
- [ ] 8.3 SEO halaman marketing
- [ ] 8.4 Test responsif mobile/desktop

## Phase 9 — Custom domain `[pending]`

**Goal:** Pelanggan memasang domain sendiri dengan TLS otomatis.
**Depends on:** Phase 4

- [ ] 9.1 Tabel CustomDomain + API daftar/verifikasi (CNAME/TXT)
- [ ] 9.2 Middleware resolve domain → Site saat render publik
- [ ] 9.3 Otomasi penerbitan/renew TLS on-demand (Certbot/Caddy sidecar) + konfigurasi Nginx
- [ ] 9.4 UI pengaturan domain di dashboard + status verifikasi
- [ ] 9.5 Test: domain uji→verifikasi→TLS→render pada domain

## Phase 10 — Deploy VPS & hardening `[pending]`

**Goal:** Produksi stabil, aman, ter-backup di VPS Debian + Nginx.
**Depends on:** Phase 7 (fitur inti lengkap)

- [ ] 10.1 Provision VPS Debian: Node, Nginx, Postgres, MinIO; Next.js `standalone` via systemd/PM2
- [ ] 10.2 Nginx reverse proxy + TLS Certbot domain utama + hardening header
- [ ] 10.3 Backup Postgres harian + backup MinIO + restore drill
- [ ] 10.4 Monitoring/logging (uptime, error) + rate limiting
- [ ] 10.5 Security review menyeluruh (boundary input, otorisasi, secret, XSS, webhook)
- [ ] 10.6 E2E alur inti: daftar→wizard→edit→publish→lead→billing
