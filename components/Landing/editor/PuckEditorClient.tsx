"use client";

import React, { useMemo, useContext, createContext } from "react";
import { Puck } from "@puckeditor/core";
import "@puckeditor/core/dist/index.css";
import { getConfig } from "@/lib/puckeditor/config";
import { EditorContextProvider } from "@/lib/puckeditor/EditorContext";
import { SiteSocialProvider } from "@/lib/puckeditor/SiteSocialContext";
import PublishModal from "./PublishModal";
import UnpublishModal from "./UnpublishModal";
import SiteSettingsModal from "./SiteSettingsModal";
import SocialMediaModal from "./SocialMediaModal";
import { ColorPickerField } from "./ColorPickerField";
import { ImageUploadField } from "./ImageUploadField";
import { PuckIframeWrapper } from "./PuckIframeWrapper";
import { MobilePuckInitializer } from "./MobilePuckInitializer";
import { PUCK_VIEWPORTS, type ThemeOverridesInput } from "@/lib/puckeditor/theme-utils";

import { useEditorTheme } from "./hooks/useEditorTheme";
import { useEditorSave } from "./hooks/useEditorSave";
import { useEditorSeo } from "./hooks/useEditorSeo";
import { useEditorModals } from "./hooks/useEditorModals";

import { EditorHeader } from "./components/EditorHeader";
import { EditorMobileMenu } from "./components/EditorMobileMenu";
import { EditorSeoBanner } from "./components/EditorSeoBanner";
import { EditorDeleteModal } from "./components/EditorDeleteModal";

import type { PuckEditorClientProps } from "./types";

interface EditorIframeMeta {
  layoutId?: string;
  themeOverrides?: ThemeOverridesInput | null;
  showBrandingMark: boolean;
  socialWhatsapp?: string | null;
  socialInstagram?: string | null;
  hasFloatingWhatsAppBlock?: boolean;
}

const EditorIframeMetaContext = createContext<EditorIframeMeta>({
  layoutId: undefined,
  themeOverrides: undefined,
  showBrandingMark: true,
  socialWhatsapp: null,
  socialInstagram: null,
  hasFloatingWhatsAppBlock: false,
});

function StableIframeFrame({
  children,
  document,
}: {
  children: React.ReactNode;
  document?: Document;
}) {
  const {
    layoutId,
    themeOverrides,
    showBrandingMark,
    socialWhatsapp,
    socialInstagram,
    hasFloatingWhatsAppBlock,
  } = useContext(EditorIframeMetaContext);
  return (
    <PuckIframeWrapper
      document={document}
      layoutId={layoutId}
      themeOverrides={themeOverrides}
      showBrandingMark={showBrandingMark}
      socialWhatsapp={socialWhatsapp}
      socialInstagram={socialInstagram}
      hasFloatingWhatsAppBlock={hasFloatingWhatsAppBlock}
    >
      {children}
    </PuckIframeWrapper>
  );
}

export default function PuckEditorClient({
  siteId,
  initialTitle,
  initialData,
  status: initialStatus,
  slug,
  layoutId,
  themeOverrides,
  seoTitle: initialSeoTitle,
  seoDescription: initialSeoDescription,
  seoKeywords: initialSeoKeywords,
  seoOgImage: initialSeoOgImage,
  socialWhatsapp: initialSocialWhatsapp,
  socialInstagram: initialSocialInstagram,
  showBrandingMark = true,
  onSaveCompleted,
}: PuckEditorClientProps) {
  const puckConfig = useMemo(() => getConfig(layoutId), [layoutId]);

  // 1. Enforce light theme and inject template stylesheets
  useEditorTheme();

  // 2. Save state, autosave debounce, manual save
  const {
    title,
    data,
    status,
    setStatus,
    saveStatus,
    handlePuckChange,
    handleTitleChange,
    handleManualSave,
  } = useEditorSave({
    siteId,
    initialTitle,
    initialData,
    initialStatus,
    initialThemeOverrides: themeOverrides,
    layoutId: layoutId || undefined,
    onSaveCompleted,
  });

  // Dynamic theme overrides derived from live data.root.props
  const currentThemeOverrides = useMemo(() => {
    const rootProps = data?.root?.props as any;
    return {
      ...(themeOverrides || {}),
      primary: rootProps?.primaryColor || themeOverrides?.primary,
      secondary: rootProps?.secondaryColor || themeOverrides?.secondary,
      background:
        rootProps?.bgColor ||
        rootProps?.backgroundColor ||
        themeOverrides?.background,
      text: rootProps?.textColor || rootProps?.text || themeOverrides?.text,
      heading: rootProps?.textColor || rootProps?.text || themeOverrides?.heading || themeOverrides?.text,
      bodyText:
        rootProps?.bodyTextColor ||
        rootProps?.bodyColor ||
        rootProps?.paragraphColor ||
        themeOverrides?.bodyText,
    };
  }, [data?.root?.props, themeOverrides]);

  // 3. SEO & Social Media state and modal management
  const {
    seoData,
    showSeoModal,
    setShowSeoModal,
    showSocialModal,
    setShowSocialModal,
    seoBannerDismissed,
    setSeoBannerDismissed,
    isSeoIncomplete,
    hasSocialConfigured,
    handleSeoSaved,
    handleSocialSaved,
  } = useEditorSeo({
    siteId,
    initialSeoTitle,
    initialSeoDescription,
    initialSeoKeywords,
    initialSeoOgImage,
    socialWhatsapp: initialSocialWhatsapp,
    socialInstagram: initialSocialInstagram,
    onSaveCompleted,
  });

  // 4. Modals state (delete, publish, unpublish, mobile menu)
  const {
    showDeleteModal,
    setShowDeleteModal,
    isDeleting,
    showPublishModal,
    setShowPublishModal,
    showUnpublishModal,
    setShowUnpublishModal,
    currentSlug,
    setCurrentSlug,
    mobileMoreOpen,
    setMobileMoreOpen,
    handleDeleteSite,
  } = useEditorModals({
    siteId,
    initialSlug: slug,
  });

  const hasFloatingWhatsAppBlock = useMemo(() => {
    const content = data?.content;
    return (
      Array.isArray(content) &&
      content.some(
        (item: { type?: unknown }) =>
          typeof item?.type === "string" && item.type.endsWith("_FloatingWhatsApp")
      )
    );
  }, [data]);

  const iframeMeta = useMemo<EditorIframeMeta>(
    () => ({
      layoutId: layoutId || undefined,
      themeOverrides: currentThemeOverrides,
      showBrandingMark,
      socialWhatsapp: seoData.socialWhatsapp || null,
      socialInstagram: seoData.socialInstagram || null,
      hasFloatingWhatsAppBlock,
    }),
    [
      layoutId,
      currentThemeOverrides,
      showBrandingMark,
      seoData.socialWhatsapp,
      seoData.socialInstagram,
      hasFloatingWhatsAppBlock,
    ]
  );

  // Memoize overrides so Puck's <Frame> keeps a stable component identity and never
  // unmounts/remounts PuckIframeWrapper + InstanPageMark across autosaves or edits.
  const puckOverrides = useMemo(
    () => ({
      header: () => <MobilePuckInitializer />,
      iframe: StableIframeFrame,
      fieldTypes: {
        custom: ({ field, value, onChange, id, readOnly, name }: any) => {
          if (
            (field as any).customType === "color" ||
            name === "primaryColor" ||
            name === "secondaryColor" ||
            name === "bgColor" ||
            name === "textColor" ||
            name === "bodyTextColor"
          ) {
            return (
              <ColorPickerField
                value={value}
                onChange={onChange}
                label={(field as any).label}
                description={(field as any).description}
                defaultValue={(field as any).defaultValue}
                category={(field as any).category}
                id={id}
                readOnly={readOnly}
              />
            );
          }
          return (
            <ImageUploadField
              value={value ?? ""}
              onChange={onChange}
              label={(field as any).label}
              id={id}
              readOnly={readOnly}
            />
          );
        },
      } as any,
    }),
    []
  );

  return (
    <EditorContextProvider siteId={siteId}>
      <SiteSocialProvider
        socialWhatsapp={seoData.socialWhatsapp || null}
        socialInstagram={seoData.socialInstagram || null}
      >
      <EditorIframeMetaContext.Provider value={iframeMeta}>
      <div className="flex flex-col overflow-hidden bg-slate-50" style={{ height: "100dvh" }}>
        {/* ── Top Header Navigation ── */}
        <EditorHeader
          title={title}
          status={status}
          saveStatus={saveStatus}
          isSeoIncomplete={isSeoIncomplete}
          hasSocialConfigured={hasSocialConfigured}
          onTitleChange={handleTitleChange}
          onManualSave={handleManualSave}
          onOpenSeoModal={() => setShowSeoModal(true)}
          onOpenSocialModal={() => setShowSocialModal(true)}
          onOpenDeleteModal={() => setShowDeleteModal(true)}
          onOpenPublishModal={() => setShowPublishModal(true)}
          onOpenUnpublishModal={() => setShowUnpublishModal(true)}
          onToggleMobileMore={() => setMobileMoreOpen((v) => !v)}
        />

        {/* ── Mobile Kebab Dropdown Menu ── */}
        <EditorMobileMenu
          open={mobileMoreOpen}
          status={status}
          saveStatus={saveStatus}
          isSeoIncomplete={isSeoIncomplete}
          hasSocialConfigured={hasSocialConfigured}
          onClose={() => setMobileMoreOpen(false)}
          onManualSave={handleManualSave}
          onOpenPublishModal={() => setShowPublishModal(true)}
          onOpenUnpublishModal={() => setShowUnpublishModal(true)}
          onOpenSeoModal={() => setShowSeoModal(true)}
          onOpenSocialModal={() => setShowSocialModal(true)}
          onOpenDeleteModal={() => setShowDeleteModal(true)}
        />

        {/* ── SEO Warning Banner ── */}
        <EditorSeoBanner
          seoData={seoData}
          isSeoIncomplete={isSeoIncomplete}
          seoBannerDismissed={seoBannerDismissed}
          onOpenSeoModal={() => setShowSeoModal(true)}
          onDismiss={() => setSeoBannerDismissed(true)}
        />

        {/* ── Main Puck Editor Canvas Area ── */}
        <div className="flex-1 overflow-hidden relative puck-editor-wrapper" data-theme="light">
          <style>{`
            /* Hide scrollbars on editor panels without breaking scroll */
            [class*="puck-layout-right"],
            [class*="PuckLayout"] aside,
            .Puck-rightSidebar,
            [class*="puck-layout-left"],
            [class*="PuckLayout"] > div:first-child aside {
              scrollbar-width: none !important;
              -ms-overflow-style: none !important;
            }
            [class*="puck-layout-right"]::-webkit-scrollbar,
            [class*="PuckLayout"] aside::-webkit-scrollbar,
            .Puck-rightSidebar::-webkit-scrollbar,
            [class*="puck-layout-left"]::-webkit-scrollbar,
            [class*="PuckLayout"] > div:first-child aside::-webkit-scrollbar {
              display: none !important;
            }

            /* Add padding at the bottom of the sidebar form */
            .puck-editor aside form,
            [class*="PuckLayout"] aside form,
            .Puck-rightSidebar form,
            [class*="puck-layout-right"] form {
              padding-bottom: 300px !important;
            }

            /* Ensure iframe wrapper is full-width */
            .puck-site-render.public-page {
              width: 100%;
            }
          `}</style>
          <Puck
            config={puckConfig}
            data={data}
            onChange={handlePuckChange}
            viewports={PUCK_VIEWPORTS}
            ui={{
              viewports: {
                current: {
                  width: 1280,
                  height: "auto",
                },
                controlsVisible: true,
                options: PUCK_VIEWPORTS,
              },
            }}
            overrides={puckOverrides}
          />
        </div>

        {/* ── MODALS ── */}
        {/* Modal 1: Confirmation Modal for Deleting Draft */}
        <EditorDeleteModal
          isOpen={showDeleteModal}
          isDeleting={isDeleting}
          title={title}
          onClose={() => setShowDeleteModal(false)}
          onConfirmDelete={handleDeleteSite}
        />

        {/* Modal 2: Confirmation Modal for Publishing Site */}
        {showPublishModal && (
          <PublishModal
            siteId={siteId}
            siteTitle={title}
            currentSlug={currentSlug}
            open={showPublishModal}
            showBrandingMark={showBrandingMark}
            onClose={() => setShowPublishModal(false)}
            onPublished={(updated: { slug: string; status: string; publishedAt?: string }) => {
              setStatus(updated.status);
              setCurrentSlug(updated.slug);
              if (onSaveCompleted) onSaveCompleted(updated);
            }}
          />
        )}

        {/* Modal 3: Confirmation Modal for Unpublishing Site */}
        {showUnpublishModal && (
          <UnpublishModal
            siteId={siteId}
            siteTitle={title}
            slug={currentSlug}
            open={showUnpublishModal}
            onClose={() => setShowUnpublishModal(false)}
            onUnpublished={(updated: { id: string; slug: string; status: string }) => {
              setStatus("draft");
              if (onSaveCompleted) onSaveCompleted(updated);
            }}
          />
        )}

        {/* Modal 4: SEO & Site Settings Modal */}
        {showSeoModal && (
          <SiteSettingsModal
            site={{
              id: siteId,
              title: title,
              slug: currentSlug,
              seoTitle: seoData.seoTitle || null,
              seoDescription: seoData.seoDescription || null,
              seoKeywords: seoData.seoKeywords || null,
              seoOgImage: seoData.seoOgImage || null,
              socialWhatsapp: seoData.socialWhatsapp || null,
              socialInstagram: seoData.socialInstagram || null,
            }}
            open={showSeoModal}
            onClose={() => setShowSeoModal(false)}
            onSaved={handleSeoSaved}
          />
        )}

        {/* Modal 5: Social Media Quick Popup (WhatsApp & Instagram) */}
        {showSocialModal && (
          <SocialMediaModal
            site={{
              id: siteId,
              title: title,
              slug: currentSlug,
              status: status,
              socialWhatsapp: seoData.socialWhatsapp || null,
              socialInstagram: seoData.socialInstagram || null,
            }}
            open={showSocialModal}
            onClose={() => setShowSocialModal(false)}
            onSaved={handleSocialSaved}
            onOpenSeoSettings={() => setShowSeoModal(true)}
          />
        )}
      </div>
      </EditorIframeMetaContext.Provider>
      </SiteSocialProvider>
    </EditorContextProvider>
  );
}
