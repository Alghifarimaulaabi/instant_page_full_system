import React, { useEffect, useMemo, useRef } from "react";
import { createRoot } from "react-dom/client";
import { Puck, usePuck } from "@puckeditor/core";
import "@puckeditor/core/dist/index.css";
import "./puck-editor.css";

const PROJECT_STORAGE_KEY = "instanpage-project";
const TEMPLATE_STORAGE_KEY = "instanpage-template";

const dataApi = window.InstanpageData;
const storage = window.Instanpage.storage;

const sharedFields = {
  brandColor: {
    type: "text",
    label: "Brand color",
  },
};

const config = {
  categories: {
    content: {
      title: "Konten Landing Page",
      components: ["Hero", "Offer", "Benefits", "Testimonial", "Contact", "CtaBand"],
      defaultExpanded: true,
    },
  },
  root: {
    fields: {
      background: {
        type: "select",
        label: "Background",
        options: [
          { label: "Ivory", value: "ivory" },
          { label: "White", value: "white" },
          { label: "Soft Green", value: "soft" },
        ],
      },
    },
    defaultProps: {
      background: "ivory",
    },
    render: ({ children, background }) => (
      <main className={`puck-page-shell theme-${background || "ivory"}`}>
        {children}
      </main>
    ),
  },
  components: {
    Hero: {
      label: "Hero",
      fields: {
        eyebrow: { type: "text", label: "Eyebrow / nama bisnis" },
        headline: { type: "textarea", label: "Headline" },
        subheadline: { type: "textarea", label: "Subheadline" },
        ctaText: { type: "text", label: "CTA text" },
        ctaLink: { type: "text", label: "CTA link" },
        brandColor: sharedFields.brandColor,
        align: {
          type: "radio",
          label: "Alignment",
          options: [
            { label: "Left", value: "left" },
            { label: "Center", value: "center" },
          ],
        },
      },
      defaultProps: {
        eyebrow: "Nama Bisnis",
        headline: "Headline landing page kamu",
        subheadline: "Jelaskan penawaran utama dengan kalimat singkat.",
        ctaText: "Hubungi Kami",
        ctaLink: "https://wa.me/",
        brandColor: "#159b8c",
        align: "left",
      },
      render: ({
        id,
        eyebrow,
        headline,
        subheadline,
        ctaText,
        ctaLink,
        brandColor,
        align,
        editMode,
      }) => (
        <section
          className={`puck-hero align-${align || "left"}`}
          style={{ "--brand": brandColor || "#159b8c" }}
        >
          <InlineText
            as="span"
            componentId={id}
            field="eyebrow"
            editMode={editMode}
            value={eyebrow}
          />
          <InlineText
            as="h1"
            componentId={id}
            field="headline"
            editMode={editMode}
            multiline
            value={headline}
          />
          <InlineText
            as="p"
            componentId={id}
            field="subheadline"
            editMode={editMode}
            multiline
            value={subheadline}
          />
          {ctaText ? (
            <InlineLinkText
              componentId={id}
              editMode={editMode}
              href={safeUrl(ctaLink)}
              value={ctaText}
            />
          ) : null}
        </section>
      ),
    },
    Offer: {
      label: "Penawaran",
      fields: {
        title: { type: "text", label: "Nama produk/jasa" },
        description: { type: "textarea", label: "Deskripsi" },
      },
      defaultProps: {
        title: "Nama produk/jasa",
        description: "Deskripsi singkat tentang penawaran utama.",
      },
      render: ({ id, title, description, editMode }) => (
        <section className="puck-section puck-offer">
          <small>Penawaran</small>
          <InlineText
            as="h2"
            componentId={id}
            field="title"
            editMode={editMode}
            value={title}
          />
          <InlineText
            as="p"
            componentId={id}
            field="description"
            editMode={editMode}
            multiline
            value={description}
          />
        </section>
      ),
    },
    Benefits: {
      label: "Benefit List",
      fields: {
        heading: { type: "text", label: "Judul section" },
        items: {
          type: "array",
          label: "Benefit",
          arrayFields: {
            text: { type: "text", label: "Benefit" },
          },
          defaultItemProps: {
            text: "Benefit baru",
          },
        },
        brandColor: sharedFields.brandColor,
      },
      defaultProps: {
        heading: "Kenapa pilih ini?",
        items: [
          { text: "Benefit utama mudah dipahami" },
          { text: "CTA jelas untuk calon pelanggan" },
          { text: "Layout nyaman dibaca di mobile" },
        ],
        brandColor: "#159b8c",
      },
      render: ({ id, heading, items = [], brandColor, editMode }) => (
        <section className="puck-section" style={{ "--brand": brandColor || "#159b8c" }}>
          <InlineText
            as="h2"
            componentId={id}
            field="heading"
            editMode={editMode}
            value={heading}
          />
          <ul className="puck-benefits">
            {items.map((item, index) =>
              item?.text ? (
                <li key={`${item.text}-${index}`}>
                  <InlineArrayText
                    componentId={id}
                    editMode={editMode}
                    items={items}
                    itemIndex={index}
                    value={item.text}
                  />
                </li>
              ) : null,
            )}
          </ul>
        </section>
      ),
    },
    Testimonial: {
      label: "Testimonial",
      fields: {
        quote: { type: "textarea", label: "Quote" },
        name: { type: "text", label: "Nama" },
      },
      defaultProps: {
        quote: "Tambahkan testimoni pelanggan jika sudah tersedia.",
        name: "Nama pelanggan",
      },
      render: ({ id, quote, name, editMode }) =>
        quote ? (
          <section className="puck-section puck-testimonial">
            <InlineText
              as="blockquote"
              componentId={id}
              field="quote"
              editMode={editMode}
              multiline
              prefix="“"
              suffix="”"
              value={quote}
            />
            {name ? (
              <InlineText
                as="span"
                componentId={id}
                field="name"
                editMode={editMode}
                value={name}
              />
            ) : null}
          </section>
        ) : null,
    },
    Contact: {
      label: "Kontak",
      fields: {
        businessName: { type: "text", label: "Nama bisnis" },
        address: { type: "textarea", label: "Alamat" },
        socialLink: { type: "text", label: "Link sosial media" },
      },
      defaultProps: {
        businessName: "Nama Bisnis",
        address: "",
        socialLink: "",
      },
      render: ({ id, businessName, address, socialLink, editMode }) => (
        <section className="puck-section puck-contact">
          <small>Kontak</small>
          <InlineText
            as="h2"
            componentId={id}
            field="businessName"
            editMode={editMode}
            value={businessName}
          />
          {address ? (
            <InlineText
              as="p"
              componentId={id}
              field="address"
              editMode={editMode}
              multiline
              value={address}
            />
          ) : null}
          {socialLink ? <a href={safeUrl(socialLink)}>Sosial media</a> : null}
        </section>
      ),
    },
    CtaBand: {
      label: "CTA Band",
      fields: {
        title: { type: "text", label: "Judul" },
        body: { type: "textarea", label: "Body" },
        ctaText: { type: "text", label: "CTA text" },
        ctaLink: { type: "text", label: "CTA link" },
        brandColor: sharedFields.brandColor,
      },
      defaultProps: {
        title: "Siap mulai promosi?",
        body: "Arahkan calon pelanggan ke langkah berikutnya.",
        ctaText: "Hubungi Kami",
        ctaLink: "https://wa.me/",
        brandColor: "#159b8c",
      },
      render: ({ id, title, body, ctaText, ctaLink, brandColor, editMode }) => (
        <section className="puck-cta-band" style={{ "--brand": brandColor || "#159b8c" }}>
          <div>
            <InlineText
              as="h2"
              componentId={id}
              field="title"
              editMode={editMode}
              value={title}
            />
            <InlineText
              as="p"
              componentId={id}
              field="body"
              editMode={editMode}
              multiline
              value={body}
            />
          </div>
          {ctaText ? (
            <InlineLinkText
              componentId={id}
              editMode={editMode}
              href={safeUrl(ctaLink)}
              value={ctaText}
            />
          ) : null}
        </section>
      ),
    },
  },
};

function InlineText({
  as: Tag = "span",
  componentId,
  editMode,
  field,
  multiline = false,
  prefix = "",
  suffix = "",
  value,
}) {
  const ref = useRef(null);
  const { dispatch } = usePuck();

  useEffect(() => {
    if (document.activeElement !== ref.current && ref.current) {
      ref.current.textContent = `${prefix}${value || ""}${suffix}`;
    }
  }, [prefix, suffix, value]);

  function commitText(event) {
    const nextValue = stripWrapperText(
      event.currentTarget.textContent || "",
      prefix,
      suffix,
    );
    updateComponentProps(dispatch, componentId, { [field]: nextValue });
  }

  function handleKeyDown(event) {
    if (!multiline && event.key === "Enter") {
      event.preventDefault();
      event.currentTarget.blur();
    }
  }

  return (
    <Tag
      ref={ref}
      className={editMode ? "puck-inline-editable" : undefined}
      contentEditable={Boolean(editMode)}
      suppressContentEditableWarning
      tabIndex={editMode ? 0 : undefined}
      title={editMode ? "Klik untuk edit teks" : undefined}
      onBlur={editMode ? commitText : undefined}
      onKeyDown={editMode ? handleKeyDown : undefined}
      onPointerDownCapture={editMode ? stopEditorDrag : undefined}
    >
      {prefix}
      {value}
      {suffix}
    </Tag>
  );
}

function InlineLinkText({ componentId, editMode, href, value }) {
  return (
    <a href={href} onClick={editMode ? preventNavigation : undefined}>
      <InlineText
        as="span"
        componentId={componentId}
        editMode={editMode}
        field="ctaText"
        value={value}
      />
    </a>
  );
}

function InlineArrayText({ componentId, editMode, items, itemIndex, value }) {
  const ref = useRef(null);
  const { dispatch } = usePuck();

  useEffect(() => {
    if (document.activeElement !== ref.current && ref.current) {
      ref.current.textContent = value || "";
    }
  }, [value]);

  function commitText(event) {
    const nextItems = items.map((item, index) =>
      index === itemIndex
        ? { ...item, text: event.currentTarget.textContent || "" }
        : item,
    );
    updateComponentProps(dispatch, componentId, { items: nextItems });
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      event.currentTarget.blur();
    }
  }

  return (
    <span
      ref={ref}
      className={editMode ? "puck-inline-editable" : undefined}
      contentEditable={Boolean(editMode)}
      suppressContentEditableWarning
      tabIndex={editMode ? 0 : undefined}
      title={editMode ? "Klik untuk edit teks" : undefined}
      onBlur={editMode ? commitText : undefined}
      onKeyDown={editMode ? handleKeyDown : undefined}
      onPointerDownCapture={editMode ? stopEditorDrag : undefined}
    >
      {value}
    </span>
  );
}

function updateComponentProps(dispatch, componentId, nextProps) {
  dispatch({
    type: "setData",
    data: (previous) => ({
      content: (previous.content || []).map((component) =>
        component.props?.id === componentId
          ? {
              ...component,
              props: {
                ...component.props,
                ...nextProps,
              },
            }
          : component,
      ),
    }),
  });
}

function stopEditorDrag(event) {
  event.stopPropagation();
}

function preventNavigation(event) {
  event.preventDefault();
}

function stripWrapperText(value, prefix, suffix) {
  let nextValue = value;

  if (prefix && nextValue.startsWith(prefix)) {
    nextValue = nextValue.slice(prefix.length);
  }

  if (suffix && nextValue.endsWith(suffix)) {
    nextValue = nextValue.slice(0, -suffix.length);
  }

  return nextValue.trim();
}

function PuckEditorApp() {
  const projectRef = useRef(resolveEditableProject());
  const initialData = useMemo(() => normalizePuckData(projectRef.current), []);

  function savePuckData(data) {
    projectRef.current = saveProjectData(projectRef.current, data);
    showSavedState();
  }

  return (
    <Puck
      config={config}
      data={initialData}
      headerTitle="Instan[page] Editor"
      headerPath={projectRef.current.title}
      onChange={savePuckData}
      onPublish={savePuckData}
    />
  );
}

function resolveEditableProject() {
  const storedProject = storage.getJson(PROJECT_STORAGE_KEY, null);

  if (storedProject?.content) {
    return ensurePuckProject(storedProject);
  }

  const template =
    dataApi.getTemplateById(storage.getString(TEMPLATE_STORAGE_KEY, "")) ||
    dataApi.TEMPLATE_CATALOG[0];
  const fallbackProject = dataApi.createDefaultProject(template);

  storage.setString(TEMPLATE_STORAGE_KEY, template.id);
  return storage.setJson(PROJECT_STORAGE_KEY, ensurePuckProject(fallbackProject));
}

function ensurePuckProject(project) {
  if (project.puckData?.content?.length) {
    return project;
  }

  return {
    ...project,
    puckData: contentToPuckData(project.content || {}),
  };
}

function normalizePuckData(project) {
  return project.puckData?.content?.length
    ? project.puckData
    : contentToPuckData(project.content || {});
}

function contentToPuckData(content) {
  const brandColor = content.brandColor || "#159b8c";
  const benefits = String(content.benefits || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((text) => ({ text }));

  return {
    root: {
      props: {
        background: "ivory",
      },
    },
    content: [
      {
        type: "Hero",
        props: {
          id: "hero",
          eyebrow: content.businessName || "Nama Bisnis",
          headline: content.headline || "Headline landing page kamu",
          subheadline: content.subheadline || "",
          ctaText: content.ctaText || "Hubungi Kami",
          ctaLink: content.ctaLink || "https://wa.me/",
          brandColor,
          align: "left",
        },
      },
      {
        type: "Offer",
        props: {
          id: "offer",
          title: content.offerName || "Nama produk/jasa",
          description: content.offerDescription || "",
        },
      },
      {
        type: "Benefits",
        props: {
          id: "benefits",
          heading: "Kenapa pilih ini?",
          items: benefits.length ? benefits : [{ text: "Benefit utama" }],
          brandColor,
        },
      },
      {
        type: "Testimonial",
        props: {
          id: "testimonial",
          quote: content.testimonial || "",
          name: "",
        },
      },
      {
        type: "Contact",
        props: {
          id: "contact",
          businessName: content.businessName || "Nama Bisnis",
          address: content.address || "",
          socialLink: content.socialLink || "",
        },
      },
    ],
  };
}

function saveProjectData(project, puckData) {
  const content = puckDataToLegacyContent(puckData, project.content || {});
  const nextProject = {
    ...project,
    content,
    puckData,
    updatedAt: new Date().toISOString(),
  };

  return storage.setJson(PROJECT_STORAGE_KEY, nextProject);
}

function puckDataToLegacyContent(data, fallback) {
  const components = data.content || [];
  const hero = findComponent(components, "Hero");
  const offer = findComponent(components, "Offer");
  const benefits = findComponent(components, "Benefits");
  const testimonial = findComponent(components, "Testimonial");
  const contact = findComponent(components, "Contact");
  const ctaBand = findComponent(components, "CtaBand");
  const brandColor =
    hero?.brandColor || benefits?.brandColor || ctaBand?.brandColor || fallback.brandColor || "#159b8c";

  return {
    ...fallback,
    headline: hero?.headline || ctaBand?.title || fallback.headline || "",
    subheadline: hero?.subheadline || ctaBand?.body || fallback.subheadline || "",
    ctaText: hero?.ctaText || ctaBand?.ctaText || fallback.ctaText || "",
    ctaLink: hero?.ctaLink || ctaBand?.ctaLink || fallback.ctaLink || "",
    offerName: offer?.title || fallback.offerName || "",
    offerDescription: offer?.description || fallback.offerDescription || "",
    benefits: (benefits?.items || [])
      .map((item) => item?.text)
      .filter(Boolean)
      .join("\n"),
    testimonial: testimonial?.quote || fallback.testimonial || "",
    businessName: contact?.businessName || hero?.eyebrow || fallback.businessName || "",
    address: contact?.address || fallback.address || "",
    socialLink: contact?.socialLink || fallback.socialLink || "",
    brandColor,
  };
}

function findComponent(components, type) {
  return components.find((item) => item.type === type)?.props || null;
}

function safeUrl(value) {
  return window.Instanpage.url.normalizeExternalUrl(value);
}

let savedTimer;
function showSavedState() {
  const status = document.getElementById("editor-saved");

  if (!status) {
    return;
  }

  window.clearTimeout(savedTimer);
  status.textContent = "Perubahan tersimpan";
  savedTimer = window.setTimeout(() => {
    status.textContent = "Gunakan tombol Publish di editor untuk menyimpan";
  }, 2200);
}

createRoot(document.getElementById("puck-editor-root")).render(<PuckEditorApp />);
