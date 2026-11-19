import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  // ─── Standalone Build ─────────────────────────────────────────────────────
  // Menghasilkan folder .next/standalone yang berisi server.js mandiri.
  // Diperlukan untuk deployment Docker & VPS tanpa node_modules penuh.
  output: "standalone",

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