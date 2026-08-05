/* Register page. Account data remains browser-local for this prototype. */

window.FLOW_PAGE = {
  title: {
    id: "Daftar — Instan[page]",
    en: "Register — Instan[page]",
  },
  meta: {
    id: "Bikin akun Instan[page] supaya template dan landing page kamu bisa disimpan.",
    en: "Create an Instan[page] account so your templates and landing pages can be saved.",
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
      login: "Sign In",
      register: "Register",
      authRegisterEyebrow: "Register",
      authRegisterTitle: "Create your Instan[page] account.",
      authRegisterSubtitle:
        "Create an account first so your template can be saved.",
      labelName: "Name",
      labelEmail: "Email",
      labelPassword: "Password",
      labelWhatsapp: "WhatsApp number (optional)",
      registerSubmit: "Register",
      authSupport:
        "After signing in, you can continue editing and publishing your landing page.",
      orDivider: "or",
      googleLogin: "Continue with Google",
      haveAccount: "Already have an account?",
      toLogin: "Sign In",
      guestContinue: "Continue as guest",
      footerIntro:
        "An instant landing-page platform for promoting products, services, events, classes, and campaigns.",
      footerProduct: "Product",
      footerNavigation: "Navigation",
      footerHelp: "Help",
      copyright: "© 2026 Instan[page]. All rights reserved.",
      footerTagline: "Built for businesses that want to move faster.",
      themeToggle: "Toggle color theme",
    },
  },
  onReady() {
    const form = document.getElementById("auth-form");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (!form.reportValidity()) {
        return;
      }

      await registerUser(
        {
          name: form.elements.name.value.trim(),
          email: form.elements.email.value.trim(),
          whatsapp: form.elements.whatsapp.value.trim(),
        },
        form.elements.password.value,
      );
    });

    document.getElementById("auth-google").addEventListener("click", () => {
      registerUser({ name: "", email: "", whatsapp: "", provider: "google" });
    });

    document.getElementById("auth-guest").addEventListener("click", () => {
      registerUser({ name: "", email: "", whatsapp: "", guest: true });
    });
  },
};

async function registerUser(user, password = "") {
  const passwordHash = password
    ? await AuthUtils.hashPassword(password)
    : undefined;

  AuthUtils.saveUser({
    ...user,
    email: AuthUtils.normalizeEmail(user.email || ""),
    passwordHash,
    signedInAt: new Date().toISOString(),
  });
  window.location.href = "dashboard.html";
}
