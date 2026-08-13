import { z } from "zod";

export const RESERVED_SLUGS = new Set([
  "admin",
  "api",
  "dashboard",
  "editor",
  "www",
  "app",
  "auth",
  "login",
  "register",
  "settings",
  "billing",
  "docs",
  "help",
  "support",
  "static",
  "public",
  "assets",
  "instan",
  "instanpage",
]);

export const slugSchema = z
  .string()
  .min(3, "Slug minimal 3 karakter")
  .max(63, "Slug maksimal 63 karakter")
  .regex(
    /^[a-z0-9]+(-[a-z0-9]+)*$/,
    "Slug hanya boleh huruf kecil, angka, dan strip (tidak boleh diawali/diakhiri strip)"
  )
  .refine(
    (val) => /[a-z]/.test(val),
    "Nama domain harus kombinasi huruf, angka, dan (-), tidak boleh hanya angka saja atau (-) saja"
  );
