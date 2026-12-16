"use client";
import React, { useRef } from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";

// ==========================================================================
// DoctorsSlider — heading + prev/next controls + a horizontally scrollable
// row of doctor cards. Uses native scroll-snap instead of the original
// transform-based JS slider, so it needs no external script.
// ==========================================================================

type DoctorItem = {
  name: string;
  description: string;
  imageUrl: string;
};

export type DoctorsSliderProps = {
  heading: string;
  doctors: DoctorItem[];
};

export const doctorsComponents: Config["components"] = {
  DoctorsSlider: {
    label: "Professionals / Doctors Slider",
    fields: {
      heading: { type: "text", label: "Section Heading" },
      doctors: {
        type: "array",
        label: "Doctors",
        arrayFields: {
          name: { type: "text", label: "Name" },
          description: { type: "textarea", label: "Short Description" },
          imageUrl: imageField("Foto Dokter"),
        },
        getItemSummary: (item: DoctorItem) => item.name || "Doctor",
        defaultItemProps: { name: "Dr. New", description: "", imageUrl: "" },
        max: 12,
      },
    },
    defaultProps: {
      heading: "Professionals",
      doctors: [
        { name: "Dr. Reina", description: "Neurology specialist with a gentle touch for anxious patients.", imageUrl: "/assets/dr_reina.png" },
        { name: "Dr. Joseph", description: "Ophthalmology expert helping pets see clearly at every age.", imageUrl: "/assets/dr_joseph.png" },
        { name: "Dr. Lukas", description: "Skilled surgeon focused on fast, low-stress recoveries.", imageUrl: "/assets/dr_lukas.png" },
        { name: "Dr. Windy", description: "Friendly consultant who takes time to answer every question.", imageUrl: "/assets/dr_Windy.png" },
        { name: "Dr. Adrian", description: "Cardiology specialist dedicated to keeping every heartbeat healthy.", imageUrl: "/assets/dr_adrian.png" },
        { name: "Dr. Hana", description: "General practitioner covering wellness checkups and nutrition plans.", imageUrl: "/assets/dr_hana.png" },
      ],
    },
    render: function DoctorsSliderRender({ heading = "", doctors = [], puck, id }: Partial<DoctorsSliderProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const trackRef = useRef<HTMLDivElement>(null);
      const componentId = id || puck?.id;

      const scrollByCard = (direction: 1 | -1) => {
        const track = trackRef.current;
        if (!track) return;
        const card = track.querySelector<HTMLElement>(".doctor-card");
        const cardWidth = card ? card.getBoundingClientRect().width + 24 : 300;
        track.scrollBy({ left: direction * cardWidth, behavior: "smooth" });
      };

      return (
        <section className="professionals-section" id="professionals">
          <div className="professionals-container">
            <div className="professionals-header">
              <InlineText id={componentId} propName="heading" value={heading} tag="h2" />
              <div className="slider-controls">
                <button className="slider-btn btn-prev" aria-label="Previous" onClick={() => scrollByCard(-1)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="19" y1="12" x2="5" y2="12"></line>
                    <polyline points="12 19 5 12 12 5"></polyline>
                  </svg>
                </button>
                <button className="slider-btn btn-next" aria-label="Next" onClick={() => scrollByCard(1)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
              </div>
            </div>

            <div className="doctors-slider-viewport">
              <div className="doctors-grid" ref={trackRef} style={{ overflowX: "auto", scrollSnapType: "x mandatory" }}>
                {doctors.map((doctor, i) => (
                  <div className="doctor-card" key={i} style={{ scrollSnapAlign: "start" }}>
                    <div className="doctor-img-wrapper">
                      <InlineImage
                        id={componentId}
                        propName="imageUrl"
                        src={doctor.imageUrl}
                        alt={doctor.name}
                        arrayPropName="doctors"
                        arrayIndex={i}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                    <h3>{doctor.name}</h3>
                    <p>{doctor.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};
