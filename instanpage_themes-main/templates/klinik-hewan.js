(function registerAnimalClinicTemplate(window) {
  window.InstanpageTemplateRegistry = window.InstanpageTemplateRegistry || [];

  window.InstanpageTemplateRegistry.push({
    id: "klinik-hewan-care",
    name: "Klinik Hewan Care",
    category: "Klinik",
    type: "jasa",
    goals: ["booking", "leads"],
    description:
      "Template klinik hewan untuk booking konsultasi dokter, vaksin, grooming, rawat inap, dan edukasi pemilik hewan.",
    bestFor: ["Klinik hewan", "Booking dokter", "Vaksin", "Grooming"],
    brand: "PawCare Vet",
    label: "Perawatan hangat untuk sahabat berbulu",
    title: "Klinik hewan yang siap bantu dari konsultasi sampai vaksin.",
    copy: "Tampilkan layanan dokter hewan, jadwal praktik, fasilitas, dan CTA WhatsApp agar pemilik hewan mudah booking.",
    thumbnail: "assets/themes_thumbs/tema-klinik-hewan-thumbs.svg",
    thumbnailAlt: "Preview landing page Klinik Hewan Care",
    colors: {
      accent: "#2f8f6f",
      soft: "#dff4e8",
      background: "#f7fff9",
      text: "#173d32",
    },
    benefits: [
      "Booking dokter hewan via WhatsApp",
      "Highlight vaksin dan pemeriksaan rutin",
      "Info grooming, pet hotel, dan rawat inap",
      "CTA darurat dan konsultasi cepat",
    ],
    puckData: {
      root: {
        props: {
          background: "ivory",
        },
      },
      content: [
        {
          type: "Hero",
          props: {
            id: "hero",
            eyebrow: "PawCare Vet Clinic",
            headline: "Perawatan dokter hewan yang tenang, jelas, dan mudah dibooking.",
            subheadline:
              "Bantu pemilik hewan menemukan layanan vaksin, konsultasi, grooming, rawat inap, dan tindakan dasar dalam satu halaman yang rapi.",
            ctaText: "Booking Konsultasi",
            ctaLink: "https://wa.me/",
            brandColor: "#2f8f6f",
            align: "left",
          },
        },
        {
          type: "Offer",
          props: {
            id: "offer",
            title: "Layanan lengkap untuk kucing, anjing, dan hewan kecil",
            description:
              "Susunan section dibuat untuk menjawab pertanyaan pemilik hewan: layanan apa tersedia, kapan bisa datang, dan bagaimana menghubungi klinik.",
          },
        },
        {
          type: "Benefits",
          props: {
            id: "benefits",
            heading: "Cocok untuk promosi layanan klinik hewan",
            items: [
              { text: "Konsultasi dokter, vaksin, sterilisasi, dan pemeriksaan rutin" },
              { text: "Grooming, pet hotel, rawat inap, serta observasi pasca tindakan" },
              { text: "Info alamat, jam praktik, dan jalur WhatsApp untuk booking" },
              { text: "Copy yang hangat untuk membangun rasa percaya pemilik hewan" },
            ],
            brandColor: "#2f8f6f",
          },
        },
        {
          type: "Testimonial",
          props: {
            id: "testimonial",
            quote:
              "Dokternya sabar menjelaskan kondisi kucing saya, jadwal vaksin juga dibantu diingatkan oleh admin.",
            name: "Raka, pemilik kucing",
          },
        },
        {
          type: "Contact",
          props: {
            id: "contact",
            businessName: "PawCare Vet Clinic",
            address: "Jl. Cemara Hijau No. 9, Bandung",
            socialLink: "https://instagram.com/",
          },
        },
        {
          type: "CtaBand",
          props: {
            id: "cta-final",
            title: "Butuh jadwal dokter atau vaksin?",
            body: "Buat CTA langsung ke WhatsApp supaya calon pelanggan bisa tanya slot dokter, biaya awal, dan persiapan kunjungan.",
            ctaText: "Chat PawCare Vet",
            ctaLink: "https://wa.me/",
            brandColor: "#2f8f6f",
          },
        },
      ],
    },
    en: {
      name: "Animal Clinic Care",
      category: "Clinic",
      description:
        "A veterinary clinic template for doctor consultation booking, vaccination, grooming, boarding, and pet owner education.",
      bestFor: ["Veterinary clinic", "Doctor booking", "Vaccination", "Grooming"],
      label: "Warm care for furry companions",
      title: "A veterinary clinic page for consultation, vaccination, and care.",
      copy: "Show veterinary services, practice hours, facilities, and WhatsApp CTA so pet owners can book easily.",
      thumbnailAlt: "Preview of the Animal Clinic Care landing page",
      benefits: [
        "WhatsApp veterinarian booking",
        "Vaccination and routine checkup highlights",
        "Grooming, pet hotel, and inpatient info",
        "Emergency and quick consultation CTA",
      ],
    },
  });
})(window);
