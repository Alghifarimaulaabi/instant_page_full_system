import type { ReactNode } from "react";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { MarketingNavbar } from "@/components/marketing/MarketingNavbar";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import "./auth.css";
import "../(marketing)/flow.css";

export default async function AuthLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const layoutMessages = {
    Navbar: (messages as Record<string, unknown>).Navbar,
    Footer: (messages as Record<string, unknown>).Footer,
    Auth: (messages as Record<string, unknown>).Auth,
  };

  return (
    <NextIntlClientProvider locale={locale} messages={layoutMessages}>
      <div className="flow-page auth-page">
        <MarketingNavbar />
        <main id="top" className="flow-main">
          <div className="container auth-shell">
            <div className="auth-card reveal">
              {children}
            </div>
          </div>
        </main>
        <MarketingFooter />
      </div>
    </NextIntlClientProvider>
  );
}
