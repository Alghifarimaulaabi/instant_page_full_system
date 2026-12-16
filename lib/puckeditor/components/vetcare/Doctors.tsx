"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";

// ==========================================================================
// DoctorsGrid — section badge + heading, grid of doctor/service cards.
// ==========================================================================

type Doctor = { name: string; description: string; imageUrl: string };

export type DoctorsGridProps = {
  badge: string;
  headingMain: string;
  headingMuted: string;
  doctors: Doctor[];
};

export const doctorsComponents: Config["components"] = {
  DoctorsGrid: {
    label: "Doctors / Service Cards",
    fields: {
      badge: { type: "text", label: "Section Badge" },
      headingMain: { type: "text", label: "Heading (bold part)" },
      headingMuted: { type: "text", label: "Heading (muted part)" },
      doctors: {
        type: "array",
        label: "Doctors",
        arrayFields: {
          name: { type: "text", label: "Name" },
          description: { type: "textarea", label: "Description" },
          imageUrl: imageField("Foto Dokter"),
        },
        getItemSummary: (item: Doctor) => item.name || "Doctor",
        defaultItemProps: {
          name: "Dr. Name",
          description: "Short description of the doctor's specialty.",
          imageUrl: "/assets/doctor_risa.jpg",
        },
        max: 6,
      },
    },
    defaultProps: {
      badge: "[ Our Professional ]",
      headingMain: "Better health start with",
      headingMuted: "better doctor",
      doctors: [
        {
          name: "Dr. Risa",
          description: "Dedicated veterinary care specialist committed to preventive health and compassionate treatments.",
          imageUrl: "/assets/doctor_risa.jpg",
        },
        {
          name: "Dr. Josh",
          description: "Experienced veterinary surgeon focusing on advanced diagnostics and complex procedures.",
          imageUrl: "/assets/doctor_josh.jpg",
        },
        {
          name: "Dr. Ken",
          description: "Expert in animal wellness, nutrition plans, and routine healthcare monitoring.",
          imageUrl: "/assets/doctor_ken.jpg",
        },
      ],
    },
    render: ({
      badge = "",
      headingMain = "",
      headingMuted = "",
      doctors = [],
      puck,
      id,
    }: Partial<DoctorsGridProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;
      return (
        <section className="doctors-section container" id="service">
          <InlineText id={componentId} propName="badge" value={badge} tag="div" className="section-badge" />
          <h2 className="section-heading">
            <InlineText id={componentId} propName="headingMain" value={headingMain} tag="span" /> <InlineText id={componentId} propName="headingMuted" value={headingMuted} tag="span" className="muted-text" />
          </h2>

          <div className="doctors-grid">
            {doctors.map((d, i) => (
              <div className="doctor-card" key={i}>
                <div className="doctor-img-wrapper">
                  <InlineImage
                    id={componentId}
                    propName="imageUrl"
                    src={d.imageUrl}
                    alt={d.name}
                    arrayPropName="doctors"
                    arrayIndex={i}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <h3 className="doctor-name">{d.name}</h3>
                <p className="doctor-desc">{d.description}</p>
              </div>
            ))}
          </div>
        </section>
      );
    },
  },
};
