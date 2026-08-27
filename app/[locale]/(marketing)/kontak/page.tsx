"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";

export default function ContactPage() {
  const t = useTranslations("ContactPage");
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1000);
  };

  return (
    <main id="top" className="info-page">
      {/* ── HERO ── */}
      <section className="info-hero">
        <div className="container info-hero-inner reveal">
          <span className="eyebrow">{t("heroEyebrow")}</span>
          <h1>{t("heroTitle")}</h1>
          <p>{t("heroCopy")}</p>
        </div>
      </section>

      {/* ── CONTENT ── */}
      <section className="section info-section">
        <div className="container info-layout">
          <aside className="info-sidebar reveal">
            <span className="info-sidebar-label">{t("sidebarLabel")}</span>
            <div style={{ marginTop: "12px", display: "grid", gap: "16px", fontSize: "14px", color: "var(--muted)" }}>
              <div>
                <strong style={{ display: "block", color: "var(--ink)" }}>{t("emailLabel")}</strong>
                support@instan.page
              </div>
              <div>
                <strong style={{ display: "block", color: "var(--ink)" }}>{t("whatsappLabel")}</strong>
                +62 812-3456-7890
              </div>
              <div>
                <strong style={{ display: "block", color: "var(--ink)" }}>{t("hoursLabel")}</strong>
                {t("hoursValue")}
              </div>
            </div>
          </aside>

          <article className="info-content info-document">
            <section className="info-card reveal">
              <span className="info-number">{t("formStep")}</span>
              <h2>{t("formTitle")}</h2>
              <p>{t("formCopy")}</p>

              {status === "success" && (
                <div
                  style={{
                    padding: "16px",
                    borderRadius: "12px",
                    background: "var(--accent-soft)",
                    color: "var(--ink)",
                    fontWeight: 600,
                    margin: "20px 0",
                  }}
                >
                  {t("successMessage")}
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: "grid", gap: "16px", marginTop: "24px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "13px", fontWeight: 700, marginBottom: "6px" }}>
                      {t("fieldName")}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t("placeholderName")}
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        borderRadius: "12px",
                        border: "1px solid var(--line)",
                        background: "var(--surface)",
                        color: "var(--ink)",
                        fontSize: "14px",
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "13px", fontWeight: 700, marginBottom: "6px" }}>
                      {t("fieldEmail")}
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={t("placeholderEmail")}
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        borderRadius: "12px",
                        border: "1px solid var(--line)",
                        background: "var(--surface)",
                        color: "var(--ink)",
                        fontSize: "14px",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 700, marginBottom: "6px" }}>
                    {t("fieldSubject")}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder={t("placeholderSubject")}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: "12px",
                      border: "1px solid var(--line)",
                      background: "var(--surface)",
                      color: "var(--ink)",
                      fontSize: "14px",
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 700, marginBottom: "6px" }}>
                    {t("fieldMessage")}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t("placeholderMessage")}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: "12px",
                      border: "1px solid var(--line)",
                      background: "var(--surface)",
                      color: "var(--ink)",
                      fontSize: "14px",
                      fontFamily: "inherit",
                    }}
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn btn-primary"
                    style={{ minWidth: "160px" }}
                  >
                    {status === "sending" ? t("btnSending") : t("btnSubmit")}
                  </button>
                </div>
              </form>
            </section>
          </article>
        </div>
      </section>
    </main>
  );
}

