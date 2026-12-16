/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, '../app/(shell)/dashboard/_components/CreateSiteWizardModal.tsx');
let content = fs.readFileSync(targetFile, 'utf8');

const replacements = [
    ['WIZARD PEMBUATAN LANDING PAGE', '{safeT("wizardTitle", "WIZARD PEMBUATAN LANDING PAGE")}'],
    ['"Langkah 1: Pilih Jenis Bisnis & Template"', 'safeT("step1TitleModal", "Langkah 1: Pilih Jenis Bisnis & Template")'],
    ['"Langkah 2: Tentukan Pilihan Layout"', 'safeT("step2TitleModal", "Langkah 2: Tentukan Pilihan Layout")'],
    ['"Langkah 3: Pilih Skema Warna & Gaya"', 'safeT("step3TitleModal", "Langkah 3: Pilih Skema Warna & Gaya")'],
    ['title="Tutup Wizard"', 'title={safeT("closeWizard", "Tutup Wizard")}'],
    ['Judul / Nama Landing Page', '{safeT("siteTitleLabel", "Judul / Nama Landing Page")}'],
    ['"Contoh: Klinik Hewan Pet Care Sahabat"', 'safeT("petTitlePlaceholder", "Contoh: Klinik Hewan Pet Care Sahabat")'],
    ['"Contoh: Lumière Café & Resto"', 'safeT("cafeTitlePlaceholder", "Contoh: Lumière Café & Resto")'],
    ['"Contoh: Klinik Gigi Senyum Sehat"', 'safeT("dentalTitlePlaceholder", "Contoh: Klinik Gigi Senyum Sehat")'],
    ['Nama ini akan menjadi judul utama halaman dan dapat diubah kapan saja di editor.', '{safeT("siteTitleHint", "Nama ini akan menjadi judul utama halaman dan dapat diubah kapan saja di editor.")}'],
    ['Pilih Kategori Bisnis', '{safeT("businessCategory", "Pilih Kategori Bisnis")}'],
    ['Pilih Versi Template {businessLabel(currentBusinessObj.id, currentBusinessObj.name)} ({currentBusinessObj.versions.length} Pilihan)', '{safeT("chooseTemplateVersion", "Pilih Versi Template")} {businessLabel(currentBusinessObj.id, currentBusinessObj.name)} ({currentBusinessObj.versions.length} {safeT("choices", "Pilihan")})'],
    ['Pilih salah satu versi untuk mulai', '{safeT("chooseOneToStart", "Pilih salah satu versi untuk mulai")}'],
    ['>Lihat Preview<', '>{safeT("viewPreview", "Lihat Preview")}<'],
    ['"✓ Terpilih"', 'safeT("selected", "✓ Terpilih")'],
    ['"Pilih"', 'safeT("choose", "Pilih")'],
    ['> Preview<', '> {safeT("preview", "Preview")}<'],
    ['Susunan Tata Letak (Hero & Konten Utama)', '{safeT("layoutAlignmentLabel", "Susunan Tata Letak (Hero & Konten Utama)")}'],
    ['Pilih penataan visual dan posisi konten headline yang paling cocok untuk gaya promosi Anda.', '{safeT("layoutAlignmentHint", "Pilih penataan visual dan posisi konten headline yang paling cocok untuk gaya promosi Anda.")}'],
    ['Pilihan Skema Warna (Tema)', '{safeT("colorSchemeLabel", "Pilihan Skema Warna (Tema)")}'],
    ['Pilih salah satu preset warna yang direkomendasikan, atau kustomisasi warna brand Anda sendiri.', '{safeT("colorSchemeHint", "Pilih salah satu preset warna yang direkomendasikan, atau kustomisasi warna brand Anda sendiri.")}'],
    ['Gunakan Warna Kustom (HEX Color Picker)', '{safeT("customColors", "Gunakan Warna Kustom (HEX Color Picker)")}'],
    ['Warna Kustom Aktif', '{safeT("customModeActive", "Warna Kustom Aktif")}'],
    ['Warna Utama (Primary)', '{safeT("primaryColor", "Warna Utama (Primary)")}'],
    ['Warna Aksen (Secondary)', '{safeT("secondaryColor", "Warna Aksen (Secondary)")}'],
    ['Warna Latar (Background)', '{safeT("backgroundColor", "Warna Latar (Background)")}'],
    ['Preview Template Langsung & Skema Warna Terpilih:', '{safeT("livePreview", "Preview Template Langsung & Skema Warna Terpilih:")}'],
    ['>Batal<', '>{safeT("cancel", "Batal")}<'],
    ['>Kembali<', '>{safeT("previous", "Kembali")}<'],
    ['>Lanjutkan ke Layout<', '>{safeT("continueLayout", "Lanjutkan ke Layout")}<'],
    ['>Lanjutkan ke Warna<', '>{safeT("continueColors", "Lanjutkan ke Warna")}<'],
    ['>Menyiapkan...<', '>{safeT("preparing", "Menyiapkan...")}<'],
    ['>Selesai & Buat Landing Page<', '>{safeT("createAndOpenEditor", "Selesai & Buat Landing Page")}<']
];

for (const [search, replace] of replacements) {
    // Only replace first/all occurrences safely
    content = content.split(search).join(replace);
}

// Special case for progress pills which might have multiple similar texts
content = content.replace(
    '<span className="sm:hidden">Bisnis</span>',
    '<span className="sm:hidden">{safeT("pillBiz", "Bisnis")}</span>'
).replace(
    '<span className="hidden sm:inline">Jenis Bisnis</span>',
    '<span className="hidden sm:inline">{safeT("pillBizFull", "Jenis Bisnis")}</span>'
).replace(
    '<div className="hidden sm:block text-[10px] text-[var(--muted)] truncate">Template & Versi</div>',
    '<div className="hidden sm:block text-[10px] text-[var(--muted)] truncate">{safeT("pillBizDesc", "Template & Versi")}</div>'
).replace(
    '<span className="sm:hidden">Layout</span>',
    '<span className="sm:hidden">{safeT("pillLayout", "Layout")}</span>'
).replace(
    '<span className="hidden sm:inline">Pilihan Layout</span>',
    '<span className="hidden sm:inline">{safeT("pillLayoutFull", "Pilihan Layout")}</span>'
).replace(
    '<div className="hidden sm:block text-[10px] text-[var(--muted)] truncate">Tata Letak Hero</div>',
    '<div className="hidden sm:block text-[10px] text-[var(--muted)] truncate">{safeT("pillLayoutDesc", "Tata Letak Hero")}</div>'
).replace(
    '<span className="sm:hidden">Warna</span>',
    '<span className="sm:hidden">{safeT("pillColor", "Warna")}</span>'
).replace(
    '<span className="hidden sm:inline">Pilihan Warna</span>',
    '<span className="hidden sm:inline">{safeT("pillColorFull", "Pilihan Warna")}</span>'
).replace(
    '<div className="hidden sm:block text-[10px] text-[var(--muted)] truncate">Palet & Preview</div>',
    '<div className="hidden sm:block text-[10px] text-[var(--muted)] truncate">{safeT("pillColorDesc", "Palet & Preview")}</div>'
);

fs.writeFileSync(targetFile, content);
console.log('Static texts replaced!');
