"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";

// ==========================================================================
// ServicesGrid — intro card + a repeatable grid of service cards
// (image + title), matching the original "services-grid" layout.
// ==========================================================================

type ServiceItem = {
  title: string;
  imageUrl: string;
};

export type ServicesGridProps = {
  heading: string;
  headingHighlight: string;
  introTitle: string;
  introDesc: string;
  introButtonLabel: string;
  introButtonHref: string;
  services: ServiceItem[];
};

export const servicesComponents: Config["components"] = {
  ServicesGrid: {
    label: "Services Grid",
    fields: {
      heading: { type: "textarea", label: "Heading (first line)" },
      headingHighlight: { type: "textarea", label: "Heading (highlighted line)" },
      introTitle: { type: "text", label: "Intro Card Title" },
      introDesc: { type: "textarea", label: "Intro Card Description" },
      introButtonLabel: { type: "text", label: "Intro Card Button Label" },
      introButtonHref: { type: "text", label: "Intro Card Button Link" },
      services: {
        type: "array",
        label: "Service Cards",
        arrayFields: {
          title: { type: "text", label: "Service Name" },
          imageUrl: imageField("Gambar Layanan"),
        },
        getItemSummary: (item: ServiceItem) => item.title || "Service",
        defaultItemProps: { title: "New Service", imageUrl: "" },
        max: 8,
      },
    },
    defaultProps: {
      heading: "Our goal is to provide tailored care, ensuring",
      headingHighlight: "each pet receives the attention",
      introTitle: "Our services",
      introDesc:
        "From routine checkups to specialist care, we cover every need your pet may have under one roof.",
      introButtonLabel: "Book Now",
      introButtonHref: "#book",
      services: [
        { title: "Neurology", imageUrl: "/assets/service_neurology.png" },
        { title: "Ophthalmology", imageUrl: "/assets/service_ophthalmology.png" },
        { title: "Surgery", imageUrl: "/assets/service_surgery.png" },
        { title: "Consultant", imageUrl: "/assets/service_consultant.png" },
        { title: "Cardiology", imageUrl: "/assets/service_cardiology.png" },
      ],
    },
    render: ({
      heading = "",
      headingHighlight = "",
      introTitle = "",
      introDesc = "",
      introButtonLabel = "",
      introButtonHref = "",
      services = [],
      puck,
      id,
    }: Partial<ServicesGridProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;
      return (
        <section className="services-section" id="services">
          <div className="section-container">
            <div className="services-header">
              <h2>
                <InlineText id={componentId} propName="heading" value={heading} tag="span" multiline />
                <br />
                <InlineText id={componentId} propName="headingHighlight" value={headingHighlight} tag="span" className="highlight-green" multiline />
              </h2>
            </div>

            <div className="services-grid">
              <div className="service-card service-card-intro">
                <InlineText id={componentId} propName="introTitle" value={introTitle} tag="h3" />
                <InlineText id={componentId} propName="introDesc" value={introDesc} tag="p" multiline />
                <a className="btn btn-terracotta btn-book-now open-booking-modal" href={introButtonHref || "#book"}>
                  <InlineText id={componentId} propName="introButtonLabel" value={introButtonLabel} tag="span" />
                </a>
              </div>

              {services.map((service, i) => (
                <div className="service-card service-card-animal" key={i}>
                  <div className="service-card-info">
                    <h3>{service.title}</h3>
                  </div>
                  <div className="service-card-img">
                    <InlineImage
                      id={componentId}
                      propName="imageUrl"
                      src={service.imageUrl}
                      alt={service.title}
                      arrayPropName="services"
                      arrayIndex={i}
                      style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "bottom right" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    },
  },
};
