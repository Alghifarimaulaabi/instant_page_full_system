/* Publish (Step 14 of the brief): choose a slug, go live, share the link. */

window.FLOW_PAGE = {
  title: {
    id: "Publish — Instan[page]",
    en: "Publish — Instan[page]",
  },
  meta: {
    id: "Publikasikan landing page Instan[page] kamu dengan alamat siap dibagikan.",
    en: "Publish your Instan[page] landing page with a share-ready address.",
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
      backEdit: "← Back to editor",
      publishEyebrow: "Publish",
      publishTitle: "Publish your landing page.",
      publishSubtitle: "Choose the page address before publishing.",
      domainLabel: "Page address",
      domainPrefix: "instan.page/",
      slugHint: "Use lowercase letters, numbers, and hyphens.",
      optionSubdomain: "Instan[page] subdomain",
      optionSubdomainDesc: "Active immediately, free.",
      optionCustom: "Custom domain",
      optionCustomDesc: "Available in the next phase.",
      publishNow: "Publish Now",
      successLiveTitle: "Your landing page is live! 🎉",
      successLiveCopy: "Now you can share this link with your potential customers.",
      openPage: "Open Page",
      copyLink: "Copy Link",
      shareWa: "Share to WhatsApp",
      backDashboard: "Back to dashboard",
      publishNote: "The public preview is rendered from content saved on this device.",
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
    const project = context.FlowStore.getProject();

    if (!project) {
      window.location.replace("dashboard.html");
      return;
    }

    const slugInput = document.getElementById("publish-slug");
    slugInput.value = project.slug;

    // Already published — jump straight to the live confirmation.
    if (project.status === "published") {
      showLiveState(project, context);
    }

    document.getElementById("publish-now").addEventListener("click", () => {
      const slug = slugify(slugInput.value) || project.slug;
      const updated = context.FlowStore.updateProject({
        slug,
        status: "published",
        publishedAt: new Date().toISOString(),
      });
      showLiveState(updated, context);
    });

    initCopyLink(context);
  },
};

function buildUrl(project) {
  return `instan.page/${project.slug}`;
}

function showLiveState(project, context) {
  const url = buildUrl(project);

  document.getElementById("publish-form-state").hidden = true;

  const success = document.getElementById("publish-success-state");
  success.hidden = false;
  document.getElementById("publish-live-url").textContent = url;
  document.getElementById("open-page").href = `p.html?slug=${encodeURIComponent(project.slug)}`;

  const shareText = context.isEnglish()
    ? `Check out my landing page: ${url}`
    : `Lihat landing page saya: ${url}`;
  document.getElementById("share-wa").href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  success.scrollIntoView({ behavior: "smooth", block: "center" });
}

function initCopyLink(context) {
  const button = document.getElementById("copy-link");

  button.addEventListener("click", async () => {
    const url = document.getElementById("publish-live-url").textContent;
    const original = button.textContent;
    const copiedLabel = context.isEnglish() ? "Copied!" : "Tersalin!";

    try {
      await window.Instanpage.clipboard.copyText(url);
      button.textContent = copiedLabel;
      setTimeout(() => {
        button.textContent = original;
      }, 1600);
    } catch (error) {
      // Clipboard blocked (e.g. file:// or denied permission) — leave the
      // button label unchanged so the user can still select the URL manually.
    }
  });
}
