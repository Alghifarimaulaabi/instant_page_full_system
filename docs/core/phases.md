# Execution Phases

<!-- Status: pending / in progress / done.
     Centang task SEGERA saat selesai, jangan dibatch.
     Setiap fase selesai dapat 1 commit checkpoint. -->

## Overview

| Phase | Name | Status | Checkpoint commit |
|---|---|---|---|
| 1 | Fondasi proyek & design system | done | completed |
| 2 | Database, Auth, Audit Log & Manajemen Akun | done | completed |
| 3 | Wizard + Editor terintegrasi DB & Media | done | completed |
| 4 | Publish flow (pre-publish slug edit) & SSR publik | pending | |
| 5 | Dashboard klien, Settings UU PDP & Admin Moderasi | pending | |
| 6 | Lead capture | pending | |
| 7 | Payment, billing & Downgrade Selection | pending | |
| 8 | Situs marketing | pending | |
| 9 | Custom domain | pending | |
| 10 | Deploy VPS, Moderasi hardening & E2E | pending | |

## Phase 1 — Fondasi proyek & design system `[done]`

**Goal:** Repo full-system berjalan dengan fondasi Next.js + Puck dari `instant-page` dan design token brand yang disatukan.
**Depends on:** —

- [x] 1.1 Seed `instanpage-full-system` dari `instant-page` (Next.js 16, Puck config, wizard, domain layer); pastikan `next dev` & `next build` jalan
- [x] 1.2 `git init` + commit awal + `.gitignore`
- [x] 1.3 Petakan token `--ip-*` ke palet ivory/forest/emerald + Plus Jakarta Sans di `globals.css`
- [x] 1.4 Siapkan `.env.example` (DATABASE_URL, AUTH_*, MINIO_*, MIDTRANS_*) dan dokumentasi variabel
- [x] 1.5 Production hygiene: exclude docs/, CLAUDE.md, AGENTS.md, .claude/ dari build/deploy (bukan via .gitignore)
- [x] 1.6 Docker Compose lokal untuk Postgres + MinIO (dev)

<<<<<<< HEAD
## Phase 2 — Database, Auth & persistensi situs `[done]`
=======
## Phase 2 — Database, Auth, Audit Log & Manajemen Akun `[done]`
>>>>>>> origin/bagian-renri

**Goal:** User bisa daftar/login; Site, Media, & ActivityLog tersimpan di Postgres; API manajemen akun & UU PDP aktif.
**Depends on:** Phase 1

<<<<<<< HEAD
- [ ✔ ] 2.1 Prisma schema: User + tabel Auth.js (Account/Session/VerificationToken) + Site; migrasi awal
- [ ✔ ] 2.2 Integrasi Auth.js (email/password + Google, adapter Prisma)
- [ ✔ ] 2.3 Halaman login/register/forgot/reset + verifikasi email
- [ ✔ ] 2.4 Middleware guard rute `/dashboard` & `/editor`
- [ ✔ ] 2.5 Site API: `POST /api/sites`, `GET /api/sites`, `GET/PUT /api/sites/:id` dengan validasi (Zod) + cek kepemilikan
- [ ✔ ] 2.6 Test: otorisasi (user tak bisa akses situs orang lain), alur auth
=======
- [x] 2.1 Prisma schema: User (role, deletionRequestedAt) + Auth.js + Site (status offline/suspended) + Media + ActivityLog; migrasi awal
- [x] 2.2 Integrasi Auth.js (email/password + Google, adapter Prisma, peran Superadmin)
- [x] 2.3 Halaman login/register/forgot/reset + verifikasi email
- [x] 2.4 Middleware guard rute `/dashboard`, `/editor`, dan `/admin`
- [x] 2.5 Site API: `POST /api/sites`, `GET /api/sites`, `GET/PUT /api/sites/:id` dengan validasi (Zod) + cek kepemilikan
- [x] 2.6 Endpoint Manajemen Akun & UU PDP: `PATCH /api/user/email`, `PATCH /api/user/password`, `POST /api/user/export-data`, `POST /api/user/delete-request` (FR-16)
- [x] 2.7 Interceptor pencatat aktivitas ke `ActivityLog` (daffa.md)
- [x] 2.8 Test: otorisasi, alur auth, ekspor data PDP, logger aktivitas
>>>>>>> origin/bagian-renri

## Phase 3 — Wizard + Editor terintegrasi DB & Media `[done]`

**Goal:** Wizard membuat Site; editor Puck memuat & autosave draft; upload gambar tersimpan di MinIO + tercatat di tabel Media.
**Depends on:** Phase 2

- [x] 3.1 Wizard membuat Site via `POST /api/sites` (bukan hanya zustand lokal)
- [x] 3.2 Editor memuat `draftData` dari DB & autosave debounced via `PUT /api/sites/:id`
- [x] 3.3 Upload gambar `POST /api/uploads` → MinIO + buat record di tabel `Media` (daffa.md); ganti dataURL inline
- [x] 3.4 API `GET /api/sites/:id/media` & `DELETE /api/media/:id` untuk manajemen media
- [x] 3.5 Indikator status simpan + penanganan error autosave
- [x] 3.6 Test: buat→edit→upload media→reload konsisten dari DB

## Phase 4 — Publish flow (pre-publish slug edit) & SSR publik `[pending]`

**Goal:** Modal pre-publish slug editor + konfirmasi; halaman live di `instan.page/<slug>` dari `publishedData` dengan cache & revalidate tag.
**Depends on:** Phase 3

- [ ] 4.1 Endpoint `GET /api/sites/check-slug` untuk validasi ketersediaan slug real-time
- [ ] 4.2 Modal pre-publish di Editor & Dashboard: form edit slug, validasi unik, dan dialog konfirmasi publikasi (FR-6)
- [ ] 4.3 `POST /api/sites/:id/publish` (draft→published, slug kustom, catat `ActivityLog`, `revalidateTag`)
- [ ] 4.4 Route publik `app/[slug]/page.tsx` render `<Render>` Puck dari `publishedData` (cache by tag)
- [ ] 4.5 Guard SSR: not-found untuk slug tak dikenal / status non-published (`draft`, `offline_downgraded`); pesan takedown khusus untuk status `suspended` (FR-15 & NFR-7)
- [ ] 4.6 SEO: metadata dinamis, Open Graph, `robots`, sitemap
- [ ] 4.7 Unpublish + revalidate
- [ ] 4.8 Test: edit slug→konfirmasi publish→akses publik→edit→republish→cache ter-refresh

## Phase 5 — Dashboard klien, Settings UU PDP & Admin Moderasi `[pending]`

**Goal:** Dashboard mengelola situs & akun; Panel Superadmin untuk memoderasi & takedown situs melanggar aturan.
**Depends on:** Phase 4

- [ ] 5.1 Port shell dashboard dari `instanpage_themes-main` ke Next.js (sidebar + drawer)
- [ ] 5.2 Overview: metrik ringkas + daftar situs terbaru
- [ ] 5.3 Manajemen situs: list/filter + aksi edit/preview/publish/unpublish/duplicate/archive
- [ ] 5.4 Settings akun: ganti email, ganti password, ekspor data JSON/ZIP UU PDP, permohonan hapus akun (FR-16)
- [ ] 5.5 Panel Admin Moderasi Superadmin (`/admin`): daftar seluruh situs, aksi suspend/unsuspend + instant takedown & cache purge (FR-15 & NFR-7)
- [ ] 5.6 Viewer `ActivityLog` di dashboard admin
- [ ] 5.7 Test: aksi situs, pembaruan akun, moderasi superadmin takedown

## Phase 6 — Lead capture `[pending]`

**Goal:** Form booking di halaman publik menghasilkan Lead + notifikasi.
**Depends on:** Phase 4 (form ada di halaman publik), Phase 5 (tampil di dashboard)

- [ ] 6.1 Tabel Lead + migrasi
- [ ] 6.2 `POST /api/leads` (publik) + validasi + rate-limit/anti-spam
- [ ] 6.3 Notifikasi email ke pemilik (SMTP/Nodemailer) + tombol balas `wa.me`
- [ ] 6.4 Leads dashboard: list/filter/update status + export CSV
- [ ] 6.5 Test: submit→tersimpan→notif→muncul di dashboard

## Phase 7 — Payment, billing & Downgrade Selection `[pending]`

**Goal:** Langganan berbayar via Midtrans, plan gating, dan alur pemilihan situs tetap online saat downgrade.
**Depends on:** Phase 5

- [ ] 7.1 Tabel Subscription + Invoice + definisi paket (starter/growth/pro) & aturan kuota
- [ ] 7.2 `POST /api/billing/checkout` → Snap token Midtrans
- [ ] 7.3 `POST /api/webhooks/midtrans` (verifikasi signature, idempoten) → aktivasi langganan + invoice
- [ ] 7.4 Plan gating: batasi jumlah situs/publish sesuai paket
- [ ] 7.5 Alur & UI Downgrade Site Selector (`POST /api/billing/downgrade-selection`): prompt user memilih situs yang tetap `online` saat downgrade, situs selebihnya menjadi `offline_downgraded` (FR-12)
- [ ] 7.6 Billing dashboard: status paket, invoice, upgrade/downgrade modal UI
- [ ] 7.7 Test: sandbox bayar→webhook→paket aktif→downgrade workflow→gating benar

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

## Phase 10 — Deploy VPS, Moderasi hardening & E2E `[pending]`

**Goal:** Produksi stabil, aman, ter-backup di VPS Debian + Nginx dengan uji E2E lengkap.
**Depends on:** Phase 7 (fitur inti & moderasi lengkap)

- [ ] 10.1 Provision VPS Debian: Node, Nginx, Postgres, MinIO; Next.js `standalone` via systemd/PM2
- [ ] 10.2 Nginx reverse proxy + TLS Certbot domain utama + hardening header
- [ ] 10.3 Backup Postgres harian + backup MinIO + restore drill
- [ ] 10.4 Monitoring/logging (uptime, error, activity log) + rate limiting
- [ ] 10.5 Security review menyeluruh (boundary input, otorisasi role superadmin, secret, XSS, webhook)
- [ ] 10.6 E2E alur inti: daftar→wizard→edit→pre-publish slug edit→publish→suspend takedown test→downgrade test→lead→billing
