# Backlog

<!-- Fitur yang ditunda. Setiap entri menyimpan analisis dampaknya agar promosi nanti mulai dari kerja yang sudah ada — tetapi analisis WAJIB divalidasi ulang terhadap core docs terkini sebelum dieksekusi. -->

## BL-1 — Dukungan multi-bahasa UI (Indonesia + English)

- **Date deferred:** 2026-07-24
- **Status:** deferred
- **Description:** Prototype `instanpage_themes-main` punya toggle ID/EN di seluruh halaman. v1 fokus Indonesia saja. Tunda i18n penuh (aplikasi + halaman publik) ke fase berikutnya.

### Impact analysis (saved 2026-07-24)

| Affected doc | Section | Change |
|---|---|---|
| requirements.md | FR baru | i18n UI & konten halaman |
| design.md | Tone & copy | dua bahasa |
| features.md | Modul baru | i18n |

**Estimated mandays delta:** ~8 (FE 4, BE 2, UI/UX 1, QA 1)

## BL-2 — Dark mode untuk shell aplikasi

- **Date deferred:** 2026-07-24
- **Status:** deferred
- **Description:** Prototype punya light/dark. v1 aplikasi fokus light. Tunda dark mode dashboard/marketing.

### Impact analysis (saved 2026-07-24)

| Affected doc | Section | Change |
|---|---|---|
| design.md | Color mode | tambah dark tokens |
| features.md | — | delta kecil per modul UI |

**Estimated mandays delta:** ~4 (FE 3, UI/UX 1)

## BL-3 — WhatsApp Business API (kirim/terima otomatis)

- **Date deferred:** 2026-07-24
- **Status:** deferred
- **Description:** v1 hanya `wa.me` deep-link. Integrasi WA Business API (provider) untuk notifikasi/auto-reply ditunda.

### Impact analysis (saved 2026-07-24)

| Affected doc | Section | Change |
|---|---|---|
| api-contract.md | Endpoints | webhook WA + kirim pesan |
| database.md | Tables | log pesan |
| features.md | Modul Lead | integrasi WA |

**Estimated mandays delta:** ~10 (BE 7, FE 2, QA 1)
