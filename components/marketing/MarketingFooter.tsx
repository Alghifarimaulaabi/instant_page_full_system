"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

export function MarketingFooter() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const savedTheme = (localStorage.getItem("instanpage-theme") as "light" | "dark") || "light";
    setTheme(savedTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("instanpage-theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-intro">
            <Link href="/" className="brand" aria-label="Instanpage, kembali ke beranda">
              <img
                className="brand-logo brand-logo-light"
                src="/assets/logo/logo-light.svg"
                alt="Instan[page]"
                width="480"
                height="107"
              />
              <img
                className="brand-logo brand-logo-dark"
                src="/assets/logo/logo-dark.svg"
                alt="Instan[page]"
                width="480"
                height="107"
              />
            </Link>
            <p>Platform landing page instan untuk promosi produk, jasa, event, kelas, dan campaign.</p>
          </div>
          <div className="footer-column">
            <h3>Produk</h3>
            <Link href="/fitur">Fitur</Link>
            <Link href="/template">Template</Link>
            <Link href="/harga">Harga</Link>
          </div>
          <div className="footer-column">
            <h3>Navigasi</h3>
            <Link href="/tentang">Tentang</Link>
            <Link href="/register">Daftar</Link>
            <Link href="/login">Masuk</Link>
          </div>
          <div className="footer-column">
            <h3>Bantuan</h3>
            <Link href="/faq">FAQ</Link>
            <Link href="/terms-of-service">Syarat dan Ketentuan</Link>
            <Link href="/privacy-policy">Privacy and Policy</Link>
            <Link href="/kontak">Kontak</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Instan[page]. Semua hak dilindungi.</span>
          <div className="footer-preferences">
            <span>Dibuat untuk bisnis yang ingin bergerak lebih cepat.</span>
            <button
              className="icon-btn"
              id="theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label="Ganti tema"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3a6 6 0 0 0 9 9 9 0 1 1-9-9Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
