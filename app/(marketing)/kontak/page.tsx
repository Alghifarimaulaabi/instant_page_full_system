"use client";

import React, { useState } from "react";

export default function ContactPage() {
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
    <main id="top">
      {/* ── HERO ── */}
      <section className="info-hero">
        <div className="container info-hero-inner reveal">
          <span className="eyebrow">Hubungi Kami</span>
          <h1>Ada pertanyaan? Kami siap membantu.</h1>
          <p>Tim Instan[page] siap membantu Anda membangun landing page yang sukses untuk bisnis Anda.</p>
        </div>
      </section>

      {/* ── CONTENT ── */}
      <section className="section info-section">
        <div className="container info-layout">
          <aside className="info-sidebar reveal">
            <span className="info-sidebar-label">Kontak Langsung</span>
            <div style={{ marginTop: "12px", display: "grid", gap: "16px", fontSize: "14px", color: "var(--muted)" }}>
              <div>
                <strong style={{ display: "block", color: "var(--ink)" }}>Email</strong>
                support@instan.page
              </div>
              <div>
                <strong style={{ display: "block", color: "var(--ink)" }}>WhatsApp</strong>
                +62 812-3456-7890
              </div>
              <div>
                <strong style={{ display: "block", color: "var(--ink)" }}>Jam Operasional</strong>
                Senin - Jumat: 09:00 - 18:00 WIB
              </div>
            </div>
          </aside>

          <article className="info-content info-document">
            <section className="info-card reveal">
              <span className="info-number">01</span>
              <h2>Kirim Pesan</h2>
              <p>Isi formulir di bawah ini dan tim kami akan merespons dalam waktu 1x24 jam kerja.</p>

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
                  ✓ Pesan Anda telah terkirim! Tim kami akan segera menghubungi Anda.
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: "grid", gap: "16px", marginTop: "24px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "13px", fontWeight: 700, marginBottom: "6px" }}>
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Nama Anda"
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
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@bisnis.com"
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
                    Subjek
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Subjek pertanyaan"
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
                    Pesan
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tuliskan pertanyaan atau kebutuhan Anda..."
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
                    {status === "sending" ? "Mengirim..." : "Kirim Pesan →"}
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
