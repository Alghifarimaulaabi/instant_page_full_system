"use client";
import React, { useState } from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";

// ==========================================================================
// AreasWeServe — heading + description + a self-contained zip-code coverage
// checker (editable coverage list) + a map image.
// ==========================================================================

type ZipEntry = {
  zip: string;
  area: string;
};

export type AreasWeServeProps = {
  heading: string;
  description: string;
  inputPlaceholder: string;
  successMessage: string;
  errorMessage: string;
  mapImageUrl: string;
  coverageZips: ZipEntry[];
};

export const contactComponents: Config["components"] = {
  AreasWeServe: {
    label: "Areas We Serve (Zip Checker + Map)",
    fields: {
      heading: { type: "text", label: "Heading" },
      description: { type: "textarea", label: "Description" },
      inputPlaceholder: { type: "text", label: "Input Placeholder" },
      successMessage: {
        type: "text",
        label: "Success Message (use {area} as placeholder)",
      },
      errorMessage: {
        type: "text",
        label: "Error Message (use {zip} as placeholder)",
      },
      mapImageUrl: imageField("Gambar Peta Area Layanan"),
      coverageZips: {
        type: "array",
        label: "Covered Zip Codes",
        arrayFields: {
          zip: { type: "text", label: "Zip Code" },
          area: { type: "text", label: "Area Name" },
        },
        getItemSummary: (item: ZipEntry) => item.zip || "Zip",
        defaultItemProps: { zip: "00000", area: "New Area" },
      },
    },
    defaultProps: {
      heading: "Areas we serve",
      description:
        "We offer both in-clinic visits and home service across several cities. Enter your zip code below to see if we cover your area.",
      inputPlaceholder: "Enter Zip code to check service",
      successMessage: "✓ Service is available in your area ({area})! Contact us to schedule a home visit.",
      errorMessage: "✗ The {zip} area is not yet covered by our Home Service. But you can still bring your pet directly to our clinic!",
      mapImageUrl: "/assets/map.png",
      coverageZips: [
        { zip: "14221", area: "Getzville, New York" },
        { zip: "90123", area: "BarkTown, California" },
        { zip: "10001", area: "Manhattan, New York" },
        { zip: "90210", area: "Beverly Hills, California" },
        { zip: "30301", area: "Atlanta, Georgia" },
        { zip: "12345", area: "Paw City, California" },
      ],
    },
    render: function AreasWeServeRender({
      heading = "",
      description = "",
      inputPlaceholder = "",
      successMessage = "",
      errorMessage = "",
      mapImageUrl = "",
      coverageZips = [],
      puck,
      id,
    }: Partial<AreasWeServeProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const [zipInput, setZipInput] = useState("");
      const [result, setResult] = useState<{ status: "success" | "error"; message: string } | null>(null);

      const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const value = zipInput.trim();
        if (!value) return;

        const match = coverageZips.find((entry) => entry.zip === value);
        if (match) {
          setResult({ status: "success", message: successMessage.replace("{area}", match.area) });
        } else {
          setResult({ status: "error", message: errorMessage.replace("{zip}", value) });
        }

        window.setTimeout(() => setResult(null), 8000);
      };

      return (
        <section className="map-section" id="map-section">
          <div className="map-header">
            <InlineText id={componentId} propName="heading" value={heading} tag="h2" />
            <InlineText id={componentId} propName="description" value={description} tag="p" multiline />
          </div>

          <div className="zip-check-container">
            <form className="zip-form" onSubmit={handleSubmit}>
              <input
                type="text"
                value={zipInput}
                onChange={(e) => setZipInput(e.target.value)}
                placeholder={inputPlaceholder}
                required
              />
              <button type="submit" className="zip-submit-btn" aria-label="Search">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </form>
            <div className={`zip-result-message${result ? ` ${result.status}` : ""}`}>
              {result?.message}
            </div>
          </div>

          <div className="map-image-wrapper">
            <InlineImage
              id={componentId}
              propName="mapImageUrl"
              src={mapImageUrl}
              alt="Service area map"
              className="map-bg-image"
            />
          </div>
        </section>
      );
    },
  },
};

