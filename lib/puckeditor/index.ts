// Titik masuk utama lib/puckeditor
// Import dari sini jika hanya perlu komponen atau kategori individual

export { config } from "./config";
export { sharedComponents } from "./components/shared";
export { klinikHewanComponents, klinikHewanKeys } from "./components/klinik-hewan";
export { klinikGigiComponents, klinikGigiKeys } from "./components/klinik-gigi";
export { vetcareComponents, vetcareKeys } from "./components/vetcare";

// Data JSON default per template (untuk fitur "Load Template" di wizard / editor)
// import klinikHewanData from "./components/klinik-hewan/data.json";
// import klinikGigiData from "./components/klinik-gigi/data.json";
// import vetcareData from "./components/vetcare/data.json";
// export { klinikHewanData, klinikGigiData, vetcareData };
