# Design — UI/UX

<!-- Sumber kebenaran untuk semua pekerjaan UI. Berlaku untuk shell aplikasi (marketing, dashboard, editor). Halaman publik pelanggan memakai tema terpisah yang dipilih di wizard. -->

## Design direction

| Aspect | Choice | Note |
|---|---|---|
| Visual style | Friendly & professional (hangat, UMKM-friendly, tetap rapi) | Membangun kepercayaan untuk pemilik usaha kecil tanpa kesan korporat kaku. |
| Color mode | Light (utama). Dark mode aplikasi = backlog | Prototype punya light/dark, tapi v1 fokus light untuk percepatan. |
| Layout density | Spacious untuk marketing; Compact untuk dashboard | Marketing perlu ruang & storytelling; dashboard/editor padat informasi. |
| Target devices | Fully responsive, mobile-first | Target user & pengunjung banyak dari mobile. Editor Puck praktis desktop-first tapi tetap usable. |

## Color palette

<!-- Palet brand disatukan dari prototype `instanpage_themes-main`. Dipetakan ke token --ip-* aplikasi. -->

| Role | Color name | Hex |
|---|---|---|
| Primary | Deep Forest | #12352A |
| Secondary | Emerald | #1E9E6A |
| Accent | Emerald (light) | #34C285 |
| Background | Ivory | #F7F4EC |
| Surface | White/Warm | #FFFFFF |
| Text | Deep Forest | #12352A |
| Muted text | Forest 60% | #5B6B63 |
| Success / Warning / Error | #1E9E6A / #E0A100 / #D24A43 |

## Typography

| Role | Font | Notes (size/weight) |
|---|---|---|
| Headings | Plus Jakarta Sans | 600–800, tracking rapat pada judul besar |
| Body | Plus Jakarta Sans | 400–500, line-height nyaman (1.5) |
| Mono (jika perlu) | ui-monospace / system | Hanya untuk kode/slug/URL |

## References & inspiration

| Reference | What to take from it |
|---|---|
| Prototype `instanpage_themes-main` | Identitas warna, tone copy Indonesia, struktur marketing & dashboard. |
| Carrd / Framer (landing builder) | Kesederhanaan alur buat→publish untuk halaman publik pelanggan. |

## Components & patterns

| Element | Convention |
|---|---|
| UI library / framework | Tailwind CSS 4 + komponen kustom (token `--ip-*`). Tanpa UI kit berat. |
| Icon set | Lucide (konsisten dengan ikon viewport Puck). |
| Corner radius | Rounded (kartu besar ~16px, tombol pill). |
| Shadows & depth | Subtle — border halus + shadow lembut. |
| Spacing scale | Skala 4px; whitespace besar di marketing. |

## Tone & UI copy

Ramah, praktis, bahasa Indonesia sehari-hari, profesional tanpa kaku. Hindari klaim berlebihan, metrik palsu, dan urgensi buatan. Framing utama: **"landing page"**, bukan "website builder".

## Terminologi wajib (konsisten dari prototype)

- `landing page` (bukan "website builder")
- `siap dipromosikan` (bukan "siap di promosikan"), `dipakai` (bukan "di pakai")
- `Ticketing`/`Tiket` (bukan "Tiketing")

## Accessibility baseline

- Kontras: minimal WCAG AA untuk teks.
- Target sentuh: ≥ 44px pada mobile.
- Keyboard navigation: ya untuk form, dashboard, dan kontrol editor utama.
- Semua tombol ikon punya `aria-label`; toggle menyinkronkan `aria-pressed`/`aria-expanded`.
- Gambar punya alt text bermakna.

## Dua sistem visual (penting)

Bedakan dua lapisan:

1. **Shell aplikasi** (marketing, dashboard, editor) — memakai palet brand di atas, tetap konsisten.
2. **Halaman publik pelanggan** — tema warna & font dipilih pelanggan lewat wizard (token `--ip-*` di-inject per halaman). Palet brand aplikasi TIDAK memaksakan warna ke halaman pelanggan.

## Per-screen notes

| Screen | Design note |
|---|---|
| Wizard | 3 langkah dengan progress bar; kartu pilihan besar & jelas; guard cegah lompat langkah. |
| Editor | Canvas Puck + panel; indikator autosave; viewport Desktop/Tablet/Mobile; Site Settings global. |
| Dashboard | Sidebar kiri persisten (drawer < 980px); overview metrik; daftar situs & lead. |
| Halaman publik | Cepat, mobile-first, CTA WhatsApp/booking menonjol; tema dari pilihan pelanggan. |
