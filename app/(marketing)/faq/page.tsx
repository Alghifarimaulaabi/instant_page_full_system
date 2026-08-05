"use client";

import React from "react";

export default function FaqPage() {
  return (
    <main id="top">
      {/* ── HERO ── */}
      <section className="info-hero">
        <div className="container info-hero-inner reveal">
          <span className="eyebrow" data-i18n="faqEyebrow">Pusat bantuan</span>
          <h1 data-i18n="faqTitle">Ada yang ingin kamu tanyakan?</h1>
          <p data-i18n="faqIntro">
            Temukan jawaban singkat tentang cara kerja Instan[page], template, paket, editor, dan proses publikasi.
          </p>
        </div>
      </section>

      {/* ── FAQ CONTENT ── */}
      <section className="section info-section">
        <div className="container info-layout">
          <aside className="info-sidebar reveal" aria-label="Kategori FAQ" data-i18n-aria-label="faqCategoryLabel">
            <span className="info-sidebar-label" data-i18n="onThisPage">Di halaman ini</span>
            <a href="#umum" data-i18n="faqGeneral">Umum</a>
            <a href="#template-paket" data-i18n="faqTemplatesPlans">Template & paket</a>
            <a href="#editor-publikasi" data-i18n="faqEditorPublish">Editor & publikasi</a>
          </aside>

          <div className="info-content">
            <section className="info-card reveal" id="umum">
              <span className="eyebrow" data-i18n="faqGeneral">Umum</span>
              <h2 data-i18n="faqGeneralTitle">Memahami Instan[page]</h2>
              <div className="faq-list">
                <details open>
                  <summary data-i18n="q1">Apa itu Instan[page]?</summary>
                  <p data-i18n="a1">
                    Instan[page] adalah platform untuk membuat landing page promosi dari template siap pakai tanpa harus
                    mulai dari halaman kosong.
                  </p>
                </details>
                <details>
                  <summary data-i18n="q2">Apakah saya perlu bisa coding?</summary>
                  <p data-i18n="a2">
                    Tidak. Kamu dapat memilih template dan mengubah konten melalui editor yang sudah disederhanakan.
                  </p>
                </details>
                <details>
                  <summary data-i18n="q3">Bisnis apa saja yang bisa memakai Instan[page]?</summary>
                  <p data-i18n="a3">
                    Instan[page] cocok untuk produk, jasa, event, kelas, campaign, bisnis lokal, dan kebutuhan promosi
                    lainnya.
                  </p>
                </details>
              </div>
            </section>

            <section className="info-card reveal" id="template-paket">
              <span className="eyebrow" data-i18n="faqTemplatesPlans">Template & paket</span>
              <h2 data-i18n="faqTemplatesTitle">Memilih tampilan dan paket</h2>
              <div className="faq-list">
                <details>
                  <summary data-i18n="q4">Bagaimana cara memilih template?</summary>
                  <p data-i18n="a4">
                    Jawab pertanyaan tentang jenis halaman dan tujuan promosi. Sistem akan menampilkan rekomendasi
                    template yang paling relevan.
                  </p>
                </details>
                <details>
                  <summary data-i18n="q5">Apakah template bisa disesuaikan?</summary>
                  <p data-i18n="a5">
                    Bisa. Teks, CTA, benefit, testimoni, kontak, dan warna utama dapat diperbarui melalui editor.
                  </p>
                </details>
                <details>
                  <summary data-i18n="q6">Apakah paket bisa ditingkatkan?</summary>
                  <p data-i18n="a6">
                    Bisa. Pilih paket yang lebih sesuai ketika kebutuhan promosi atau jumlah halamanmu berkembang.
                  </p>
                </details>
                <details>
                  <summary data-i18n="q7">Apa perbedaan subdomain dan custom domain?</summary>
                  <p data-i18n="a7">
                    Subdomain memakai alamat Instan[page], sedangkan custom domain menggunakan domain milik bisnismu sendiri.
                  </p>
                </details>
              </div>
            </section>

            <section className="info-card reveal" id="editor-publikasi">
              <span className="eyebrow" data-i18n="faqEditorPublish">Editor & publikasi</span>
              <h2 data-i18n="faqEditorTitle">Mengedit dan menerbitkan halaman</h2>
              <div className="faq-list">
                <details>
                  <summary data-i18n="q8">Apakah perubahan tersimpan otomatis?</summary>
                  <p data-i18n="a8">
                    Data proyek Anda tersimpan aman secara otomatis di server cloud Instan[page].
                  </p>
                </details>
                <details>
                  <summary data-i18n="q9">Apakah halaman bisa dibuka dari perangkat lain?</summary>
                  <p data-i18n="a9">
                    Ya. Semua halaman yang sudah dipublikasikan bersifat publik dan dapat diakses dari browser maupun perangkat apa saja.
                  </p>
                </details>
                <details>
                  <summary data-i18n="q10">Apakah pembayaran terhubung otomatis?</summary>
                  <p data-i18n="a10">
                    Ya. Instan[page] terintegrasi dengan Payment Gateway Midtrans untuk proses langganan dan aktivasi instan.
                  </p>
                </details>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
