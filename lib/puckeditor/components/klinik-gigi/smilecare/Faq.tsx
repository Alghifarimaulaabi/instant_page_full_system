// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { ChevronDown, HelpCircle } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

export type SmilecareFaqProps = {
  badge: string;
  heading: string;
  faqs: FaqItem[];
};

export const faqComponents: Config["components"] = {
  Smilecare_Faq: {
    label: "🦷 FAQ Tanya Jawab (SmileCare)",
    fields: {
      badge: { type: "text", label: "Badge Tag" },
      heading: { type: "text", label: "Judul Utama" },
      faqs: {
        type: "array",
        label: "Daftar Pertanyaan & Jawaban",
        arrayFields: {
          question: { type: "text", label: "Pertanyaan" },
          answer: { type: "textarea", label: "Jawaban Lengkap" },
        },
        getItemSummary: (item: FaqItem) => item.question || "FAQ Item",
        defaultItemProps: {
          question: "Pertanyaan baru seputar perawatan gigi?",
          answer: "Jawaban penjelasan dokter gigi yang informatif dan menenangkan pasien.",
        },
      },
    },
    defaultProps: {
      badge: "Got Questions?",
      heading: "Frequently Asked Questions",
      faqs: [
        {
          question: "How often should I visit the dentist?",
          answer:
            "We recommend visiting for a routine checkup and cleaning every six months. However, your specific needs may require more frequent visits depending on your oral health and treatment plan.",
        },
        {
          question: "Do you accept dental insurance & installment plans?",
          answer:
            "Yes, we accept most major dental insurance plans as well as flexible 0% installment options for orthodontic braces and cosmetic veneers. Contact our team to verify coverage.",
        },
        {
          question: "What should I do in a dental emergency?",
          answer:
            "In case of a dental emergency, such as severe pain, bleeding, or a knocked-out tooth, please reach our emergency hotline immediately via WhatsApp. We reserve daily priority slots for urgent care.",
        },
      ],
    },
    render: ({
      badge,
      heading,
      faqs = [],
      puck,
      id,
    }: any) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="faq"
          className="py-16 md:py-24"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            backgroundColor: "var(--sc-bg, #f8f9ff)",
            paddingTop: "4rem",
            paddingBottom: "5rem",
          }}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            {/* Heading */}
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3" style={{ textAlign: "center", maxWidth: "42rem", margin: "0 auto 3.5rem auto" }}>
              <div
                className="sc-badge inline-flex items-center gap-1.5"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  backgroundColor: "var(--sc-primary-light, #e5eeff)",
                  color: "var(--sc-primary, #00685f)",
                  padding: "0.375rem 1rem",
                  borderRadius: "9999px",
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  marginBottom: "0.75rem",
                }}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <InlineText id={componentId} propName="badge" value={badge} tag="span" />
              </div>
              <h2
                className="sc-section-title text-2xl sm:text-4xl font-black tracking-tight"
                style={{ color: "var(--sc-text, #0b1c30)", fontWeight: 900, margin: "0" }}
              >
                <InlineText id={componentId} propName="heading" value={heading} tag="span" />
              </h2>
            </div>

            {/* Accordion FAQ List */}
            <div className="space-y-4" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {faqs.map((faq: FaqItem, idx: number) => (
                <details
                  key={idx}
                  className="rounded-2xl shadow-xs group transition-all"
                  style={{
                    backgroundColor: "var(--sc-card-bg, #ffffff)",
                    padding: "1.5rem",
                    borderRadius: "1rem",
                    border: "1px solid var(--sc-border, rgba(0,104,95,0.12))",
                  }}
                  open={idx === 0}
                >
                  <summary
                    className="font-extrabold text-base sm:text-lg cursor-pointer flex justify-between items-center list-none select-none"
                    style={{
                      color: "var(--sc-text, #0b1c30)",
                      fontWeight: 800,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span>{faq.question}</span>
                    <span
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 ml-4 transition-transform"
                      style={{
                        width: "2rem",
                        height: "2rem",
                        borderRadius: "9999px",
                        backgroundColor: "var(--sc-primary-light, #e5eeff)",
                        color: "var(--sc-primary, #00685f)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </summary>
                  <p
                    className="mt-4 text-sm leading-relaxed pt-3 border-t"
                    style={{
                      color: "var(--sc-text-variant, #3d4947)",
                      borderColor: "var(--sc-border, rgba(0,104,95,0.12))",
                      marginTop: "1rem",
                      paddingTop: "0.75rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      );
    },
  },
};
