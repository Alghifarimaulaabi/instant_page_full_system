const PRICING_THEME_STORAGE_KEY = "instanpage-theme";
const PRICING_LANGUAGE_STORAGE_KEY = "instanpage-language";
const PRICING_CURRENCY_STORAGE_KEY = "instanpage-currency";

const pricingTranslations = {
  en: {
    navLabel: "Main navigation",
    navHome: "Home",
    navAbout: "About",
    navFeatures: "Features",
    navTemplates: "Templates",
    navPricing: "Pricing",
    menuToggle: "Open menu",
    heroEyebrow: "Simple pricing",
    heroTitle: "Choose a plan that fits your business stage.",
    heroCopy:
      "Start with what you need today. Every plan is designed so you can build a promotion page without a complicated process.",
    currencyToggle: "Choose currency",
    plan1: "Plan 1",
    plan2: "Plan 2",
    plan3: "Plan 3",
    per3Months: "/3 months",
    perYear: "/year",
    starterDescription: "For a quick start",
    starterBenefit1: "✓ Active landing page",
    starterBenefit2: "✓ Ready-to-use template",
    starterBenefit3: "✓ Edit from the dashboard",
    chooseStarter: "Choose Starter",
    recommended: "Recommended",
    growthDescription: "Most flexible",
    growthBenefit1: "✓ Everything in Starter",
    growthBenefit3: "✓ Page performance insights",
    growthBenefit4: "✓ Remove branding",
    chooseGrowth: "Choose Growth",
    proDescription: "For more serious needs",
    proBenefit1: "✓ Everything in Growth",
    proBenefit2: "✓ Up to 5 landing pages",
    proBenefit3: "✓ Priority support",
    proBenefit4: "✓ Advanced integrations",
    choosePro: "Choose Pro",
    currencyNote: "USD prices are fixed values, not daily exchange-rate conversions.",
    compareEyebrow: "Compare plans",
    compareTitle: "See the features you get.",
    compareCopy: "Choose based on the number of pages and the flexibility your business needs.",
    featureColumn: "Feature",
    compareActivePage: "Active landing page",
    compareTemplate: "Ready-to-use template",
    compareDashboard: "Edit from the dashboard",
    compareInsights: "Performance insights",
    compareBranding: "Remove branding",
    compareSupport: "Priority support",
    faqTitle: "Questions before choosing a plan.",
    faqCopy: "Basic information to help you choose the right plan.",
    faq1Question: "Do I need to know how to code?",
    faq1Answer:
      "No. Instan[page] is designed so content can be customized without understanding code.",
    faq2Question: "Can I upgrade my plan?",
    faq2Answer: "Yes. You can move to a more suitable plan as your promotion needs grow.",
    faq3Question: "What is the difference between a subdomain and a custom domain?",
    faq3Answer:
      "A subdomain uses an Instan[page] address, while a custom domain uses your own business domain.",
    faq4Question: "Do USD prices follow the exchange rate?",
    faq4Answer: "No. The USD values shown are fixed prices for the USD currency view.",
    ctaEyebrow: "Still want to see examples?",
    ctaTitle: "Choose a template before deciding on a plan.",
    ctaCopy: "Explore the catalog and find a design that fits your promotion needs.",
    viewTemplates: "View Templates →",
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

const pricingState = {
  language: "id",
  currency: "idr",
};

const pricingElements = {
  root: document.documentElement,
  languageToggle: document.getElementById("language-toggle"),
  themeToggle: document.getElementById("theme-toggle"),
  currencyToggle: document.getElementById("currency-toggle"),
  priceAmounts: document.querySelectorAll("[data-price-idr]"),
  menuToggle: document.getElementById("menu-toggle"),
  navLinks: document.getElementById("nav-links"),
  metaDescription: document.querySelector('meta[name="description"]'),
};

function initializePricingPage() {
  initializePricingLanguage();
  initializePricingCurrency();
  initializePricingTheme();
  initializePricingMobileMenu();
  initializePricingReveal();
  initializePricingPlanSelection();
}

function initializePricingPlanSelection() {
  document.querySelectorAll("[data-plan]").forEach((button) => {
    button.addEventListener("click", () => {
      localStorage.setItem("instanpage-plan", button.dataset.plan);
    });
  });
}

function initializePricingLanguage() {
  cachePricingDefaults();

  const savedLanguage = localStorage.getItem(PRICING_LANGUAGE_STORAGE_KEY);
  pricingState.language = savedLanguage === "en" ? "en" : "id";

  pricingElements.languageToggle.addEventListener("click", togglePricingLanguage);
  applyPricingLanguage();
}

function cachePricingDefaults() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.dataset.i18nDefault = element.textContent.trim();
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.dataset.i18nAriaDefault = element.getAttribute("aria-label");
  });
}

function togglePricingLanguage() {
  pricingState.language = pricingState.language === "id" ? "en" : "id";
  localStorage.setItem(PRICING_LANGUAGE_STORAGE_KEY, pricingState.language);
  applyPricingLanguage();
}

function applyPricingLanguage() {
  const isEnglish = pricingState.language === "en";

  pricingElements.root.lang = pricingState.language;
  pricingElements.root.dataset.language = pricingState.language;
  document.title = isEnglish
    ? "Instan[page] Pricing — Choose your promotion plan"
    : "Harga Instan[page] — Pilih paket promosimu";
  pricingElements.metaDescription.content = isEnglish
    ? "Choose an Instan[page] plan to build a professional, ready-to-use promotion landing page."
    : "Pilih paket Instan[page] untuk membuat landing page promosi yang profesional dan siap digunakan.";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = isEnglish ? pricingTranslations.en[key] : element.dataset.i18nDefault;
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    const label = isEnglish ? pricingTranslations.en[key] : element.dataset.i18nAriaDefault;
    element.setAttribute("aria-label", label);
  });

  pricingElements.languageToggle.setAttribute(
    "aria-label",
    isEnglish ? "Ganti ke Bahasa Indonesia" : "Switch to English",
  );
  updatePricingMenuLabel(pricingElements.navLinks.classList.contains("open"));
}

function initializePricingCurrency() {
  const savedCurrency = localStorage.getItem(PRICING_CURRENCY_STORAGE_KEY);
  pricingState.currency = savedCurrency === "usd" ? "usd" : "idr";

  pricingElements.currencyToggle.addEventListener("click", handlePricingCurrencyChange);
  updatePricingCurrency(false);
}

function handlePricingCurrencyChange(event) {
  const button = event.target.closest("[data-currency]");

  if (!button || button.dataset.currency === pricingState.currency) {
    return;
  }

  pricingState.currency = button.dataset.currency;
  localStorage.setItem(PRICING_CURRENCY_STORAGE_KEY, pricingState.currency);
  updatePricingCurrency(true);
}

function updatePricingCurrency(animate) {
  pricingElements.root.dataset.currency = pricingState.currency;

  pricingElements.currencyToggle.querySelectorAll("[data-currency]").forEach((button) => {
    const isActive = button.dataset.currency === pricingState.currency;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  pricingElements.priceAmounts.forEach((price) => {
    price.textContent = pricingState.currency === "usd" ? price.dataset.priceUsd : price.dataset.priceIdr;

    if (animate) {
      animatePricingPriceChange(price);
    }
  });
}

function animatePricingPriceChange(price) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || typeof price.animate !== "function") {
    return;
  }

  price.animate(
    [
      { opacity: 0, transform: "translateY(8px)" },
      { opacity: 1, transform: "translateY(0)" },
    ],
    { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
  );
}

function initializePricingTheme() {
  const savedTheme = localStorage.getItem(PRICING_THEME_STORAGE_KEY);

  if (savedTheme === "dark" || savedTheme === "light") {
    pricingElements.root.dataset.theme = savedTheme;
  }

  pricingElements.themeToggle.addEventListener("click", togglePricingTheme);
}

function togglePricingTheme() {
  const nextTheme = pricingElements.root.dataset.theme === "dark" ? "light" : "dark";
  pricingElements.root.dataset.theme = nextTheme;
  localStorage.setItem(PRICING_THEME_STORAGE_KEY, nextTheme);
}

function initializePricingMobileMenu() {
  pricingElements.menuToggle.addEventListener("click", togglePricingMobileMenu);

  pricingElements.navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closePricingMobileMenu);
  });
}

function togglePricingMobileMenu() {
  const isOpen = pricingElements.navLinks.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  pricingElements.menuToggle.setAttribute("aria-expanded", String(isOpen));
  updatePricingMenuLabel(isOpen);
}

function closePricingMobileMenu() {
  pricingElements.navLinks.classList.remove("open");
  document.body.classList.remove("menu-open");
  pricingElements.menuToggle.setAttribute("aria-expanded", "false");
  updatePricingMenuLabel(false);
}

function updatePricingMenuLabel(isOpen) {
  let label;

  if (pricingState.language === "en") {
    label = isOpen ? "Close menu" : "Open menu";
  } else {
    label = isOpen ? "Tutup menu" : "Buka menu";
  }

  pricingElements.menuToggle.setAttribute("aria-label", label);
}

function initializePricingReveal() {
  if (!("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(handlePricingReveal, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

function handlePricingReveal(entries, observer) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
}

initializePricingPage();
