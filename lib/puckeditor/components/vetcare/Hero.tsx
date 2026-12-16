"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";

type HeroSlide = {
  title: string;
  videoThumbUrl: string;
  videoUrl: string;
  videoTitle: string;
  videoDesc: string;
};

export type HeroSliderProps = {
  imagePosition?: "left" | "center" | "right";
  backgroundImageUrl: string;
  sideDescription: string;
  ctaLabel: string;
  ctaHref: string;
  tagPills: { label: string }[];
  slides: HeroSlide[];
};

export const heroComponents: Config["components"] = {
  HeroSlider: {
    label: "Hero (Full-Bleed Slider)",
    fields: {
      imagePosition: {
        type: "select",
        label: "🖼️ Tata Letak & Posisi Konten",
        options: [
          { label: "Konten di Kiri (Standar)", value: "left" },
          { label: "Konten di Tengah (Simetris)", value: "center" },
          { label: "Konten di Kanan", value: "right" },
        ],
      },
      backgroundImageUrl: imageField("Hero Background Image"),
      sideDescription: { type: "textarea", label: "Right Side Description Text" },
      ctaLabel: { type: "text", label: "CTA Button Label" },
      ctaHref: { type: "text", label: "CTA Button Link (e.g. #contact)" },
      tagPills: {
        type: "array",
        label: "Feature Tag Pills (top of bottom card)",
        arrayFields: { label: { type: "text", label: "Tag Label" } },
        getItemSummary: (item: { label: string }) => item.label || "Tag",
        defaultItemProps: { label: "Quality" },
        max: 6,
      },
      slides: {
        type: "array",
        label: "Headline Slides",
        arrayFields: {
          title: { type: "textarea", label: "Slide Headline" },
          videoThumbUrl: imageField("Video Card Thumbnail"),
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
      imagePosition: "left",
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
      imagePosition = "left",
      backgroundImageUrl = "/assets/hero_cat.jpg",
      sideDescription = "",
      ctaLabel = "Book Consult Now",
      ctaHref = "#contact",
      tagPills = [],
      slides = [],
      puck,
      id,
    }: Partial<HeroSliderProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      const current = slides.length > 0 ? slides[0] : {
        title: "Give your fur-friend the care they deserve",
        videoThumbUrl: "/assets/doctor_risa.jpg",
        videoUrl: "",
        videoTitle: "Superior Pet Care",
        videoDesc: "Complete consult services with high standards in every detail.",
      };
      const uniqueModalId = `vc-hero-video-modal-${id || 'default'}`;

      const isCenter = imagePosition === "center";
      const isRight = imagePosition === "right";

      const contentContainerStyle: React.CSSProperties = isCenter
        ? {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            justifyContent: "center",
          }
        : isRight
        ? {
            display: "flex",
            flexDirection: "row-reverse",
            justifyContent: "space-between",
          }
        : {};

      return (
        <header className="hero-section" id="home">
          <div className="hero-bg" style={{ backgroundImage: `url('${backgroundImageUrl}')` }} />
          <div className="hero-overlay" />

          <div className="hero-content container" style={contentContainerStyle}>
            <div className="hero-left" style={isCenter ? { maxWidth: "800px", alignItems: "center", textAlign: "center" } : undefined}>
              {/* Slide dots */}
              <div className="hero-dots" style={isCenter ? { justifyContent: "center" } : undefined}>
                {slides.map((_, i: number) => (
                  <span key={i} className={`dot${i === 0 ? " active" : ""}`} title={`Slide ${i + 1}`} />
                ))}
              </div>

              <div className="hero-slides-wrapper" style={{ height: "auto", minHeight: "auto", overflow: "visible" }}>
                <div className="hero-slide-item active" style={{ position: "relative", transform: "none", visibility: "visible", pointerEvents: "auto" }}>
                  {current?.title && <h1 className="hero-title" style={isCenter ? { textAlign: "center" } : undefined}>{current.title}</h1>}

                  {/* Video glass card */}
                  {current?.videoThumbUrl && (
                    <div className="video-glass-card" style={isCenter ? { margin: "0 auto" } : undefined}>
                      <div className="video-thumb">
                        <InlineImage
                          id={componentId}
                          propName="videoThumbUrl"
                          src={current.videoThumbUrl}
                          alt={current.videoTitle || "Video"}
                          arrayPropName="slides"
                          arrayIndex={0}
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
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

              <div className="hero-cta-group" style={isCenter ? { justifyContent: "center" } : undefined}>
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

            <div className="hero-right" style={isCenter ? { textAlign: "center", maxWidth: "600px", marginTop: "24px" } : undefined}>
              <InlineText id={componentId} propName="sideDescription" value={sideDescription} tag="p" className="hero-side-desc" multiline />
            </div>
          </div>

          {/* Bottom highlight bar */}
          <div className="hero-bottom-bar container" style={isCenter ? { justifyContent: "center" } : undefined}>
            <div className="hero-tags-pill">
              {tagPills.map((pill, i: number) => (
                <span key={i} className="tag-pill-item">
                  <svg className="pill-paw" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 5.5A2.5 2.5 0 1 0 12 10.5 2.5 2.5 0 1 0 12 5.5Z" />
                    <path d="M6 8A2 2 0 1 0 6 12 2 2 0 1 0 6 8Z" />
                    <path d="M18 8A2 2 0 1 0 18 12 2 2 0 1 0 18 8Z" />
                  </svg>
                  {pill.label}
                </span>
              ))}
            </div>
          </div>

          {/* Video modal container */}
          <div id={uniqueModalId} className="video-modal-backdrop">
            <div className="video-modal-box">
              <button
                className="video-modal-close"
                aria-label="Close Video"
                onClick={() => {
                  const modal = document.getElementById(uniqueModalId);
                  const iframe = modal?.querySelector("iframe") as HTMLIFrameElement | null;
                  if (iframe) iframe.src = "about:blank";
                  if (modal) modal.classList.remove("active");
                }}
              >
                &times;
              </button>
              <div className="video-modal-iframe-wrap">
                <iframe src="about:blank" title="Video Player" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
              </div>
            </div>
          </div>
        </header>
      );
    },
  },
};
