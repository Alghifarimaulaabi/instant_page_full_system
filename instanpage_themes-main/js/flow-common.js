/*
 * Shared behavior for the order-flow pages: theme, mobile menu, reveal
 * animation, a light i18n engine, and a localStorage-backed state store
 * that carries the user's answers across the funnel.
 *
 * Each flow page defines a global `FLOW_PAGE` object before this script
 * runs and lets flow-common drive the boilerplate:
 *
 *   window.FLOW_PAGE = {
 *     translations: { en: { key: "..." } },
 *     title: { id: "...", en: "..." },
 *     meta:  { id: "...", en: "..." },
 *     onReady(context) { ... },   // page-specific logic
 *   };
 */

const FLOW_THEME_STORAGE_KEY = "instanpage-theme";
const FLOW_LANGUAGE_STORAGE_KEY = "instanpage-language";
const FLOW_ONBOARDING_STORAGE_KEY = "instanpage-onboarding";
const FLOW_TEMPLATE_STORAGE_KEY = "instanpage-template";
const FLOW_PLAN_STORAGE_KEY = "instanpage-plan";
const FLOW_PROJECT_STORAGE_KEY = "instanpage-project";
const FlowStorage = window.Instanpage?.storage || {
  getJson(key, fallback = null) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      return fallback;
    }
  },
  setJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    return value;
  },
  getString(key, fallback = "") {
    return localStorage.getItem(key) ?? fallback;
  },
  setString(key, value) {
    localStorage.setItem(key, String(value));
    return value;
  },
};

const FlowStore = {
  getOnboarding() {
    return FlowStorage?.getJson(FLOW_ONBOARDING_STORAGE_KEY, {}) || {};
  },
  setOnboarding(partial) {
    const next = { ...this.getOnboarding(), ...partial };
    return FlowStorage.setJson(FLOW_ONBOARDING_STORAGE_KEY, next);
  },
  getTemplateId() {
    return FlowStorage?.getString(FLOW_TEMPLATE_STORAGE_KEY, "") || "";
  },
  setTemplateId(templateId) {
    FlowStorage.setString(FLOW_TEMPLATE_STORAGE_KEY, templateId);
  },
  getPlanId() {
    return FlowStorage?.getString(FLOW_PLAN_STORAGE_KEY, "") || "";
  },
  setPlanId(planId) {
    FlowStorage.setString(FLOW_PLAN_STORAGE_KEY, planId);
  },
  getProject() {
    return FlowStorage?.getJson(FLOW_PROJECT_STORAGE_KEY, null) || null;
  },
  setProject(project) {
    return FlowStorage.setJson(FLOW_PROJECT_STORAGE_KEY, project);
  },
  updateProject(partial) {
    const current = this.getProject() || {};
    const next = {
      ...current,
      ...partial,
      updatedAt: new Date().toISOString(),
    };
    return this.setProject(next);
  },
};

const flowState = {
  language: "id",
};

const flowElements = {
  root: document.documentElement,
  languageToggle: document.getElementById("language-toggle"),
  themeToggle: document.getElementById("theme-toggle"),
  menuToggle: document.getElementById("menu-toggle"),
  navLinks: document.getElementById("nav-links"),
  metaDescription: document.querySelector('meta[name="description"]'),
};

function isEnglish() {
  return flowState.language === "en";
}

function initFlowPage() {
  initFlowLanguage();
  initFlowTheme();
  initFlowMenu();
  initFlowReveal();

  if (typeof window.FLOW_PAGE?.onReady === "function") {
    window.FLOW_PAGE.onReady({ FlowStore, isEnglish, applyFlowLanguage });
  }
}

function initFlowLanguage() {
  cacheFlowDefaults();

  flowState.language =
    localStorage.getItem(FLOW_LANGUAGE_STORAGE_KEY) === "en" ? "en" : "id";

  if (flowElements.languageToggle) {
    flowElements.languageToggle.addEventListener("click", toggleFlowLanguage);
  }

  applyFlowLanguage();
}

function cacheFlowDefaults() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.dataset.i18nDefault = element.textContent.trim();
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.dataset.i18nAriaDefault = element.getAttribute("aria-label");
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.dataset.i18nPlaceholderDefault =
      element.getAttribute("placeholder");
  });
}

function toggleFlowLanguage() {
  flowState.language = flowState.language === "id" ? "en" : "id";
  localStorage.setItem(FLOW_LANGUAGE_STORAGE_KEY, flowState.language);
  applyFlowLanguage();
}

function applyFlowLanguage() {
  const english = isEnglish();
  const dictionary = window.FLOW_PAGE?.translations?.en || {};

  flowElements.root.lang = flowState.language;
  flowElements.root.dataset.language = flowState.language;

  if (window.FLOW_PAGE?.title) {
    document.title = english
      ? window.FLOW_PAGE.title.en
      : window.FLOW_PAGE.title.id;
  }

  if (window.FLOW_PAGE?.meta && flowElements.metaDescription) {
    flowElements.metaDescription.content = english
      ? window.FLOW_PAGE.meta.en
      : window.FLOW_PAGE.meta.id;
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const translated = english ? dictionary[key] : element.dataset.i18nDefault;

    if (typeof translated === "string") {
      element.textContent = translated;
    }
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    const translated = english
      ? dictionary[key]
      : element.dataset.i18nAriaDefault;

    if (typeof translated === "string") {
      element.setAttribute("aria-label", translated);
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    const translated = english
      ? dictionary[key]
      : element.dataset.i18nPlaceholderDefault;

    if (typeof translated === "string") {
      element.setAttribute("placeholder", translated);
    }
  });

  if (flowElements.languageToggle) {
    flowElements.languageToggle.setAttribute(
      "aria-label",
      english ? "Ganti ke Bahasa Indonesia" : "Switch to English",
    );
  }

  updateFlowMenuLabel(flowElements.navLinks?.classList.contains("open"));

  if (typeof window.FLOW_PAGE?.onLanguageChange === "function") {
    window.FLOW_PAGE.onLanguageChange({ isEnglish, FlowStore });
  }
}

function initFlowTheme() {
  const savedTheme = localStorage.getItem(FLOW_THEME_STORAGE_KEY);

  if (savedTheme === "dark" || savedTheme === "light") {
    flowElements.root.dataset.theme = savedTheme;
  }

  if (flowElements.themeToggle) {
    flowElements.themeToggle.addEventListener("click", toggleFlowTheme);
  }
}

function toggleFlowTheme() {
  const nextTheme =
    flowElements.root.dataset.theme === "dark" ? "light" : "dark";
  flowElements.root.dataset.theme = nextTheme;
  localStorage.setItem(FLOW_THEME_STORAGE_KEY, nextTheme);
}

function initFlowMenu() {
  if (!flowElements.menuToggle || !flowElements.navLinks) {
    return;
  }

  flowElements.menuToggle.addEventListener("click", toggleFlowMenu);
  flowElements.navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeFlowMenu);
  });
}

function toggleFlowMenu() {
  const isOpen = flowElements.navLinks.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  flowElements.menuToggle.setAttribute("aria-expanded", String(isOpen));
  updateFlowMenuLabel(isOpen);
}

function closeFlowMenu() {
  flowElements.navLinks.classList.remove("open");
  document.body.classList.remove("menu-open");
  flowElements.menuToggle.setAttribute("aria-expanded", "false");
  updateFlowMenuLabel(false);
}

function updateFlowMenuLabel(isOpen) {
  if (!flowElements.menuToggle) {
    return;
  }

  let label;

  if (isEnglish()) {
    label = isOpen ? "Close menu" : "Open menu";
  } else {
    label = isOpen ? "Tutup menu" : "Buka menu";
  }

  flowElements.menuToggle.setAttribute("aria-label", label);
}

function initFlowReveal() {
  if (!("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries, instance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("visible");
        instance.unobserve(entry.target);
      });
    },
    { threshold: 0.12 },
  );

  document
    .querySelectorAll(".reveal")
    .forEach((element) => observer.observe(element));
}

initFlowPage();
