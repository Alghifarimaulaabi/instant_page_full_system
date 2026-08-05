"use client";

import { useEffect, useState } from "react";

export default function GlobalLeadModal({ siteId }: { siteId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [formOpenTime, setFormOpenTime] = useState<number>(0);

  useEffect(() => {
    // Listen for clicks on elements with the 'open-booking-modal' class
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest(".open-booking-modal") || target.classList.contains("open-booking-modal")) {
        e.preventDefault();
        setIsOpen(true);
        setFormOpenTime(Date.now());
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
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
          _hp: formData.get("_hp"),   // honeypot — harus kosong
          _ts: formOpenTime,          // timestamp form dibuka
        }),
      });
      
      if (res.ok) {
        setStatus("success");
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden relative">
        <button 
          onClick={() => { setIsOpen(false); setStatus("idle"); }}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10 p-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>

        <div className="p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Formulir Kontak</h2>
          <p className="text-gray-600 mb-6">Tinggalkan pesan Anda dan kami akan segera membalas.</p>

          {status === "success" ? (
            <div className="bg-emerald-50 text-emerald-700 p-6 rounded-xl text-center border border-emerald-100">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="font-bold text-lg mb-2">Berhasil!</h3>
              <p>Terima kasih! Pesan Anda telah terkirim.</p>
              <button 
                onClick={() => { setIsOpen(false); setStatus("idle"); }} 
                className="mt-6 bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-emerald-700"
              >
                Tutup
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot — disembunyikan dari pengguna nyata */}
              <input type="text" name="_hp" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />
              <div>
                <label htmlFor="modal-name" className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap *</label>
                <input type="text" id="modal-name" name="name" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none" placeholder="Masukkan nama Anda" />
              </div>
              <div>
                <label htmlFor="modal-phone" className="block text-sm font-medium text-gray-700 mb-1">Nomor WhatsApp *</label>
                <input type="tel" id="modal-phone" name="phone" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none" placeholder="Contoh: 08123456789" />
              </div>
              <div>
                <label htmlFor="modal-message" className="block text-sm font-medium text-gray-700 mb-1">Pesan (Opsional)</label>
                <textarea id="modal-message" name="message" rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none" placeholder="Ada yang bisa kami bantu?"></textarea>
              </div>
              
              {status === "error" && (
                <div className="text-red-500 text-sm font-medium p-3 bg-red-50 rounded-lg border border-red-100">
                  {errorMsg}
                </div>
              )}
              
              <button 
                type="submit" 
                disabled={status === "loading"}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-sm disabled:opacity-70 mt-4"
              >
                {status === "loading" ? "Mengirim..." : "Kirim Pesan"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
