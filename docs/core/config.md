<!-- devpilot-config -->
# Project Configuration

| Key | Value |
|---|---|
| Project name | Instan[page] Full System |
| Project type | Web app (SaaS) |
| Document language | Indonesian |
| Docs folder | docs |
| Created | 2026-07-24 |
| devpilot version | 0.1.0 |

## Divisions

- Frontend
- Backend
- UI/UX
- QA
- DevOps

## Stack summary

Next.js 16 (App Router, standalone) + React 19 + Puck 0.20 + Tailwind 4 + Prisma + PostgreSQL, storage MinIO (S3-compatible), payment Midtrans, di-deploy self-host di VPS Debian + Nginx.

## Active documents

| Document | Active | Note |
|---|---|---|
| requirements.md | yes | |
| features.md | yes | |
| tech-stack.md | yes | |
| architecture.md | yes | |
| design.md | yes | Produk punya UI (marketing, dashboard, editor, halaman publik). |
| database.md | yes | Postgres via Prisma. |
| api-contract.md | yes | Route Handlers Next.js + webhook Midtrans. |
| phases.md | yes | |
| backlog.md | yes | |

## Decision log

<!-- Append-only. Setiap keputusan penting dicatat di sini dengan tanggal. -->

| Tanggal | Keputusan | Alasan |
|---|---|---|
| 2026-07-24 | Fondasi kode = project `instant-page` (Next.js 16 + Puck 0.20). Prototype `instanpage_themes-main` (HTML statis) dipakai sebagai referensi desain marketing + dashboard, bukan dilanjutkan. | `instant-page` sudah punya arsitektur wizard + Puck yang bersih; themes hanya mock localStorage. |
| 2026-07-24 | Kode full-system tinggal di direktori `instanpage-full-system`. Phase 1 menyalin/seed fondasi dari `instant-page`. | Direktori utama proyek yang disepakati. |
| 2026-07-24 | Backend: Next.js + Prisma + PostgreSQL (bukan Supabase). Auth via Auth.js (email + Google). | Tanpa vendor lock, cocok untuk self-host VPS. |
| 2026-07-24 | Storage gambar: MinIO (S3-compatible, self-host) menggantikan `dataURL` inline yang membengkakkan puckData. | Skalabilitas & ukuran payload editor. |
| 2026-07-24 | Deploy: VPS Debian + Nginx (reverse proxy + TLS Let's Encrypt/Certbot), Next.js `standalone` di systemd/PM2. Bukan Vercel. | Keputusan infrastruktur pemilik. |
| 2026-07-24 | Model publish: **dynamic SSR** — route Next.js baca `publishedData` (puckData JSON) dari Postgres, render `<Render>` Puck di server, di-cache & revalidate saat publish. | Selalu konsisten, SEO baik, satu jalur kode. |
| 2026-07-24 | Skema URL: path `instan.page/<slug>` + custom domain (CNAME/A ke VPS, TLS otomatis). Custom domain = sub-fase terakhir v1. | Mulai sederhana, custom domain butuh otomasi TLS. |
| 2026-07-24 | Payment: Midtrans (pasar Indonesia, QRIS/VA/e-wallet), model langganan/paket. | Target UMKM Indonesia. |
| 2026-07-24 | Lead: form booking → API → simpan Lead DB + notif email pemilik + tombol balas `wa.me`. Tanpa WhatsApp Business API di v1. | Cukup untuk konversi awal, tanpa integrasi berat. |
| 2026-07-24 | Design system disatukan ke palet `themes`: ivory/forest/emerald + Plus Jakarta Sans. Token `--ip-*` dari `instant-page` dipetakan ke palet ini. | Konsisten dengan identitas brand marketing. |
| 2026-07-24 | Bahasa UI v1: Indonesia saja. Dukungan EN masuk backlog (meski prototype themes punya ID/EN). | Fokus pasar & percepatan v1. |
| 2026-07-24 | Niche/layout/tema/ContentPack didefinisikan di **kode**, bukan data user. Menambah niche = menambah file, bukan migrasi DB. | Menjaga model data user tetap sederhana. |
