# API Contract

> Diimplementasikan sebagai Next.js Route Handlers (`app/api/**/route.ts`). Otorisasi: user biasa hanya boleh mengakses resource miliknya (cek `userId` dari sesi Auth.js). Endpoint Superadmin memeriksa `role === 'superadmin'`.

## Conventions

- Base URL: `/api`
- Auth: sesi Auth.js (cookie). Endpoint publik (`/api/leads`, webhook) tidak butuh sesi user.
- Response envelope:

```json
{ "success": true, "data": {}, "error": null, "meta": {} }
```

- Error: `{ "success": false, "data": null, "error": { "code": "...", "message": "..." } }`
- Validasi input dengan schema (mis. Zod) di setiap boundary.

## Endpoints

### Auth
Ditangani Auth.js di `/api/auth/*` (login, callback OAuth, logout, session). Tidak didefinisikan manual di sini.

### User Account Management & UU PDP (FR-16)
- **`PATCH /api/user/email`**
  - **Auth:** user
  - **Request:** `{ "newEmail": "user@example.com" }`
  - **Aksi:** Kirim verifikasi email baru sebelum diubah.
- **`PATCH /api/user/password`**
  - **Auth:** user
  - **Request:** `{ "currentPassword": "...", "newPassword": "..." }`
  - **Aksi:** Validasi password lama dan perbarui password hash.
- **`POST /api/user/export-data`**
  - **Auth:** user
  - **Response 200:** File JSON/ZIP berisi seluruh data personal user (profil, situs, leads, billing history) sesuai UU PDP.
- **`POST /api/user/delete-request`**
  - **Auth:** user
  - **Request:** `{ "confirmation": true, "password": "..." }`
  - **Aksi:** Menandai `deletionRequestedAt`, menjadwalkan soft delete & penghapusan permanen sesuai ketentuan UU PDP.

### GET /api/sites/check-slug
- **Auth:** user
- **Query:** `?slug=klinik-gigi-sehat`
- **Response 200:** `{ "success": true, "data": { "available": true, "slug": "klinik-gigi-sehat" } }`
- Digunakan oleh modal pre-publish slug editor untuk mengecek ketersediaan slug.

### POST /api/sites
- **Auth:** user
- **Request:** `{ "businessTypeId": "klinik-gigi", "layoutId": "classic", "themeId": "...", "title": "..." }`
- **Response 201:** `{ "success": true, "data": { "id": "...", "slug": "..." } }`
- Membuat Site baru; server menyusun `draftData` awal dari niche+layout, generate slug unik.

### GET /api/sites
- **Auth:** user → daftar situs milik user (untuk dashboard).

### GET /api/sites/:id
- **Auth:** user (pemilik) → detail situs + `draftData`.

### PUT /api/sites/:id
- **Auth:** user (pemilik)
- **Request:** `{ "draftData": { ...puckData }, "themeId?": "...", "themeOverrides?": {...}, "title?": "..." }`
- **Response 200:** situs terbaru. Dipakai autosave editor (debounced).

### POST /api/sites/:id/publish
- **Auth:** user (pemilik)
- **Request:** `{ "slug"? : "slug-pilihan-user" }` *(opsional jika user menyunting slug sebelum publish)*
- **Aksi:** validasi slug unik (jika diedit), salin `draftData` → `publishedData`, set `status=published`, set `publishedAt`, `revalidateTag("site:<slug>")`. Catat ke `ActivityLog`.
- **Response 200:** `{ "success": true, "data": { "url": "https://instan.page/<slug>" } }`
- **Errors:** 409 slug bentrok, 402 kuota paket terlampaui, 403 situs suspended.

### POST /api/sites/:id/unpublish · POST /api/sites/:id/duplicate · POST /api/sites/:id/archive
- **Auth:** user (pemilik). Aksi dashboard; masing-masing revalidate bila perlu.

### Media & Uploads (`daffa.md`)
- **`POST /api/uploads`**
  - **Auth:** user
  - **Request:** multipart file (gambar) + `siteId`.
  - **Aksi:** Simpan gambar ke MinIO, buat entitas record baru di tabel `Media`.
  - **Response 200:** `{ "success": true, "data": { "id": "...", "url": "https://cdn.../...", "filename": "..." } }`
- **`GET /api/sites/:id/media`**
  - **Auth:** user (pemilik) → daftar metadata media yang diunggah ke situs.
- **`DELETE /api/media/:id`**
  - **Auth:** user (pemilik) → hapus file dari MinIO dan record tabel `Media`.

### Activity Logs (`daffa.md`)
- **`GET /api/activity-logs`**
  - **Auth:** user (riwayat sendiri) / superadmin (seluruh riwayat).
  - **Response 200:** `{ "success": true, "data": [ { "id": "...", "activity": "PUBLISH_SITE", "createdAt": "..." } ] }`

### POST /api/leads
- **Auth:** none (publik, dari halaman customer)
- **Request:** `{ "siteId": "...", "name": "...", "phone": "...", "message": "...", "payload": {...} }`
- **Aksi:** simpan Lead, kirim email notif ke pemilik. Rate-limit + validasi anti-spam.
- **Response 201:** `{ "success": true, "data": { "id": "..." } }`

### GET /api/sites/:id/leads · PATCH /api/leads/:id
- **Auth:** user (pemilik). List/filter lead; update `status`. Export CSV via `?format=csv`.

### Billing & Downgrade Selection (FR-12)
- **`POST /api/billing/checkout`**
  - **Auth:** user
  - **Request:** `{ "plan": "growth" }`
  - **Response 200:** `{ "success": true, "data": { "snapToken": "..." } }` (Midtrans Snap)
- **`POST /api/billing/downgrade-selection`**
  - **Auth:** user
  - **Request:** `{ "activeSiteIds": ["uuid-site-1"] }`
  - **Aksi:** Memasukkan situs terpilih sebagai `published` (`online`), dan mengubah situs yang tidak terpilih menjadi status `offline_downgraded`.
  - **Response 200:** `{ "success": true, "data": { "onlineSites": 1, "offlineSites": 3 } }`

### POST /api/webhooks/midtrans
- **Auth:** none — **verifikasi signature** Midtrans wajib.
- **Aksi:** idempoten (pakai `midtransOrderId`); update Invoice + aktifkan/perpanjang Subscription.
- **Response 200:** selalu 200 setelah diproses agar Midtrans tidak retry berlebihan.

### Admin Platform & Content Moderation (FR-15 & Superadmin)
- **`GET /api/admin/sites`**
  - **Auth:** superadmin (`role === 'superadmin'`) → list semua situs beserta status & informasi pemilik.
- **`POST /api/admin/sites/:id/suspend`**
  - **Auth:** superadmin
  - **Request:** `{ "reason": "Melanggar pedoman konten (perjudian/penipuan)" }`
  - **Aksi:** Set `status=suspended`, isi `suspendedReason` & `suspendedAt`, pemicu takedown publikasi & `revalidateTag("site:<slug>")` instant. Catat ke `ActivityLog`.
- **`POST /api/admin/sites/:id/unsuspend`**
  - **Auth:** superadmin
  - **Aksi:** Mengembalikan status situs ke `draft` / status semula dan menghapus batasan suspend.

### Custom domain *(sub-fase akhir v1)*
- `POST /api/sites/:id/domain` — daftarkan domain, kembalikan token verifikasi.
- `POST /api/sites/:id/domain/verify` — cek DNS, picu penerbitan TLS.
