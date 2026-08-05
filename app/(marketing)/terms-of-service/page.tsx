"use client";

import React from "react";

export default function TermsPage() {
  return (
    <main id="top">
      {/* ── HERO ── */}
      <section className="info-hero">
        <div className="container info-hero-inner reveal">
          <span className="eyebrow" data-i18n="legalEyebrow">Informasi legal</span>
          <h1 data-i18n="termTitle">Syarat dan Ketentuan</h1>
          <p data-i18n="termIntro">
            Ketentuan dasar yang mengatur penggunaan website, aplikasi, dan layanan Instan[page].
          </p>
          <span className="info-updated" data-i18n="updated">
            Terakhir diperbarui: 25 Juni 2026
          </span>
        </div>
      </section>

      {/* ── CONTENT ── */}
      <section className="section info-section">
        <div className="container info-layout">
          <aside className="info-sidebar reveal">
            <span className="info-sidebar-label" data-i18n="onThisPage">Di halaman ini</span>
            <a href="#penerimaan" data-i18n="termNav1">Penerimaan</a>
            <a href="#layanan" data-i18n="termNav2">Layanan</a>
            <a href="#pengguna" data-i18n="termNav3">Tanggung jawab pengguna</a>
            <a href="#pembayaran" data-i18n="termNav4">Pembayaran</a>
            <a href="#batasan" data-i18n="termNav5">Batasan</a>
          </aside>
          <article className="info-content info-document">
            <section className="info-card reveal" id="penerimaan">
              <span className="info-number">01</span>
              <h2 data-i18n="term1Title">Penerimaan ketentuan</h2>
              <p data-i18n="term1Copy">
                Dengan mengakses atau menggunakan Instan[page], kamu menyatakan telah membaca dan menyetujui ketentuan
                ini. Jika tidak setuju, hentikan penggunaan layanan.
              </p>
            </section>
            <section className="info-card reveal" id="layanan">
              <span className="info-number">02</span>
              <h2 data-i18n="term2Title">Ruang lingkup layanan</h2>
              <p data-i18n="term2Copy">
                Instan[page] membantu pengguna memilih template, mengatur konten, dan menyiapkan landing page promosi.
              </p>
            </section>
            <section className="info-card reveal" id="pengguna">
              <span className="info-number">03</span>
              <h2 data-i18n="term3Title">Akun dan tanggung jawab pengguna</h2>
              <p data-i18n="term3Copy">
                Kamu bertanggung jawab atas kebenaran konten, penawaran, gambar, kontak, dan informasi bisnis yang
                dimasukkan. Jangan menggunakan layanan untuk aktivitas ilegal, menyesatkan, atau melanggar hak pihak lain.
              </p>
            </section>
            <section className="info-card reveal">
              <span className="info-number">04</span>
              <h2 data-i18n="term4Title">Konten dan hak penggunaan</h2>
              <p data-i18n="term4Copy">
                Kamu tetap memiliki hak atas konten yang kamu masukkan. Kamu memberikan izin terbatas kepada Instan[page]
                untuk memproses dan menampilkan konten tersebut selama diperlukan untuk menjalankan layanan.
              </p>
            </section>
            <section className="info-card reveal" id="pembayaran">
              <span className="info-number">05</span>
              <h2 data-i18n="term5Title">Paket dan pembayaran</h2>
              <p data-i18n="term5Copy">
                Harga, durasi paket, metode pembayaran, dan kebijakan pengembalian dana akan mengikuti informasi yang
                ditampilkan saat checkout via Midtrans Payment Gateway.
              </p>
            </section>
            <section className="info-card reveal">
              <span className="info-number">06</span>
              <h2 data-i18n="term6Title">Ketersediaan layanan</h2>
              <p data-i18n="term6Copy">
                Kami berupaya menjaga layanan tetap tersedia, tetapi tidak menjamin akses tanpa gangguan. Pemeliharaan,
                peningkatan sistem, atau kondisi di luar kendali dapat memengaruhi ketersediaan.
              </p>
            </section>
            <section className="info-card reveal" id="batasan">
              <span className="info-number">07</span>
              <h2 data-i18n="term7Title">Batasan tanggung jawab</h2>
              <p data-i18n="term7Copy">
                Pengguna tetap bertanggung jawab atas hasil campaign, kepatuhan penawaran, dan keputusan bisnis.
                Instan[page] tidak menjamin jumlah leads, penjualan, booking, atau hasil promosi tertentu.
              </p>
            </section>
            <section className="info-card reveal">
              <span className="info-number">08</span>
              <h2 data-i18n="term8Title">Perubahan ketentuan</h2>
              <p data-i18n="term8Copy">
                Ketentuan dapat diperbarui untuk menyesuaikan perubahan produk atau peraturan. Tanggal pembaruan akan
                ditampilkan pada halaman ini.
              </p>
            </section>
          </article>
        </div>
      </section>
    </main>
  );
}
