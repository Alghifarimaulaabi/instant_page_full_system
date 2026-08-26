const ABOUT_THEME_STORAGE_KEY = "instanpage-theme";
const ABOUT_LANGUAGE_STORAGE_KEY = "instanpage-language";

const aboutTranslations = {
  en: {
    navLabel: "Main navigation",
    navHome: "Home",
    navFeatures: "Features",
    navTemplates: "Templates",
    navPricing: "Pricing",
    navAbout: "About",
    menuToggle: "Open menu",
    heroEyebrow: "About Instan[page]",
    heroTitle: "We help businesses build promotion pages faster.",
    heroCopy:
      "Instan[page] is made for businesses that want a polished, focused, promotion-ready landing page without starting from scratch.",
    tryNow: "Try Now",
    tryNowArrow: "Try Now →",
    readStory: "Read Our Story",
    principleLabel: "Instanpage principles",
    visualLabel: "Our principle is simple",
    onePage: "One page",
    oneOffer: "One offer",
    oneGoal: "One primary goal",
    storyEyebrow: "Why we exist",
    storyTitle: "Great offers deserve to be presented more convincingly.",
    storyCopy1:
      "Many small businesses have great products or services, but building a promotion page often feels complicated. There is design, copywriting, page structure, and technical work that not everyone understands.",
    storyCopy2:
      "Instan[page] simplifies that process. With ready-to-use templates and an easy-to-follow flow, you can quickly create promotion pages for products, services, events, classes, campaigns, and other business needs.",
    brandPromiseLabel: "Brand promise",
    brandPromise: "“Build a polished, promotion-ready landing page—fast.”",
    beliefEyebrow: "What we believe",
    beliefTitle: "A good landing page does not have to be complicated.",
    beliefCopy: "It needs to be focused, clear, and help potential customers make a decision.",
    beliefEasyTitle: "Promotion should be easier",
    beliefEasyCopy: "A simple process helps businesses move without getting blocked by technical work.",
    beliefTemplateTitle: "A template is a starting point",
    beliefTemplateCopy: "A considered structure helps businesses look professional sooner.",
    beliefFocusTitle: "Focus drives action",
    beliefFocusCopy: "One offer and a clear CTA help potential customers decide what to do next.",
    helpEyebrow: "How we help",
    helpTitle: "From promotion needs to a template that fits better.",
    helpIntro:
      "Tell us what you want to build and what outcome you need. We simplify the steps that follow.",
    helpStep1Title: "Choose your need",
    helpStep1Copy: "Product, service, event, class, or campaign.",
    helpStep2Title: "Set your goal",
    helpStep2Copy: "Leads, sales, bookings, or ticketing.",
    helpStep3Title: "Start from a template",
    helpStep3Copy: "Get a polished structure without facing a blank page.",
    audienceEyebrow: "Who it is for",
    audienceTitle: "Built for businesses that want to move faster.",
    audienceCopy:
      "From local businesses to digital creators, Instan[page] helps present your offer with clearer direction.",
    audienceLabel: "Target users",
    audienceServices: "Service providers",
    audienceCreators: "Online class creators",
    audienceDigital: "Digital products",
    audienceClinic: "Clinics",
    audienceCafe: "Cafes & restaurants",
    audienceFashion: "Fashion brands",
    ctaEyebrow: "Start faster",
    ctaTitle: "Ready to build your first promotion page?",
    ctaCopy: "Try Instan[page] and find a landing-page template that fits your business.",
    footerIntro:
      "An instant landing-page platform for promoting products, services, events, classes, and campaigns.",
    footerProduct: "Product",
    footerNavigation: "Navigation",
    footerHelp: "Help",
    register: "Register",
    login: "Sign In",
    copyright: "© 2026 Instan[page]. All rights reserved.",
    footerTagline: "Built for businesses that want to move faster.",
    themeToggle: "Toggle color theme",
  },
};

const aboutState = {
  language: "id",
};

const aboutElements = {
  root: document.documentElement,
  languageToggle: document.getElementById("language-toggle"),
  themeToggle: document.getElementById("theme-toggle"),
  menuToggle: document.getElementById("menu-toggle"),
  navLinks: document.getElementById("nav-links"),
  metaDescription: document.querySelector('meta[name="description"]'),
};

function initializeAboutPage() {
  initializeAboutLanguage();
  initializeAboutTheme();
  initializeAboutMobileMenu();
  initializeAboutReveal();
}

function initializeAboutLanguage() {
  cacheAboutDefaults();

  const savedLanguage = localStorage.getItem(ABOUT_LANGUAGE_STORAGE_KEY);
  aboutState.language = savedLanguage === "en" ? "en" : "id";

  aboutElements.languageToggle.addEventListener("click", toggleAboutLanguage);
  applyAboutLanguage();
}

function cacheAboutDefaults() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.dataset.i18nDefault = element.textContent.trim();
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.dataset.i18nAriaDefault = element.getAttribute("aria-label");
  });
}

function toggleAboutLanguage() {
  aboutState.language = aboutState.language === "id" ? "en" : "id";
  localStorage.setItem(ABOUT_LANGUAGE_STORAGE_KEY, aboutState.language);
  applyAboutLanguage();
}

function applyAboutLanguage() {
  const isEnglish = aboutState.language === "en";

  aboutElements.root.lang = aboutState.language;
  aboutElements.root.dataset.language = aboutState.language;
  document.title = isEnglish
    ? "About Instan[page] — Your online promotion partner"
    : "Tentang Instan[page] — Partner promosi online kamu";
  aboutElements.metaDescription.content = isEnglish
    ? "Meet Instan[page], the online promotion partner that helps businesses build focused, promotion-ready landing pages faster."
    : "Kenali Instan[page], partner promosi online yang membantu bisnis membuat landing page lebih cepat, fokus, dan siap dipromosikan.";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = isEnglish ? aboutTranslations.en[key] : element.dataset.i18nDefault;
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    const label = isEnglish ? aboutTranslations.en[key] : element.dataset.i18nAriaDefault;
    element.setAttribute("aria-label", label);
  });

  aboutElements.languageToggle.setAttribute(
    "aria-label",
    isEnglish ? "Ganti ke Bahasa Indonesia" : "Switch to English",
  );
  updateAboutMenuLabel(aboutElements.navLinks.classList.contains("open"));
}

function initializeAboutTheme() {
  const savedTheme = localStorage.getItem(ABOUT_THEME_STORAGE_KEY);

  if (savedTheme === "dark" || savedTheme === "light") {
    aboutElements.root.dataset.theme = savedTheme;
  }

  aboutElements.themeToggle.addEventListener("click", toggleAboutTheme);
}

function toggleAboutTheme() {
  const nextTheme = aboutElements.root.dataset.theme === "dark" ? "light" : "dark";
  aboutElements.root.dataset.theme = nextTheme;
  localStorage.setItem(ABOUT_THEME_STORAGE_KEY, nextTheme);
}

function initializeAboutMobileMenu() {
  aboutElements.menuToggle.addEventListener("click", toggleAboutMobileMenu);

  aboutElements.navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeAboutMobileMenu);
  });
}

function toggleAboutMobileMenu() {
  const isOpen = aboutElements.navLinks.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  aboutElements.menuToggle.setAttribute("aria-expanded", String(isOpen));
  updateAboutMenuLabel(isOpen);
}

function closeAboutMobileMenu() {
  aboutElements.navLinks.classList.remove("open");
  document.body.classList.remove("menu-open");
  aboutElements.menuToggle.setAttribute("aria-expanded", "false");
  updateAboutMenuLabel(false);
}

function updateAboutMenuLabel(isOpen) {
  let label;

  if (aboutState.language === "en") {
    label = isOpen ? "Close menu" : "Open menu";
  } else {
    label = isOpen ? "Tutup menu" : "Buka menu";
  }

  aboutElements.menuToggle.setAttribute("aria-label", label);
}

function initializeAboutReveal() {
  if (!("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(handleAboutReveal, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

function handleAboutReveal(entries, observer) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
}

initializeAboutPage();
