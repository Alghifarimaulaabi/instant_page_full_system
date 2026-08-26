/* Recommendation result (Step 4 of the brief). */

const TYPE_LABELS = {
  id: { produk: "Produk", jasa: "Jasa", event: "Event", kelas: "Kelas", campaign: "Campaign" },
  en: { produk: "Product", jasa: "Service", event: "Event", kelas: "Class", campaign: "Campaign" },
};

const GOAL_LABELS = {
  id: { leads: "Leads", sales: "Sales", booking: "Booking", ticketing: "Ticketing" },
  en: { leads: "Leads", sales: "Sales", booking: "Booking", ticketing: "Ticketing" },
};

window.FLOW_PAGE = {
  title: {
    id: "Rekomendasi Template — Instan[page]",
    en: "Template Recommendation — Instan[page]",
  },
  meta: {
    id: "Template rekomendasi Instan[page] berdasarkan jenis dan tujuan promosimu.",
    en: "Instan[page] template recommendations based on your promotion type and goal.",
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
      recoEyebrow: "Recommended for you",
      recoTitle: "We recommend a template that fits.",
      recoSubtitle: "Based on your needs, these are the templates that fit best to start promoting.",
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
    const onboarding = context.FlowStore.getOnboarding();

    // No answers yet — send the user back to the start of the funnel.
    if (!onboarding.pageType || !onboarding.goal) {
      window.location.replace("mulai.html");
      return;
    }

    renderRecommendation(context, onboarding);
  },
  onLanguageChange(context) {
    const onboarding = context.FlowStore.getOnboarding();

    if (onboarding.pageType && onboarding.goal) {
      renderRecommendation(context, onboarding);
    }
  },
};

function renderRecommendation(context, onboarding) {
  const english = context.isEnglish();
  const lang = english ? "en" : "id";

  renderSummary(onboarding, lang, context.FlowStore);

  const grid = document.getElementById("recommendation-grid");
  grid.replaceChildren();

  recommendTemplates(onboarding.pageType, onboarding.goal).forEach((template) => {
    grid.appendChild(buildTemplateCard(template, english, context.FlowStore));
  });
}

function renderSummary(onboarding, lang, FlowStore) {
  const summary = document.getElementById("reco-summary");
  summary.replaceChildren();

  const isEnglish = lang === "en";
  const typeText = TYPE_LABELS[lang][onboarding.pageType] || onboarding.pageType;
  const goalText = GOAL_LABELS[lang][onboarding.goal] || onboarding.goal;

  summary.appendChild(buildSummaryPill(isEnglish ? "Type" : "Jenis", typeText));
  summary.appendChild(buildSummaryPill(isEnglish ? "Goal" : "Tujuan", goalText));

  const change = document.createElement("a");
  change.className = "reco-change";
  change.href = "mulai.html";
  change.textContent = isEnglish ? "Change answers" : "Ubah jawaban";
  summary.appendChild(change);
}

function buildSummaryPill(label, value) {
  const pill = document.createElement("span");
  pill.className = "reco-pill";

  const labelEl = document.createElement("i");
  labelEl.textContent = label;

  const valueEl = document.createElement("b");
  valueEl.textContent = value;

  pill.append(labelEl, valueEl);
  return pill;
}

function buildTemplateCard(template, english, FlowStore) {
  const card = document.createElement("article");
  card.className = "reco-card reveal visible";

  if (template.isRecommended) {
    card.classList.add("is-top");
  }

  const figure = document.createElement("a");
  figure.className = "reco-card-image";
  figure.href = "preview.html";
  figure.addEventListener("click", () => FlowStore.setTemplateId(template.id));

  const image = document.createElement("img");
  image.src = template.thumbnail;
  image.alt = english && template.en ? template.en.thumbnailAlt : template.thumbnailAlt;
  image.width = 1024;
  image.height = 1024;
  image.loading = "lazy";
  figure.appendChild(image);

  if (template.isRecommended) {
    const badge = document.createElement("span");
    badge.className = "reco-best";
    badge.textContent = english ? "Best match" : "Paling cocok";
    figure.appendChild(badge);
  }

  const body = document.createElement("div");
  body.className = "reco-card-body";

  const category = document.createElement("span");
  category.className = "reco-card-category";
  category.textContent = english && template.en ? template.en.category : template.category;

  const name = document.createElement("h3");
  name.textContent = template.name;

  const description = document.createElement("p");
  description.textContent = english && template.en ? template.en.description : template.description;

  const tags = document.createElement("div");
  tags.className = "reco-tags";
  const bestFor = english && template.en ? template.en.bestFor : template.bestFor;
  bestFor.forEach((item) => {
    const tag = document.createElement("span");
    tag.textContent = item;
    tags.appendChild(tag);
  });

  const actions = document.createElement("div");
  actions.className = "reco-card-actions";

  const previewLink = document.createElement("a");
  previewLink.className = "btn btn-secondary";
  previewLink.href = "preview.html";
  previewLink.textContent = english ? "Preview" : "Preview";
  previewLink.addEventListener("click", () => FlowStore.setTemplateId(template.id));

  const useLink = document.createElement("a");
  useLink.className = "btn btn-primary";
  useLink.href = "harga.html";
  useLink.textContent = english ? "Use This Template" : "Pakai Template Ini";
  useLink.addEventListener("click", () => FlowStore.setTemplateId(template.id));

  actions.append(previewLink, useLink);
  body.append(category, name, description, tags, actions);
  card.append(figure, body);

  return card;
}
