import type { Metadata } from "next";

export const metadata: Metadata = { title: "Instan[page]" };

export default function ShellLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}