"use client";

import type { Config } from "@puckeditor/core";
import { useState } from "react";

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
    render: ({ title, description, buttonText, successMessage }) => {
      const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
      const [errorMsg, setErrorMsg] = useState("");

      const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("loading");
        
        const formData = new FormData(e.currentTarget);
        
        // This is a bit tricky: in a real Puck component rendered on the public page, 
        // we need the siteId. We can inject siteId globally or extract it from window path,
        // but it's easier to grab it from a global variable set by the page renderer,
        // or just let the API infer it if possible. Let's assume we can get it.
        // Actually, for the public site, the best way is to fetch the siteId.
        // But for this component, we can just POST to /api/leads and the API could infer
        // it from the slug/domain. However, our API needs siteId.
        // Let's just try to extract it from the DOM if we rendered a meta tag.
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
              siteId: siteId || "00000000-0000-0000-0000-000000000000", // Fallback for editor mode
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
        <section className="py-16 px-4 md:px-8 bg-white" id="contact-form">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
            <p className="text-gray-600">{description}</p>
          </div>
          
          <div className="max-w-xl mx-auto bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100">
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
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap *</label>
                  <input type="text" id="name" name="name" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow" placeholder="Masukkan nama Anda" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Nomor WhatsApp *</label>
                  <input type="tel" id="phone" name="phone" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow" placeholder="Contoh: 08123456789" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Pesan (Opsional)</label>
                  <textarea id="message" name="message" rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow" placeholder="Ada yang bisa kami bantu?"></textarea>
                </div>
                
                {status === "error" && (
                  <div className="text-red-500 text-sm font-medium p-3 bg-red-50 rounded-lg border border-red-100">
                    {errorMsg}
                  </div>
                )}
                
                <button 
                  type="submit" 
                  disabled={status === "loading"}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-sm disabled:opacity-70 flex justify-center items-center"
                >
                  {status === "loading" ? "Mengirim..." : buttonText}
                </button>
              </form>
            )}
          </div>
        </section>
      );
    },
  },
};
