"use client";

import React from "react";

export default function PrivacyPage() {
  return (
    <main id="top">
      {/* ── HERO ── */}
      <section className="info-hero">
        <div className="container info-hero-inner reveal">
          <span className="eyebrow" data-i18n="legalEyebrow">Informasi legal</span>
          <h1 data-i18n="privacyTitle">Privacy and Policy</h1>
          <p data-i18n="privacyIntro">
            Penjelasan mengenai data yang digunakan, disimpan, dan dilindungi ketika kamu memakai Instan[page].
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
            <a href="#data" data-i18n="privacyNav1">Data yang dikumpulkan</a>
            <a href="#penggunaan" data-i18n="privacyNav2">Penggunaan data</a>
            <a href="#penyimpanan" data-i18n="privacyNav3">Penyimpanan</a>
            <a href="#hak" data-i18n="privacyNav4">Hak pengguna</a>
            <a href="#perubahan" data-i18n="privacyNav5">Perubahan kebijakan</a>
          </aside>
          <article className="info-content info-document">
            <section className="info-card reveal" id="data">
              <span className="info-number">01</span>
              <h2 data-i18n="privacy1Title">Data yang dapat dikumpulkan</h2>
              <p data-i18n="privacy1Copy">
                Data dapat mencakup nama, email, pilihan template, paket, jawaban onboarding, konten landing page,
                preferensi bahasa dan tema, serta informasi teknis yang diperlukan untuk menjalankan layanan.
              </p>
            </section>
            <section className="info-card reveal" id="penggunaan">
              <span className="info-number">02</span>
              <h2 data-i18n="privacy2Title">Cara kami menggunakan data</h2>
              <p data-i18n="privacy2Copy">
                Data digunakan untuk menjalankan fitur, menyimpan proyek, menampilkan rekomendasi, meningkatkan
                pengalaman pengguna, memberikan bantuan, dan memenuhi kewajiban hukum yang berlaku.
              </p>
            </section>
            <section className="info-card reveal">
              <span className="info-number">03</span>
              <h2 data-i18n="privacy3Title">Cookies dan penyimpanan browser</h2>
              <p data-i18n="privacy3Copy">
                Sistem menggunakan cookie dan penyimpanan lokal untuk menyimpan preferensi sesi dan data autentikasi.
              </p>
            </section>
            <section className="info-card reveal" id="penyimpanan">
              <span className="info-number">04</span>
              <h2 data-i18n="privacy4Title">Penyimpanan dan keamanan</h2>
              <p data-i18n="privacy4Copy">
                Kami menerapkan langkah keamanan standar industri untuk melindungi data pengguna dari akses yang tidak
                sah.
              </p>
            </section>
            <section className="info-card reveal">
              <span className="info-number">05</span>
              <h2 data-i18n="privacy5Title">Berbagi data</h2>
              <p data-i18n="privacy5Copy">
                Kami tidak menjual data pribadi. Data hanya dapat dibagikan kepada penyedia layanan yang diperlukan untuk
                operasional atau ketika diwajibkan oleh hukum.
              </p>
            </section>
            <section className="info-card reveal" id="hak">
              <span className="info-number">06</span>
              <h2 data-i18n="privacy6Title">Hak dan pilihan pengguna</h2>
              <p data-i18n="privacy6Copy">
                Pengguna berhak untuk mengakses, memperbarui, atau meminta penghapusan data akun dan proyek mereka
                kapan saja melalui dashboard.
              </p>
            </section>
            <section className="info-card reveal">
              <span className="info-number">07</span>
              <h2 data-i18n="privacy7Title">Tautan pihak ketiga</h2>
              <p data-i18n="privacy7Copy">
                Landing page dapat memuat tautan menuju layanan pihak ketiga. Kebijakan privasi pihak tersebut berlaku
                ketika kamu meninggalkan Instan[page].
              </p>
            </section>
            <section className="info-card reveal" id="perubahan">
              <span className="info-number">08</span>
              <h2 data-i18n="privacy8Title">Perubahan kebijakan</h2>
              <p data-i18n="privacy8Copy">
                Kebijakan ini dapat diperbarui mengikuti perkembangan produk dan peraturan. Perubahan penting akan
                ditandai melalui tanggal pembaruan pada halaman ini.
              </p>
            </section>
          </article>
        </div>
      </section>
    </main>
  );
}
