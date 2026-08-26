import type { Metadata } from "next";
import { MarketingNavbar } from "@/components/marketing/MarketingNavbar";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import { RevealObserver } from "@/components/marketing/RevealObserver";

export const metadata: Metadata = {
  title: {
    default: "Instan[page] — Landing page siap promosi",
    template: "%s — Instan[page]",
  },
  description:
    "Instan[page] membantu bisnis membuat landing page siap promosi tanpa mulai dari nol.",
  keywords: [
    "landing page",
    "buat landing page",
    "landing page gratis",
    "landing page UMKM",
    "landing page bisnis",
    "website bisnis",
    "InstanPage",
  ],
  authors: [{ name: "InstanPage" }],
  creator: "InstanPage",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: process.env.AUTH_URL || "https://instan.page",
    siteName: "Instan[page]",
    title: "Instan[page] — Landing page siap promosi",
    description:
      "Instan[page] membantu bisnis membuat landing page siap promosi tanpa mulai dari nol.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Instan[page] — Landing page siap promosi",
    description: "Instan[page] membantu bisnis membuat landing page siap promosi tanpa mulai dari nol.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <MarketingNavbar />
      {children}
      <MarketingFooter />
      <RevealObserver />
    </>
  );
}
