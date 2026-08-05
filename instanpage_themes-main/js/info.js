const INFO_THEME_STORAGE_KEY = "instanpage-theme";
const INFO_LANGUAGE_STORAGE_KEY = "instanpage-language";

const pageType = document.body.dataset.infoPage;

const pageMetadata = {
  faq: {
    id: {
      title: "FAQ Instan[page] — Pertanyaan yang sering ditanyakan",
      description:
        "Temukan jawaban untuk pertanyaan umum tentang Instan[page], template, paket, editor, dan proses publikasi.",
    },
    en: {
      title: "Instan[page] FAQ — Frequently asked questions",
      description:
        "Find answers to common questions about Instan[page], templates, plans, editing, and publishing.",
    },
  },
  term: {
    id: {
      title: "Syarat dan Ketentuan — Instan[page]",
      description:
        "Syarat dan ketentuan penggunaan layanan dan prototype Instan[page].",
    },
    en: {
      title: "Terms and Conditions — Instan[page]",
      description:
        "Terms and conditions for using the Instan[page] service and prototype.",
    },
  },
  privacy: {
    id: {
      title: "Privacy and Policy — Instan[page]",
      description:
        "Kebijakan privasi Instan[page] mengenai data yang disimpan dan diproses selama penggunaan layanan.",
    },
    en: {
      title: "Privacy Policy — Instan[page]",
      description:
        "The Instan[page] privacy policy explains how data is stored and processed while using the service.",
    },
  },
};

const translations = {
  en: {
    navLabel: "Main navigation",
    navAbout: "About",
    navFeatures: "Features",
    navTemplates: "Templates",
    navPricing: "Pricing",
    login: "Sign In",
    register: "Register",
    menuToggle: "Open menu",
    footerIntro:
      "An instant landing-page platform for promoting products, services, events, classes, and campaigns.",
    footerProduct: "Product",
    footerNavigation: "Navigation",
    footerHelp: "Help",
    terms: "Terms and Conditions",
    privacy: "Privacy Policy",
    copyright: "© 2026 Instan[page]. All rights reserved.",
    footerTagline: "Built for businesses that want to move faster.",
    themeToggle: "Toggle color theme",
    onThisPage: "On this page",
    legalEyebrow: "Legal information",
    updated: "Last updated: June 25, 2026",

    faqEyebrow: "Help center",
    faqTitle: "What would you like to know?",
    faqIntro:
      "Find concise answers about how Instan[page] works, templates, plans, editing, and publishing.",
    faqCategoryLabel: "FAQ categories",
    faqGeneral: "General",
    faqTemplatesPlans: "Templates & plans",
    faqEditorPublish: "Editing & publishing",
    faqGeneralTitle: "Understanding Instan[page]",
    faqTemplatesTitle: "Choosing a design and plan",
    faqEditorTitle: "Editing and publishing your page",
    q1: "What is Instan[page]?",
    a1: "Instan[page] is a platform for building promotional landing pages from ready-to-use templates without starting from a blank page.",
    q2: "Do I need to know how to code?",
    a2: "No. You can choose a template and update its content through a simplified editor.",
    q3: "What businesses can use Instan[page]?",
    a3: "Instan[page] supports products, services, events, classes, campaigns, local businesses, and other promotional needs.",
    q4: "How do I choose a template?",
    a4: "Answer questions about your page type and promotion goal. The system will show the most relevant template recommendations.",
    q5: "Can templates be customized?",
    a5: "Yes. Text, CTA, benefits, testimonials, contact details, and the primary color can be updated through the editor.",
    q6: "Can I upgrade my plan?",
    a6: "Yes. Choose a more suitable plan as your promotional needs or number of pages grows.",
    q7: "What is the difference between a subdomain and a custom domain?",
    a7: "A subdomain uses an Instan[page] address, while a custom domain uses your own business domain.",
    q8: "Are changes saved automatically?",
    a8: "In this prototype, project data is stored in the current browser. Do not clear browser data if you still need the project.",
    q9: "Can I open my page from another device?",
    a9: "Not yet. The current prototype does not include real accounts, a database, or cross-device synchronization.",
    q10: "Is payment already connected?",
    a10: "No. Checkout and payment are currently simulations for prototype purposes.",

    termTitle: "Terms and Conditions",
    termIntro:
      "The basic terms governing the use of the Instan[page] website, prototype, and service.",
    termNav1: "Acceptance",
    termNav2: "Service",
    termNav3: "User responsibilities",
    termNav4: "Payment",
    termNav5: "Limitations",
    term1Title: "Acceptance of terms",
    term1Copy:
      "By accessing or using Instan[page], you confirm that you have read and accepted these terms. Stop using the service if you do not agree.",
    term2Title: "Scope of service",
    term2Copy:
      "Instan[page] helps users choose templates, manage content, and prepare promotional landing pages. Features shown in the prototype may change before the production service becomes available.",
    term3Title: "Accounts and user responsibilities",
    term3Copy:
      "You are responsible for the accuracy of the content, offers, images, contact details, and business information you provide. Do not use the service for illegal, misleading, or rights-infringing activities.",
    term4Title: "Content and usage rights",
    term4Copy:
      "You retain ownership of the content you provide. You grant Instan[page] limited permission to process and display it as needed to operate the service.",
    term5Title: "Plans and payment",
    term5Copy:
      "Prices, plan periods, payment methods, and refund terms follow the information shown at checkout. Payments in this prototype are simulated and do not create real transactions.",
    term6Title: "Service availability",
    term6Copy:
      "We work to keep the service available but do not guarantee uninterrupted access. Maintenance, improvements, or circumstances beyond our control may affect availability.",
    term7Title: "Limitation of liability",
    term7Copy:
      "Users remain responsible for campaign results, offer compliance, and business decisions. Instan[page] does not guarantee a specific number of leads, sales, bookings, or promotional results.",
    term8Title: "Changes to these terms",
    term8Copy:
      "These terms may be updated to reflect product or regulatory changes. The revision date will be displayed on this page.",

    privacyTitle: "Privacy Policy",
    privacyIntro:
      "An explanation of the data used, stored, and protected when you use Instan[page].",
    privacyNav1: "Data we collect",
    privacyNav2: "How data is used",
    privacyNav3: "Storage",
    privacyNav4: "User rights",
    privacyNav5: "Policy changes",
    privacy1Title: "Data we may collect",
    privacy1Copy:
      "Data may include your name, email, template and plan choices, onboarding answers, landing-page content, language and theme preferences, and technical information required to operate the service.",
    privacy2Title: "How we use data",
    privacy2Copy:
      "Data is used to operate features, save projects, show recommendations, improve user experience, provide support, and meet applicable legal obligations.",
    privacy3Title: "Cookies and browser storage",
    privacy3Copy:
      "The current prototype uses localStorage to save preferences and flow data on your device. The data remains in the browser until you remove it.",
    privacy4Title: "Storage and security",
    privacy4Copy:
      "We apply reasonable safeguards to protect data. However, no electronic system is completely risk-free. Do not enter sensitive information into the prototype.",
    privacy5Title: "Data sharing",
    privacy5Copy:
      "We do not sell personal data. Data may only be shared with service providers required for operations or when required by law.",
    privacy6Title: "User rights and choices",
    privacy6Copy:
      "You can update or remove data stored in your browser. When production accounts become available, access, correction, and deletion mechanisms will be explained further.",
    privacy7Title: "Third-party links",
    privacy7Copy:
      "Landing pages may contain links to third-party services. Their privacy policies apply after you leave Instan[page].",
    privacy8Title: "Policy changes",
    privacy8Copy:
      "This policy may be updated as the product and regulations evolve. Important changes will be reflected in the revision date on this page.",
  },
};

const state = { language: "id" };

const elements = {
  root: document.documentElement,
  metaDescription: document.querySelector('meta[name="description"]'),
  languageToggle: document.getElementById("language-toggle"),
  themeToggle: document.getElementById("theme-toggle"),
  menuToggle: document.getElementById("menu-toggle"),
  navLinks: document.getElementById("nav-links"),
};

function initializeInfoPage() {
  cacheDefaultContent();
  initializeLanguage();
  initializeTheme();
  initializeMobileMenu();
  initializeReveal();
}

function cacheDefaultContent() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.dataset.i18nDefault = element.textContent.trim();
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.dataset.i18nAriaDefault = element.getAttribute("aria-label");
  });
}

function initializeLanguage() {
  state.language =
    localStorage.getItem(INFO_LANGUAGE_STORAGE_KEY) === "en" ? "en" : "id";
  elements.languageToggle.addEventListener("click", toggleLanguage);
  applyLanguage();
}

function toggleLanguage() {
  state.language = state.language === "id" ? "en" : "id";
  localStorage.setItem(INFO_LANGUAGE_STORAGE_KEY, state.language);
  applyLanguage();
}

function applyLanguage() {
  const isEnglish = state.language === "en";
  const metadata = pageMetadata[pageType][state.language];

  elements.root.lang = state.language;
  elements.root.dataset.language = state.language;
  document.title = metadata.title;
  elements.metaDescription.content = metadata.description;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = isEnglish
      ? translations.en[key]
      : element.dataset.i18nDefault;
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    const label = isEnglish
      ? translations.en[key]
      : element.dataset.i18nAriaDefault;
    element.setAttribute("aria-label", label);
  });

  elements.languageToggle.setAttribute(
    "aria-label",
    isEnglish ? "Ganti ke Bahasa Indonesia" : "Switch to English",
  );
  updateMenuLabel(elements.navLinks.classList.contains("open"));
}

function initializeTheme() {
  const savedTheme = localStorage.getItem(INFO_THEME_STORAGE_KEY);

  if (savedTheme === "light" || savedTheme === "dark") {
    elements.root.dataset.theme = savedTheme;
  }

  elements.themeToggle.addEventListener("click", toggleTheme);
}

function toggleTheme() {
  const nextTheme = elements.root.dataset.theme === "dark" ? "light" : "dark";
  elements.root.dataset.theme = nextTheme;
  localStorage.setItem(INFO_THEME_STORAGE_KEY, nextTheme);
}

function initializeMobileMenu() {
  elements.menuToggle.addEventListener("click", toggleMobileMenu);
  elements.navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });
}

function toggleMobileMenu() {
  const isOpen = elements.navLinks.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  elements.menuToggle.setAttribute("aria-expanded", String(isOpen));
  updateMenuLabel(isOpen);
}

function closeMobileMenu() {
  elements.navLinks.classList.remove("open");
  document.body.classList.remove("menu-open");
  elements.menuToggle.setAttribute("aria-expanded", "false");
  updateMenuLabel(false);
}

function updateMenuLabel(isOpen) {
  const isEnglish = state.language === "en";
  const label = isOpen
    ? isEnglish
      ? "Close menu"
      : "Tutup menu"
    : isEnglish
      ? "Open menu"
      : "Buka menu";
  elements.menuToggle.setAttribute("aria-label", label);
}

function initializeReveal() {
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1 },
  );

  document.querySelectorAll(".reveal").forEach((element) => {
    observer.observe(element);
  });
}

initializeInfoPage();
