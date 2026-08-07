"use client";

import React from "react";
import Link from "next/link";
import { CtaButton } from "@/components/marketing/CtaButton";

export default function AboutPage() {
  return (
    <main id="top">
      {/* ── HERO ── */}
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div className="about-hero-copy reveal">
            <span className="eyebrow" data-i18n="heroEyebrow">Tentang Instan[page]</span>
            <h1 data-i18n="heroTitle">Kami bantu bisnis bikin halaman promosi dengan lebih cepat.</h1>
            <p data-i18n="heroCopy">
              Instan[page] dibuat untuk kamu yang ingin punya landing page rapi, fokus, dan siap dipromosikan tanpa
              harus mulai dari nol.
            </p>
            <div className="hero-actions">
              <CtaButton label="Coba Sekarang" showArrow />
              <a className="btn btn-secondary" href="#cerita" data-i18n="readStory">
                Baca Cerita Kami
              </a>
            </div>
          </div>
          <div
            className="about-hero-visual reveal"
            aria-label="Prinsip Instanpage"
            data-i18n-aria-label="principleLabel"
          >
            <span className="about-visual-label" data-i18n="visualLabel">
              Prinsip kami sederhana
            </span>
            <div className="about-principle about-principle-one">
              <strong>01</strong>
              <span data-i18n="onePage">Satu halaman</span>
            </div>
            <div className="about-principle about-principle-two">
              <strong>02</strong>
              <span data-i18n="oneOffer">Satu penawaran</span>
            </div>
            <div className="about-principle about-principle-three">
              <strong>03</strong>
              <span data-i18n="oneGoal">Satu tujuan utama</span>
            </div>
            <div className="about-visual-mark" aria-hidden="true">
              ▲
            </div>
          </div>
        </div>
      </section>

      {/* ── CERITA ── */}
      <section className="section about-story" id="cerita">
        <div className="container about-story-grid">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="storyEyebrow">Kenapa kami ada</span>
            <h2 data-i18n="storyTitle">Penawaran yang bagus layak ditampilkan dengan lebih meyakinkan.</h2>
          </div>
          <div className="about-story-copy reveal">
            <p data-i18n="storyCopy1">
              Banyak bisnis kecil punya produk atau jasa yang bagus, tetapi membuat halaman promosi sering terasa
              rumit. Harus memikirkan desain, copywriting, struktur, sampai urusan teknis yang tidak semua orang
              pahami.
            </p>
            <p data-i18n="storyCopy2">
              Instan[page] hadir untuk menyederhanakan proses itu. Dengan template siap pakai dan alur yang mudah
              dipahami, kamu bisa lebih cepat membuat halaman promosi untuk produk, jasa, event, kelas, campaign, atau
              kebutuhan bisnis lainnya.
            </p>
            <div className="story-highlight">
              <span data-i18n="brandPromiseLabel">Brand promise</span>
              <strong data-i18n="brandPromise">
                “Bikin landing page jadi cepat, rapi, dan siap dipromosikan.”
              </strong>
            </div>
          </div>
        </div>
      </section>

      {/* ── BELIEFS ── */}
      <section className="section about-beliefs">
        <div className="container">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="beliefEyebrow">Apa yang kami percaya</span>
            <h2 data-i18n="beliefTitle">Landing page yang baik tidak harus rumit.</h2>
            <p data-i18n="beliefCopy">
              Yang penting adalah fokus, jelas, dan membantu calon pelanggan mengambil keputusan.
            </p>
          </div>
          <div className="belief-grid">
            <article className="belief-card reveal">
              <span>01</span>
              <h3 data-i18n="beliefEasyTitle">Promosi harus lebih mudah</h3>
              <p data-i18n="beliefEasyCopy">
                Proses yang sederhana membantu bisnis bergerak tanpa terhambat urusan teknis.
              </p>
            </article>
            <article className="belief-card featured reveal">
              <span>02</span>
              <h3 data-i18n="beliefTemplateTitle">Template adalah titik mulai</h3>
              <p data-i18n="beliefTemplateCopy">
                Struktur yang sudah dipikirkan membuat bisnis lebih cepat tampil profesional.
              </p>
            </article>
            <article className="belief-card reveal">
              <span>03</span>
              <h3 data-i18n="beliefFocusTitle">Fokus mendorong aksi</h3>
              <p data-i18n="beliefFocusCopy">
                Satu penawaran dan CTA yang jelas membantu calon pelanggan mengambil keputusan.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ── HELP STEPS ── */}
      <section className="section about-help">
        <div className="container">
          <div className="about-help-heading reveal">
            <div className="section-heading">
              <span className="eyebrow" data-i18n="helpEyebrow">Cara kami membantu</span>
              <h2 data-i18n="helpTitle">Dari kebutuhan promosi sampai template yang lebih cocok.</h2>
            </div>
            <p data-i18n="helpIntro">
              Kamu cukup menentukan ingin membuat halaman untuk apa dan hasil apa yang ingin dicapai. Kami
              menyederhanakan langkah berikutnya.
            </p>
          </div>
          <div className="help-steps">
            <article className="help-step reveal">
              <span>01</span>
              <h3 data-i18n="helpStep1Title">Pilih kebutuhan</h3>
              <p data-i18n="helpStep1Copy">Produk, jasa, event, kelas, atau campaign.</p>
            </article>
            <article className="help-step reveal">
              <span>02</span>
              <h3 data-i18n="helpStep2Title">Tentukan tujuan</h3>
              <p data-i18n="helpStep2Copy">Leads, sales, booking, atau ticketing.</p>
            </article>
            <article className="help-step reveal">
              <span>03</span>
              <h3 data-i18n="helpStep3Title">Mulai dari template</h3>
              <p data-i18n="helpStep3Copy">Dapatkan struktur yang rapi tanpa halaman kosong.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── AUDIENCE ── */}
      <section className="section about-audience">
        <div className="container about-audience-grid">
          <div className="section-heading reveal">
            <span className="eyebrow" data-i18n="audienceEyebrow">Untuk siapa</span>
            <h2 data-i18n="audienceTitle">Dibuat untuk bisnis yang ingin bergerak lebih cepat.</h2>
            <p data-i18n="audienceCopy">
              Dari usaha lokal sampai creator digital, Instan[page] membantu penawaranmu terlihat lebih terarah.
            </p>
          </div>
          <div className="audience-list reveal" aria-label="Target pengguna">
            <span>UMKM</span>
            <span data-i18n="audienceServices">Penyedia jasa</span>
            <span>Event organizer</span>
            <span data-i18n="audienceCreators">Creator kelas online</span>
            <span data-i18n="audienceDigital">Produk digital</span>
            <span data-i18n="audienceClinic">Klinik</span>
            <span data-i18n="audienceCafe">Cafe & resto</span>
            <span data-i18n="audienceFashion">Brand fashion</span>
            <span>Freelancer</span>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="section about-final-cta">
        <div className="container cta-banner reveal">
          <div className="cta-inner">
            <div>
              <span className="eyebrow" data-i18n="ctaEyebrow">Mulai lebih cepat</span>
              <h2 data-i18n="ctaTitle">Siap bikin halaman promosi pertamamu?</h2>
              <p data-i18n="ctaCopy">
                Coba Instan[page] dan temukan template landing page yang cocok untuk bisnismu.
              </p>
            </div>
            <CtaButton label="Coba Sekarang →" variant="light" />
          </div>
        </div>
      </section>
    </main>
  );
}
