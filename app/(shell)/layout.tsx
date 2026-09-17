import type { Metadata } from "next";
import { cookies } from "next/headers";
import { DashboardIntlProvider, LocaleType } from "@/components/providers/DashboardIntlProvider";
import "./dashboard.css";
import "./editor.css";
import "./puck-editor.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Instan[page]" };

export default async function ShellLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const rawLocale = cookieStore.get("NEXT_LOCALE")?.value;
  const initialLocale: LocaleType = rawLocale === "en" ? "en" : "id";

  return <DashboardIntlProvider initialLocale={initialLocale}>{children}</DashboardIntlProvider>;
}