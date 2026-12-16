"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";

// ==========================================================================
// WhyUsList — sticky heading on the left, numbered list of reasons on the
// right. Matches the original "why-us-section" layout.
// ==========================================================================

type WhyItem = {
  title: string;
  description: string;
};

export type WhyUsListProps = {
  heading: string;
  items: WhyItem[];
};

export const whyUsComponents: Config["components"] = {
  WhyUsList: {
    label: "Why Us (Numbered List)",
    fields: {
      heading: { type: "text", label: "Section Heading" },
      items: {
        type: "array",
        label: "Reasons",
        arrayFields: {
          title: { type: "text", label: "Title" },
          description: { type: "textarea", label: "Description" },
        },
        getItemSummary: (item: WhyItem) => item.title || "Reason",
        defaultItemProps: { title: "New Reason", description: "" },
        max: 6,
      },
    },
    defaultProps: {
      heading: "Why us?",
      items: [
        {
          title: "Tailored Approach to Each Pet",
          description:
            "Every pet is different, so every treatment plan is too. We take the time to understand your pet's breed, age, and temperament before recommending any care.",
        },
        {
          title: "Ease and Convenience for Pet Owners",
          description:
            "Book a visit online in minutes, choose a home visit or clinic appointment, and get reminders so you never miss a checkup.",
        },
        {
          title: "Comprehensive Care and Expert Advice",
          description:
            "Our licensed veterinarians cover everything from vaccinations to surgery, and are always ready to answer your questions before and after every visit.",
        },
        {
          title: "State-of-the-Art Equipment and Advanced Techniques",
          description:
            "From digital X-rays to in-house lab testing, our clinic is equipped to diagnose and treat your pet quickly and accurately.",
        },
      ],
    },
    render: ({ heading = "", items = [], puck, id }: Partial<WhyUsListProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;
      return (
        <section className="why-us-section" id="why-us">
          <div className="why-us-container">
            <div className="why-us-left">
              <InlineText id={componentId} propName="heading" value={heading} tag="h2" />
            </div>
            <div className="why-us-right">
              {items.map((item, i) => (
                <div className="why-item" key={i}>
                  <span className="why-number">{String(i + 1).padStart(2, "0")}</span>
                  <div className="why-text">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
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

