/* Login page. Authentication remains browser-local for this prototype. */

window.FLOW_PAGE = {
  title: {
    id: "Masuk — Instan[page]",
    en: "Sign In — Instan[page]",
  },
  meta: {
    id: "Masuk ke akun Instan[page] untuk mengelola dan mempublikasikan landing page promosimu.",
    en: "Sign in to your Instan[page] account to manage and publish your promotion landing page.",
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
      authLoginEyebrow: "Sign In",
      authLoginTitle: "Sign in to your account.",
      authLoginSubtitle: "Keep managing and publishing your landing pages.",
      labelEmail: "Email",
      labelPassword: "Password",
      forgotPassword: "Forgot password?",
      loginSubmit: "Sign In",
      orDivider: "or",
      googleLogin: "Continue with Google",
      noAccount: "Don't have an account?",
      toRegister: "Register",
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

    form.elements.email.addEventListener("input", clearLoginValidity);
    form.elements.password.addEventListener("input", clearLoginValidity);

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      clearLoginValidity();

      if (!form.reportValidity()) {
        return;
      }

      const email = form.elements.email.value.trim();
      const password = form.elements.password.value;
      const result = await authenticateWithPassword(email, password);

      if (!result.ok) {
        const invalidInput = form.elements[result.field];
        invalidInput.setCustomValidity(result.message);
        invalidInput.reportValidity();
        return;
      }

      window.location.href = "dashboard.html";
    });

    document.getElementById("auth-google").addEventListener("click", () => {
      authenticate({ email: "", name: "", provider: "google" });
    });

    document.getElementById("auth-guest").addEventListener("click", () => {
      authenticate({ email: "", name: "", guest: true });
    });
  },
};

function clearLoginValidity() {
  const form = document.getElementById("auth-form");
  form.elements.email.setCustomValidity("");
  form.elements.password.setCustomValidity("");
}

function deriveName(email) {
  return email.includes("@") ? email.split("@")[0] : "";
}

function authenticate(user) {
  AuthUtils.saveUser({ ...user, signedInAt: new Date().toISOString() });
  window.location.href = "dashboard.html";
}

async function authenticateWithPassword(email, password) {
  const user = AuthUtils.getUser();
  const normalizedEmail = AuthUtils.normalizeEmail(email);

  if (
    !user?.email ||
    AuthUtils.normalizeEmail(user.email) !== normalizedEmail
  ) {
    return {
      ok: false,
      field: "email",
      message: localizedLoginMessage(
        "Email belum terdaftar. Silakan daftar terlebih dahulu.",
        "This email is not registered. Please create an account first.",
      ),
    };
  }

  if (user.passwordHash) {
    const passwordMatches = await AuthUtils.verifyPassword(
      password,
      user.passwordHash,
    );

    if (!passwordMatches) {
      return {
        ok: false,
        field: "password",
        message: localizedLoginMessage(
          "Password yang kamu masukkan salah.",
          "The password you entered is incorrect.",
        ),
      };
    }
  } else {
    user.passwordHash = await AuthUtils.hashPassword(password);
  }

  AuthUtils.saveUser({
    ...user,
    name: user.name || deriveName(email),
    signedInAt: new Date().toISOString(),
  });

  return { ok: true };
}

function localizedLoginMessage(indonesian, english) {
  return document.documentElement.lang === "en" ? english : indonesian;
}
