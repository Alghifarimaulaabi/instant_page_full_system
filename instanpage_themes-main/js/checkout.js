/* Checkout summary + mocked payment status (Steps 9-10 of the brief). */

const CHECKOUT_CURRENCY_STORAGE_KEY = "instanpage-currency";

window.FLOW_PAGE = {
  title: {
    id: "Checkout — Instan[page]",
    en: "Checkout — Instan[page]",
  },
  meta: {
    id: "Selesaikan pesanan template Instan[page] dan aktifkan landing page promosimu.",
    en: "Complete your Instan[page] template order and activate your promotion landing page.",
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
      checkoutEyebrow: "Checkout",
      checkoutTitle: "Just one step left.",
      checkoutSubtitle: "Review your order summary before continuing to payment.",
      paymentTitle: "Payment method",
      payQris: "QRIS",
      payTransfer: "Bank Transfer",
      payEwallet: "E-wallet",
      paymentNote: "Payment gateway integration is coming. For now payment is simulated.",
      termsLabel: "I agree to the Instan[page] terms & conditions.",
      payCta: "Pay and Continue",
      summaryTitle: "Order summary",
      labelPlan: "Plan",
      labelDuration: "Duration",
      labelPromo: "Promo",
      promoNone: "None",
      labelTotal: "Total",
      changePlan: "Change plan",
      successTitle: "Payment successful 🎉",
      successCopy: "Your template is active. You can now start editing your landing page.",
      successDashboard: "Start Editing Landing Page",
      backHome: "Back to home",
      successNote: "Your landing page project has been created and is ready to edit.",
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
    const template = getTemplateById(context.FlowStore.getTemplateId());
    const plan = getPlanById(context.FlowStore.getPlanId());

    // Missing pieces — send the user back to the step that fills them.
    if (!template) {
      window.location.replace("rekomendasi.html");
      return;
    }

    if (!plan) {
      window.location.replace("harga.html");
      return;
    }

    this._template = template;
    this._plan = plan;

    renderCheckout(template, plan, context.isEnglish());
    initCheckoutInteractions(context);
  },
  onLanguageChange(context) {
    if (this._template && this._plan) {
      renderCheckout(this._template, this._plan, context.isEnglish());
    }
  },
};

function isUsd() {
  return localStorage.getItem(CHECKOUT_CURRENCY_STORAGE_KEY) === "usd";
}

function renderCheckout(template, plan, english) {
  const usd = isUsd();
  const localized = english && template.en ? template.en : {};

  const templateBox = document.getElementById("checkout-template");
  templateBox.replaceChildren();

  const image = document.createElement("img");
  image.src = template.thumbnail;
  image.alt = localized.thumbnailAlt || template.thumbnailAlt;
  image.width = 1024;
  image.height = 1024;
  image.loading = "lazy";

  const meta = document.createElement("div");
  const category = document.createElement("span");
  category.textContent = localized.category || template.category;
  const name = document.createElement("b");
  name.textContent = template.name;
  meta.append(category, name);

  templateBox.append(image, meta);

  const price = usd ? plan.priceUsd : plan.priceIdr;
  const duration = english ? plan.durationEn : plan.durationId;

  document.getElementById("summary-plan").textContent = plan.name;
  document.getElementById("summary-duration").textContent = duration.replace("/", "");
  document.getElementById("summary-total").textContent = `${price} ${duration}`;
}

function initCheckoutInteractions(context) {
  const terms = document.getElementById("checkout-terms");
  const payButton = document.getElementById("pay-button");

  terms.addEventListener("change", () => {
    payButton.disabled = !terms.checked;
  });

  payButton.addEventListener("click", () => {
    if (!terms.checked) {
      return;
    }

    // Payment activates the project (Step 11): create it if not already there.
    const template = getTemplateById(context.FlowStore.getTemplateId());

    if (!context.FlowStore.getProject() && template) {
      context.FlowStore.setProject(createDefaultProject(template));
    }

    document.getElementById("checkout-form").hidden = true;

    const success = document.getElementById("checkout-success");
    success.hidden = false;
    success.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}
