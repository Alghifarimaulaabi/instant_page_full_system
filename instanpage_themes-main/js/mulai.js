/* Onboarding wizard (Step 2 + Step 3 of the brief): choose type, then goal. */

window.FLOW_PAGE = {
  title: {
    id: "Mulai — Bikin landing page Instan[page]",
    en: "Start — Build your Instan[page] landing page",
  },
  meta: {
    id: "Jawab dua pertanyaan singkat dan Instan[page] merekomendasikan template yang paling pas untuk promosimu.",
    en: "Answer two quick questions and Instan[page] recommends the template that fits your promotion best.",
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
      stepLabel1: "Step 1 of 2",
      stepLabel2: "Step 2 of 2",
      typeTitle: "What is your landing page for?",
      typeSubtitle: "Choose the type of promotional page you want to create.",
      typeProduct: "Product",
      typeProductDesc: "For selling physical or digital products.",
      typeService: "Service",
      typeServiceDesc: "For promoting professional services.",
      typeEvent: "Event",
      typeEventDesc: "For seminars, workshops, concerts, or community events.",
      typeClass: "Class",
      typeClassDesc: "For webinars, bootcamps, mentoring, or online classes.",
      typeCampaign: "Campaign",
      typeCampaignDesc: "For special promos, launches, donations, or movements.",
      goalTitle: "What result do you want?",
      goalSubtitle: "Choose the most important goal for your page.",
      goalLeads: "Leads",
      goalLeadsDesc: "Collect prospect details through a form or WhatsApp.",
      goalSales: "Sales",
      goalSalesDesc: "Drive product sales with a clear buy CTA.",
      goalBooking: "Booking",
      goalBookingDesc: "Take schedule reservations, consultations, or service bookings.",
      goalTicketing: "Ticketing",
      goalTicketingDesc: "Open event registration and ticket sales.",
      flowBackHome: "← Home",
      nextButton: "Continue",
      backButton: "Back",
      seeRecommendation: "See Recommendation →",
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
  onReady({ FlowStore }) {
    const steps = document.querySelectorAll("[data-step]");
    const dots = document.querySelectorAll("[data-step-dot]");
    const typeGrid = document.querySelector('[data-choice-grid="type"]');
    const goalGrid = document.querySelector('[data-choice-grid="goal"]');

    const saved = FlowStore.getOnboarding();
    const selection = {
      type: saved.pageType || null,
      goal: saved.goal || null,
    };

    function showStep(stepNumber) {
      steps.forEach((step) => {
        const isActive = step.dataset.step === String(stepNumber);
        step.classList.toggle("is-active", isActive);
        step.hidden = !isActive;
      });

      dots.forEach((dot) => {
        dot.classList.toggle("active", Number(dot.dataset.stepDot) <= stepNumber);
      });

      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function markSelected(grid, value) {
      grid.querySelectorAll(".flow-option").forEach((option) => {
        const isActive = option.dataset.choiceValue === value;
        option.classList.toggle("active", isActive);
        option.setAttribute("aria-pressed", String(isActive));
      });
    }

    typeGrid.querySelectorAll(".flow-option").forEach((option) => {
      option.addEventListener("click", () => {
        selection.type = option.dataset.choiceValue;
        markSelected(typeGrid, selection.type);
      });
    });

    goalGrid.querySelectorAll(".flow-option").forEach((option) => {
      option.addEventListener("click", () => {
        selection.goal = option.dataset.choiceValue;
        markSelected(goalGrid, selection.goal);
      });
    });

    if (selection.type) {
      markSelected(typeGrid, selection.type);
    }

    if (selection.goal) {
      markSelected(goalGrid, selection.goal);
    }

    document.getElementById("to-step-2").addEventListener("click", () => {
      if (!selection.type) {
        typeGrid.classList.add("needs-choice");
        return;
      }

      typeGrid.classList.remove("needs-choice");
      FlowStore.setOnboarding({ pageType: selection.type });
      showStep(2);
    });

    document.getElementById("back-to-step-1").addEventListener("click", () => {
      showStep(1);
    });

    document.getElementById("see-recommendation").addEventListener("click", () => {
      if (!selection.goal) {
        goalGrid.classList.add("needs-choice");
        return;
      }

      FlowStore.setOnboarding({ pageType: selection.type, goal: selection.goal });
      window.location.href = "rekomendasi.html";
    });
  },
};
