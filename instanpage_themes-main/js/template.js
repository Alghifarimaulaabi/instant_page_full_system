const TEMPLATE_THEME_STORAGE_KEY = "instanpage-theme";
const TEMPLATE_LANGUAGE_STORAGE_KEY = "instanpage-language";

const templatePageTranslations = {
  en: {
    navLabel: "Main navigation", navHome: "Home", navAbout: "About", navFeatures: "Features",
    navTemplates: "Templates", navPricing: "Pricing", menuToggle: "Open menu",
    heroEyebrow: "Template catalog", heroTitle: "Start from a template, not a blank page.",
    heroCopy: "Choose a design that fits your promotion needs. Every template follows a focused, responsive, and customizable flow.",
    readyTemplates: "Ready-to-use templates", promotionGoals: "Promotion goals", mobileFriendly: "Mobile-friendly",
    catalogEyebrow: "Find your fit", catalogTitle: "Templates for different promotion needs.",
    filterLabel: "Filter templates", filterAll: "All", filterBusiness: "Business & Services", filterDigital: "Digital Products",
    clinicCategory: "Clinic", clinicName: "Dental Clinic Promotion", clinicCopy: "For services, patient bookings, benefits, and a WhatsApp CTA.",
    animalClinicName: "Animal Clinic Care", animalClinicCopy: "For veterinarians, vaccination, grooming, inpatient care, and WhatsApp booking.",
    eventCopy: "For agendas, speakers, sponsors, and ticket registration.", ebookCopy: "For product contents, bonuses, testimonials, and checkout.",
    webinarCopy: "For topics, hosts, learning outcomes, and registration forms.", cafeCategory: "Cafe & Restaurant",
    cafeCopy: "For menus, atmosphere, location, and WhatsApp reservations.", fashionCopy: "For campaign visuals, featured products, and a shopping CTA.",
    useTemplate: "Use Template →", emptyState: "No templates are available in this category yet.",
    principleEyebrow: "More than a visual", principleTitle: "Every template follows a considered flow.",
    principle1Title: "A clear hero", principle1Copy: "Visitors immediately understand the primary offer.",
    principle2Title: "Scannable benefits", principle2Copy: "Important details stay organized without making the page feel crowded.",
    principle3Title: "A focused CTA", principle3Copy: "Every page helps visitors take the next step.",
    ctaEyebrow: "Not sure which one to choose?", ctaTitle: "We help recommend a template that fits better.",
    ctaCopy: "Set your promotion needs and goals in two quick steps.", viewRecommendation: "View Recommendation →",
    footerIntro: "An instant landing-page platform for promoting products, services, events, classes, and campaigns.",
    footerProduct: "Product", footerNavigation: "Navigation", footerHelp: "Help", register: "Register", login: "Sign In",
    copyright: "© 2026 Instan[page]. All rights reserved.", footerTagline: "Built for businesses that want to move faster.",
    themeToggle: "Toggle color theme",
  },
};

const templatePageState = { language: "id", filter: "all" };
const templatePageElements = {
  root: document.documentElement,
  languageToggle: document.getElementById("language-toggle"),
  themeToggle: document.getElementById("theme-toggle"),
  menuToggle: document.getElementById("menu-toggle"),
  navLinks: document.getElementById("nav-links"),
  filters: document.getElementById("template-filters"),
  cards: document.querySelectorAll(".catalog-card"),
  emptyState: document.getElementById("template-empty"),
  metaDescription: document.querySelector('meta[name="description"]'),
};

function initializeTemplatePage() {
  cacheTemplatePageDefaults();
  initializeTemplatePageLanguage();
  initializeTemplatePageTheme();
  initializeTemplatePageMenu();
  initializeTemplateFilters();
  initializeTemplatePageReveal();
}

function cacheTemplatePageDefaults() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.dataset.i18nDefault = element.textContent.trim();
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.dataset.i18nAriaDefault = element.getAttribute("aria-label");
  });
}

function initializeTemplatePageLanguage() {
  templatePageState.language = localStorage.getItem(TEMPLATE_LANGUAGE_STORAGE_KEY) === "en" ? "en" : "id";
  templatePageElements.languageToggle.addEventListener("click", toggleTemplatePageLanguage);
  applyTemplatePageLanguage();
}

function toggleTemplatePageLanguage() {
  templatePageState.language = templatePageState.language === "id" ? "en" : "id";
  localStorage.setItem(TEMPLATE_LANGUAGE_STORAGE_KEY, templatePageState.language);
  applyTemplatePageLanguage();
}

function applyTemplatePageLanguage() {
  const isEnglish = templatePageState.language === "en";
  templatePageElements.root.lang = templatePageState.language;
  templatePageElements.root.dataset.language = templatePageState.language;
  document.title = isEnglish ? "Instan[page] Templates — Choose your promotion page" : "Template Instan[page] — Pilih halaman promosimu";
  templatePageElements.metaDescription.content = isEnglish
    ? "Explore Instan[page] landing-page templates for clinics, events, ebooks, webinars, cafes, and fashion."
    : "Jelajahi template landing page Instan[page] untuk klinik, event, ebook, webinar, cafe, dan fashion.";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = isEnglish ? templatePageTranslations.en[key] : element.dataset.i18nDefault;
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    element.setAttribute("aria-label", isEnglish ? templatePageTranslations.en[key] : element.dataset.i18nAriaDefault);
  });
  templatePageElements.languageToggle.setAttribute("aria-label", isEnglish ? "Ganti ke Bahasa Indonesia" : "Switch to English");
  updateTemplatePageMenuLabel(templatePageElements.navLinks.classList.contains("open"));
}

function initializeTemplatePageTheme() {
  const savedTheme = localStorage.getItem(TEMPLATE_THEME_STORAGE_KEY);
  if (savedTheme === "dark" || savedTheme === "light") templatePageElements.root.dataset.theme = savedTheme;
  templatePageElements.themeToggle.addEventListener("click", () => {
    const nextTheme = templatePageElements.root.dataset.theme === "dark" ? "light" : "dark";
    templatePageElements.root.dataset.theme = nextTheme;
    localStorage.setItem(TEMPLATE_THEME_STORAGE_KEY, nextTheme);
  });
}

function initializeTemplatePageMenu() {
  templatePageElements.menuToggle.addEventListener("click", () => {
    const isOpen = templatePageElements.navLinks.classList.toggle("open");
    document.body.classList.toggle("menu-open", isOpen);
    templatePageElements.menuToggle.setAttribute("aria-expanded", String(isOpen));
    updateTemplatePageMenuLabel(isOpen);
  });
  templatePageElements.navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeTemplatePageMenu));
}

function closeTemplatePageMenu() {
  templatePageElements.navLinks.classList.remove("open");
  document.body.classList.remove("menu-open");
  templatePageElements.menuToggle.setAttribute("aria-expanded", "false");
  updateTemplatePageMenuLabel(false);
}

function updateTemplatePageMenuLabel(isOpen) {
  const isEnglish = templatePageState.language === "en";
  templatePageElements.menuToggle.setAttribute("aria-label", isEnglish ? (isOpen ? "Close menu" : "Open menu") : (isOpen ? "Tutup menu" : "Buka menu"));
}

function initializeTemplateFilters() {
  templatePageElements.filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button || button.dataset.filter === templatePageState.filter) return;
    templatePageState.filter = button.dataset.filter;
    updateTemplateFilterButtons();
    filterTemplateCards();
  });
}

function updateTemplateFilterButtons() {
  templatePageElements.filters.querySelectorAll("[data-filter]").forEach((button) => {
    const active = button.dataset.filter === templatePageState.filter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function filterTemplateCards() {
  let visibleCount = 0;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  templatePageElements.cards.forEach((card, index) => {
    const visible = templatePageState.filter === "all" || card.dataset.category === templatePageState.filter;
    card.hidden = !visible;
    if (!visible) return;
    visibleCount += 1;
    if (!reduceMotion && typeof card.animate === "function") {
      card.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }], {
        duration: 360, delay: index * 35, easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      });
    }
  });
  templatePageElements.emptyState.hidden = visibleCount > 0;
}

function initializeTemplatePageReveal() {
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

initializeTemplatePage();
