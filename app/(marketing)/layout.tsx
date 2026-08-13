import type { Metadata } from "next";
import { MarketingNavbar } from "@/components/marketing/MarketingNavbar";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.AUTH_URL || "https://instan.page";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "InstanPage — Landing Page Instan Siap Promosi untuk UMKM & Bisnis",
    template: "%s | InstanPage",
  },
  description:
    "InstanPage membantu bisnis & UMKM membuat landing page siap promosi berkonversi tinggi secara instan tanpa perlu memulainya dari nol.",
  keywords: [
    "landing page",
    "buat landing page",
    "landing page UMKM",
    "landing page bisnis",
    "website bisnis instan",
    "InstanPage",
    "landing page WhatsApp",
  ],
  authors: [{ name: "InstanPage Team", url: baseUrl }],
  creator: "InstanPage",
  publisher: "InstanPage",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: baseUrl,
    siteName: "InstanPage",
    title: "InstanPage — Landing Page Instan Siap Promosi untuk UMKM & Bisnis",
    description:
      "InstanPage membantu bisnis & UMKM membuat landing page siap promosi berkonversi tinggi secara instan tanpa perlu memulainya dari nol.",
    images: [
      {
        url: `${baseUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "InstanPage — Platform Builder Landing Page Siap Promosi",
        type: "image/jpeg",
      },
      {
        url: `${baseUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "InstanPage — Platform Builder Landing Page Siap Promosi",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "InstanPage — Landing Page Instan Siap Promosi untuk UMKM & Bisnis",
    description: "InstanPage membantu bisnis & UMKM membuat landing page siap promosi tanpa mulai dari nol.",
    images: [`${baseUrl}/og-image.jpg`],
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
    </>
  );
}
