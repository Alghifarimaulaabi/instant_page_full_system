# Instan[page] Maintenance Guide

Panduan ini menjelaskan cara merawat project static MVP Instan[page] tanpa perlu framework atau build step.

## Prinsip Utama

1. Ubah source of truth, bukan hasil render.
2. Jaga script order pada halaman funnel.
3. Jangan menduplikasi data template, plan, atau helper umum.
4. Perlakukan semua data `localStorage` sebagai data prototype, bukan data production.
5. Setelah edit, cek syntax JavaScript dan jalankan flow yang terdampak.

## Struktur Folder

```text
assets/              Gambar, logo, dan thumbnail template
css/styles.css       Design system dan style app utama
docs/                Panduan maintenance developer
js/shared/core.js    Utility umum: storage, text, URL, clipboard
js/flow-data.js      Source of truth template, plan, scoring, default project
js/flow-common.js    Shell halaman funnel: theme, language, menu, FlowStore
js/*.js              Script spesifik halaman
src/puck-editor/     Source React untuk Puck visual editor
js/generated/        Bundle static hasil build Puck editor
templates/           Source template Puck real untuk katalog dan editor
product_os/          SPA dokumentasi internal Product OS
*.html               Halaman static
```

## Shared Utilities

Gunakan `window.Instanpage` dari `js/shared/core.js` untuk kebutuhan umum:

```js
Instanpage.storage.getJson("key", {});
Instanpage.storage.setJson("key", value);
Instanpage.storage.getString("key", "");
Instanpage.text.escapeHtml(value);
Instanpage.text.slugify(value);
Instanpage.url.normalizeExternalUrl(value);
Instanpage.clipboard.copyText(value);
```

Jangan membuat helper `escapeHtml`, `initials`, `capitalize`, storage parser, atau clipboard fallback baru di page script. Tambahkan ke `core.js` kalau helper itu akan dipakai lebih dari satu file.

## Script Order

Halaman funnel yang memakai template/project data:

```html
<script src="js/shared/core.js" defer></script>
<script src="js/flow-data.js" defer></script>
<script src="js/nama-halaman.js" defer></script>
<script src="js/flow-common.js" defer></script>
```

Halaman auth:

```html
<script src="js/shared/core.js" defer></script>
<script src="js/auth-utils.js" defer></script>
<script src="js/login.js" defer></script>
<script src="js/flow-common.js" defer></script>
```

Public renderer:

```html
<script src="js/shared/core.js" defer></script>
<script src="js/p.js" defer></script>
```

`flow-common.js` harus selalu dimuat setelah script halaman, karena script halaman harus mendefinisikan `window.FLOW_PAGE` terlebih dahulu.

## Menambah Halaman Funnel

1. Buat file HTML dengan struktur semantic.
2. Tambahkan `js/shared/core.js`.
3. Tambahkan `js/flow-data.js` hanya jika halaman butuh template, plan, atau project helper.
4. Buat file `js/nama-halaman.js`.
5. Di file JS, definisikan `window.FLOW_PAGE`.
6. Muat `js/flow-common.js` paling akhir.
7. Tambahkan route guard jika halaman membutuhkan state dari tahap sebelumnya.

`editor.html` adalah pengecualian: halaman ini harus tetap bisa dibuka langsung dari origin/port mana pun. Jika `instanpage-project` kosong, editor membuat draft default dari template terpilih atau template pertama di katalog.

## Puck Editor

Puck editor memakai `@puckeditor/core` dan React, tetapi hanya untuk halaman `editor.html`. Source yang boleh diedit:

```text
src/puck-editor/main.jsx
src/puck-editor/puck-editor.css
```

Setelah mengubah source editor, jalankan:

```bash
npm run build:puck
```

Build menghasilkan:

```text
js/generated/puck-editor.js
css/puck-editor.css
```

Jangan edit file generated secara manual. File generated tetap harus tersedia karena `python3 -m http.server` tidak menjalankan bundler.

Puck menyimpan layout ke `instanpage-project.puckData`. Saat user mengedit, editor juga menyinkronkan field penting ke `instanpage-project.content`. `p.html` merender `puckData` jika tersedia dan fallback ke renderer lama untuk project yang belum pernah dibuka di Puck.

Teks utama di canvas preview bersifat inline-editable ketika mode editor aktif. User bisa klik headline, paragraf, CTA label, benefit, testimonial, atau contact text langsung di preview; field sidebar tetap dipakai untuk pengaturan non-teks seperti link, warna, alignment, urutan komponen, dan tambah/hapus section.

Template dasar:

```js
window.FLOW_PAGE = {
  title: {
    id: "Judul - Instan[page]",
    en: "Title - Instan[page]",
  },
  meta: {
    id: "Deskripsi halaman.",
    en: "Page description.",
  },
  translations: {
    en: {
      menuToggle: "Open menu",
    },
  },
  onReady({ FlowStore, isEnglish }) {
    // Page initialization.
  },
  onLanguageChange({ FlowStore, isEnglish }) {
    // Re-render dynamic text when needed.
  },
};
```

## State dan Storage

Gunakan `FlowStore` untuk state funnel:

```js
FlowStore.setTemplateId(template.id);
FlowStore.setPlanId(plan.id);
FlowStore.setProject(createDefaultProject(template));
FlowStore.updateProject({ status: "published" });
```

Gunakan `Instanpage.storage` untuk data non-funnel seperti settings lokal.

Jangan mengganti storage key yang sudah ada tanpa mengecek seluruh consumer:

```text
instanpage-theme
instanpage-language
instanpage-currency
instanpage-onboarding
instanpage-template
instanpage-plan
instanpage-user
instanpage-project
instanpage-dashboard-settings
```

## Public Page Rules

`p.html` hanya boleh merender project jika:

- Ada `?slug=<slug>`.
- Slug sama dengan `instanpage-project.slug`.
- Project sudah berstatus `published`.

Dashboard boleh membuka preview lokal dengan `?preview=1`. Mode ini hanya untuk browser yang sama dan tidak boleh dipakai sebagai copy public link.

CTA dan social link harus lewat `Instanpage.url.normalizeExternalUrl()` sebelum dipasang ke `href`.

## Menambah Template

Tambah template Puck real sebagai file baru di `templates/`. File harus push object ke `window.InstanpageTemplateRegistry`. `js/flow-data.js` akan merge registry tersebut ke `TEMPLATE_CATALOG`.

Pastikan:

- `id` stabil dan tidak berubah setelah dipakai.
- Ada copy Indonesia dan override `en`.
- Ada thumbnail dengan alt text jelas.
- `type` dan `goals` cocok dengan recommendation engine.
- `colors.accent` cukup kontras untuk CTA.
- Ada `puckData` dengan component type yang didukung editor/public renderer.
- Script template dimuat sebelum `js/flow-data.js` pada halaman yang memakai katalog.

## Checklist Sebelum Selesai

Jalankan syntax check:

```bash
for file in js/*.js js/shared/*.js product_os/*.js; do node --check "$file"; done
```

Jalankan static server:

```bash
python -m http.server 8000
```

Cek manual minimal:

1. Homepage ke onboarding.
2. Onboarding ke rekomendasi.
3. Preview template.
4. Pilih plan dan checkout.
5. Dashboard membuka project.
6. Editor menyimpan perubahan.
7. Publish menghasilkan `p.html?slug=<slug>`.
8. Public page tidak muncul untuk slug salah atau project draft.
9. Toggle ID/EN dan light/dark masih jalan.
10. Layout masih usable di lebar 390 px.

## Batasan Prototype

- Tidak ada backend, database, session server, atau payment gateway.
- Auth, OTP, leads, analytics, billing, dan publish masih simulasi.
- Public link hanya membaca data dari browser/perangkat yang sama.
- Jangan menulis copy yang membuat fitur mock terlihat seperti fitur production.
