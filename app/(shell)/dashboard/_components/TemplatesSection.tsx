"use client";

import React from "react";
import { Shield, Zap, Sparkles, CheckCircle2, Plus } from "lucide-react";

interface TemplatesSectionProps {
  onUseTemplate: (businessTypeId: string) => void;
}

const TEMPLATES = [
  {
    id: "klinik-gigi",
    name: "Klinik Gigi & Dokter",
    desc: "Desain bersih untuk reservasi jadwal konsultasi kesehatan.",
    icon: <Shield className="w-5 h-5 text-emerald-500" />,
  },
  {
    id: "kuliner",
    name: "Restoran & Cafe",
    desc: "Showcase menu makanan dengan tombol order cepat WA.",
    icon: <Zap className="w-5 h-5 text-amber-500" />,
  },
  {
    id: "fashion",
    name: "Fashion & Lifestyle",
    desc: "Katalog produk elegan dengan galeri gambar melimpah.",
    icon: <Sparkles className="w-5 h-5 text-purple-500" />,
  },
  {
    id: "jasa",
    name: "Jasa Profesional & Layanan",
    desc: "Layout trust-building dengan ulasan testimoni pelanggan.",
    icon: <CheckCircle2 className="w-5 h-5 text-blue-500" />,
  },
];

export default function TemplatesSection({ onUseTemplate }: TemplatesSectionProps) {
  return (
    <section className="space-y-6 animate-in fade-in duration-200">
      <div className="border-b border-[var(--line)] pb-4">
        <h1 className="text-2xl font-black text-[var(--ink)]">Pustaka Template</h1>
        <p className="text-xs text-[var(--muted)] mt-0.5">
          Pilih dari template siap pakai yang sudah dioptimasi untuk konversi WhatsApp dan sales.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {TEMPLATES.map((tpl) => (
          <div
            key={tpl.id}
            className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs hover:shadow-md transition space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-[var(--surface-soft)] w-fit border border-[var(--line)]">
                {tpl.icon}
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-[var(--ink)]">{tpl.name}</h3>
                <p className="text-xs text-[var(--muted)] mt-1">{tpl.desc}</p>
              </div>
            </div>

            <button
              onClick={() => onUseTemplate(tpl.id)}
              className="w-full py-2 px-3 bg-[var(--ip-primary)] hover:bg-[#0e2b22] text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Gunakan Template
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
