# VetCare → Puck Editor Components

Hasil konversi desain **Klinik Hewan Template 3 (VetCare)** ke dalam 6 komponen
`@puckeditor/core` yang siap kamu daftarkan ke Puck config kamu, lalu dipakai
di halaman InstaPage kamu. Strukturnya mengikuti pola yang sama seperti paket
`puck-petcare` yang kamu kirim sebagai contoh.

## Isi folder

```
puck-vetcare/
├── config.tsx                       # Config Puck utama (import & pakai / merge ini)
├── components/
│   ├── Navbar.tsx                   # Navbar          – navbar glass pill + burger mobile
│   ├── Hero.tsx                     # HeroSlider      – hero + slide headline + video card
│   ├── About.tsx                    # AboutSection    – dual overlay card + stats grid
│   ├── Gallery.tsx                  # GalleryCarousel – banner slide auto-rotate
│   ├── Doctors.tsx                  # DoctorsGrid     – grid kartu dokter/layanan
│   └── Footer.tsx                   # FooterBar       – footer 5 kolom + feature bar
├── styles/
│   └── vetcare-theme.css            # CSS asli persis (semua class & variabel warna)
├── assets/                          # Semua gambar asli dari desain (hero_cat.jpg, dst)
└── data/
    └── vetcare-default-page.json    # Data 1 halaman lengkap, urutan sama seperti desain asli
```

## Cara pasang (3 langkah)

1. **Copy folder `components/`, `styles/`, dan `assets/`** ke project Puck
   kamu (misalnya `src/puck/`).
2. **Import `vetcare-theme.css` sekali secara global** (contoh di `layout.tsx`
   Next.js atau entry CSS kamu):
   ```tsx
   import "@/puck/styles/vetcare-theme.css";
   ```
   Semua komponen memakai nama class yang sama persis dengan desain asli
   (`hero-section`, `about-card-custom`, `doctor-card`, dll), jadi tampilannya
   akan identik selama file CSS ini ter-load.
3. **Daftarkan komponennya** — dua opsi:
   - **Belum punya config Puck lain** → langsung pakai `config.tsx` yang
     sudah jadi:
     ```tsx
     import { config } from "@/puck/config";
     import { Puck } from "@puckeditor/core";

     <Puck config={config} data={initialData} onPublish={handlePublish} />
     ```
   - **Sudah punya config Puck lain (component library existing)** → jangan
     timpa, cukup gabungkan:
     ```tsx
     import { vetCareComponents, vetCareCategories } from "@/puck/config";

     export const config: Config = {
       ...existingConfig,
       components: { ...existingConfig.components, ...vetCareComponents },
       categories: { ...existingConfig.categories, ...vetCareCategories },
     };
     ```

`data/vetcare-default-page.json` berisi 1 halaman penuh (Navbar → Hero →
About → Gallery → Doctors → Footer) dengan semua teks default dari desain
asli — tinggal load sebagai `data` awal kalau kamu mau langsung dapat
halaman jadi, tanpa drag-drop manual satu per satu.

## Asumsi & penyederhanaan yang aku ambil

- **Gambar (`imageUrl`, `bgImageUrl`, dll.) pakai field type `"text"`** (URL
  gambar), bukan komponen upload gambar. Semua default value masih mengarah
  ke path lama (`assets/hero_cat.jpg`, dst) — upload folder `assets/` ke
  storage/CDN kamu lalu ganti URL-nya (lewat editor Puck atau update
  `defaultProps` / JSON). Kalau sistem kamu punya field type khusus untuk
  image picker (media library), kasih tahu strukturnya dan aku sesuaikan.
- **Modal "Book Consultation" (form booking) tidak dibuatkan sebagai
  komponen Puck.** Tombol "Book Consult Now" / "Book a Consultant" sekarang
  jadi link `href` biasa yang bisa kamu arahkan ke section/halaman booking
  terpisah. Kalau kamu tetap mau versi modal-nya sebagai komponen Puck
  tersendiri, bilang saja — aku buatkan.
- **Video modal (hero) tetap dipertahankan** sebagai state internal di
  `HeroSlider` — klik tombol play akan membuka lightbox video sendiri
  (tidak butuh script eksternal).
- **Language switcher (ID/EN) dihilangkan.** Puck tidak punya sistem i18n
  bawaan, jadi tiap teks sekarang jadi field yang bisa diedit langsung lewat
  editor — kalau perlu 2 bahasa, cara paling umum adalah bikin 2 halaman
  terpisah dengan isi field yang berbeda.
- **Gallery carousel** memakai `useState` + `useEffect` (autoplay interval
  bisa diatur/di-nonaktifkan lewat field `autoplayMs`) dan navigasi klik pada
  progress bar — perilakunya setara dengan `script.js` asli tanpa butuh file
  JS eksternal.
- Field type yang dipakai hanya `text`, `textarea`, `number`, dan `array`
  (mengikuti pola field di contoh `puck-petcare`). Kalau kamu punya field
  custom lain (color picker, rich text, dsb.), kasih tahu komponen mana yang
  mau diganti.

## Kalau mau aku sesuaikan lagi

Kirim salah satu dari ini dan aku update filenya:
- Struktur field image-upload / media library kamu
- Mau modal booking dibuatkan sebagai komponen Puck terpisah atau tidak
- Warna/font kalau ada penyesuaian brand dari desain aslinya
