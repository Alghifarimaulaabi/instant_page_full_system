# Features & Estimates

> Mandays adalah estimasi perencanaan ("seolah dikerjakan tim per divisi"),
> bukan komitmen. Divisi: Frontend (FE), Backend (BE), UI/UX, QA, DevOps.

## Module: Fondasi & Infrastruktur

| Feature | Description | Priority | FE md | BE md | UI/UX md | QA md | DevOps md | Total |
|---|---|---|---|---|---|---|---|---|
| Seed repo dari instant-page | Salin fondasi Next.js + Puck ke `instanpage-full-system`, rapikan struktur | must | 1 | 1 | 0 | 0 | 1 | 3 |
| Unify design tokens | Petakan `--ip-*` ke palet ivory/forest/emerald + Plus Jakarta Sans | must | 2 | 0 | 2 | 0 | 0 | 4 |
| Env & config | `.env` schema, konfigurasi Prisma/MinIO/Midtrans, production hygiene | must | 0 | 1 | 0 | 0 | 1 | 2 |

## Module: Autentikasi & Akun

| Feature | Description | Priority | FE md | BE md | UI/UX md | QA md | DevOps md | Total |
|---|---|---|---|---|---|---|---|---|
| Auth.js setup | Email/password + Google, adapter Prisma, sesi | must | 1 | 3 | 0 | 1 | 0 | 5 |
| Halaman auth | Login, register, forgot/reset, verifikasi email | must | 3 | 1 | 1 | 1 | 0 | 6 |
| Guard & sesi | Middleware proteksi rute dashboard/editor | must | 1 | 1 | 0 | 1 | 0 | 3 |

## Module: Persistensi Situs (DB)

| Feature | Description | Priority | FE md | BE md | UI/UX md | QA md | DevOps md | Total |
|---|---|---|---|---|---|---|---|---|
| Skema Prisma inti | User/Site + migrasi | must | 0 | 2 | 0 | 0 | 0 | 2 |
| Site CRUD API | create/list/get/update(draft autosave) | must | 1 | 3 | 0 | 1 | 0 | 5 |
| Otorisasi kepemilikan | User hanya akses situs miliknya | must | 0 | 1 | 0 | 1 | 0 | 2 |

## Module: Wizard & Editor

| Feature | Description | Priority | FE md | BE md | UI/UX md | QA md | DevOps md | Total |
|---|---|---|---|---|---|---|---|---|
| Wizard multi-situs | Wizard 3 langkah membuat Site baru via API | must | 2 | 1 | 1 | 1 | 0 | 5 |
| Editor ↔ DB | Load `draftData`, autosave debounced ke DB per situs | must | 3 | 1 | 0 | 1 | 0 | 5 |
| Upload gambar ke MinIO | Ganti dataURL; field image upload → object storage | must | 2 | 2 | 0 | 1 | 1 | 6 |
| Perluasan niche/tema | Tambah ContentPack & tema di luar klinik | should | 1 | 0 | 2 | 0 | 0 | 3 |

## Module: Publish & Render Publik

| Feature | Description | Priority | FE md | BE md | UI/UX md | QA md | DevOps md | Total |
|---|---|---|---|---|---|---|---|---|
| Publish flow | draft→published, slug unik, revalidate | must | 1 | 2 | 0 | 1 | 0 | 4 |
| Render SSR publik | Route `<slug>` render `<Render>` Puck + cache by tag | must | 2 | 3 | 0 | 1 | 0 | 6 |
| SEO & meta | title/description/OG/robots/sitemap | must | 1 | 1 | 1 | 0 | 0 | 3 |

## Module: Dashboard Klien

| Feature | Description | Priority | FE md | BE md | UI/UX md | QA md | DevOps md | Total |
|---|---|---|---|---|---|---|---|---|
| Shell dashboard | Sidebar + drawer, overview metrik | must | 3 | 1 | 2 | 1 | 0 | 7 |
| Manajemen situs | List/filter + aksi edit/preview/publish/duplicate/archive | must | 3 | 2 | 1 | 1 | 0 | 7 |
| Settings akun | Profil & default bisnis | should | 2 | 1 | 1 | 0 | 0 | 4 |

## Module: Lead Capture

| Feature | Description | Priority | FE md | BE md | UI/UX md | QA md | DevOps md | Total |
|---|---|---|---|---|---|---|---|---|
| Form submit publik | `POST /api/leads` + validasi + rate-limit | must | 1 | 2 | 0 | 1 | 0 | 4 |
| Notif email + wa.me | Email ke pemilik, tombol balas wa.me | must | 1 | 2 | 0 | 1 | 0 | 4 |
| Leads dashboard | List/filter/status + export CSV | must | 2 | 1 | 1 | 1 | 0 | 5 |

## Module: Payment & Billing (Midtrans)

| Feature | Description | Priority | FE md | BE md | UI/UX md | QA md | DevOps md | Total |
|---|---|---|---|---|---|---|---|---|
| Plans & gating | Definisi paket + batas kuota situs | must | 1 | 2 | 1 | 1 | 0 | 5 |
| Midtrans Snap | Checkout + Snap token | must | 2 | 3 | 0 | 1 | 1 | 7 |
| Webhook & invoice | Verifikasi signature, idempoten, aktivasi langganan | must | 0 | 3 | 0 | 2 | 1 | 6 |
| Billing dashboard | Status paket, invoice, upgrade | must | 2 | 1 | 1 | 0 | 0 | 4 |

## Module: Situs Marketing

| Feature | Description | Priority | FE md | BE md | UI/UX md | QA md | DevOps md | Total |
|---|---|---|---|---|---|---|---|---|
| Port halaman marketing | home, fitur, harga, about, faq, legal ke Next.js | should | 4 | 1 | 3 | 1 | 0 | 9 |

## Module: Custom Domain (sub-fase akhir)

| Feature | Description | Priority | FE md | BE md | UI/UX md | QA md | DevOps md | Total |
|---|---|---|---|---|---|---|---|---|
| Domain mapping & verifikasi | Model + verifikasi DNS (CNAME/TXT) | could | 2 | 3 | 1 | 1 | 1 | 8 |
| Middleware routing domain | Resolve domain → situs saat render | could | 1 | 2 | 0 | 1 | 0 | 4 |
| Otomasi TLS on-demand | Terbit/renew sertifikat custom domain | could | 0 | 1 | 0 | 1 | 4 | 6 |

## Module: Deploy & Hardening

| Feature | Description | Priority | FE md | BE md | UI/UX md | QA md | DevOps md | Total |
|---|---|---|---|---|---|---|---|---|
| Setup VPS + Nginx | Debian, Nginx, systemd/PM2, TLS domain utama | must | 0 | 1 | 0 | 0 | 4 | 5 |
| Backup & monitoring | pg_dump harian, MinIO backup, uptime/log | must | 0 | 1 | 0 | 1 | 3 | 5 |
| Security review & E2E | Audit boundary, otorisasi, E2E alur inti | must | 1 | 2 | 0 | 4 | 1 | 8 |

## Totals

| Division | Total mandays |
|---|---|
| Frontend | 65 |
| Backend | 66 |
| UI/UX | 26 |
| QA | 34 |
| DevOps | 24 |
| **Grand total** | **215** |
