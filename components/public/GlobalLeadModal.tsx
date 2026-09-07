"use client";

import { useEffect, useState } from "react";

export default function GlobalLeadModal({ siteId }: { siteId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [formOpenTime, setFormOpenTime] = useState<number>(0);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setFormOpenTime(Date.now());
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      if (
        target.closest(
          ".open-booking-modal, .btn-book-now, .btn-hero-cta, .btn-book-consult, .btn-contact-us, [href='#book'], [href='#booking'], [href='#appointment'], [href='#reservation'], [href='#contact-btn']"
        ) ||
        target.classList.contains("open-booking-modal")
      ) {
        e.preventDefault();
        handleOpen();
      }
    };

    window.addEventListener("open-global-lead-modal", handleOpen);
    document.addEventListener("click", handleClick);
    return () => {
      window.removeEventListener("open-global-lead-modal", handleOpen);
      document.removeEventListener("click", handleClick);
    };
  }, []);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    const formData = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siteId,
          name: formData.get("name"),
          phone: formData.get("phone"),
          message: formData.get("message"),
          _hp: formData.get("_hp"),
          _ts: formOpenTime,
        }),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        const data = await res.json();
        setStatus("error");
        setErrorMsg(data.error?.message || "Gagal mengirim pesan.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Terjadi kesalahan jaringan.");
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setStatus("idle");
    setErrorMsg("");
  };

  return (
    <>
      <style>{`
        @keyframes glm-in {
          from { opacity: 0; transform: scale(0.95) translateY(16px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes glm-spin {
          to { transform: rotate(360deg); }
        }
        .glm-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          background: rgba(0,0,0,0.65);
          backdrop-filter: blur(5px);
          padding: 0;
        }
        @media (min-width: 640px) {
          .glm-overlay {
            align-items: center;
            padding: 16px;
          }
        }
        .glm-sheet {
          width: 100%;
          max-width: 480px;
          background: #ffffff;
          border-radius: 24px 24px 0 0;
          box-shadow: 0 -8px 60px rgba(0,0,0,0.25);
          animation: glm-in 0.22s cubic-bezier(.4,0,.2,1);
          max-height: 96dvh;
          overflow-y: auto;
          overscroll-behavior: contain;
          position: relative;
        }
        @media (min-width: 640px) {
          .glm-sheet {
            border-radius: 24px;
            box-shadow: 0 24px 80px rgba(0,0,0,0.28);
            max-height: 92vh;
          }
        }
        .glm-header {
          background: #059669;
          padding: 20px 20px 18px;
          position: relative;
        }
        @media (min-width: 640px) {
          .glm-header { padding: 24px 24px 20px; }
        }
        .glm-close {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 30px;
          height: 30px;
          border-radius: 8px;
          border: none;
          background: rgba(255,255,255,0.2);
          color: #fff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s;
        }
        .glm-close:hover { background: rgba(255,255,255,0.35); }
        .glm-body { padding: 20px 20px 24px; }
        @media (min-width: 640px) { .glm-body { padding: 24px 24px 28px; } }
        .glm-label {
          display: block;
          font-size: 11px;
          font-weight: 700;
          color: #374151;
          margin-bottom: 6px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .glm-input-wrap { position: relative; }
        .glm-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 15px;
          pointer-events: none;
          line-height: 1;
        }
        .glm-input {
          width: 100%;
          box-sizing: border-box;
          padding: 11px 12px 11px 38px;
          border: 1.5px solid #e5e7eb;
          border-radius: 12px;
          font-size: 14px;
          color: #111827;
          background: #f9fafb;
          outline: none;
          font-family: inherit;
          transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
        }
        .glm-input:focus {
          border-color: #10b981;
          box-shadow: 0 0 0 3px rgba(16,185,129,0.13);
          background: #ffffff;
        }
        .glm-textarea {
          width: 100%;
          box-sizing: border-box;
          padding: 11px 12px;
          border: 1.5px solid #e5e7eb;
          border-radius: 12px;
          font-size: 14px;
          color: #111827;
          background: #f9fafb;
          outline: none;
          font-family: inherit;
          resize: vertical;
          min-height: 80px;
          transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
        }
        .glm-textarea:focus {
          border-color: #10b981;
          box-shadow: 0 0 0 3px rgba(16,185,129,0.13);
          background: #ffffff;
        }
        .glm-btn {
          width: 100%;
          padding: 13px;
          background: #059669;
          color: #ffffff;
          border: none;
          border-radius: 14px;
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 2px 12px rgba(5,150,105,0.18);
          transition: opacity 0.15s, box-shadow 0.15s;
          font-family: inherit;
          letter-spacing: 0.01em;
        }
        .glm-btn:disabled {
          background: #9ca3af;
          box-shadow: none;
          cursor: not-allowed;
        }
        .glm-btn:not(:disabled):hover { opacity: 0.92; }
        .glm-spin { animation: glm-spin 0.8s linear infinite; }
        .glm-drag-handle {
          width: 36px;
          height: 4px;
          background: #d1d5db;
          border-radius: 99px;
          margin: 10px auto 0;
        }
        @media (min-width: 640px) { .glm-drag-handle { display: none; } }
      `}</style>

      <div className="glm-overlay" onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}>
        <div className="glm-sheet" role="dialog" aria-modal="true" aria-label="Formulir Kontak">
          {/* Mobile drag handle */}
          <div className="glm-drag-handle" />

          {/* Header */}
          <div className="glm-header">
            <button className="glm-close" onClick={handleClose} aria-label="Tutup">
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 42, height: 42, borderRadius: 12,
                background: "rgba(255,255,255,0.15)",
                display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 20, flexShrink: 0,
              }}>💬</div>
              <div>
                <h2 style={{ margin: 0, color: "#fff", fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em" }}>
                  Hubungi Kami
                </h2>
                <p style={{ margin: 0, color: "rgba(255,255,255,0.8)", fontSize: 12, marginTop: 3 }}>
                  Kami akan segera merespons pesan Anda
                </p>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="glm-body">
            {status === "success" ? (
              <div style={{ textAlign: "center", padding: "16px 0 8px" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
                <h3 style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 800, color: "#059669" }}>
                  Pesan Terkirim!
                </h3>
                <p style={{ margin: "0 0 24px", color: "#6b7280", fontSize: 14, lineHeight: 1.6 }}>
                  Terima kasih! Tim kami akan segera menghubungi Anda melalui WhatsApp.
                </p>
                <button onClick={handleClose} className="glm-btn">Tutup</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {/* Honeypot */}
                <input type="text" name="_hp" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />

                {/* Name */}
                <div>
                  <label htmlFor="glm-name" className="glm-label">
                    Nama Lengkap <span style={{ color: "#ef4444", textTransform: "none" }}>*</span>
                  </label>
                  <div className="glm-input-wrap">
                    <span className="glm-icon">👤</span>
                    <input type="text" id="glm-name" name="name" required placeholder="Masukkan nama lengkap Anda" className="glm-input" />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="glm-phone" className="glm-label">
                    Nomor WhatsApp <span style={{ color: "#ef4444", textTransform: "none" }}>*</span>
                  </label>
                  <div className="glm-input-wrap">
                    <span className="glm-icon">📱</span>
                    <input type="tel" id="glm-phone" name="phone" required placeholder="Contoh: 08123456789" className="glm-input" />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="glm-message" className="glm-label">
                    Pesan{" "}
                    <span style={{ color: "#9ca3af", fontWeight: 500, textTransform: "none", letterSpacing: 0, fontSize: 11 }}>
                      (Opsional)
                    </span>
                  </label>
                  <textarea id="glm-message" name="message" rows={3} placeholder="Ada yang bisa kami bantu?" className="glm-textarea" />
                </div>

                {status === "error" && (
                  <div style={{
                    padding: "10px 12px",
                    background: "#fef2f2",
                    border: "1.5px solid #fecaca",
                    borderRadius: 10,
                    color: "#dc2626",
                    fontSize: 13,
                    fontWeight: 600,
                  }}>
                    ⚠️ {errorMsg}
                  </div>
                )}

                <button type="submit" disabled={status === "loading"} className="glm-btn" style={{ marginTop: 4 }}>
                  {status === "loading" ? (
                    <>
                      <svg className="glm-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                      </svg>
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      Kirim Pesan
                    </>
                  )}
                </button>

                <p style={{ textAlign: "center", fontSize: 11, color: "#9ca3af", margin: 0 }}>
                  🔒 Data Anda aman & hanya digunakan untuk komunikasi
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
