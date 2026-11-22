import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const isVercel = Boolean(process.env.VERCEL);

const nextConfig: NextConfig = {
  // ─── Standalone Build ─────────────────────────────────────────────────────
  // Menghasilkan folder .next/standalone yang berisi server.js mandiri.
  // Diperlukan untuk deployment Docker & VPS; dinonaktifkan di Vercel agar tidak menggandakan output build.
  output: isVercel ? undefined : "standalone",

  // ─── Server-Side External Packages ────────────────────────────────────────
  // Paket-paket berikut menggunakan binary native / tidak bisa di-bundle webpack.
  // Harus dibiarkan di-resolve dari node_modules di runtime, bukan di-bundle.
  serverExternalPackages: [
    "@prisma/client",
    "@prisma/adapter-pg",
    "pg",
    "prisma",
    "bcryptjs",
    "nodemailer",
    "cloudinary",
    "minio",
    "midtrans-client",
    "sharp",
    "geoip-lite",   // Load MaxMind DB ke memori — tidak bisa di-bundle webpack
    "ua-parser-js", // ESM-only di versi baru, biarkan runtime resolve
  ],

  // ─── Output File Tracing Excludes ─────────────────────────────────────────
  // Cegah @vercel/nft membungkus aset statis public/ dan file non-runtime ke dalam Serverless Functions.
  // Di Vercel, database geoip-lite (110MB) juga dikecualikan karena GeoIP menggunakan x-vercel-ip-* headers.
  outputFileTracingExcludes: {
    "*": [
      "public/assets/**",
      "public/themes/**",
      "public/uploads/**",
      "public/*.png",
      "public/*.jpg",
      "public/*.svg",
      "temp_template3_revision/**",
      "tests/**",
      "docs/**",
      ...(isVercel ? ["**/geoip-lite/**"] : []),
    ],
  },

  // ─── Webpack Externals ────────────────────────────────────────────────────
  // geoip-lite mencoba membaca file .mmdb dari disk saat di-import.
  // Di Vercel serverless, file ini tidak ada. Kita tandai sebagai optional
  // agar build tidak crash — runtime fallback ke x-vercel-ip-* headers.
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals = [
        ...(Array.isArray(config.externals) ? config.externals : []),
        "geoip-lite",
      ];
    }
    return config;
  },

  // ─── Image Optimization ───────────────────────────────────────────────────
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
      },
      {
        protocol: "http",
        hostname: "minio",
      },
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },

  // ─── TypeScript ───────────────────────────────────────────────────────────
  // Tetap tampilkan error saat build agar tidak ada bug tersembunyi di production.
  typescript: {
    ignoreBuildErrors: false,
  },
};

export default withNextIntl(nextConfig);