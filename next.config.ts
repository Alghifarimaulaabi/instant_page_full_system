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
    "prisma",
    "bcryptjs",
    "nodemailer",
    "minio",
    "midtrans-client",
    "sharp",
  ],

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
    ],
  },

  // ─── TypeScript ───────────────────────────────────────────────────────────
  // Tetap tampilkan error saat build agar tidak ada bug tersembunyi di production.
  typescript: {
    ignoreBuildErrors: false,
  },
};

export default withNextIntl(nextConfig);