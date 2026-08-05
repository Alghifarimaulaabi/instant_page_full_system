export type Theme = {
  id: string;
  name: string;
  colors: { primary: string; secondary: string; background: string; text: string };
};

export const THEMES: Theme[] = [
  { id: "forest", name: "Forest", colors: { primary: "#1E5B3E", secondary: "#2F7D57", background: "#FAF8F1", text: "#1A1A1A" } },
  { id: "emerald", name: "Emerald", colors: { primary: "#0F9D63", secondary: "#065F46", background: "#FFFFFF", text: "#111827" } },
];

export function getThemeById(id: string) {
  return THEMES.find((t) => t.id === id);
}