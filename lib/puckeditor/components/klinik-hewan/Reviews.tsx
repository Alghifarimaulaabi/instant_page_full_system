"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";

// ==========================================================================
// ReviewsSection — decorative side image + heading + a repeatable grid of
// review cards (rating, quote, avatar, name, role).
// ==========================================================================

type ReviewItem = {
  rating: number;
  text: string;
  avatarUrl: string;
  name: string;
  role: string;
};

export type ReviewsSectionProps = {
  sideImageUrl: string;
  title: string;
  subtitle: string;
  reviews: ReviewItem[];
};

const Star = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
  </svg>
);

export const reviewsComponents: Config["components"] = {
  ReviewsSection: {
    label: "Reviews",
    fields: {
      sideImageUrl: imageField("Gambar Ilustrasi Samping"),
      title: { type: "text", label: "Title" },
      subtitle: { type: "textarea", label: "Subtitle" },
      reviews: {
        type: "array",
        label: "Review Cards",
        arrayFields: {
          rating: {
            type: "select",
            label: "Star Rating",
            options: [
              { label: "5 stars", value: 5 },
              { label: "4 stars", value: 4 },
              { label: "3 stars", value: 3 },
            ],
          },
          text: { type: "textarea", label: "Review Text" },
          avatarUrl: imageField("Foto Avatar Reviewer"),
          name: { type: "text", label: "Reviewer Name" },
          role: { type: "text", label: "Reviewer Role / Location" },
        },
        getItemSummary: (item: ReviewItem) => item.name || "Review",
        defaultItemProps: {
          rating: 5,
          text: "",
          avatarUrl: "",
          name: "New Reviewer",
          role: "",
        },
        max: 6,
      },
    },
    defaultProps: {
      sideImageUrl: "/assets/reviews_dogs.png",
      title: "Happy pets, happier people",
      subtitle:
        "See why thousands of pet owners trust us with the care of their furry, feathered, and scaled family members.",
      reviews: [
        {
          rating: 5,
          text: "The vet noticed my dog's limp within minutes and had a treatment plan ready the same day. Genuinely caring staff from check-in to check-out.",
          avatarUrl: "/assets/avatar1.png",
          name: "Daniel Corg",
          role: "Dog owner from Austin",
        },
        {
          rating: 5,
          text: "Booking a home visit was so easy, and my cat barely noticed she was being examined. This is exactly the kind of stress-free care we needed.",
          avatarUrl: "/assets/avatar2.png",
          name: "Maria Fields",
          role: "Cat owner from Getzville",
        },
        {
          rating: 5,
          text: "Our rabbit needed surgery and the team walked us through every step beforehand. Recovery went smoothly and the follow-up calls meant a lot.",
          avatarUrl: "/assets/avatar3.png",
          name: "Priya Shah",
          role: "Rabbit owner from Manhattan",
        },
      ],
    },
    render: ({ sideImageUrl = "", title = "", subtitle = "", reviews = [], puck, id }: Partial<ReviewsSectionProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;
      return (
        <section className="reviews-section" id="reviews">
          <div className="reviews-wrapper">
            <div className="reviews-dogs-container">
              <InlineImage
                id={componentId}
                propName="sideImageUrl"
                src={sideImageUrl}
                alt="Reviews illustration"
                className="reviews-dogs-img"
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
            <div className="reviews-card-container">
              <InlineText id={componentId} propName="title" value={title} tag="h2" className="reviews-title" />
              <InlineText id={componentId} propName="subtitle" value={subtitle} tag="p" className="reviews-subtitle" multiline />

              <div className="reviews-grid">
                {reviews.map((review, i) => (
                  <div className="review-item-card" key={i}>
                    <div className="stars">
                      {Array.from({ length: review.rating }).map((_, s) => (
                        <Star key={s} />
                      ))}
                    </div>
                    <p className="review-text">{review.text}</p>
                    <div className="reviewer-info">
                      <InlineImage
                        id={componentId}
                        propName="avatarUrl"
                        arrayPropName="reviews"
                        arrayIndex={i}
                        src={review.avatarUrl}
                        alt={review.name}
                        className="reviewer-avatar"
                        style={{ width: 60, height: 60, borderRadius: "50%" }}
                      />
                      <div className="reviewer-details">
                        <h4>{review.name}</h4>
                        <p>{review.role}</p>
                      </div>
                    </div>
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

