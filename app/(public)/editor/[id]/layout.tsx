import type { Metadata } from "next";
import "@/lib/puck/klinik-hewan.css"; // CSS klinik dari desainer

export const metadata: Metadata = { title: "Editor — Instan[page]" };

export default function PublicEditorLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />
      {children}
    </>
  );
}