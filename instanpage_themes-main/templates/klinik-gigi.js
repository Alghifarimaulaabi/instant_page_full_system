(function registerDentalClinicTemplate(window) {
  window.InstanpageTemplateRegistry = window.InstanpageTemplateRegistry || [];

  window.InstanpageTemplateRegistry.push({
    id: "klinik-gigi-promo",
    name: "Klinik Gigi Promo",
    category: "Klinik",
    type: "jasa",
    goals: ["booking", "leads"],
    description:
      "Template klinik gigi siap pakai untuk promosi perawatan, booking pasien, benefit layanan, testimoni, dan CTA WhatsApp.",
    bestFor: ["Klinik gigi", "Booking pasien", "Lead generation", "WhatsApp CTA"],
    brand: "Halo Dental",
    label: "Senyum sehat dimulai hari ini",
    title: "Perawatan gigi nyaman untuk seluruh keluarga.",
    copy: "Dokter berpengalaman, layanan lengkap, dan jadwal fleksibel untuk senyum terbaikmu.",
    thumbnail: "assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg",
    thumbnailAlt: "Preview landing page Klinik Gigi Promo",
    colors: {
      accent: "#159b8c",
      soft: "#c7f2ea",
      background: "#f5fffc",
      text: "#0d3d38",
    },
    benefits: [
      "Booking cepat via WhatsApp",
      "Dokter gigi berpengalaman",
      "Layanan lengkap untuk keluarga",
      "Ruang perawatan nyaman",
    ],
    puckData: {
      root: {
        props: {
          background: "soft",
        },
      },
      content: [
        {
          type: "Hero",
          props: {
            id: "hero",
            eyebrow: "Halo Dental Clinic",
            headline: "Rawat senyum keluarga tanpa rasa cemas.",
            subheadline:
              "Konsultasi, scaling, tambal gigi, behel, dan whitening dengan dokter ramah serta jadwal yang mudah diatur.",
            ctaText: "Booking Jadwal",
            ctaLink: "https://wa.me/",
            brandColor: "#159b8c",
            align: "left",
          },
        },
        {
          type: "Offer",
          props: {
            id: "offer",
            title: "Paket perawatan gigi keluarga",
            description:
              "Landing page ini menonjolkan layanan unggulan, alasan pasien percaya, dan jalur booking WhatsApp yang jelas untuk calon pasien baru.",
          },
        },
        {
          type: "Benefits",
          props: {
            id: "benefits",
            heading: "Yang pasien lihat dalam sekali scroll",
            items: [
              { text: "Daftar layanan: scaling, tambal, cabut, behel, whitening" },
              { text: "CTA booking WhatsApp yang selalu mudah ditemukan" },
              { text: "Benefit klinik, fasilitas, dan pendekatan dokter" },
              { text: "Testimoni singkat untuk membangun rasa aman" },
            ],
            brandColor: "#159b8c",
          },
        },
        {
          type: "Testimonial",
          props: {
            id: "testimonial",
            quote:
              "Anak saya biasanya takut ke dokter gigi, tapi di sini prosesnya dijelaskan pelan-pelan dan jadi lebih tenang.",
            name: "Maya, pasien keluarga",
          },
        },
        {
          type: "Contact",
          props: {
            id: "contact",
            businessName: "Halo Dental Clinic",
            address: "Jl. Melati Raya No. 18, Jakarta Selatan",
            socialLink: "https://instagram.com/",
          },
        },
        {
          type: "CtaBand",
          props: {
            id: "cta-final",
            title: "Siap jadwalkan konsultasi gigi?",
            body: "Arahkan calon pasien ke WhatsApp agar tim admin bisa bantu cek jadwal dokter dan estimasi tindakan.",
            ctaText: "Chat Admin Klinik",
            ctaLink: "https://wa.me/",
            brandColor: "#159b8c",
          },
        },
      ],
    },
    en: {
      name: "Dental Clinic Promotion",
      category: "Clinic",
      description:
        "A ready-to-use dental clinic template for treatment promotions, patient booking, service benefits, testimonials, and WhatsApp CTA.",
      bestFor: ["Dental clinic", "Patient booking", "Lead generation", "WhatsApp CTA"],
      label: "A healthier smile starts today",
      title: "Comfortable dental care for the whole family.",
      copy: "Experienced dentists, complete services, and flexible schedules for your best smile.",
      thumbnailAlt: "Preview of the Dental Clinic Promotion landing page",
      benefits: [
        "Fast WhatsApp booking",
        "Experienced dentists",
        "Complete family services",
        "Comfortable treatment rooms",
      ],
    },
  });
})(window);
