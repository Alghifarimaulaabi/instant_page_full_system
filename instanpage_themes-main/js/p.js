/*
 * Public landing-page renderer (the brief's /p/<slug> route).
 *
 * Static-site approximation: reads the project saved in localStorage by the
 * editor and renders project.content as a standalone landing page. The slug
 * in the query string (p.html?slug=...) is matched when present so a wrong
 * link shows the not-found state instead of someone else's draft.
 */

const PROJECT_STORAGE_KEY = "instanpage-project";
const ProjectStorage = window.Instanpage.storage;
const ProjectUrl = window.Instanpage.url;

function getProject() {
  return ProjectStorage.getJson(PROJECT_STORAGE_KEY, null);
}

function getRequestedSlug() {
  return new URLSearchParams(window.location.search).get("slug");
}

function isLocalPreviewMode() {
  return new URLSearchParams(window.location.search).get("preview") === "1";
}

function renderPublishedPage() {
  const project = getProject();
  const requestedSlug = getRequestedSlug();
  const slugMatches = Boolean(requestedSlug && project?.slug === requestedSlug);
  const isPublished = project?.status === "published";
  const canRender = isPublished || isLocalPreviewMode();

  if (!project || !slugMatches || !canRender) {
    document.getElementById("pub-notfound").hidden = false;
    return;
  }

  const content = project.content || {};
  const page = document.getElementById("pub-page");

  page.hidden = false;
  page.style.setProperty("--brand", content.brandColor || "#159b8c");
  document.title = project.title || "Instan[page]";

  if (project.puckData?.content?.length) {
    renderPuckPublicPage(page, project.puckData);
    return;
  }

  setText("pub-business", content.businessName);
  setText("pub-headline", content.headline);
  setText("pub-subheadline", content.subheadline);
  renderCta(content);
  setText("pub-offer-name", content.offerName);
  setText("pub-offer-desc", content.offerDescription);
  renderBenefits(content.benefits);
  renderTestimonial(content.testimonial);
  renderContact(content);
}

function renderPuckPublicPage(page, puckData) {
  const background = puckData.root?.props?.background || "ivory";

  page.className = `pub-page puck-page-shell theme-${background}`;
  page.replaceChildren(
    ...(puckData.content || []).map(renderPuckComponent).filter(Boolean),
  );
}

function renderPuckComponent(component) {
  const props = component.props || {};

  if (component.type === "Hero") {
    const section = createElement("section", {
      className: `puck-hero align-${props.align || "left"}`,
      style: { "--brand": props.brandColor || "#159b8c" },
    });
    section.append(
      createElement("span", { text: props.eyebrow }),
      createElement("h1", { text: props.headline }),
      createElement("p", { text: props.subheadline }),
    );

    if (props.ctaText) {
      section.append(
        createElement("a", {
          href: ProjectUrl.normalizeExternalUrl(props.ctaLink),
          text: props.ctaText,
        }),
      );
    }

    return section;
  }

  if (component.type === "Offer") {
    return createElement("section", {
      className: "puck-section puck-offer",
      children: [
        createElement("small", { text: "Penawaran" }),
        createElement("h2", { text: props.title }),
        createElement("p", { text: props.description }),
      ],
    });
  }

  if (component.type === "Benefits") {
    const list = createElement("ul", { className: "puck-benefits" });
    (props.items || [])
      .map((item) => item?.text)
      .filter(Boolean)
      .forEach((item) => list.append(createElement("li", { text: item })));

    return createElement("section", {
      className: "puck-section",
      style: { "--brand": props.brandColor || "#159b8c" },
      children: [createElement("h2", { text: props.heading }), list],
    });
  }

  if (component.type === "Testimonial" && props.quote) {
    const section = createElement("section", {
      className: "puck-section puck-testimonial",
      children: [createElement("blockquote", { text: `“${props.quote}”` })],
    });

    if (props.name) {
      section.append(createElement("span", { text: props.name }));
    }

    return section;
  }

  if (component.type === "Contact") {
    const section = createElement("section", {
      className: "puck-section puck-contact",
      children: [
        createElement("small", { text: "Kontak" }),
        createElement("h2", { text: props.businessName }),
      ],
    });

    if (props.address) {
      section.append(createElement("p", { text: props.address }));
    }

    if (props.socialLink) {
      section.append(
        createElement("a", {
          href: ProjectUrl.normalizeExternalUrl(props.socialLink),
          text: "Sosial media",
        }),
      );
    }

    return section;
  }

  if (component.type === "CtaBand") {
    const section = createElement("section", {
      className: "puck-cta-band",
      style: { "--brand": props.brandColor || "#159b8c" },
    });
    section.append(
      createElement("div", {
        children: [
          createElement("h2", { text: props.title }),
          createElement("p", { text: props.body }),
        ],
      }),
    );

    if (props.ctaText) {
      section.append(
        createElement("a", {
          href: ProjectUrl.normalizeExternalUrl(props.ctaLink),
          text: props.ctaText,
        }),
      );
    }

    return section;
  }

  return null;
}

function createElement(tagName, options = {}) {
  const element = document.createElement(tagName);

  if (options.className) {
    element.className = options.className;
  }

  if (options.href) {
    element.href = options.href;
  }

  if (options.style) {
    Object.entries(options.style).forEach(([key, value]) => {
      element.style.setProperty(key, value);
    });
  }

  if (typeof options.text === "string") {
    element.textContent = options.text;
  }

  if (options.children) {
    element.append(...options.children);
  }

  return element;
}

function renderCta(content) {
  const cta = document.getElementById("pub-cta");
  const label = (content.ctaText || "").trim();

  cta.hidden = !label;
  cta.textContent = label;
  cta.href = ProjectUrl.normalizeExternalUrl(content.ctaLink);
}

function renderBenefits(raw) {
  const list = document.getElementById("pub-benefits");
  list.replaceChildren();

  (raw || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .forEach((line) => {
      const item = document.createElement("li");
      item.textContent = line;
      list.appendChild(item);
    });
}

function renderTestimonial(raw) {
  const testimonial = document.getElementById("pub-testimonial");
  const text = (raw || "").trim();

  testimonial.hidden = !text;
  testimonial.textContent = text ? `“${text}”` : "";
}

function renderContact(content) {
  const section = document.getElementById("pub-contact");
  const address = (content.address || "").trim();
  const social = (content.socialLink || "").trim();

  const addressEl = document.getElementById("pub-address");
  addressEl.hidden = !address;
  addressEl.textContent = address;

  const socialEl = document.getElementById("pub-social");
  socialEl.hidden = !social;
  socialEl.href = ProjectUrl.normalizeExternalUrl(social);

  section.hidden = !address && !social;
}

function setText(id, value) {
  document.getElementById(id).textContent = value || "";
}

renderPublishedPage();
