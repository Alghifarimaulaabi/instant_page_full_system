# Instan[page] Full System — Panduan Dokumentasi

Dokumen ini untuk **AI Agent atau siapa pun** yang mengerjakan implementasi
Instan[page] Full System — tidak terikat tool/skill tertentu. Baca ini dulu
sebelum menulis kode apa pun.

## Struktur

- **`docs/core/`** — sumber kebenaran utama (source of truth). Semua keputusan
  implementasi merujuk ke sini, bukan ke ingatan/asumsi.
  - `config.md` — konfigurasi proyek + **decision log** — baca ini duluan.
  - `requirements.md` — tujuan, user, functional & non-functional requirements, out of scope.
  - `features.md` — daftar fitur per modul + estimasi manday per divisi (figur perencanaan).
  - `tech-stack.md` — pilihan teknologi + alasan + alternatif yang ditolak.
  - `architecture.md` — diagram sistem, komponen, environment, catatan skalabilitas.
  - `design.md` — arah UI/UX, palet warna, tipografi, aksesibilitas, terminologi wajib.
  - `database.md` — ERD, tabel, dan migration log.
  - `api-contract.md` — konvensi API, daftar endpoint, dan payload.
  - `phases.md` — **execution plan**: fase & task bernomor, dependency-aware.
  - `backlog.md` — item yang ditunda beserta analisis dampaknya.
- **`docs/formal/`** — dokumen presentasi (PRD/SRS/gantt) diturunkan dari
  `core/` untuk stakeholder/manusia — bukan working source, jangan diedit
  langsung (edit `core/` lalu regenerate lewat `/devpilot docs`).

## Cara kerja yang diharapkan

1. Baca `core/config.md` (decision log) dan `core/requirements.md` dulu untuk
   memahami konteks & keputusan yang sudah diambil.
2. Kerjakan `core/phases.md` **berurutan**. Jangan lompat fase kecuali
   dependency-nya sudah terpenuhi.
3. Centang (`- [x]`) task di `phases.md` **segera** setelah selesai — jangan
   menumpuk update di akhir fase.
4. Buat 1 commit git per fase yang selesai, referensikan nomor fase di pesan
   commit (mis. `feat: phase 3 — wizard + editor DB`).
5. Sebelum mengedit file sumber apa pun, **baca file aktualnya dulu** — dokumen
   ini navigasi, bukan pengganti kode.
6. Kalau menemukan kebutuhan baru atau ambiguitas yang tidak terjawab dokumen
   ini: jangan berasumsi diam-diam. Catat ke `backlog.md` (jika ditunda) atau
   tanyakan ke pemilik proyek, lalu **update dokumen `core/` yang relevan**.

## Catatan penting

- **Fondasi kode = `instant-page`** (Next.js 16 + Puck). Prototype
  `instanpage_themes-main` hanya **referensi desain** marketing + dashboard,
  bukan basis kode yang dilanjutkan. Kode akhirnya tinggal di
  `instanpage-full-system`.
- **`instan.page/<slug>` bukan jalur literal file** — itu rute SSR dinamis yang
  membaca `publishedData` dari Postgres. Jangan bikin file statis per situs.
- **Dua sistem visual berbeda**: shell aplikasi (marketing/dashboard/editor)
  memakai palet brand ivory/forest/emerald; halaman publik pelanggan memakai
  tema yang dipilih pelanggan lewat wizard — jangan campur.
- **Niche/layout/tema/ContentPack ada di kode, bukan data user.** Menambah niche
  = menambah file, bukan migrasi DB.
- **Batas v1**: tanpa WhatsApp Business API (hanya `wa.me`), tanpa i18n EN,
  tanpa AI builder. Payment via **Midtrans** (bukan Stripe). Custom domain =
  sub-fase terakhir.
