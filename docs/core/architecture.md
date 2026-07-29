# Architecture

## System diagram

```mermaid
flowchart LR
    Visitor["Pengunjung publik"] --> Nginx
    Owner["Pemilik usaha (dashboard/editor)"] --> Nginx
    Nginx["Nginx (TLS, reverse proxy, routing domain)"] --> App["Next.js (standalone, Node service)"]
    App --> DB[("PostgreSQL")]
    App --> Storage[("MinIO (gambar)")]
    App --> Midtrans["Midtrans API + webhook"]
    App --> SMTP["SMTP (email notif)"]
    Midtrans -. webhook .-> Nginx
```

## Alur utama

**Buat & edit:** Wizard (niche→layout→warna) menyusun `Data` Puck awal → Editor Puck menyunting → autosave `draftData` (debounce) ke Postgres via API `PUT /api/sites/:id`.

**Publish:** `POST /api/sites/:id/publish` menyalin `draftData` → `publishedData`, set `status=published`, lalu `revalidateTag(site:<slug>)`.

**Render publik:** Request ke `instan.page/<slug>` (atau custom domain via middleware) → Server Component ambil `publishedData` (cache by tag) → `<Render config data>` Puck → HTML SSR. Jalur ini **read-only** dan terpisah dari jalur edit, sehingga halaman publik tetap hidup meski editor/dashboard bermasalah.

**Lead:** Form di halaman publik `POST /api/leads` → validasi → simpan Lead → email notif ke pemilik → dashboard menampilkan + tombol `wa.me`.

**Payment:** Dashboard billing memicu Snap Midtrans → user bayar → Midtrans webhook `POST /api/webhooks/midtrans` (verifikasi signature) → aktifkan Subscription + catat Invoice → plan gating diperbarui.

## Components

| Component | Responsibility | Ideal spec |
|---|---|---|
| Nginx | Terminasi TLS, routing domain utama & custom domain → app, cache response publik, batas rate | 1 vCPU / 1 GB |
| Next.js app (standalone) | SSR halaman publik, dashboard, editor, Route Handlers/API, webhook | 2 vCPU / 4 GB (mulai), scale vertikal dulu |
| PostgreSQL | Sumber kebenaran User/Site/Lead/Subscription/Invoice + JSONB puckData | 2 vCPU / 4 GB, disk SSD, backup harian |
| MinIO | Object storage gambar upload | 1 vCPU / 2 GB + disk sesuai kebutuhan |
| Certbot | Terbit/renew TLS domain utama & custom domain on-demand | shared |

## Environments

| Environment | Purpose | Notes |
|---|---|---|
| development | Local dev | `next dev`, Postgres + MinIO lokal (Docker Compose), Midtrans sandbox. |
| staging | Uji integrasi sebelum rilis | VPS/instance terpisah atau subdomain staging; Midtrans sandbox. |
| production | Layanan live | VPS Debian + Nginx + systemd/PM2; Midtrans production; backup + monitoring. |

## Scaling & reliability notes

- **Bottleneck utama** = render halaman publik. Diatasi dengan cache berbasis tag (revalidate hanya saat publish) sehingga mayoritas hit tidak menyentuh DB; tambahkan cache Nginx untuk asset & response publik.
- **Scaling path**: mulai single VPS; pisahkan Postgres & MinIO ke instance sendiri saat load naik; jalankan beberapa instance Next.js di belakang Nginx (upstream) bila perlu.
- **Backup**: `pg_dump` harian + retensi; bucket MinIO di-backup terpisah. Uji restore berkala.
- **Isolasi kegagalan**: jalur render publik tidak bergantung pada sesi/editor; kegagalan pembayaran/webhook tidak memblok halaman yang sudah live.
