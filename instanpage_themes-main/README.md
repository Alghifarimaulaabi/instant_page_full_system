# Instan[page] Static MVP

Prototype statis untuk platform landing page Instan[page]. Project ini mencakup marketing site, onboarding dan rekomendasi template, checkout simulasi, dashboard, editor terarah, publish simulasi, serta renderer halaman publik berbasis `localStorage`.

## Cakupan Produk

- Menjelaskan value Instan[page] melalui homepage, About, Fitur, Template, dan Harga.
- Membantu user menentukan jenis promosi dan tujuan halaman.
- Merekomendasikan template dari satu katalog data.
- Menyimpan template serta paket yang dipilih sepanjang funnel.
- Membuat dan mengedit satu project landing page di browser.
- Mensimulasikan pembayaran, autentikasi, dan publish untuk validasi alur MVP.

## Menjalankan Secara Lokal

Tidak ada proses build atau dependency yang perlu diinstal. Jalankan static server dari root project:

```bash
python -m http.server 8000
```

Buka:

```text
http://localhost:8000
```

Static server direkomendasikan dibanding membuka file secara langsung karena alur project berpindah antarhalaman dan memakai browser storage.

## Struktur Project

```text
instanpage_themes/
├── assets/
│   ├── hero-business-owner.png
│   ├── logo/
│   │   ├── fav-icon.svg
│   │   ├── logo-light.svg
│   │   └── logo-dark.png
│   └── themes_thumbs/
│       ├── tema-klinik-gigi-thumbs.jpg
│       ├── tema-event-thumbs.jpg
│       ├── tema-ebook-thumbs.jpg
│       ├── tema-webinar-thumbs.jpg
│       ├── tema-cafe-thumbs.jpg
│       └── tema-fashion-thumbs.jpg
├── css/
│   ├── styles.css
│   └── puck-editor.css
├── docs/
│   └── MAINTENANCE.md
├── js/
│   ├── shared/
│   │   └── core.js
│   ├── flow-data.js
│   ├── flow-common.js
│   ├── main.js
│   ├── about.js
│   ├── fitur.js
│   ├── template.js
│   ├── harga.js
│   ├── info.js
│   ├── mulai.js
│   ├── rekomendasi.js
│   ├── preview.js
│   ├── checkout.js
│   ├── auth-utils.js
│   ├── login.js
│   ├── forgot.js
│   ├── register.js
│   ├── dashboard.js
│   ├── publish.js
│   ├── p.js
│   └── generated/
│       └── puck-editor.js
├── src/
│   └── puck-editor/
│       ├── main.jsx
│       └── puck-editor.css
├── templates/
│   ├── klinik-gigi.js
│   └── klinik-hewan.js
├── product_os/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── index.html
├── about.html
├── fitur.html
├── template.html
├── harga.html
├── faq.html
├── term.html
├── privacy.html
├── mulai.html
├── rekomendasi.html
├── preview.html
├── checkout.html
├── login.html
├── forgot.html
├── register.html
├── dashboard.html
├── editor.html
├── publish.html
├── p.html
├── README.md
├── package.json
├── vite.config.js
└── CLAUDE.md
```

## Halaman Marketing

- `index.html` — homepage, showcase, recommendation picker, promo, dan pricing ringkas.
- `about.html` — alasan Instan[page] dibuat, prinsip brand, dan target pengguna.
- `fitur.html` — capability produk, workflow, dan outcome promosi.
- `template.html` — katalog enam template dengan filter kategori.
- `harga.html` — tiga paket, toggle IDR/USD, perbandingan fitur, FAQ, dan pemilihan paket.
- `faq.html` — pusat bantuan berisi pertanyaan umum tentang produk dan prototype.
- `term.html` — syarat dan ketentuan penggunaan layanan.
- `privacy.html` — kebijakan privasi dan pengelolaan data.

Ketiga halaman informasi memakai `js/info.js` untuk theme, bahasa, mobile menu, metadata, dan reveal behavior yang konsisten.

Navbar menggunakan urutan Tentang, Fitur, Template, Harga. Beranda diakses melalui logo.

## Order Flow

```text
index.html
  → mulai.html
  → rekomendasi.html
  → preview.html
  → harga.html
  → checkout.html
  → login.html / register.html
  → dashboard.html
  → editor.html
  → publish.html
  → p.html?slug=<slug>
```

Flow lupa password berjalan melalui `login.html → forgot.html → dashboard.html`. Pengguna memasukkan email yang tersimpan di browser, memverifikasi kode OTP demo, lalu membuat password baru.

Detail tahap:

1. `mulai.html` meminta jenis halaman dan tujuan promosi.
2. `rekomendasi.html` memberi ranking seluruh katalog berdasarkan jawaban.
3. `preview.html` menyediakan preview desktop/mobile untuk template terpilih.
4. `harga.html` menyimpan paket dan currency pilihan.
5. `checkout.html` menampilkan ringkasan dan pembayaran simulasi.
6. `dashboard.html` menjadi client control center untuk overview performa, landing pages, leads, template, billing, dan settings.
7. `editor.html` membuka Puck visual editor untuk mengubah konten dan tampilan landing page.
8. `publish.html` menetapkan slug dan status published.
9. `p.html` merender project tersimpan jika query slug cocok.

Halaman yang membutuhkan state akan melakukan redirect ke tahap sebelumnya jika data belum lengkap.

## Client Dashboard

`dashboard.html` memakai layout aplikasi tersendiri dan tidak menggunakan navbar/footer marketing.

Struktur utama:

- Sidebar persistent pada desktop dan drawer pada tablet/mobile.
- Sidebar menu: Dashboard, Landing Pages, Leads, Templates, Billing, Settings.
- Toggle bahasa dan dark mode berada di bagian Preferensi sidebar.
- Informasi paket dan sisa slot berada di bagian bawah sidebar.
- Topbar hanya berisi pencarian global dan menu akun.
- Tombol create utama berada di welcome section dan halaman Landing Pages, bukan di topbar.

Overview dashboard menampilkan:

- Welcome header dan CTA pembuatan landing page.
- Enam summary metrics.
- Daftar project terbaru full width.
- Daftar leads terbaru full width.

Active plan tidak ditampilkan pada overview karena informasi paket sudah tersedia di sidebar dan halaman Billing. Rekomendasi template juga tidak ditampilkan pada overview; seluruh katalog tetap tersedia melalui menu Templates.

Dashboard menggunakan hash view tanpa reload:

```text
dashboard.html#overview
dashboard.html#pages
dashboard.html#leads
dashboard.html#templates
dashboard.html#billing
dashboard.html#settings
```

Interaksi prototype yang tersedia:

- Search, filter status, dan sort landing page.
- Edit, preview, copy link, publish/unpublish, analytics snapshot, lihat leads, duplicate, dan archive.
- Search/filter leads, update status follow-up, buka WhatsApp, dan export CSV.
- Filter template dan gunakan template.
- Billing overview, page slot, dan payment history demo.
- Pengaturan profile, bisnis, brand color, CTA default, dan lead notification.

### Hierarchy Action Landing Page

Setiap card pada `dashboard.html#pages` membagi action menjadi dua tingkat:

1. Primary actions: Edit, Preview, dan Publish/Unpublish.
2. Utility actions: Copy Link, Analytics, Leads, Duplicate, dan Archive.

Primary actions memakai tombol solid rectangular dengan ikon dan warna berbeda:

- Edit memakai surface forest sebagai aksi utama.
- Preview memakai tombol outlined.
- Publish/Unpublish memakai emerald accent.

Utility actions berada dalam area terpisah setelah divider, menggunakan background soft, ikon kecil, dan label rata kiri. Archive memakai danger styling dan menempati satu baris penuh.

Jangan menggunakan class `.chip`, `.category`, `.client-filter-tabs`, atau pill button untuk project actions. Filter kategori dan action button harus mempunyai hierarchy visual yang berbeda.

Class terkait:

```text
.client-page-actions
.client-page-actions-main
.client-action-main
.client-page-actions-more
```

## Product OS

`product_os/index.html` adalah single-page documentation hub untuk Product Management Instan Page. Halaman ini berdiri terpisah dari funnel customer dan dipakai sebagai ruang kerja Head of Product untuk menyatukan arah produk, roadmap, validasi sales, production system, metrics, backlog, dan decision log.

File terkait:

```text
product_os/index.html  Struktur semantic SPA dan section anchor
product_os/style.css   Design token, layout, responsive, light/dark theme
product_os/script.js   Hardcoded product data, render function, dan interaksi
```

Struktur section:

- Overview / Hero
- Product Core
- 30-Day Product Map
- Product System
- Sales Validation
- Roles & Accountability
- Metrics Dashboard
- Backlog & Decision Log
- Outcome-Based Roadmap
- Sprint Operating Rhythm
- Product Principles

Interaksi yang tersedia:

- Sticky sidebar navigation dengan active section highlight.
- Mobile sidebar drawer.
- Smooth scroll dan page progress indicator.
- Expand/collapse pada 30-day timeline.
- Progress indicator untuk completion timeline.
- Search dan filter decision pada backlog table.
- Optional dark mode toggle dengan storage key `product-os-theme`.

`product_os/script.js` memakai object `productData` sebagai sumber data tunggal untuk halaman Product OS. Jika menambah content Product OS, update data di `productData` terlebih dahulu, lalu render melalui fungsi kecil yang sudah ada. Jangan menghubungkan halaman ini ke `FlowStore` karena Product OS bukan bagian dari customer order flow.

## Arsitektur JavaScript

### Shared utility layer

`js/shared/core.js` menyediakan namespace `window.Instanpage` untuk helper umum:

- `Instanpage.storage` — baca/tulis `localStorage` JSON dan string.
- `Instanpage.text` — `escapeHtml`, `slugify`, `capitalize`, dan `initials`.
- `Instanpage.url` — normalisasi URL CTA/contact agar hanya protokol aman yang dirender.
- `Instanpage.clipboard` — copy text dengan fallback browser lama.

Gunakan helper ini ketika menambah script baru. Jangan membuat parser storage, escaping helper, atau clipboard fallback baru di setiap halaman.

### Data tunggal

`js/flow-data.js` adalah sumber data utama:

- `TEMPLATE_CATALOG` — hasil gabungan template registry dari `templates/` dan template bawaan.
- `PACKAGE_PLANS` — id paket, harga IDR/USD, durasi, dan description.
- `recommendTemplates()` — scoring berdasarkan type dan goal.
- `createDefaultProject()` — schema/default content untuk dashboard dan editor.

Template Puck real disimpan di folder `templates/` sebagai registry browser global. Saat halaman memuat `templates/*.js` sebelum `js/flow-data.js`, template tersebut akan masuk ke `TEMPLATE_CATALOG`. Jika id sama, data di `templates/` menggantikan data bawaan.

Homepage memakai `const templates = TEMPLATE_CATALOG`; jangan menambah array template kedua di `main.js`.

### Shared funnel shell

`js/flow-common.js` menangani:

- Theme dan pilihan bahasa.
- Mobile menu, placeholder translation, serta reveal enhancement.
- `FlowStore` untuk state funnel.
- Pemanggilan `window.FLOW_PAGE.onReady()` dan `onLanguageChange()`.

Urutan script halaman funnel penting:

```html
<script src="js/shared/core.js"></script>
<script src="js/flow-data.js"></script>
<script src="js/nama-halaman.js"></script>
<script src="js/flow-common.js"></script>
```

Script halaman harus mendefinisikan `window.FLOW_PAGE` sebelum `flow-common.js` dijalankan. Login/register tidak memerlukan `flow-data.js`, tetapi tetap memuat `js/shared/core.js` sebelum `js/auth-utils.js`. Renderer `p.html` berdiri sendiri dengan `js/shared/core.js` dan `js/p.js`.

### Puck editor

`editor.html` memakai Puck dari `@puckeditor/core` sebagai visual editor React. Source editor berada di `src/puck-editor/` dan dibundle oleh Vite menjadi static assets:

```text
js/generated/puck-editor.js
css/puck-editor.css
```

Jalankan build setelah mengubah komponen editor:

```bash
npm run build:puck
```

Puck menyimpan data layout ke `instanpage-project.puckData` dan tetap menyinkronkan field lama `instanpage-project.content`. `p.html` akan merender `puckData` jika tersedia, lalu fallback ke renderer legacy jika project lama belum punya data Puck.

### Marketing-page scripts

`main.js`, `about.js`, `fitur.js`, `template.js`, dan `harga.js` menangani behavior halaman publik masing-masing. Semua memakai storage key preference yang sama agar theme, bahasa, dan currency konsisten.

## Browser State

```text
instanpage-theme       "light" | "dark"
instanpage-language    "id" | "en"
instanpage-currency    "idr" | "usd"
instanpage-onboarding  { pageType, goal }
instanpage-template    id template
instanpage-plan        "starter" | "growth" | "pro"
instanpage-user        object autentikasi mock
instanpage-project     object project landing page
instanpage-dashboard-settings  profile bisnis dan default brand dashboard
```

Password disimpan sebagai hash SHA-256 pada object `instanpage-user`, bukan sebagai plain text. Implementasi ini tetap hanya untuk prototype browser-local dan bukan pengganti sistem autentikasi production.

`instanpage-project` memuat `templateId`, `title`, `slug`, `status`, `content`, `createdAt`, `updatedAt`, dan `publishedAt`. Gunakan `FlowStore.updateProject()` ketika mengubah project agar timestamp tetap terjaga.

Dashboard memakai enam landing page, delapan leads, enam template, dan satu subscription sebagai data demo. Project aktif dari `FlowStore` akan menggantikan sample project dengan template yang sama. Filter, publish/unpublish, duplicate, status lead, export CSV, dan settings berjalan di browser; backend dan analytics sebenarnya belum terhubung.

## Menambah Template Puck

Tambahkan file baru di folder `templates/`, lalu register object ke `window.InstanpageTemplateRegistry`:

```js
(function registerTemplate(window) {
  window.InstanpageTemplateRegistry = window.InstanpageTemplateRegistry || [];
  window.InstanpageTemplateRegistry.push({
    id: "template-id-stabil",
    category: "Kategori",
    name: "Nama template",
    description: "Deskripsi",
    brand: "Brand mockup",
    label: "Label",
    title: "Headline",
    copy: "Body copy",
    thumbnail: "assets/themes_thumbs/nama-file.svg",
    thumbnailAlt: "Deskripsi preview",
    type: "jasa",
    goals: ["booking", "leads"],
    bestFor: ["Use case"],
    colors: {
      accent: "#000000",
      soft: "#000000",
      background: "#000000",
      text: "#000000",
    },
    benefits: ["Benefit 1", "Benefit 2"],
    puckData: {
      root: { props: { background: "ivory" } },
      content: [],
    },
    en: {
      category: "Category",
      description: "English description",
      thumbnailAlt: "English preview description",
      bestFor: ["Use case"],
      benefits: ["Benefit 1", "Benefit 2"],
    },
  });
})(window);
```

Gunakan id yang stabil karena id tersimpan di `localStorage` dan direferensikan oleh project. Tambahkan `<script src="templates/nama-template.js" defer></script>` sebelum `js/flow-data.js` pada halaman yang memakai katalog.

## Fitur Global

- Light/dark theme dengan logo adaptif.
- Bahasa Indonesia/English.
- Harga IDR/USD dengan nilai USD tetap, bukan live exchange rate.
- Mobile navigation.
- Responsive desktop, tablet, dan 390 px mobile.
- `prefers-reduced-motion` support.
- Progressive enhancement untuk konten utama.

## Batasan MVP

- Payment gateway belum terhubung; checkout hanya simulasi.
- Login, register, Google, dan guest mode hanya menyimpan user di browser.
- Tidak ada backend, database, email verification, atau session server.
- Project hanya tersedia pada browser/perangkat yang sama.
- `p.html` bukan hosting publik sebenarnya; renderer membaca project dari browser yang sama.
- `p.html` hanya merender public project dengan status `published` dan query `?slug=<slug>` yang cocok. Dashboard dapat membuka preview lokal dengan tambahan `&preview=1`.
- Custom domain belum diimplementasikan.

## Konvensi Pengembangan

- Gunakan semantic HTML dan nama class/fungsi deskriptif.
- Jangan menambahkan inline CSS atau JavaScript.
- Gunakan design token serta komponen shared di `css/styles.css`.
- Gunakan `js/shared/core.js` untuk helper umum sebelum membuat util baru.
- Pertahankan light/dark dan sinkronkan copy ID/EN.
- Gunakan native browser API sebelum menambah dependency.
- Jangan mengubah storage key, template id, plan id, atau project schema tanpa memeriksa seluruh consumer.
- Periksa semua fixed width pada viewport 390 px.
- Jangan mengklaim fitur mock sebagai production-ready.
- Baca `docs/MAINTENANCE.md` untuk checklist maintenance harian.

## Validasi

Validasi semua JavaScript dari PowerShell:

```powershell
Get-ChildItem js -Recurse -Filter *.js | ForEach-Object { node --check $_.FullName }
Get-ChildItem templates -Filter *.js | ForEach-Object { node --check $_.FullName }
node --check product_os/script.js
```

Periksa referensi lokal:

```powershell
$pages = Get-ChildItem -Filter *.html
$productOsPages = Get-ChildItem product_os -Filter *.html
foreach ($page in $productOsPages) { $pages += $page }
foreach ($page in $pages) {
  $content = Get-Content -Raw -Encoding utf8 $page.FullName
  $refs = [regex]::Matches($content, '(?:src|href)="([^"]+)"') |
    ForEach-Object { $_.Groups[1].Value } |
    Where-Object {
      $_ -match '^(assets|css|js)/' -or
      $_ -match '^\.\./assets/' -or
      $_ -in @('style.css', 'script.js')
    } |
    Sort-Object -Unique
  foreach ($ref in $refs) {
    $path = Join-Path $page.DirectoryName $ref
    if (!(Test-Path -LiteralPath $path)) { "MISSING in $($page.Name): $ref" }
  }
}
```

Release checklist:

1. Semua local references tersedia.
2. Seluruh JavaScript lolos syntax check.
3. Funnel berhasil dijalankan dari onboarding sampai public preview.
4. Route guard mengarahkan user ke tahap yang benar ketika state kosong.
5. Theme, bahasa, currency, dan mobile menu tetap sinkron.
6. Desktop, tablet, serta viewport 390 px tetap usable.
7. Tidak ada error pada browser console.

## Catatan Promo

Jangan menambahkan countdown palsu. Deadline, stok, kuota, testimonial, atau performance metric harus berasal dari data nyata dan memiliki expired-state yang jelas.
