// VetCare Interactive Scripts - Klinik Hewan 3
document.addEventListener('DOMContentLoaded', () => {

    // 1. Modals Control
    const consultModal = document.getElementById('consultModal');
    const videoModal = document.getElementById('videoModal');
    const youtubeIframe = document.getElementById('youtubeIframe');

    // 1b. Mobile Nav Toggle
    const navToggle = document.getElementById('navToggle');
    const navPillMenu = document.getElementById('navPillMenu');
    const navbarElement = document.querySelector('.navbar');

    function closeMobileNav() {
        if (navbarElement) navbarElement.classList.remove('nav-open');
        if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    }

    if (navToggle && navbarElement) {
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = navbarElement.classList.toggle('nav-open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });
    }

    if (navPillMenu) {
        navPillMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', closeMobileNav);
        });
    }

    document.addEventListener('click', (e) => {
        if (navbarElement && navbarElement.classList.contains('nav-open') && !navbarElement.contains(e.target)) {
            closeMobileNav();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMobileNav();
    });

    const openConsultBtns = document.querySelectorAll('.open-consult-modal, #bookConsultBtn, .btn-contact-us');
    const closeConsultBtn = document.getElementById('closeConsultModal');
    const closeVideoBtn = document.getElementById('closeVideoModal');

    // Open Consult Modal
    openConsultBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (btn.getAttribute('href') === '#contact') return;
            e.preventDefault();
            consultModal.classList.add('active');
        });
    });

    closeConsultBtn.addEventListener('click', () => {
        consultModal.classList.remove('active');
    });

    // Dynamic Video Modal Opening
    document.addEventListener('click', (e) => {
        const videoBtn = e.target.closest('.openVideoModalBtn');
        if (videoBtn) {
            const videoUrl = videoBtn.getAttribute('data-video-url') || 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1';
            if (youtubeIframe) {
                youtubeIframe.src = videoUrl;
            }
            videoModal.classList.add('active');
        }
    });

    if (closeVideoBtn) {
        closeVideoBtn.addEventListener('click', () => {
            videoModal.classList.remove('active');
            if (youtubeIframe) {
                youtubeIframe.src = '';
            }
        });
    }

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target === consultModal) {
            consultModal.classList.remove('active');
        }
        if (e.target === videoModal) {
            videoModal.classList.remove('active');
            if (youtubeIframe) {
                youtubeIframe.src = '';
            }
        }
    });

    // 2. Hero Dots Slider (Headline & Video Card switcher)
    const heroDots = document.querySelectorAll('.hero-dots .dot');
    const heroSlides = document.querySelectorAll('.hero-slides-wrapper .hero-slide-item');
    const heroSlidesWrapperEl = document.querySelector('.hero-slides-wrapper');
    let currentHeroIndex = 0;
    let heroAutoInterval;

    // Keep the hero slider tall enough for whichever language/slide has the
    // longest wrapped text, so it never overlaps the CTA button / tags below.
    function syncHeroSlideHeight() {
        if (!heroSlidesWrapperEl || heroSlides.length === 0) return;
        let maxHeight = 0;
        heroSlides.forEach(slide => {
            // Elements are position:absolute + visibility toggled, so
            // scrollHeight still reflects their natural (wrapped) height.
            const h = slide.scrollHeight;
            if (h > maxHeight) maxHeight = h;
        });
        if (maxHeight > 0) {
            heroSlidesWrapperEl.style.minHeight = maxHeight + 'px';
        }
    }

    window.addEventListener('resize', () => {
        clearTimeout(window.__heroResizeTimer);
        window.__heroResizeTimer = setTimeout(syncHeroSlideHeight, 150);
    });

    function goToHeroSlide(index) {
        if (heroSlides.length === 0) return;
        const newIndex = (index + heroSlides.length) % heroSlides.length;
        if (newIndex === currentHeroIndex) return;

        heroSlides.forEach((slide, i) => {
            if (i === newIndex) {
                slide.classList.add('active');
                slide.classList.remove('prev');
            } else if (i === currentHeroIndex) {
                slide.classList.remove('active');
                slide.classList.add('prev');
            } else {
                slide.classList.remove('active', 'prev');
            }
        });

        heroDots.forEach((dot, i) => {
            if (i === newIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });

        currentHeroIndex = newIndex;
    }

    function startHeroAutoSlide() {
        stopHeroAutoSlide();
        heroAutoInterval = setInterval(() => {
            goToHeroSlide(currentHeroIndex + 1);
        }, 5000); // Shift hero headline/video every 5s
    }

    function stopHeroAutoSlide() {
        if (heroAutoInterval) clearInterval(heroAutoInterval);
    }

    heroDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToHeroSlide(index);
            startHeroAutoSlide();
        });
    });

    if (heroSlides.length > 0) {
        startHeroAutoSlide();
        syncHeroSlideHeight();
    }

    // Swipe support for hero slider (mobile & tablet)
    const heroSlidesWrapper = document.querySelector('.hero-slides-wrapper');
    if (heroSlidesWrapper) {
        let heroStartX = 0;
        let heroDeltaX = 0;
        let heroTouching = false;

        heroSlidesWrapper.addEventListener('touchstart', (e) => {
            heroStartX = e.touches[0].clientX;
            heroTouching = true;
            stopHeroAutoSlide();
        }, { passive: true });

        heroSlidesWrapper.addEventListener('touchmove', (e) => {
            if (!heroTouching) return;
            heroDeltaX = e.touches[0].clientX - heroStartX;
        }, { passive: true });

        heroSlidesWrapper.addEventListener('touchend', () => {
            if (!heroTouching) return;
            heroTouching = false;
            if (Math.abs(heroDeltaX) > 50) {
                if (heroDeltaX < 0) {
                    goToHeroSlide(currentHeroIndex + 1);
                } else {
                    goToHeroSlide(currentHeroIndex - 1);
                }
            }
            heroDeltaX = 0;
            startHeroAutoSlide();
        });
    }

    // 3. Horizontal Sliding Gallery Carousel
    const galleryTrack = document.querySelector('.gallery-track');
    const slides = document.querySelectorAll('.gallery-track .slide-item');
    const segments = document.querySelectorAll('.banner-slider-bar .segment');
    const sliderCounter = document.querySelector('.slider-counter');
    let currentSlide = 0;
    const totalSlides = slides.length;
    let autoSlideInterval;

    function goToSlide(index) {
        if (slides.length === 0 || !galleryTrack) return;
        currentSlide = (index + totalSlides) % totalSlides;

        // Smooth Horizontal Shift
        galleryTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

        segments.forEach((seg, i) => {
            if (i === currentSlide) {
                seg.classList.add('active');
            } else {
                seg.classList.remove('active');
            }
        });

        if (sliderCounter) {
            sliderCounter.textContent = `${currentSlide + 1}/${totalSlides}`;
        }
    }

    function startAutoSlide() {
        stopAutoSlide();
        autoSlideInterval = setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 4000); // Horizontal shift every 4 seconds
    }

    function stopAutoSlide() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
        }
    }

    segments.forEach((segment, index) => {
        segment.addEventListener('click', () => {
            goToSlide(index);
            startAutoSlide();
        });
    });

    // Pause slideshow on hover
    const carouselWrapper = document.querySelector('.gallery-carousel-wrapper');
    if (carouselWrapper) {
        carouselWrapper.addEventListener('mouseenter', stopAutoSlide);
        carouselWrapper.addEventListener('mouseleave', startAutoSlide);
    }

    if (totalSlides > 0) {
        startAutoSlide();
    }

    // Swipe support for gallery carousel (mobile & tablet)
    if (carouselWrapper) {
        let galleryStartX = 0;
        let galleryDeltaX = 0;
        let galleryTouching = false;

        carouselWrapper.addEventListener('touchstart', (e) => {
            galleryStartX = e.touches[0].clientX;
            galleryTouching = true;
            stopAutoSlide();
        }, { passive: true });

        carouselWrapper.addEventListener('touchmove', (e) => {
            if (!galleryTouching) return;
            galleryDeltaX = e.touches[0].clientX - galleryStartX;
        }, { passive: true });

        carouselWrapper.addEventListener('touchend', () => {
            if (!galleryTouching) return;
            galleryTouching = false;
            if (Math.abs(galleryDeltaX) > 50) {
                if (galleryDeltaX < 0) {
                    goToSlide(currentSlide + 1);
                } else {
                    goToSlide(currentSlide - 1);
                }
            }
            galleryDeltaX = 0;
            startAutoSlide();
        });
    }

    // 4. Booking Form Submission
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const owner = document.getElementById('ownerName').value;
            const pet = document.getElementById('petName').value;
            
            alert(`Terima kasih ${owner}! Janji konsultasi untuk ${pet} telah berhasil terkirim. Tim VetCare akan menghubungi Anda.`);
            consultModal.classList.remove('active');
            bookingForm.reset();
        });
    }

    // 5. Smooth Active State Nav Highlight + Sticky Navbar Color Switch
    const sections = document.querySelectorAll('header, section, footer');
    const navLinks = document.querySelectorAll('.nav-pill-menu .nav-link');
    const navbarEl = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        // Toggle navbar background/color once page scrolls past the hero top
        if (navbarEl) {
            if (window.scrollY > 60) {
                navbarEl.classList.add('scrolled');
            } else {
                navbarEl.classList.remove('scrolled');
            }
        }

        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // 6. Globe Language Switcher & Dropdown (Complete Bilingual Support)
    const langToggle = document.getElementById('langToggle');
    const langDropdown = document.getElementById('langDropdown');
    const langOptions = document.querySelectorAll('.lang-option');

    // Dictionary for Comprehensive Multilingual Support (ID & EN)
    const i18nData = {
        id: {
            nav_home: "Beranda",
            nav_about: "Tentang Kami",
            nav_gallery: "Galeri",
            nav_service: "Layanan",
            nav_contact: "Hubungi Kami",
            lang_header: "UBAH BAHASA",

            hero_title_1: "Berikan perawatan terbaik yang layak untuk sahabat berbulu Anda",
            hero_video_title_1: "Layanan Kesehatan Hewan Unggulan",
            hero_video_desc_1: "Layanan konsultasi lengkap dengan standar tinggi di setiap detail.",

            hero_title_2: "Keahlian Medis & Bedah Hewan Profesional",
            hero_video_title_2: "Diagnostik Tingkat Lanjut",
            hero_video_desc_2: "Pengujian laboratorium canggih & diagnostik sinar-X digital.",

            hero_cta_btn: "Konsultasi Sekarang",
            hero_side_desc: "Kami menjadikan konsultasi pengalaman yang menyenangkan, penuh kasih, dan bebas stres bagi pemilik maupun hewan kesayangan",

            tag_loving: "Penuh Kasih",
            tag_trusted: "Terpercaya",
            tag_caring: "Peduli",
            tag_comfort: "Nyaman",

            about_badge: "[ Tentang Kami ]",
            about_heading_main: "Kesehatan Hewan",
            about_heading_span: "Dirancang Untuk Kota Anda",
            about_feat_1: "Perawatan Preventif",
            about_feat_2: "Diagnostik Canggih",
            about_feat_3: "Kesejahteraan Holistik",
            about_overlay_desc_1: "Penilaian komprehensif kami membantu mengidentifikasi faktor halus yang memengaruhi kesehatan, vitalitas, dan kesejahteraan hewan Anda.",
            about_overlay_heading_1: "Merawat Sahabat yang Memberi Anda Kebahagiaan",
            about_overlay_cta_1: "Mulai Perjalanan Kesehatan Mereka",

            about_tab_1: "Panduan",
            about_tab_2: "Terpersonalisasi",
            about_tab_3: "Dukungan",
            about_tab_mid_1: "Ikuti",
            about_tab_mid_2: "Rencana Perawatan",
            about_tab_mid_3: "Yang Dirancang",
            about_tab_mid_4: "Untuk Hewan Anda",
            about_overlay_desc_2: "Dapatkan panduan ahli, perawatan terpersonalisasi, dan dukungan berkelanjutan sesuai kebutuhan hewan Anda.",

            stat_desc_1: "pemilik hewan merasa lebih tenang tentang kesehatan hewan mereka.",
            stat_desc_2: "Kepuasan rata-rata pemilik hewan terhadap perawatan rutin & pencegahan.",
            stat_desc_3: "pemilik hewan tetap patuh pada rencana perawatan preventif mereka.",

            gal_tag_1: "Klinik Dokter Hewan",
            gal_title_1: "Kesehatan hewan premium dimulai dari perawatan terbaik",
            gal_btn_1: "Reservasi Konsultasi",
            gal_desc_1: "Baik Anda ingin meningkatkan nutrisi, keaktifan, grooming, maupun vaksinasi yang tepat, program kami disesuaikan khusus untuk kebutuhan hewan Anda.",
            gal_card_title_1: "Perawatan Hewan Terpadu",
            gal_card_desc_1: "Perawatan komprehensif yang dipandu dokter hewan profesional untuk mendukung vitalitas, kebahagiaan, dan kesejahteraan jangka panjang.",
            gal_card_link_1: "Pelajari Lebih Lanjut →",

            gal_tag_2: "Bedah Canggih",
            gal_title_2: "Fasilitas Modern untuk Perawatan Bebas Stres",
            gal_btn_2: "Jadwalkan Bedah",
            gal_desc_2: "Dilengkapi ruang operasi steril, pemantauan anestesi modern, dan tim bedah berpengalaman untuk menjaga hewan Anda setiap saat.",
            gal_card_title_2: "Layanan Darurat 24/7",
            gal_card_desc_2: "Tim respons cepat untuk penanganan medis darurat kapan pun hewan Anda membutuhkan bantuan medis kritis.",
            gal_card_link_2: "Hubungi Darurat →",

            gal_tag_3: "Kesehatan & Vaksinasi",
            gal_title_3: "Nutrisi Terukur & Imunisasi Rutin",
            gal_btn_3: "Dapatkan Paket Kesehatan",
            gal_desc_3: "Jadwal kesehatan pencegahan yang dirancang khusus untuk anak hewan hingga hewan senior agar tetap energik sepanjang hidup.",
            gal_card_title_3: "Vaksinasi Bersertifikat",
            gal_card_desc_3: "Perlindungan penuh terhadap virus umum dengan sertifikat kesehatan resmi dari dokter hewan bersertifikat.",
            gal_card_link_3: "Pelajari Lebih Lanjut →",

            doc_badge: "[ Tim Profesional Kami ]",
            doc_heading_main: "Kesehatan lebih baik dimulai dengan",
            doc_heading_span: "dokter yang tepat",
            doc_desc_1: "Spesialis perawatan hewan berdedikasi yang berkomitmen pada kesehatan preventif dan perawatan penuh kasih.",
            doc_desc_2: "Dokter bedah hewan berpengalaman yang fokus pada diagnostik canggih dan prosedur medis kompleks.",
            doc_desc_3: "Ahli dalam kesejahteraan hewan, rencana nutrisi, dan pemantauan kesehatan rutin.",

            foot_about: "Kami berkomitmen memberikan perawatan penuh kasih dan layanan dokter hewan canggih untuk hewan kesayangan Anda.",
            foot_quick_links: "Tautan Cepat",
            foot_our_services: "Layanan Kami",
            foot_contact_us: "Hubungi Kami",
            foot_addr: "Jl. Pet Avenue No. 123, Jakarta, Indonesia",
            foot_hours: "Senin - Sabtu: 09.00 - 18.00<br>Minggu: Tutup",

            srv_1: "Pemeriksaan Rutin",
            srv_2: "Vaksinasi Lengkap",
            srv_3: "Perawatan Gigi",
            srv_4: "Bedah Hewan",
            srv_5: "Grooming & Spa",
            srv_6: "Laboratorium Digital",

            foot_feat_1: "Dokter Hewan Berpengalaman",
            foot_feat_2: "Fasilitas Modern Canggih",
            foot_feat_3: "Perawatan Penuh Kasih",
            foot_feat_4: "Perawatan Terpersonalisasi",
            foot_feat_5: "Perawatan Berkelanjutan",
            foot_copy: "© 2026 VetCare (Klinik Hewan 3). Hak Cipta Dilindungi.",

            modal_title: "Konsultasi Dokter Hewan VetCare",
            modal_subtitle: "Isi formulir berikut untuk menjadwalkan konsultasi dengan dokter hewan pilihan Anda.",
            form_owner: "Nama Pemilik",
            form_pet: "Nama & Jenis Hewan",
            form_service: "Layanan",
            form_doctor: "Dokter Pilihan",
            form_submit: "Kirim Permohonan Konsultasi"
        },
        en: {
            nav_home: "Home",
            nav_about: "About Us",
            nav_gallery: "Gallery",
            nav_service: "Service",
            nav_contact: "Contact Us",
            lang_header: "CHANGE LANGUAGE",

            hero_title_1: "Give your fur-friend the care they deserve",
            hero_video_title_1: "Superior Pet Care",
            hero_video_desc_1: "Complete consult services with high standards in every detail.",

            hero_title_2: "Professional Medical & Surgical Expertise",
            hero_video_title_2: "Advanced Diagnostics",
            hero_video_desc_2: "State-of-the-art laboratory testing & digital X-ray diagnostics.",

            hero_cta_btn: "Book Consult Now",
            hero_side_desc: "We make consult a fun, loving, and stress-free experience both human & animal",

            tag_loving: "Loving",
            tag_trusted: "Trusted",
            tag_caring: "Caring",
            tag_comfort: "Comfort",

            about_badge: "[ About Us ]",
            about_heading_main: "Pet Care Built",
            about_heading_span: "Around Your City",
            about_feat_1: "Preventive Care",
            about_feat_2: "Advanced Diagnostics",
            about_feat_3: "Holistic Wellness",
            about_overlay_desc_1: "Our comprehensive assessments help identify subtle factors affecting your pet's health, vitality, and well-being.",
            about_overlay_heading_1: "Caring for the Companion That Brings You Joy",
            about_overlay_cta_1: "Start Their Wellness Journey",

            about_tab_1: "Guidance",
            about_tab_2: "Personalized",
            about_tab_3: "Support",
            about_tab_mid_1: "Follow",
            about_tab_mid_2: "A Care Plan",
            about_tab_mid_3: "Designed",
            about_tab_mid_4: "For Your Pet",
            about_overlay_desc_2: "Receive expert guidance, personalized treatment, and continuous support that adapts as your pet's health needs change.",

            stat_desc_1: "of pet owners report feeling more at ease about their pets' health.",
            stat_desc_2: "Average pet owner satisfaction with routine and preventive care.",
            stat_desc_3: "of pet owners remain compliant with their personalized preventive care plans.",

            gal_tag_1: "Veterinary Clinic",
            gal_title_1: "Premium pet health start with the best care",
            gal_btn_1: "Book a Consultant",
            gal_desc_1: "Whether you want to improve your pet's diet, increase their activity, optimize grooming, or ensure they get the right vaccinations, our programs are tailored to meet your pet's individual needs.",
            gal_card_title_1: "Complete Animal Care",
            gal_card_desc_1: "Comprehensive care guided by professional veterinarians, designed to support your pet's vitality, happiness, and long-term well-being.",
            gal_card_link_1: "Learn More →",

            gal_tag_2: "Advanced Surgery",
            gal_title_2: "Modern Facilities for Stress-Free Treatment",
            gal_btn_2: "Schedule Surgery",
            gal_desc_2: "Equipped with sterile surgical suites, modern anesthesia monitoring, and experienced surgical teams to safeguard your pet at every single moment.",
            gal_card_title_2: "24/7 Emergency Support",
            gal_card_desc_2: "Immediate response team dedicated to non-stop monitoring and critical medical treatment whenever your pets need emergency assistance.",
            gal_card_link_2: "Contact Emergency →",

            gal_tag_3: "Wellness & Vaccine",
            gal_title_3: "Tailored Nutrition & Routine Immunization",
            gal_btn_3: "Get Wellness Plan",
            gal_desc_3: "Preventive health schedules designed specifically for puppies, kittens, adult pets, and senior animals to keep them energetic throughout their life.",
            gal_card_title_3: "Certified Vaccination",
            gal_card_desc_3: "Full protection against common viruses and pathogens with official health certificates provided by certified veterinarians.",
            gal_card_link_3: "Learn More →",

            doc_badge: "[ Our Professional ]",
            doc_heading_main: "Better health start with",
            doc_heading_span: "better doctor",
            doc_desc_1: "Dedicated veterinary care specialist committed to preventive health and compassionate treatments.",
            doc_desc_2: "Experienced veterinary surgeon focusing on advanced diagnostics and complex procedures.",
            doc_desc_3: "Expert in animal wellness, nutrition plans, and routine healthcare monitoring.",

            foot_about: "We are committed to providing compassionate care and advanced veterinary services for your beloved pets.",
            foot_quick_links: "Quick Links",
            foot_our_services: "Our Services",
            foot_contact_us: "Contact Us",
            foot_addr: "123 Pet Avenue, Jakarta, Indonesia",
            foot_hours: "Mon - Sat: 09.00 - 18.00<br>Sunday: Closed",

            srv_1: "General Checkup",
            srv_2: "Vaccination",
            srv_3: "Dental Care",
            srv_4: "Surgery",
            srv_5: "Pet Grooming",
            srv_6: "Laboratory",

            foot_feat_1: "Experienced Veterinarians",
            foot_feat_2: "Advanced Facilities",
            foot_feat_3: "Compassionate Care",
            foot_feat_4: "Personalized Treatment",
            foot_feat_5: "Continuity of Care",
            foot_copy: "© 2026 VetCare (Klinik Hewan 3). All Rights Reserved.",

            modal_title: "VetCare Doctor Consultation",
            modal_subtitle: "Fill out the form below to schedule a consultation with your chosen veterinarian.",
            form_owner: "Owner Name",
            form_pet: "Pet Name & Breed",
            form_service: "Service",
            form_doctor: "Doctor Choice",
            form_submit: "Send Consultation Request"
        }
    };

    function updateLanguage(lang) {
        if (!i18nData[lang]) return;
        const dict = i18nData[lang];

        // Update active class & checkmarks on options
        langOptions.forEach(opt => {
            if (opt.getAttribute('data-lang') === lang) {
                opt.classList.add('active');
            } else {
                opt.classList.remove('active');
            }
        });

        // Translate all tagged text elements across entire page
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                if (dict[key].includes('<br>')) {
                    el.innerHTML = dict[key];
                } else {
                    el.textContent = dict[key];
                }
            }
        });

        // Save preference
        localStorage.setItem('vetcare_lang', lang);
        document.documentElement.lang = lang;

        // Text length changes between languages (e.g. Indonesian titles are
        // often longer than English), so re-measure the hero slider height.
        requestAnimationFrame(() => {
            if (typeof syncHeroSlideHeight === 'function') syncHeroSlideHeight();
        });
    }

    // Toggle dropdown
    if (langToggle && langDropdown) {
        langToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = langDropdown.classList.toggle('active');
            langToggle.setAttribute('aria-expanded', String(isOpen));
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!langDropdown.contains(e.target) && !langToggle.contains(e.target)) {
                langDropdown.classList.remove('active');
                langToggle.setAttribute('aria-expanded', 'false');
            }
        });

        // Handle language option click
        langOptions.forEach(opt => {
            opt.addEventListener('click', () => {
                const lang = opt.getAttribute('data-lang');
                updateLanguage(lang);
                langDropdown.classList.remove('active');
                langToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Load initial saved language (defaulting to Indonesian or English)
        const savedLang = localStorage.getItem('vetcare_lang') || 'id';
        updateLanguage(savedLang);
    }

});
