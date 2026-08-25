// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";

// ==========================================================================
// HeroSlider â€” full-bleed background hero with rotating headline slides,
// a floating "video card" per slide (opens a lightweight video modal), a
// CTA button, and bottom tag pills. Uses original classes: hero-section,
// hero-bg, hero-overlay, hero-content, hero-title, video-glass-card,
// btn-book-consult, tag-pill, hero-dots â€¦
//
// NOTE: Video modal uses pure DOM onclick (no useState) so it works both
// in the Puck editor and on SSR-rendered published pages.
// ==========================================================================

type HeroSlide = {
  title: string;
  videoThumbUrl: string;
  videoUrl: string;
  videoTitle: string;
  videoDesc: string;
};

export type HeroSliderProps = {
  backgroundImageUrl: string;
  sideDescription: string;
  ctaLabel: string;
  ctaHref: string;
  tagPills: { label: string }[];
  slides: HeroSlide[];
};

// Unique id helper for modal â€” avoids collision when multiple hero sections exist
const heroModalId = "vc-hero-video-modal";

export const heroComponents: Config["components"] = {
  HeroSlider: {
    label: "Hero (Slider + Video Card)",
    fields: {
      backgroundImageUrl: { type: "text", label: "Background Image URL" },
      sideDescription: { type: "textarea", label: "Right Side Description" },
      ctaLabel: { type: "text", label: "CTA Button Label" },
      ctaHref: { type: "text", label: "CTA Button Link" },
      tagPills: {
        type: "array",
        label: "Bottom Tag Pills",
        arrayFields: { label: { type: "text", label: "Tag" } },
        getItemSummary: (item: { label: string }) => item.label || "Tag",
        defaultItemProps: { label: "Tag" },
        max: 8,
      },
      slides: {
        type: "array",
        label: "Slides",
        arrayFields: {
          title: { type: "textarea", label: "Headline" },
          videoThumbUrl: { type: "text", label: "Video Thumbnail URL" },
          videoUrl: { type: "text", label: "YouTube Embed URL (tanpa ?autoplay)" },
          videoTitle: { type: "text", label: "Video Card Title" },
          videoDesc: { type: "textarea", label: "Video Card Description" },
        },
        getItemSummary: (item: HeroSlide) => item.title || "Slide",
        defaultItemProps: {
          title: "Give your fur-friend the care they deserve",
          videoThumbUrl: "/assets/doctor_risa.jpg",
          videoUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
          videoTitle: "Superior Pet Care",
          videoDesc: "Complete consult services with high standards in every detail.",
        },
        max: 5,
      },
    },
    defaultProps: {
      backgroundImageUrl: "/assets/hero_cat.jpg",
      sideDescription:
        "We make consult a fun, loving, and stress-free experience both human & animal",
      ctaLabel: "Book Consult Now",
      ctaHref: "#contact",
      tagPills: [{ label: "Loving" }, { label: "Trusted" }, { label: "Caring" }, { label: "Comfort" }],
      slides: [
        {
          title: "Give your fur-friend the care they deserve",
          videoThumbUrl: "/assets/doctor_risa.jpg",
          videoUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
          videoTitle: "Superior Pet Care",
          videoDesc: "Complete consult services with high standards in every detail.",
        },
        {
          title: "Professional Medical & Surgical Expertise",
          videoThumbUrl: "/assets/doctor_josh.jpg",
          videoUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
          videoTitle: "Advanced Diagnostics",
          videoDesc: "State-of-the-art laboratory testing & digital X-ray diagnostics.",
        },
      ],
    },
    render: ({
      backgroundImageUrl,
      sideDescription,
      ctaLabel,
      ctaHref,
      tagPills = [],
      slides = [],
      id,
    }: any) => {
      if (!slides || slides.length === 0)
        return <div style={{ padding: "2rem", textAlign: "center", color: "#6b7280" }}>No slides configured</div>;

      const current = slides[0];
      const uniqueModalId = `vc-hero-video-modal-${id || 'default'}`;

      return (
        <header className="hero-section" id="home">
          <div className="hero-bg" style={{ backgroundImage: `url('${backgroundImageUrl}')` }} />
          <div className="hero-overlay" />

          <div className="hero-content container">
            <div className="hero-left">
              {/* Slide dots */}
              <div className="hero-dots">
                {slides.map((_: any, i: number) => (
                  <span key={i} className={`dot${i === 0 ? " active" : ""}`} title={`Slide ${i + 1}`} />
                ))}
              </div>

              <div className="hero-slides-wrapper" style={{ height: "auto", minHeight: "auto", overflow: "visible" }}>
                <div className="hero-slide-item active" style={{ position: "relative", transform: "none", visibility: "visible", pointerEvents: "auto" }}>
                  {current?.title && <h1 className="hero-title">{current.title}</h1>}

                  {/* Video glass card â€” always renders if videoThumbUrl is set */}
                  {current?.videoThumbUrl && (
                    <div className="video-glass-card">
                      <div className="video-thumb">
                        <img loading="lazy" decoding="async" src={current.videoThumbUrl} alt={current.videoTitle || "Video"} />
                        {current?.videoUrl && (
                          <button
                            className="play-btn"
                            aria-label="Play Video"
                            onClick={() => {
                              const modal = document.getElementById(uniqueModalId);
                              const iframe = modal?.querySelector("iframe") as HTMLIFrameElement | null;
                              if (iframe) iframe.src = `${current.videoUrl}?autoplay=1`;
                              if (modal) modal.classList.add("active");
                            }}
                          >
                            <svg viewBox="0 0 24 24" fill="currentColor">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </button>
                        )}
                      </div>
                      <div className="video-info">
                        <h3>{current.videoTitle}</h3>
                        <p>{current.videoDesc}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="hero-cta-group">
                <a className="btn-book-consult open-booking-modal" href={ctaHref}>
                  <InlineText id={componentId} propName="ctaLabel" value={ctaLabel} tag="span" />
                  <span className="arrow-circle">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>

            <div className="hero-right">
              <InlineText id={componentId} propName="sideDescription" value={sideDescription} tag="p" className="hero-side-desc" multiline />
            </div>
          </div>

          <div className="hero-bottom-bar container">
            <div className="tag-pills">
              {tagPills.map((t: any, i: number) => (
                <span key={i} className="tag-pill">{t.label}</span>
              ))}
            </div>
          </div>

          {/* Video Modal â€” controlled via pure DOM classList, no React state */}
          <div
            id={uniqueModalId}
            className="modal"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                const iframe = (e.currentTarget as HTMLElement).querySelector("iframe") as HTMLIFrameElement | null;
                if (iframe) iframe.src = "about:blank";
                (e.currentTarget as HTMLElement).classList.remove("active");
              }
            }}
          >
            <div className="modal-content video-modal-content" onClick={(e) => e.stopPropagation()}>
              <span
                className="close-modal"
                onClick={(e) => {
                  const modal = document.getElementById(uniqueModalId);
                  const iframe = modal?.querySelector("iframe") as HTMLIFrameElement | null;
                  if (iframe) iframe.src = "about:blank";
                  if (modal) modal.classList.remove("active");
                }}
              >
                &times;
              </span>
              <div className="video-responsive">
                <iframe
                  width="560"
                  height="315"
                  src="about:blank"
                  title="VetCare Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </header>
      );
    },
  },
};

