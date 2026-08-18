import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { NextAuthSessionProvider } from "@/components/providers/session-provider";
import { SWRProvider } from "@/components/providers/swr-provider";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const defaultUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.AUTH_URL || "https://instan.page";

export const viewport: Viewport = {
  themeColor: "#071a17",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: {
    default: "InstanPage — Platform Builder Landing Page Siap Promosi untuk UMKM & Bisnis",
    template: "%s | InstanPage",
  },
  description:
    "Buat landing page bisnis profesional & berkonversi tinggi secara cepat tanpa koding. Dilengkapi integrasi WhatsApp Lead Generator, analitik, dan pilihan template terbaik.",
  keywords: [
    "InstanPage",
    "buat landing page",
    "landing page UMKM",
    "landing page cepat",
    "landing page bisnis",
    "website bisnis",
    "landing page WhatsApp",
    "builder landing page Indonesia",
  ],
  authors: [{ name: "InstanPage Team", url: defaultUrl }],
  creator: "InstanPage",
  publisher: "InstanPage",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: defaultUrl,
    siteName: "InstanPage",
    title: "InstanPage — Platform Builder Landing Page Siap Promosi untuk UMKM & Bisnis",
    description:
      "Buat landing page bisnis profesional & berkonversi tinggi secara cepat tanpa koding. Dilengkapi integrasi WhatsApp Lead Generator, analitik, dan pilihan template terbaik.",
    images: [
      {
        url: `${defaultUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "InstanPage — Platform Builder Landing Page Siap Promosi untuk UMKM & Bisnis",
        type: "image/jpeg",
      },
      {
        url: `${defaultUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "InstanPage — Platform Builder Landing Page Siap Promosi untuk UMKM & Bisnis",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "InstanPage — Platform Builder Landing Page Siap Promosi untuk UMKM & Bisnis",
    description:
      "Buat landing page bisnis profesional & berkonversi tinggi secara cepat tanpa koding. Integrasi WhatsApp Leads & Analitik.",
    images: [`${defaultUrl}/og-image.jpg`],
    creator: "@instanpage",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/assets/logo/fav-icon.svg",
    shortcut: "/assets/logo/fav-icon.svg",
    apple: "/assets/logo/fav-icon.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${defaultUrl}/#organization`,
      "name": "InstanPage",
      "url": defaultUrl,
      "logo": {
        "@type": "ImageObject",
        "url": `${defaultUrl}/assets/logo/logo-dark.svg`
      }
    },
    {
      "@type": "WebSite",
      "@id": `${defaultUrl}/#website`,
      "url": defaultUrl,
      "name": "InstanPage",
      "publisher": {
        "@id": `${defaultUrl}/#organization`
      },
      "inLanguage": "id-ID"
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <NextAuthSessionProvider>
          <SWRProvider>{children}</SWRProvider>
        </NextAuthSessionProvider>
      </body>
    </html>
  );
}