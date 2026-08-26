/* Template preview (Step 6 of the brief): desktop/mobile preview before checkout. */

window.FLOW_PAGE = {
  title: {
    id: "Preview Template — Instan[page]",
    en: "Template Preview — Instan[page]",
  },
  meta: {
    id: "Lihat preview template Instan[page] dalam tampilan desktop dan mobile sebelum memilih paket.",
    en: "See an Instan[page] template preview in desktop and mobile views before choosing a plan.",
  },
  translations: {
    en: {
      navLabel: "Main navigation",
      navHome: "Home",
      navAbout: "About",
      navFeatures: "Features",
      navTemplates: "Templates",
      navPricing: "Pricing",
      menuToggle: "Open menu",
      previewBack: "← Back to recommendations",
      deviceToggleLabel: "Display mode",
      deviceDesktop: "Desktop",
      deviceMobile: "Mobile",
      previewEyebrow: "Template preview",
      bestForLabel: "Best for",
      previewReminder: "Choose a plan once you are sure about this template.",
      useTemplate: "Use This Template",
      changeCategory: "Change category",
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
  },
  onReady(context) {
    const templateId = context.FlowStore.getTemplateId();
    const template = templateId ? getTemplateById(templateId) : null;

    // No template chosen — send the user back to the recommendation step.
    if (!template) {
      window.location.replace("rekomendasi.html");
      return;
    }

    this._template = template;
    renderPreview(template, context.isEnglish());
    initDeviceToggle();
  },
  onLanguageChange(context) {
    if (this._template) {
      renderPreview(this._template, context.isEnglish());
    }
  },
};

function renderPreview(template, english) {
  const localized = english && template.en ? template.en : {};
  const canvas = document.getElementById("preview-canvas");

  canvas.style.setProperty("--preview-accent", template.colors.accent);

  const image = document.getElementById("preview-image");
  image.src = template.thumbnail;
  image.alt = localized.thumbnailAlt || template.thumbnailAlt;

  document.getElementById("preview-category").textContent = localized.category || template.category;
  document.getElementById("preview-name").textContent = template.name;
  document.getElementById("preview-description").textContent =
    localized.description || template.description;

  const bestForList = document.getElementById("preview-bestfor");
  bestForList.replaceChildren();
  (localized.bestFor || template.bestFor).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    bestForList.appendChild(li);
  });
}

function initDeviceToggle() {
  const toggle = document.querySelector(".preview-device-toggle");
  const canvas = document.getElementById("preview-canvas");

  toggle.addEventListener("click", (event) => {
    const button = event.target.closest("[data-device]");

    if (!button || button.classList.contains("active")) {
      return;
    }

    toggle.querySelectorAll("[data-device]").forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    canvas.dataset.device = button.dataset.device;
  });
}
