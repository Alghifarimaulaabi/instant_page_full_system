# Tech Stack

<!-- Setiap pilihan punya alasan; alternatif yang ditolak dicatat agar tidak diperdebatkan ulang. -->

| Layer | Choice | Version | Reasoning |
|---|---|---|---|
| Framework | Next.js (App Router, output `standalone`) | 16.x | Sudah jadi fondasi `instant-page`; SSR untuk halaman publik + Route Handlers untuk API dalam satu runtime; `standalone` mudah dijalankan sebagai Node service di VPS. |
| UI runtime | React | 19.x | Bawaan Next 16. |
| Visual editor | @measured/puck | 0.20.x | Editor drag-drop yang sudah dikonfigurasi (blocks/sections/primitives) di `instant-page`; `<Render>` dipakai untuk SSR halaman publik. |
| Styling | Tailwind CSS | 4.x | Sudah dipakai; token tema via CSS variables `--ip-*` untuk theming per-halaman di dalam iframe Puck. |
| State (editor) | zustand (+ persist) | 5.x | Store wizard/editor yang ada; persist localStorage dipertahankan sebagai draft lokal, tetapi sumber kebenaran pindah ke DB. |
| ORM | Prisma | 5.x/6.x | Type-safe, migration jelas, query parameterized (keamanan). |
| Database | PostgreSQL | 16.x | Relasional untuk User/Site/Lead/Subscription; JSONB untuk menyimpan puckData. |
| Auth | Auth.js (NextAuth) | 5.x | Email/password + Google OAuth; adapter Prisma; self-host friendly. |
| Object storage | MinIO (S3-compatible) | latest | Self-host di VPS; simpan gambar upload; ganti dataURL inline. |
| Payment | Midtrans (Snap + webhook) | Core/Snap API | Gateway lokal Indonesia (QRIS, VA, e-wallet). |
| Email | SMTP (mis. provider transaksional) via Nodemailer | — | Notifikasi lead & verifikasi akun. |
| PWA / SW | Serwist | 9.x | Sudah terpasang di `instant-page`. |
| Reverse proxy | Nginx | stable | Terminasi TLS, routing custom domain, cache statis, serve asset MinIO opsional. |
| Process manager | systemd atau PM2 | — | Menjaga Node service tetap hidup di VPS Debian. |
| TLS | Let's Encrypt (Certbot) | — | TLS domain utama + otomasi on-demand untuk custom domain. |

## Alternatives considered

| Option | Rejected because |
|---|---|
| Supabase (Auth+DB+Storage) | Pemilik memilih stack tanpa vendor lock & self-host penuh di VPS. |
| Vercel (hosting) | Deploy ditargetkan ke VPS Debian + Nginx sendiri. |
| Stripe (payment) | Target pasar Indonesia lebih cocok Midtrans/Xendit (metode lokal). |
| Snapshot HTML statis saat publish | Dynamic SSR + cache dipilih: satu jalur kode, selalu konsisten, revalidate saat publish. |
| Subdomain `<slug>.instan.page` | Path `instan.page/<slug>` + custom domain dipilih; wildcard TLS lebih rumit. |
| dataURL inline untuk gambar | Membengkakkan puckData & payload; MinIO dipilih. |
