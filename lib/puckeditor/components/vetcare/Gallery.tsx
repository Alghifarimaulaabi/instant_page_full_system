"use client";
import React, { useEffect, useState } from "react";
import type { Config } from "@puckeditor/core";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";

// ==========================================================================
// GalleryCarousel — full-width horizontal banner slides with a category
// tag, headline, CTA, inset image, floating glass info card, and a
// progress-bar slider navigation.
// ==========================================================================

type GallerySlide = {
  bgImageUrl: string;
  categoryTag: string;
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
  insetImageUrl: string;
  cardTitle: string;
  cardDescription: string;
  cardLinkLabel: string;
  cardLinkHref: string;
};

export type GalleryCarouselProps = {
  autoplayMs: number;
  slides: GallerySlide[];
};

export const galleryComponents: Config["components"] = {
  GalleryCarousel: {
    label: "Gallery Carousel (Banner Slides)",
    fields: {
      autoplayMs: { type: "number", label: "Autoplay interval in ms (0 = off)" },
      slides: {
        type: "array",
        label: "Slides",
        arrayFields: {
          bgImageUrl: imageField("Background Image"),
          categoryTag: { type: "text", label: "Category Tag" },
          title: { type: "textarea", label: "Title" },
          description: { type: "textarea", label: "Description" },
          buttonLabel: { type: "text", label: "Button Label" },
          buttonHref: { type: "text", label: "Button Link" },
          insetImageUrl: imageField("Inset Image (kanan atas)"),
          cardTitle: { type: "text", label: "Floating Card Title" },
          cardDescription: { type: "textarea", label: "Floating Card Description" },
          cardLinkLabel: { type: "text", label: "Floating Card Link Label" },
          cardLinkHref: { type: "text", label: "Floating Card Link Href" },
        },
        getItemSummary: (item: GallerySlide) => item.categoryTag || "Slide",
        defaultItemProps: {
          bgImageUrl: "/assets/banner_golden.jpg",
          categoryTag: "Veterinary Clinic",
          title: "Premium pet health start with the best care",
          description: "Tailored programs to meet your pet's individual needs.",
          buttonLabel: "Book a Consultant",
          buttonHref: "#contact",
          insetImageUrl: "/assets/doctor_josh.jpg",
          cardTitle: "Complete Animal Care",
          cardDescription: "Comprehensive care guided by professional veterinarians.",
          cardLinkLabel: "Learn More →",
          cardLinkHref: "#service",
        },
        max: 6,
      },
    },
    defaultProps: {
      autoplayMs: 6000,
      slides: [
        {
          bgImageUrl: "/assets/banner_golden.jpg",
          categoryTag: "Veterinary Clinic",
          title: "Premium pet health start with the best care",
          description:
            "Whether you want to improve your pet's diet, increase their activity, optimize grooming, or ensure they get the right vaccinations, our programs are tailored to meet your pet's individual needs.",
          buttonLabel: "Book a Consultant",
          buttonHref: "#contact",
          insetImageUrl: "/assets/doctor_josh.jpg",
          cardTitle: "Complete Animal Care",
          cardDescription:
            "Comprehensive care guided by professional veterinarians, designed to support your pet's vitality, happiness, and long-term well-being.",
          cardLinkLabel: "Learn More →",
          cardLinkHref: "#service",
        },
        {
          bgImageUrl: "/assets/hero_cat.jpg",
          categoryTag: "Advanced Surgery",
          title: "Modern Facilities for Stress-Free Treatment",
          description:
            "Equipped with sterile surgical suites, modern anesthesia monitoring, and experienced surgical teams to safeguard your pet at every single moment.",
          buttonLabel: "Schedule Surgery",
          buttonHref: "#contact",
          insetImageUrl: "/assets/doctor_ken.jpg",
          cardTitle: "24/7 Emergency Support",
          cardDescription:
            "Immediate response team dedicated to non-stop monitoring and critical medical treatment whenever your pets need emergency assistance.",
          cardLinkLabel: "Contact Emergency →",
          cardLinkHref: "#contact",
        },
        {
          bgImageUrl: "/assets/doctor_risa.jpg",
          categoryTag: "Wellness & Vaccine",
          title: "Tailored Nutrition & Routine Immunization",
          description:
            "Preventive health schedules designed specifically for puppies, kittens, adult pets, and senior animals to keep them energetic throughout their life.",
          buttonLabel: "Get Wellness Plan",
          buttonHref: "#contact",
          insetImageUrl: "/assets/about_card_left.png",
          cardTitle: "Certified Vaccination",
          cardDescription:
            "Full protection against common viruses and pathogens with official health certificates provided by certified veterinarians.",
          cardLinkLabel: "Learn More →",
          cardLinkHref: "#service",
        },
      ],
    },
    render: function VetcareGalleryRender({
      autoplayMs,
      slides = [],
      puck,
      id,
    }: Partial<GalleryCarouselProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const [index, setIndex] = useState(0);
      const componentId = id || puck?.id;

      useEffect(() => {
        if (!autoplayMs || autoplayMs <= 0 || slides.length < 2) return;
        const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), autoplayMs);
        return () => clearInterval(timer);
      }, [autoplayMs, slides.length]);

      const s = slides[index];
      if (!s) return <></>;

      return (
        <section className="banner-section container" id="gallery">
          <div className="gallery-carousel-wrapper">
            <div className="gallery-track-container">
              <div
                className="gallery-track"
                style={{ transform: `translateX(-${index * 100}%)`, display: "flex", transition: "transform 0.5s ease" }}
              >
                {slides.map((slide, i) => (
                  <div
                    key={i}
                    className={`banner-card slide-item${i === index ? " active" : ""}`}
                    data-slide={i + 1}
                    style={{ minWidth: "100%" }}
                  >
                    <div className="banner-bg" style={{ backgroundImage: `url('${slide.bgImageUrl}')` }} />
                    <div className="banner-overlay" />

                    <div className="banner-header-content">
                      <span className="category-tag">{slide.categoryTag}</span>
                      <h2 className="banner-title">{slide.title}</h2>
                      <a className="btn-primary-orange open-booking-modal" href={slide.buttonHref}>
                        {slide.buttonLabel}
                      </a>
                    </div>

                    <p className="banner-description">{slide.description}</p>

                    <div className="inset-surgery-card">
                      <InlineImage
                        id={componentId}
                        propName="insetImageUrl"
                        src={slide.insetImageUrl}
                        alt={slide.cardTitle}
                        arrayPropName="slides"
                        arrayIndex={i}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>

                    <div className="inset-glass-card">
                      <svg className="card-paw-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5.5A2.5 2.5 0 1 0 12 10.5 2.5 2.5 0 1 0 12 5.5Z" />
                        <path d="M6 8A2 2 0 1 0 6 12 2 2 0 1 0 6 8Z" />
                        <path d="M18 8A2 2 0 1 0 18 12 2 2 0 1 0 18 8Z" />
                      </svg>
                      <h4>{slide.cardTitle}</h4>
                      <p>{slide.cardDescription}</p>
                      <a href={slide.cardLinkHref} className="learn-more-link">
                        {slide.cardLinkLabel}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="banner-slider-bar">
              <div className="slider-segments">
                {slides.map((_, i) => (
                  <div
                    key={i}
                    className={`segment${i === index ? " active" : ""}`}
                    data-index={i}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>
              <span className="slider-counter">
                {index + 1}/{slides.length}
              </span>
            </div>
          </div>
        </section>
      );
    },
  },
};
