// @ts-nocheck
"use client";
import React, { useState } from "react";
import type { Config } from "@puckeditor/core";

// ==========================================================================
// HeroSlider — full-bleed background hero with rotating headline slides,
// a floating "video card" per slide (opens a lightweight video modal), a
// CTA button, and bottom tag pills. Uses original classes: hero-section,
// hero-bg, hero-overlay, hero-content, hero-title, video-glass-card,
// btn-book-consult, tag-pill, hero-dots ...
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
          videoUrl: { type: "text", label: "YouTube Embed URL" },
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
    }: any) => {
      const [activeIndex, setActiveIndex] = useState(0);
      const [videoSrc, setVideoSrc] = useState<string | null>(null);
      if (!slides || slides.length === 0) return <div style={{padding:"2rem",textAlign:"center",color:"#6b7280"}}>No slides configured</div>;
      const current = slides[activeIndex] || slides[0];

      return (
        <header className="hero-section" id="home">
          <div className="hero-bg" style={{ backgroundImage: `url('${backgroundImageUrl}')` }} />
          <div className="hero-overlay" />

          <div className="hero-content container">
            <div className="hero-left">
              <div className="hero-dots">
                {slides.map((_, i) => (
                  <span
                    key={i}
                    className={`dot${i === activeIndex ? " active" : ""}`}
                    title={`Slide ${i + 1}`}
                    onClick={() => setActiveIndex(i)}
                  />
                ))}
              </div>

              <div className="hero-slides-wrapper">
                <div className="hero-slide-item active" data-hero-slide={activeIndex}>
                  {current?.title && <h1 className="hero-title">{current.title}</h1>}

                  {current?.videoUrl && current?.videoThumbUrl && (
                    <div className="video-glass-card">
                      <div className="video-thumb">
                        <img loading="lazy" decoding="async" src={current.videoThumbUrl} alt={current.videoTitle} />
                        <button
                          className="play-btn openVideoModalBtn"
                          aria-label="Play Video"
                          onClick={() => setVideoSrc(`${current.videoUrl}?autoplay=1`)}
                        >
                          <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </button>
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
                  <span>{ctaLabel}</span>
                  <span className="arrow-circle">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>
              </div>
            </div>

            <div className="hero-right">
              <p className="hero-side-desc">{sideDescription}</p>
            </div>
          </div>

          <div className="hero-bottom-bar container">
            <div className="tag-pills">
              {tagPills.map((t, i) => (
                <span key={i} className="tag-pill">
                  {t.label}
                </span>
              ))}
            </div>
          </div>

          {videoSrc && (
            <div className="modal active" onClick={() => setVideoSrc(null)}>
              <div className="modal-content video-modal-content" onClick={(e) => e.stopPropagation()}>
                <span className="close-modal" onClick={() => setVideoSrc(null)}>
                  &times;
                </span>
                <div className="video-responsive">
                  <iframe
                    width="560"
                    height="315"
                    src={videoSrc}
                    title="VetCare Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          )}
        </header>
      );
    },
  },
};

