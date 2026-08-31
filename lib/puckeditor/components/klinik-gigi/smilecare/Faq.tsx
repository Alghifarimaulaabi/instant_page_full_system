// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Sparkles, ChevronDown, HelpCircle } from "lucide-react";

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
          className="py-16 md:py-24 bg-[#f8f9ff]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            {/* Heading */}
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00685f]/10 text-[#00685f] text-xs font-bold">
                <HelpCircle className="w-3.5 h-3.5" />
                <InlineText id={componentId} propName="badge" value={badge} tag="span" />
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#0b1c30] tracking-tight">
                <InlineText id={componentId} propName="heading" value={heading} tag="span" />
              </h2>
            </div>

            {/* Accordion FAQ List */}
            <div className="space-y-4">
              {faqs.map((faq: FaqItem, idx: number) => (
                <details
                  key={idx}
                  className="bg-white p-6 rounded-2xl shadow-xs border border-[#00685f]/10 group transition-all"
                  open={idx === 0}
                >
                  <summary className="font-extrabold text-base sm:text-lg cursor-pointer flex justify-between items-center text-[#0b1c30] list-none select-none">
                    <span>{faq.question}</span>
                    <span className="w-8 h-8 rounded-full bg-[#e5eeff] text-[#00685f] flex items-center justify-center shrink-0 ml-4 group-open:rotate-180 transition-transform">
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </summary>
                  <p className="mt-4 text-sm text-[#3d4947] leading-relaxed pt-3 border-t border-slate-100">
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
