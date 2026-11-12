import type { Metadata } from "next";
import { cookies } from "next/headers";
import { DashboardIntlProvider, LocaleType } from "@/components/providers/DashboardIntlProvider";

export const metadata: Metadata = { title: "Editor — Instan[page]" };

export default async function PublicEditorLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const rawLocale = cookieStore.get("NEXT_LOCALE")?.value;
  const initialLocale: LocaleType = rawLocale === "en" ? "en" : "id";

  return (
    <DashboardIntlProvider initialLocale={initialLocale}>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />
      {children}
    </DashboardIntlProvider>
  );
}
