"use client";

import type { Config } from "@puckeditor/core";
import { useState } from "react";
import { InlineText } from "@/lib/puckeditor/InlineText";

export type FormProps = {
  title: string;
  description: string;
  buttonText: string;
  successMessage: string;
};

export const formSections: Config["components"] = {
  LeadForm: {
    fields: {
      title: { type: "text", label: "Title" },
      description: { type: "textarea", label: "Description" },
      buttonText: { type: "text", label: "Button Text" },
      successMessage: { type: "text", label: "Success Message" },
    },
    defaultProps: {
      title: "Hubungi Kami",
      description: "Tinggalkan pesan dan kami akan segera menghubungi Anda.",
      buttonText: "Kirim Pesan",
      successMessage: "Terima kasih! Pesan Anda telah terkirim.",
    },
    render: ({ title, description, buttonText, successMessage, puck, id }: any) => {
      const componentId = id || puck?.id;
      const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
      const [errorMsg, setErrorMsg] = useState("");

      const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("loading");
        
        const formData = new FormData(e.currentTarget);
        
        let siteId = "";
        const metaTag = document.querySelector('meta[name="site-id"]');
        if (metaTag) {
          siteId = metaTag.getAttribute("content") || "";
        }

        try {
          const res = await fetch("/api/leads", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              siteId: siteId || "00000000-0000-0000-0000-000000000000",
              name: formData.get("name"),
              phone: formData.get("phone"),
              message: formData.get("message"),
            }),
          });
          
          if (res.ok) {
            setStatus("success");
            (e.target as HTMLFormElement).reset();
          } else {
            const data = await res.json();
            setStatus("error");
            setErrorMsg(data.error?.message || "Gagal mengirim pesan.");
          }
        } catch (err) {
          setStatus("error");
          setErrorMsg("Terjadi kesalahan jaringan.");
        }
      };

      return (
        <section
          className="py-16 px-4 md:px-8"
          id="contact-form"
          style={{
            backgroundColor: "var(--color-bg, var(--sc-bg, var(--mode-bg, var(--lm-bg, var(--bg-cream, #ffffff)))))",
            color: "var(--color-text, var(--sc-text, var(--mode-text, var(--lm-cream, var(--dark-brown, #111827)))))",
          }}
        >
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2
              className="text-3xl font-bold mb-4"
              style={{
                color: "var(--color-text, var(--sc-text, var(--mode-text, var(--lm-cream, var(--dark-brown, #111827)))))",
              }}
            >
              <InlineText id={componentId} propName="title" value={title} tag="span" />
            </h2>
            <p
              style={{
                color: "var(--color-muted, var(--sc-text-variant, var(--mode-text-muted, var(--lm-cream-muted, #4b5563))))",
              }}
            >
              <InlineText id={componentId} propName="description" value={description} tag="span" multiline />
            </p>
          </div>
          
          <div
            className="max-w-xl mx-auto p-8 rounded-2xl shadow-sm border"
            style={{
              backgroundColor: "var(--color-card-bg, var(--sc-card-bg, var(--mode-surface, var(--lm-surface, #ffffff))))",
              borderColor: "var(--color-border, var(--sc-border, var(--mode-border, var(--lm-border, #e5e7eb))))",
            }}
          >
            {status === "success" ? (
              <div className="bg-emerald-50 text-emerald-700 p-6 rounded-xl text-center border border-emerald-100">
                <div className="text-4xl mb-4">✨</div>
                <h3 className="font-bold text-lg mb-2">Berhasil!</h3>
                <p>{successMessage}</p>
                <button 
                  onClick={() => setStatus("idle")} 
                  className="mt-6 text-emerald-600 font-medium hover:underline text-sm"
                >
                  Kirim pesan lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-1"
                    style={{
                      color: "var(--color-text, var(--sc-text, var(--mode-text, var(--lm-cream, #374151))))",
                    }}
                  >
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-2 border rounded-lg outline-none transition-shadow"
                    style={{
                      backgroundColor: "var(--color-bg, var(--sc-bg-alt, var(--mode-bg, #ffffff)))",
                      borderColor: "var(--color-border, var(--sc-border, var(--mode-border, #d1d5db)))",
                      color: "var(--color-text, var(--sc-text, var(--mode-text, #111827)))",
                    }}
                    placeholder="Masukkan nama Anda"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium mb-1"
                    style={{
                      color: "var(--color-text, var(--sc-text, var(--mode-text, var(--lm-cream, #374151))))",
                    }}
                  >
                    Nomor WhatsApp *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-4 py-2 border rounded-lg outline-none transition-shadow"
                    style={{
                      backgroundColor: "var(--color-bg, var(--sc-bg-alt, var(--mode-bg, #ffffff)))",
                      borderColor: "var(--color-border, var(--sc-border, var(--mode-border, #d1d5db)))",
                      color: "var(--color-text, var(--sc-text, var(--mode-text, #111827)))",
                    }}
                    placeholder="Contoh: 08123456789"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-1"
                    style={{
                      color: "var(--color-text, var(--sc-text, var(--mode-text, var(--lm-cream, #374151))))",
                    }}
                  >
                    Pesan (Opsional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-4 py-2 border rounded-lg outline-none transition-shadow"
                    style={{
                      backgroundColor: "var(--color-bg, var(--sc-bg-alt, var(--mode-bg, #ffffff)))",
                      borderColor: "var(--color-border, var(--sc-border, var(--mode-border, #d1d5db)))",
                      color: "var(--color-text, var(--sc-text, var(--mode-text, #111827)))",
                    }}
                    placeholder="Ada yang bisa kami bantu?"
                  />
                </div>
                
                {status === "error" && (
                  <div className="text-red-500 text-sm font-medium p-3 bg-red-50 rounded-lg border border-red-100">
                    {errorMsg}
                  </div>
                )}
                
                <button 
                  type="submit" 
                  disabled={status === "loading"}
                  className="w-full py-3 font-semibold rounded-lg shadow transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
                  style={{
                    backgroundColor: "var(--color-primary, var(--sc-primary, var(--mode-primary, var(--lm-gold, var(--primary-gold, var(--primary-orange, var(--color-sage, #10b981)))))))",
                    color: "var(--color-button-text, #ffffff)",
                  }}
                >
                  {status === "loading" ? "Mengirim..." : (
                    <InlineText id={componentId} propName="buttonText" value={buttonText} tag="span" />
                  )}
                </button>
              </form>
            )}
          </div>
        </section>
      );
    },
  },
};


