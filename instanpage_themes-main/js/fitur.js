const FEATURES_THEME_STORAGE_KEY = "instanpage-theme";
const FEATURES_LANGUAGE_STORAGE_KEY = "instanpage-language";

const featureTranslations = {
  en: {
    navLabel: "Main navigation", navHome: "Home", navAbout: "About", navFeatures: "Features",
    navTemplates: "Templates", navPricing: "Pricing", menuToggle: "Open menu",
    heroEyebrow: "Instan[page] features",
    heroTitle: "Everything you need to promote with one focused page.",
    heroCopy: "From template recommendations to a clear CTA, Instan[page] helps you build a landing page without a complicated process.",
    tryNow: "Try Now", tryNowArrow: "Try Now →", viewTemplates: "View Templates",
    featureSummary: "Feature summary", panelLabel: "Your landing page", readyStatus: "Ready to promote",
    mobileReady: "Mobile-ready", clearCta: "Clear CTA", fastSetup: "Fast setup",
    coreEyebrow: "Core features", coreTitle: "Built so you never have to start from scratch.",
    coreCopy: "Every feature reduces technical decisions and keeps you focused on the offer.",
    feature1Title: "Ready-to-use templates", feature1Copy: "Page structures prepared for different promotion needs.",
    feature2Title: "Relevant recommendations", feature2Copy: "Choose your need and goal to find a template that fits better.",
    feature3Title: "Dashboard editing", feature3Copy: "Update page content without understanding code.",
    feature4Title: "Responsive by default", feature4Copy: "Keep the page polished on desktop and mobile.",
    feature5Title: "Focused CTA", feature5Copy: "Guide visitors toward leads, sales, bookings, or ticketing.",
    feature6Title: "Ready to share", feature6Copy: "Publish and use your page for ads, content, or campaigns.",
    flowEyebrow: "A simple flow", flowTitle: "From an idea to a page ready to launch.",
    flowCopy: "No complicated editor or blank canvas. Start with business context you already understand.",
    flow1Title: "Answer two questions", flow1Copy: "Choose the page type and the result you want.",
    flow2Title: "Pick a recommendation", flow2Copy: "Compare templates that match your needs.",
    flow3Title: "Customize and publish", flow3Copy: "Add content, review the CTA, and share your promotion page.",
    outcomeEyebrow: "One page, one goal", outcomeTitle: "Choose the outcome that matters to your business.",
    outcomeCopy: "Structure and CTA can support different promotion goals.",
    leadsCopy: "Collect interested potential customers.", salesCopy: "Explain the offer and guide purchases.",
    bookingCopy: "Make it easier for customers to book.", ticketingCopy: "Drive registrations and ticket sales.",
    ctaEyebrow: "Start without a blank page", ctaTitle: "Find the right template for your promotion.",
    ctaCopy: "Answer two quick questions and see your Instan[page] recommendations.",
    footerIntro: "An instant landing-page platform for promoting products, services, events, classes, and campaigns.",
    footerProduct: "Product", footerNavigation: "Navigation", footerHelp: "Help", register: "Register",
    login: "Sign In", copyright: "© 2026 Instan[page]. All rights reserved.",
    footerTagline: "Built for businesses that want to move faster.", themeToggle: "Toggle color theme",
  },
};

const featureState = { language: "id" };
const featureElements = {
  root: document.documentElement,
  languageToggle: document.getElementById("language-toggle"),
  themeToggle: document.getElementById("theme-toggle"),
  menuToggle: document.getElementById("menu-toggle"),
  navLinks: document.getElementById("nav-links"),
  metaDescription: document.querySelector('meta[name="description"]'),
};

function initializeFeaturesPage() {
  cacheFeatureDefaults();
  initializeFeatureLanguage();
  initializeFeatureTheme();
  initializeFeatureMenu();
  initializeFeatureReveal();
}

function cacheFeatureDefaults() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.dataset.i18nDefault = element.textContent.trim();
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.dataset.i18nAriaDefault = element.getAttribute("aria-label");
  });
}

function initializeFeatureLanguage() {
  featureState.language = localStorage.getItem(FEATURES_LANGUAGE_STORAGE_KEY) === "en" ? "en" : "id";
  featureElements.languageToggle.addEventListener("click", toggleFeatureLanguage);
  applyFeatureLanguage();
}

function toggleFeatureLanguage() {
  featureState.language = featureState.language === "id" ? "en" : "id";
  localStorage.setItem(FEATURES_LANGUAGE_STORAGE_KEY, featureState.language);
  applyFeatureLanguage();
}

function applyFeatureLanguage() {
  const isEnglish = featureState.language === "en";
  featureElements.root.lang = featureState.language;
  featureElements.root.dataset.language = featureState.language;
  document.title = isEnglish ? "Instan[page] Features — Promotion-ready landing pages" : "Fitur Instan[page] — Landing page siap dipromosikan";
  featureElements.metaDescription.content = isEnglish
    ? "Explore Instan[page] features for building focused, promotion-ready landing pages faster."
    : "Pelajari fitur Instan[page] untuk membuat landing page promosi yang cepat, fokus, dan siap dipublikasikan.";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = isEnglish ? featureTranslations.en[key] : element.dataset.i18nDefault;
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    element.setAttribute("aria-label", isEnglish ? featureTranslations.en[key] : element.dataset.i18nAriaDefault);
  });
  featureElements.languageToggle.setAttribute("aria-label", isEnglish ? "Ganti ke Bahasa Indonesia" : "Switch to English");
  updateFeatureMenuLabel(featureElements.navLinks.classList.contains("open"));
}

function initializeFeatureTheme() {
  const savedTheme = localStorage.getItem(FEATURES_THEME_STORAGE_KEY);
  if (savedTheme === "dark" || savedTheme === "light") featureElements.root.dataset.theme = savedTheme;
  featureElements.themeToggle.addEventListener("click", () => {
    const nextTheme = featureElements.root.dataset.theme === "dark" ? "light" : "dark";
    featureElements.root.dataset.theme = nextTheme;
    localStorage.setItem(FEATURES_THEME_STORAGE_KEY, nextTheme);
  });
}

function initializeFeatureMenu() {
  featureElements.menuToggle.addEventListener("click", () => {
    const isOpen = featureElements.navLinks.classList.toggle("open");
    document.body.classList.toggle("menu-open", isOpen);
    featureElements.menuToggle.setAttribute("aria-expanded", String(isOpen));
    updateFeatureMenuLabel(isOpen);
  });
  featureElements.navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeFeatureMenu));
}

function closeFeatureMenu() {
  featureElements.navLinks.classList.remove("open");
  document.body.classList.remove("menu-open");
  featureElements.menuToggle.setAttribute("aria-expanded", "false");
  updateFeatureMenuLabel(false);
}

function updateFeatureMenuLabel(isOpen) {
  const isEnglish = featureState.language === "en";
  featureElements.menuToggle.setAttribute("aria-label", isEnglish ? (isOpen ? "Close menu" : "Open menu") : (isOpen ? "Tutup menu" : "Buka menu"));
}

function initializeFeatureReveal() {
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

initializeFeaturesPage();
