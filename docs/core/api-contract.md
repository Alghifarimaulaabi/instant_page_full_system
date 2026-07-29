# API Contract

> Diimplementasikan sebagai Next.js Route Handlers (`app/api/**/route.ts`). Otorisasi: user hanya boleh mengakses resource miliknya (cek `userId` dari sesi Auth.js).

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
- **Aksi:** salin `draftData` → `publishedData`, `status=published`, set `publishedAt`, `revalidateTag("site:<slug>")`.
- **Response 200:** `{ "success": true, "data": { "url": "https://instan.page/<slug>" } }`
- **Errors:** 409 slug bentrok, 402 kuota paket terlampaui.

### POST /api/sites/:id/unpublish · POST /api/sites/:id/duplicate · POST /api/sites/:id/archive
- **Auth:** user (pemilik). Aksi dashboard; masing-masing revalidate bila perlu.

### POST /api/uploads
- **Auth:** user
- **Request:** multipart file (gambar). Simpan ke MinIO.
- **Response 200:** `{ "success": true, "data": { "url": "https://cdn.../..." } }`
- Validasi tipe & ukuran; hanya image.

### POST /api/leads
- **Auth:** none (publik, dari halaman customer)
- **Request:** `{ "siteId": "...", "name": "...", "phone": "...", "message": "...", "payload": {...} }`
- **Aksi:** simpan Lead, kirim email notif ke pemilik. Rate-limit + validasi anti-spam.
- **Response 201:** `{ "success": true, "data": { "id": "..." } }`

### GET /api/sites/:id/leads · PATCH /api/leads/:id
- **Auth:** user (pemilik). List/filter lead; update `status`. Export CSV via `?format=csv`.

### POST /api/billing/checkout
- **Auth:** user
- **Request:** `{ "plan": "growth" }`
- **Response 200:** `{ "success": true, "data": { "snapToken": "..." } }` (Midtrans Snap)

### POST /api/webhooks/midtrans
- **Auth:** none — **verifikasi signature** Midtrans wajib.
- **Aksi:** idempoten (pakai `midtransOrderId`); update Invoice + aktifkan/perpanjang Subscription.
- **Response 200:** selalu 200 setelah diproses agar Midtrans tidak retry berlebihan.

### Custom domain *(sub-fase akhir v1)*
- `POST /api/sites/:id/domain` — daftarkan domain, kembalikan token verifikasi.
- `POST /api/sites/:id/domain/verify` — cek DNS, picu penerbitan TLS.
