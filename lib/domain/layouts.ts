export type Layout = {
  id: string;
  name: string;
  description: string;
};

export const LAYOUTS: Layout[] = [
  { id: "classic", name: "Classic", description: "Hero besar, fitur grid, CTA kontak di bawah" },
  { id: "minimal", name: "Minimal", description: "Fokus ke satu pesan utama + kontak" },
];

export function getLayoutById(id: string) {
  return LAYOUTS.find((l) => l.id === id);
}