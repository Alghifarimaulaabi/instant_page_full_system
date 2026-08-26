const RESET_SESSION_STORAGE_KEY = "instanpage-password-reset";

const resetState = {
  email: "",
  otp: "",
  otpVerified: false,
};

window.FLOW_PAGE = {
  title: {
    id: "Lupa Password — Instan[page]",
    en: "Forgot Password — Instan[page]",
  },
  meta: {
    id: "Reset password akun Instan[page] melalui verifikasi email dan kode OTP.",
    en: "Reset your Instan[page] account password through email and OTP verification.",
  },
  translations: {
    en: {
      navLabel: "Main navigation",
      navAbout: "About",
      navFeatures: "Features",
      navTemplates: "Templates",
      navPricing: "Pricing",
      menuToggle: "Open menu",
      login: "Sign In",
      register: "Register",
      progressLabel: "Password reset progress",
      progressEmail: "Email",
      progressOtp: "OTP",
      progressPassword: "Password",
      forgotEyebrow: "Reset account",
      emailTitle: "Forgot your password?",
      emailSubtitle:
        "Enter your registered email. We will send a verification code to continue.",
      labelEmail: "Registered email",
      sendOtp: "Send OTP code",
      rememberPassword: "Remember your password?",
      backToLogin: "Back to sign in",
      otpEyebrow: "Email verification",
      otpTitle: "Enter the OTP code.",
      otpSubtitle: "A six-digit code was sent to",
      prototypeLabel: "Prototype mode",
      prototypeCopy: "No email is actually sent. Use this demo code:",
      labelOtp: "OTP code",
      verifyOtp: "Verify code",
      resendOtp: "Resend code",
      passwordEyebrow: "Secure your account",
      passwordTitle: "Create a new password.",
      passwordSubtitle:
        "Use at least eight characters and avoid an easily guessed password.",
      labelNewPassword: "New password",
      labelConfirmPassword: "Confirm new password",
      savePassword: "Save new password",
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
    initializeResetForms();
  },
};

function initializeResetForms() {
  const emailForm = document.getElementById("forgot-email-form");
  const otpForm = document.getElementById("forgot-otp-form");
  const passwordForm = document.getElementById("forgot-password-form");
  const resendButton = document.getElementById("resend-otp");

  emailForm.elements.email.addEventListener("input", () => {
    emailForm.elements.email.setCustomValidity("");
  });

  otpForm.elements.otp.addEventListener("input", (event) => {
    event.target.value = event.target.value.replace(/\D/g, "").slice(0, 6);
    event.target.setCustomValidity("");
  });

  passwordForm.elements.confirmPassword.addEventListener("input", () => {
    passwordForm.elements.confirmPassword.setCustomValidity("");
  });

  emailForm.addEventListener("submit", handleEmailSubmit);
  otpForm.addEventListener("submit", handleOtpSubmit);
  passwordForm.addEventListener("submit", handlePasswordSubmit);
  resendButton.addEventListener("click", resendOtp);
}

function handleEmailSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const emailInput = form.elements.email;

  emailInput.setCustomValidity("");
  if (!form.reportValidity()) return;

  const user = AuthUtils.getUser();
  const email = AuthUtils.normalizeEmail(emailInput.value);
  const registeredEmail = AuthUtils.normalizeEmail(user?.email || "");

  if (!registeredEmail || email !== registeredEmail) {
    emailInput.setCustomValidity(
      localizedMessage(
        "Email belum terdaftar di browser ini.",
        "This email is not registered in this browser.",
      ),
    );
    emailInput.reportValidity();
    return;
  }

  resetState.email = email;
  issueOtp();
  document.getElementById("forgot-email-display").textContent =
    maskEmail(email);
  showStep(2);
}

function handleOtpSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const otpInput = form.elements.otp;

  otpInput.setCustomValidity("");
  if (!form.reportValidity()) return;

  if (otpInput.value !== resetState.otp) {
    otpInput.setCustomValidity(
      localizedMessage("Kode OTP tidak sesuai.", "The OTP code is incorrect."),
    );
    otpInput.reportValidity();
    return;
  }

  resetState.otpVerified = true;
  persistResetSession();
  showStep(3);
}

async function handlePasswordSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const passwordInput = form.elements.password;
  const confirmPasswordInput = form.elements.confirmPassword;

  confirmPasswordInput.setCustomValidity("");
  if (!form.reportValidity()) return;

  if (!resetState.otpVerified) {
    showStep(2);
    return;
  }

  if (passwordInput.value !== confirmPasswordInput.value) {
    confirmPasswordInput.setCustomValidity(
      localizedMessage(
        "Konfirmasi password belum sama.",
        "The password confirmation does not match.",
      ),
    );
    confirmPasswordInput.reportValidity();
    return;
  }

  const user = AuthUtils.getUser();
  const passwordHash = await AuthUtils.hashPassword(passwordInput.value);

  AuthUtils.saveUser({
    ...user,
    passwordHash,
    passwordUpdatedAt: new Date().toISOString(),
    signedInAt: new Date().toISOString(),
  });
  sessionStorage.removeItem(RESET_SESSION_STORAGE_KEY);

  const status = document.getElementById("forgot-status");
  status.textContent = localizedMessage(
    "Password berhasil diperbarui. Membuka dashboard…",
    "Password updated. Opening your dashboard…",
  );
  status.classList.add("success");

  window.setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 900);
}

function resendOtp() {
  issueOtp();
  const otpInput = document.querySelector('[name="otp"]');
  otpInput.value = "";
  otpInput.focus();
}

function issueOtp() {
  resetState.otp = generateOtp();
  resetState.otpVerified = false;
  persistResetSession();
  document.getElementById("demo-otp").textContent = resetState.otp;
}

function generateOtp() {
  const randomValue = crypto.getRandomValues(new Uint32Array(1))[0];
  return String((randomValue % 900000) + 100000);
}

function persistResetSession() {
  sessionStorage.setItem(
    RESET_SESSION_STORAGE_KEY,
    JSON.stringify({
      email: resetState.email,
      otp: resetState.otp,
      otpVerified: resetState.otpVerified,
    }),
  );
}

function showStep(stepNumber) {
  document.querySelectorAll("[data-step-panel]").forEach((panel) => {
    panel.hidden = Number(panel.dataset.stepPanel) !== stepNumber;
  });

  document.querySelectorAll("[data-progress-step]").forEach((step) => {
    const currentStep = Number(step.dataset.progressStep);
    step.classList.toggle("active", currentStep === stepNumber);
    step.classList.toggle("complete", currentStep < stepNumber);
  });

  const activePanel = document.querySelector(
    `[data-step-panel="${stepNumber}"]`,
  );
  activePanel.querySelector("input")?.focus();
}

function maskEmail(email) {
  const [name, domain] = email.split("@");
  const visibleName = name.slice(0, Math.min(2, name.length));
  const hiddenCharacters = "•".repeat(
    Math.max(3, name.length - visibleName.length),
  );
  return `${visibleName}${hiddenCharacters}@${domain}`;
}

function localizedMessage(indonesian, english) {
  return document.documentElement.lang === "en" ? english : indonesian;
}
