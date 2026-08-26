const THEME_STORAGE_KEY = "instanpage-theme";
const LANGUAGE_STORAGE_KEY = "instanpage-language";
const CURRENCY_STORAGE_KEY = "instanpage-currency";

const translations = {
  en: {
    navLabel: "Main navigation",
    navFeatures: "Features",
    navPricing: "Pricing",
    navTemplates: "Templates",
    navExamples: "Examples",
    navAbout: "About",
    heroEyebrow: "Your online promotion partner",
    heroTitle: "Build a polished, promotion-ready landing page—fast.",
    heroCopy:
      "Use Instan[page] without starting from scratch. Choose your promotion needs, explore recommended templates, and try the page that fits your business.",
    tryNow: "Try Now",
    tryNowArrow: "Try Now →",
    viewTemplates: "View Templates",
    heroMicrocopy: "No coding. No hassle. Built for promotion.",
    typeProduct: "Product",
    typeService: "Service",
    typeClass: "Class",
    leadsToday: "Leads today",
    salesWeek: "Sales this week",
    increased: "Up",
    whyEyebrow: "Why a landing page?",
    whyTitle: "A landing page is more focused and faster.",
    whyCopy:
      "When people arrive from your ads or content, bring them to a page that explains one offer clearly—without distractions.",
    featureFocusTitle: "More Focused",
    featureFocusCopy: "One page, one offer, one CTA. Visitors immediately know what to do next.",
    featureWebsiteTitle: "vs Website",
    featureWebsiteCopy:
      "A full website has its place, but a landing page is faster to launch and sharper for campaigns.",
    featureSocialTitle: "vs Social Media",
    featureSocialCopy:
      "Social feeds move quickly. A landing page organizes your complete offer in one place.",
    featureLinktreeTitle: "vs Link-in-bio",
    featureLinktreeCopy:
      "A link-in-bio collects links. A landing page explains, persuades, and drives action.",
    howEyebrow: "How Instan[page] works",
    howTitle: "Start with two key questions.",
    howCopy:
      "We analyze your needs and goals, then recommend a relevant page—without burying you in a complicated editor.",
    questionTypeTitle: "What is your landing page for?",
    questionTypeCopy: "Choose the type of promotional page you want to create.",
    questionGoalTitle: "What result do you want?",
    questionGoalCopy: "Choose the most important goal for your page.",
    resultEyebrow: "Next",
    resultTitle: "We recommend a template that fits.",
    viewRecommendation: "View Recommendation →",
    showcaseEyebrow: "Template showcase",
    showcaseTitle: "Promotion-ready templates designed to stand out.",
    showcaseCopy:
      "Every template follows a considered flow—from the hero and benefits to social proof and the CTA.",
    previousTemplate: "Previous template",
    nextTemplate: "Next template",
    menuToggle: "Open menu",
    featuredTemplate: "Featured Template",
    tryTemplate: "Try Template",
    promoEyebrow: "Limited promotion",
    promoTitle: "Launch discount for businesses ready to move faster.",
    promoCopy:
      "Start using Instan[page] now and save on your first landing page. Promotional slots are available for early users.",
    claimPromo: "Claim Promotion →",
    launchDiscount: "Launch Discount",
    promoTerms: "Valid for the first activation while early-user slots remain available.",
    promoNote: "No fake countdown. Availability is checked at checkout.",
    pricingEyebrow: "Pricing",
    pricingTitle: "Choose a plan that fits your online promotion needs.",
    pricingCopy:
      "Simple plans to help your business launch a focused, professional, ready-to-use page.",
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
    choosePlan: "Choose Plan",
    recommended: "Recommended",
    growthDescription: "Most flexible",
    growthBenefit1: "✓ Everything in Starter",
    growthBenefit3: "✓ Page performance insights",
    growthBenefit4: "✓ Remove branding",
    proDescription: "For more serious needs",
    proBenefit1: "✓ Everything in Growth",
    proBenefit2: "✓ Up to 5 landing pages",
    proBenefit3: "✓ Priority support",
    proBenefit4: "✓ Advanced integrations",
    ctaTitle: "Ready to build your first promotion page?",
    ctaCopy: "See the page we recommend and start from a template—not a blank canvas.",
    footerIntro:
      "An instant landing-page platform for promoting products, services, events, classes, and campaigns.",
    footerProduct: "Product",
    footerNavigation: "Navigation",
    successStories: "Success Stories",
    footerHelp: "Help",
    register: "Register",
    login: "Sign In",
    copyright: "© 2026 Instan[page]. All rights reserved.",
    footerTagline: "Built for businesses that want to move faster.",
    themeToggle: "Toggle color theme",
  },
};

const templates = TEMPLATE_CATALOG;

const recommendationTerms = {
  id: {
    product: "produk",
    service: "jasa",
    event: "event",
    class: "kelas",
    campaign: "campaign",
    leads: "leads",
    sales: "sales",
    booking: "booking",
    ticketing: "ticketing",
  },
  en: {
    product: "a product",
    service: "a service",
    event: "an event",
    class: "a class",
    campaign: "a campaign",
    leads: "leads",
    sales: "sales",
    booking: "bookings",
    ticketing: "ticket sales",
  },
};

const state = {
  activeTemplateIndex: 0,
  templateAnimations: [],
  language: "id",
  currency: "idr",
  selectedPageType: "product",
  selectedGoal: "leads",
};

const elements = {
  root: document.documentElement,
  languageToggle: document.getElementById("language-toggle"),
  themeToggle: document.getElementById("theme-toggle"),
  currencyToggle: document.getElementById("currency-toggle"),
  priceAmounts: document.querySelectorAll("[data-price-idr]"),
  menuToggle: document.getElementById("menu-toggle"),
  navLinks: document.getElementById("nav-links"),
  categoryRow: document.getElementById("category-row"),
  previousTemplateButton: document.getElementById("prev-template"),
  nextTemplateButton: document.getElementById("next-template"),
  browserFrame: document.querySelector(".browser-frame"),
  templateArt: document.getElementById("template-art"),
  templateThumbnail: document.getElementById("template-thumbnail"),
  templateMock: document.getElementById("template-mock"),
  templateDetail: document.querySelector(".template-detail"),
  templateName: document.getElementById("template-name"),
  templateDescription: document.getElementById("template-description"),
  templateBenefits: document.getElementById("template-benefits"),
  slideCount: document.getElementById("slide-count"),
  mockBrand: document.getElementById("mock-brand"),
  mockLabel: document.getElementById("mock-label"),
  mockTitle: document.getElementById("mock-title"),
  mockCopy: document.getElementById("mock-copy"),
  recommendationCopy: document.getElementById("recommendation-copy"),
};

function initializePage() {
  initializeLanguage();
  initializeCurrency();
  initializeTheme();
  initializeMobileMenu();
  initializeTemplateShowcase();
  initializeRecommendationPicker();
  initializeFlowHandoff();
  initializeRevealAnimation();
}

// Homepage picker values use English-ish keys; the order-flow catalog uses
// Indonesian type keys. Normalize before handing off to the funnel.
const HANDOFF_TYPE_MAP = {
  product: "produk",
  service: "jasa",
  event: "event",
  class: "kelas",
  campaign: "campaign",
};

function initializeFlowHandoff() {
  const seeRecommendation = document.getElementById("home-see-reco");
  const tryTemplate = document.getElementById("home-try-template");

  if (seeRecommendation) {
    seeRecommendation.addEventListener("click", () => {
      const onboarding = {
        pageType: HANDOFF_TYPE_MAP[state.selectedPageType] || state.selectedPageType,
        goal: state.selectedGoal,
      };
      localStorage.setItem("instanpage-onboarding", JSON.stringify(onboarding));
    });
  }

  if (tryTemplate) {
    tryTemplate.addEventListener("click", () => {
      const template = templates[state.activeTemplateIndex];

      if (template && template.id) {
        localStorage.setItem("instanpage-template", template.id);
      }
    });
  }
}

function initializeCurrency() {
  const savedCurrency = localStorage.getItem(CURRENCY_STORAGE_KEY);
  state.currency = savedCurrency === "usd" ? "usd" : "idr";

  elements.currencyToggle.addEventListener("click", handleCurrencyChange);
  updateCurrency(false);
}

function handleCurrencyChange(event) {
  const button = event.target.closest("[data-currency]");

  if (!button || button.dataset.currency === state.currency) {
    return;
  }

  state.currency = button.dataset.currency;
  localStorage.setItem(CURRENCY_STORAGE_KEY, state.currency);
  updateCurrency(true);
}

function updateCurrency(animate) {
  elements.root.dataset.currency = state.currency;

  elements.currencyToggle.querySelectorAll("[data-currency]").forEach((button) => {
    const isActive = button.dataset.currency === state.currency;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  elements.priceAmounts.forEach((price) => {
    price.textContent = state.currency === "usd" ? price.dataset.priceUsd : price.dataset.priceIdr;

    if (animate) {
      animatePriceChange(price);
    }
  });
}

function animatePriceChange(price) {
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

function initializeLanguage() {
  cacheDefaultTranslations();

  const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  state.language = savedLanguage === "en" ? "en" : "id";

  elements.languageToggle.addEventListener("click", toggleLanguage);
  applyLanguage();
}

function cacheDefaultTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.dataset.i18nDefault = element.textContent.trim();
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.dataset.i18nAriaDefault = element.getAttribute("aria-label");
  });
}

function toggleLanguage() {
  state.language = state.language === "id" ? "en" : "id";
  localStorage.setItem(LANGUAGE_STORAGE_KEY, state.language);
  applyLanguage();
}

function applyLanguage() {
  const isEnglish = state.language === "en";

  elements.root.lang = state.language;
  elements.root.dataset.language = state.language;
  document.title = isEnglish
    ? "Instan[page] — Promotion-ready landing pages"
    : "Instan[page] — Landing page siap promosi";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = isEnglish ? translations.en[key] : element.dataset.i18nDefault;
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    const label = isEnglish ? translations.en[key] : element.dataset.i18nAriaDefault;
    element.setAttribute("aria-label", label);
  });

  updateMobileMenuLabel(elements.navLinks.classList.contains("open"));

  elements.languageToggle.setAttribute(
    "aria-label",
    isEnglish ? "Ganti ke Bahasa Indonesia" : "Switch to English",
  );

  updateTemplateLanguage();
  renderRecommendationCopy();
}

function updateTemplateLanguage() {
  elements.categoryRow.querySelectorAll(".category").forEach((button, index) => {
    button.textContent = getLocalizedTemplate(index).category;
  });

  if (elements.categoryRow.children.length) {
    renderTemplate(state.activeTemplateIndex);
  }
}

function initializeTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

  if (savedTheme) {
    elements.root.dataset.theme = savedTheme;
  }

  elements.themeToggle.addEventListener("click", toggleTheme);
}

function toggleTheme() {
  const currentTheme = elements.root.dataset.theme;
  const nextTheme = currentTheme === "dark" ? "light" : "dark";

  elements.root.dataset.theme = nextTheme;
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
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
  updateMobileMenuLabel(isOpen);
}

function closeMobileMenu() {
  elements.navLinks.classList.remove("open");
  document.body.classList.remove("menu-open");
  elements.menuToggle.setAttribute("aria-expanded", "false");
  updateMobileMenuLabel(false);
}

function updateMobileMenuLabel(isOpen) {
  const label = isOpen
    ? state.language === "en"
      ? "Close menu"
      : "Tutup menu"
    : state.language === "en"
      ? "Open menu"
      : "Buka menu";

  elements.menuToggle.setAttribute("aria-label", label);
}

function initializeTemplateShowcase() {
  templates.forEach((template, index) => {
    elements.categoryRow.appendChild(createCategoryButton(template, index));
  });

  elements.previousTemplateButton.addEventListener("click", () => {
    renderTemplate(state.activeTemplateIndex - 1, -1);
  });

  elements.nextTemplateButton.addEventListener("click", () => {
    renderTemplate(state.activeTemplateIndex + 1, 1);
  });

  renderTemplate(state.activeTemplateIndex);
}

function createCategoryButton(template, index) {
  const button = document.createElement("button");

  button.className = "category";
  button.type = "button";
  button.textContent = getLocalizedTemplate(index).category;
  button.addEventListener("click", () => {
    if (index === state.activeTemplateIndex) {
      return;
    }

    const direction = index > state.activeTemplateIndex ? 1 : -1;
    renderTemplate(index, direction);
  });

  return button;
}

function renderTemplate(index, direction = 0) {
  state.activeTemplateIndex = normalizeTemplateIndex(index);

  const template = getLocalizedTemplate(state.activeTemplateIndex);

  updateTemplateColors(template.colors);
  updateTemplateContent(template);
  updateTemplatePreview(template);
  updateTemplateBenefits(template.benefits);
  updateActiveCategory();
  animateTemplateTransition(direction);
}

function getLocalizedTemplate(index) {
  return localizeTemplate(templates[index], state.language === "en");
}

function animateTemplateTransition(direction) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!direction || reduceMotion || typeof elements.browserFrame.animate !== "function") {
    return;
  }

  state.templateAnimations.forEach((animation) => animation.cancel());

  const offset = direction * 22;
  const easing = "cubic-bezier(0.22, 1, 0.36, 1)";
  const previewAnimation = elements.browserFrame.animate(
    [
      { opacity: 0.25, transform: `translateX(${offset}px) scale(0.99)` },
      { opacity: 1, transform: "translateX(0) scale(1)" },
    ],
    { duration: 480, easing, fill: "both" },
  );
  const detailAnimation = elements.templateDetail.animate(
    [
      { opacity: 0, transform: `translateX(${offset * 0.65}px)` },
      { opacity: 1, transform: "translateX(0)" },
    ],
    { duration: 440, delay: 45, easing, fill: "both" },
  );

  state.templateAnimations = [previewAnimation, detailAnimation];

  Promise.allSettled(state.templateAnimations.map((animation) => animation.finished)).then(() => {
    state.templateAnimations = state.templateAnimations.filter(
      (animation) => animation.playState !== "finished",
    );
  });
}

function normalizeTemplateIndex(index) {
  return (index + templates.length) % templates.length;
}

function updateTemplateColors(colors) {
  elements.templateArt.style.setProperty("--preview-accent", colors.accent);
  elements.templateArt.style.setProperty("--preview-soft", colors.soft);
  elements.templateArt.style.setProperty("--preview-bg", colors.background);
  elements.templateArt.style.setProperty("--preview-ink", colors.text);
}

function updateTemplateContent(template) {
  elements.templateName.textContent = template.name;
  elements.templateDescription.textContent = template.description;
  elements.mockBrand.textContent = template.brand;
  elements.mockLabel.textContent = template.label;
  elements.mockTitle.textContent = template.title;
  elements.mockCopy.textContent = template.copy;
  elements.slideCount.textContent = formatSlideCount();
}

function updateTemplatePreview(template) {
  const hasThumbnail = Boolean(template.thumbnail);

  elements.templateThumbnail.hidden = !hasThumbnail;
  elements.templateMock.hidden = hasThumbnail;

  if (hasThumbnail) {
    elements.templateThumbnail.src = template.thumbnail;
    elements.templateThumbnail.alt = template.thumbnailAlt || `Preview ${template.name}`;
  }
}

function formatSlideCount() {
  const currentSlide = String(state.activeTemplateIndex + 1).padStart(2, "0");
  const totalSlides = String(templates.length).padStart(2, "0");

  return `${currentSlide} / ${totalSlides}`;
}

function updateTemplateBenefits(benefits) {
  elements.templateBenefits.replaceChildren();

  benefits.forEach((benefit) => {
    const item = document.createElement("li");
    const checkIcon = document.createElement("span");

    checkIcon.className = "check";
    checkIcon.textContent = "✓";
    item.append(checkIcon, document.createTextNode(benefit));
    elements.templateBenefits.appendChild(item);
  });
}

function updateActiveCategory() {
  const categoryButtons = elements.categoryRow.querySelectorAll(".category");

  categoryButtons.forEach((button, index) => {
    button.classList.toggle("active", index === state.activeTemplateIndex);
  });
}

function initializeRecommendationPicker() {
  document.querySelectorAll("[data-choice-group]").forEach((group) => {
    group.addEventListener("click", handleRecommendationChoice);
  });
}

function handleRecommendationChoice(event) {
  const selectedButton = event.target.closest(".choice");

  if (!selectedButton) {
    return;
  }

  const group = event.currentTarget;
  const groupName = group.dataset.choiceGroup;

  setActiveChoice(group, selectedButton);
  updateRecommendationState(groupName, selectedButton.dataset.choiceValue);
  renderRecommendationCopy();
}

function setActiveChoice(group, selectedButton) {
  group.querySelectorAll(".choice").forEach((button) => {
    button.classList.remove("active");
  });

  selectedButton.classList.add("active");
}

function updateRecommendationState(groupName, value) {
  if (groupName === "type") {
    state.selectedPageType = value;
  }

  if (groupName === "goal") {
    state.selectedGoal = value;
  }
}

function renderRecommendationCopy() {
  if (!elements.recommendationCopy) {
    return;
  }

  const terms = recommendationTerms[state.language];
  const pageType = terms[state.selectedPageType];
  const goal = terms[state.selectedGoal];

  elements.recommendationCopy.textContent =
    state.language === "en"
      ? `Recommended for ${pageType} with a goal of increasing ${goal}.`
      : `Rekomendasi untuk ${pageType} dengan tujuan ${goal}.`;
}

function initializeRevealAnimation() {
  if (!("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(handleRevealEntries, {
    threshold: 0.12,
  });

  document.querySelectorAll(".reveal").forEach((element) => {
    observer.observe(element);
  });
}

function handleRevealEntries(entries, observer) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
}

initializePage();
