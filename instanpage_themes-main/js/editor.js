/* Form-based editor + live preview (Steps 12-13 of the brief). */

window.FLOW_PAGE = {
  title: {
    id: "Editor — Instan[page]",
    en: "Editor — Instan[page]",
  },
  meta: {
    id: "Editor form terarah Instan[page] untuk mengisi konten landing page tanpa mulai dari kanvas kosong.",
    en: "Instan[page]'s guided form editor to fill in landing-page content without starting from a blank canvas.",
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
      editorBack: "← Dashboard",
      savedHint: "Saved automatically",
      publishAction: "Publish →",
      sectionHero: "Hero",
      sectionOffer: "Offer",
      sectionTrust: "Trust",
      sectionContact: "Contact",
      sectionVisual: "Visual",
      labelHeadline: "Headline",
      labelSubheadline: "Subheadline",
      labelCtaText: "CTA button text",
      labelCtaLink: "CTA link",
      labelOfferName: "Product/service name",
      labelOfferDescription: "Description",
      labelBenefits: "Benefits (one per line)",
      labelTestimonial: "Testimonial",
      labelBusinessName: "Business name",
      labelAddress: "Address",
      labelSocialLink: "Social media link",
      labelBrandColor: "Brand color",
      previewLabel: "Preview",
      deviceToggleLabel: "Display mode",
      deviceDesktop: "Desktop",
      deviceMobile: "Mobile",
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
    const project = resolveEditableProject(context.FlowStore);

    this._content = { ...project.content };

    populateForm(this._content);
    renderLivePreview(this._content);
    initFieldBindings(context);
    initEditorDeviceToggle();
  },
};

function resolveEditableProject(FlowStore) {
  const storedProject = FlowStore.getProject();

  if (storedProject?.content) {
    return storedProject;
  }

  const selectedTemplate =
    getTemplateById(FlowStore.getTemplateId()) || TEMPLATE_CATALOG[0];
  const fallbackProject = createDefaultProject(selectedTemplate);

  FlowStore.setTemplateId(selectedTemplate.id);
  return FlowStore.setProject(fallbackProject);
}

function populateForm(content) {
  document.querySelectorAll("[data-field]").forEach((input) => {
    const value = content[input.dataset.field];

    if (typeof value === "string") {
      input.value = value;
    }
  });
}

function initFieldBindings(context) {
  const form = document.getElementById("editor-form");

  form.addEventListener("input", (event) => {
    const input = event.target.closest("[data-field]");

    if (!input) {
      return;
    }

    window.FLOW_PAGE._content[input.dataset.field] = input.value;
    context.FlowStore.updateProject({ content: { ...window.FLOW_PAGE._content } });
    renderLivePreview(window.FLOW_PAGE._content);
  });
}

function renderLivePreview(content) {
  const mock = document.getElementById("lp-mock");
  mock.style.setProperty("--brand", content.brandColor || "#159b8c");

  setText("pv-business", content.businessName);
  setText("pv-headline", content.headline);
  setText("pv-subheadline", content.subheadline);
  setText("pv-cta", content.ctaText);
  setText("pv-offer-name", content.offerName);
  setText("pv-offer-desc", content.offerDescription);

  const benefits = document.getElementById("pv-benefits");
  benefits.replaceChildren();
  (content.benefits || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      benefits.appendChild(li);
    });

  const testimonial = document.getElementById("pv-testimonial");
  const hasTestimonial = Boolean((content.testimonial || "").trim());
  testimonial.hidden = !hasTestimonial;
  testimonial.textContent = hasTestimonial ? `“${content.testimonial.trim()}”` : "";
}

function setText(id, value) {
  document.getElementById(id).textContent = value || "";
}

function initEditorDeviceToggle() {
  const toggle = document.querySelector(".editor-preview .preview-device-toggle");
  const canvas = document.getElementById("editor-preview-canvas");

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
