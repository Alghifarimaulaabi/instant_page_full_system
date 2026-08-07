# PetCare → Puck Editor Components

Hasil konversi desain **Klinik Hewan Template 2 (PetCare)** ke dalam 8 komponen
`@puckeditor/core` yang siap kamu daftarkan ke Puck config kamu, lalu dipakai
di halaman Instapage kamu.

## Isi folder

```
puck-petcare/
├── config.tsx                        # Config Puck utama (import & pakai / merge ini)
├── components/
│   ├── Header.tsx                    # HeaderNav      – navbar + menu mobile
│   ├── Hero.tsx                      # HeroSplit       – hero image + headline
│   ├── Services.tsx                  # ServicesGrid    – grid layanan
│   ├── WhyUs.tsx                     # WhyUsList       – 4 alasan bernomor
│   ├── Reviews.tsx                   # ReviewsSection  – testimoni + rating bintang
│   ├── Doctors.tsx                   # DoctorsSlider   – slider tim dokter
│   ├── Contact.tsx                   # AreasWeServe    – cek kode pos + peta
│   └── Footer.tsx                    # FooterBar       – info kontak
├── styles/
│   └── petcare-theme.css             # Semua CSS asli (variabel warna, font, kelas)
└── data/
    └── petcare-default-page.json     # Data 1 halaman lengkap, urutan sama seperti desain asli
```

## Cara pasang (3 langkah)

1. **Copy folder `components/` dan `styles/`** ke project Puck kamu (misalnya
   `src/puck/`).
2. **Import `petcare-theme.css` sekali secara global** (contoh di `layout.tsx`
   Next.js atau entry CSS kamu):
   ```tsx
   import "@/puck/styles/petcare-theme.css";
   ```
   Semua komponen memakai nama class yang sama persis dengan desain asli
   (`hero-section`, `service-card`, dll), jadi tampilannya akan identik selama
   file CSS ini ter-load.
3. **Daftarkan komponennya** — dua opsi:
   - **Belum punya config Puck lain** → langsung pakai `config.tsx` yang sudah
     jadi:
     ```tsx
     import { config } from "@/puck/config";
     import { Puck } from "@puckeditor/core";

     <Puck config={config} data={initialData} onPublish={handlePublish} />
     ```
   - **Sudah punya config Puck lain (component library existing)** → jangan
     timpa, cukup gabungkan:
     ```tsx
     import { petCareComponents, petCareCategories } from "@/puck/config";

     export const config: Config = {
       ...existingConfig,
       components: { ...existingConfig.components, ...petCareComponents },
       categories: { ...existingConfig.categories, ...petCareCategories },
     };
     ```

`data/petcare-default-page.json` berisi 1 halaman penuh (Header → Hero →
Services → Why Us → Reviews → Doctors → Areas We Serve → Footer) dengan semua
teks default dari desain asli — tinggal load sebagai `data` awal kalau kamu
mau langsung dapat halaman jadi, tanpa drag-drop manual satu per satu.

## Asumsi & penyederhanaan yang aku ambil

Karena aku belum tahu detail lengkap sistem kamu, ada beberapa hal yang aku
sederhanakan — tolong dicek, gampang kok kalau mau disesuaikan:

- **Gambar (`imageUrl`, `avatarUrl`, dll.) pakai field type `"text"`** (URL
  gambar), bukan komponen upload gambar. Semua default value masih mengarah
  ke path lama (`assets/home_cat.png`, dst) — kamu perlu upload asset-asset
  ini ke storage/CDN kamu lalu ganti URL-nya (baik lewat editor Puck maupun
  update `defaultProps` / JSON). Kalau sistem kamu punya custom field type
  untuk image picker (mis. `type: "custom"` dengan media library), kasih tau
  aku strukturnya dan aku sesuaikan semua field gambar ke situ.
- **Modal "Book an Appointment" (form janji temu) tidak aku buatkan sebagai
  komponen Puck.** Semua tombol "Book Now" sekarang jadi link (`href`) biasa
  yang bisa kamu arahkan ke halaman/section booking terpisah. Modal pop-up
  form biasanya lebih pas sebagai elemen global di luar page-builder
  (bukan section yang di-drag-drop). Kalau kamu tetap mau versi modal-nya
  sebagai komponen Puck tersendiri, bilang saja — aku buatkan.
- **Language switcher (EN/ID) dihilangkan.** Puck tidak punya sistem i18n
  bawaan, jadi tiap teks sekarang jadi field yang bisa diedit langsung lewat
  editor — kalau perlu 2 bahasa, cara paling umum adalah bikin 2 halaman
  terpisah (mis. `/en` dan `/id`) dengan isi field yang berbeda.
- **Slider dokter** memakai scroll native (scroll-snap) + tombol prev/next
  yang men-scroll container, bukan animasi `transform` seperti `app.js`
  aslinya — lebih ringan dan tidak butuh script eksternal, tapi kalau kamu
  ingin perilaku slider yang identik 1:1 dengan versi lama, kasih tau.
- **Cek kode pos ("Areas we serve")** sudah interaktif penuh (state React di
  komponen itu sendiri) dan daftar kode pos yang di-cover bisa diedit lewat
  Puck (field array `coverageZips`) — tidak butuh backend.
- Field type yang dipakai hanya `text`, `textarea`, `select`, dan `array`
  (mengikuti pola field yang kamu contohkan). Kalau kamu punya field custom
  lain (color picker, rich text, dsb.) yang ingin dipakai di komponen
  tertentu, kasih tahu aku field mana yang mau diganti.

## Kalau mau aku sesuaikan lagi

Kirim salah satu dari ini dan aku update filenya:
- Struktur field image-upload / media library kamu
- Mau modal booking dibuatkan sebagai komponen Puck terpisah atau tidak
- Warna/font kalau ada penyesuaian brand dari desain aslinya
