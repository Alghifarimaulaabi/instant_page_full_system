export type Niche = {
  id: string;
  name: string;
  description: string;
};

export const NICHES: Niche[] = [
  { id: "klinik", name: "Klinik & Kesehatan", description: "Klinik gigi, klinik umum, praktik dokter, apotek" },
  { id: "kuliner", name: "Kuliner & Resto", description: "Restoran, kafe, catering, UMKM makanan" },
  { id: "jasa", name: "Jasa & Servis", description: "Salon, bengkel, laundry, jasa reparasi" },
];

export function getNicheById(id: string) {
  return NICHES.find((n) => n.id === id);
}