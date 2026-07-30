# Architecture

## System diagram

```mermaid
flowchart LR
    Visitor["Pengunjung publik"] --> Nginx
    Owner["Pemilik usaha (dashboard/editor)"] --> Nginx
    Admin["Superadmin (admin platform)"] --> Nginx
    Nginx["Nginx (TLS, reverse proxy, routing domain)"] --> App["Next.js (standalone, Node service)"]
    App --> DB[("PostgreSQL (User, Site, Media, ActivityLog, Lead, Sub)")]
    App --> Storage[("MinIO (gambar)")]
    App --> Midtrans["Midtrans API + webhook"]
    App --> SMTP["SMTP (email notif)"]
    Midtrans -. webhook .-> Nginx
```

## Alur utama

**Buat & edit:** Wizard (niche→layout→warna) menyusun `Data` Puck awal → Editor Puck menyunting → autosave `draftData` (debounce) ke Postgres via API `PUT /api/sites/:id`. Gambar yang diunggah dikirim ke MinIO dan metadatanay dicatat pada tabel `Media`.

**Publish (FR-6):** Pengguna menekan tombol Publish → muncul modal konfirmasi & form penyuntingan `slug` → sistem mengecek ketersediaan slug via `GET /api/sites/check-slug` → `POST /api/sites/:id/publish` menyalin `draftData` → `publishedData`, set `status=published`, catat aktivitas ke `ActivityLog`, lalu `revalidateTag(site:<slug>)`.

**Render publik:** Request ke `instan.page/<slug>` (atau custom domain via middleware) → Server Component mengecek status situs (reject/redirect jika status `offline_downgraded` atau `suspended`) → ambil `publishedData` (cache by tag) → `<Render config data>` Puck → HTML SSR. Jalur ini **read-only** dan terpisah dari jalur edit.

**Lead:** Form di halaman publik `POST /api/leads` → validasi → simpan Lead → email notif ke pemilik → dashboard menampilkan + tombol `wa.me`.

**Payment & Downgrade (FR-12):** Dashboard billing memicu Snap Midtrans → user bayar → Midtrans webhook `POST /api/webhooks/midtrans` (verifikasi signature) → aktifkan Subscription + catat Invoice. Jika user melakukan downgrade paket, sistem memicu alur *Downgrade Site Selection* (`POST /api/billing/downgrade-selection`) di mana user memilih situs yang tetap `online`, sedangkan situs lainnya dijadikan `offline_downgraded`.

**Moderasi Superadmin (FR-15 & NFR-7):** Superadmin mengakses panel `/admin` → jika ditemukan pelanggaran pedoman konten, Superadmin melakukan *Suspend* (`POST /api/admin/sites/:id/suspend`) → status situs diubah menjadi `suspended`, `revalidateTag` memicu instant takedown di SSR publik, dan tindakan dicatat ke `ActivityLog`.

**Manajemen Akun & UU PDP (FR-16):** Pengguna dapat memperbarui email/password, mengajukan penghapusan akun (`POST /api/user/delete-request`), dan mengekspor arsip data pribadi (`POST /api/user/export-data`) berisi data profil, situs, dan lead dalam format JSON/ZIP.

## Components

| Component | Responsibility | Ideal spec |
|---|---|---|
| Nginx | Terminasi TLS, routing domain utama & custom domain → app, cache response publik, batas rate | 1 vCPU / 1 GB |
| Next.js app (standalone) | SSR halaman publik, dashboard, editor, admin moderasi, Route Handlers/API, webhook | 2 vCPU / 4 GB (mulai), scale vertikal dulu |
| PostgreSQL | Kebenaran User/Site/Media/ActivityLog/Lead/Subscription/Invoice + JSONB puckData | 2 vCPU / 4 GB, disk SSD, backup harian |
| MinIO | Object storage gambar upload + pelacakan metadata DB Media | 1 vCPU / 2 GB + disk sesuai kebutuhan |
| Certbot | Terbit/renew TLS domain utama & custom domain on-demand | shared |

## Environments

| Environment | Purpose | Notes |
|---|---|---|
| development | Local dev | `next dev`, Postgres + MinIO lokal (Docker Compose), Midtrans sandbox. |
| staging | Uji integrasi sebelum rilis | VPS/instance terpisah atau subdomain staging; Midtrans sandbox. |
| production | Layanan live | VPS Debian + Nginx + systemd/PM2; Midtrans production; backup + monitoring. |

## Scaling & reliability notes

- **Bottleneck utama** = render halaman publik. Diatasi dengan cache berbasis tag (revalidate hanya saat publish/takedown) sehingga mayoritas hit tidak menyentuh DB.
- **Takedown instant**: Tindakan suspend oleh Superadmin langsung memicu pembersihan tag cache SSR sehingga situs yang melanggar langsung menghilang dari akses publik secara real-time.
- **Scaling path**: mulai single VPS; pisahkan Postgres & MinIO ke instance sendiri saat load naik; jalankan beberapa instance Next.js di belakang Nginx (upstream) bila perlu.
- **Backup**: `pg_dump` harian + retensi; bucket MinIO & tabel Media di-backup terpisah. Uji restore berkala.
- **Isolasi kegagalan**: jalur render publik tidak bergantung pada sesi/editor; kegagalan pembayaran/webhook tidak memblok halaman yang sudah live.
