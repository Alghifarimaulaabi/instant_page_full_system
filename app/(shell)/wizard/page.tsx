"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useWizardStore } from "@/lib/store/wizard-store";
import { NICHES } from "@/lib/domain/niches";
import { LAYOUTS } from "@/lib/domain/layouts";
import { THEMES } from "@/lib/domain/themes";

const STEPS = ["Jenis Usaha", "Layout", "Warna"];

export default function WizardPage() {
  const router = useRouter();
  const wizard = useWizardStore();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canGoNext =
    (wizard.step === 0 && wizard.businessTypeId) ||
    (wizard.step === 1 && wizard.layoutId) ||
    (wizard.step === 2 && wizard.themeId);

  async function handleSubmit() {
    if (!wizard.businessTypeId || !wizard.layoutId || !wizard.themeId) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/sites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessTypeId: wizard.businessTypeId,
          layoutId: wizard.layoutId,
          themeId: wizard.themeId,
          title: wizard.title || "Situs Baru Saya",
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.error?.code ?? "UNKNOWN");

      wizard.reset();
      router.push(`/editor/${json.data.id}`);
    } catch (e) {
      setError("Gagal membuat situs. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 font-sans">
      {/* Progress bar */}
      <div className="mb-8 flex items-center gap-2">
        {STEPS.map((label, i) => (
          <div key={label} className="flex flex-1 items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                i <= wizard.step ? "bg-[#12352A] text-white" : "bg-[#F7F4EC] text-[#5B6B63]"
              }`}
            >
              {i + 1}
            </div>
            <span className="text-sm text-[#5B6B63]">{label}</span>
            {i < STEPS.length - 1 && <div className="h-px flex-1 bg-[#F7F4EC]" />}
          </div>
        ))}
      </div>

      {wizard.step === 0 && (
        <StepGrid
          title="Pilih jenis usahamu"
          items={NICHES}
          selectedId={wizard.businessTypeId}
          onSelect={wizard.setNiche}
        />
      )}
      {wizard.step === 1 && (
        <StepGrid
          title="Pilih tata letak"
          items={LAYOUTS}
          selectedId={wizard.layoutId}
          onSelect={wizard.setLayout}
        />
      )}
      {wizard.step === 2 && (
        <StepGrid
          title="Pilih warna tema"
          items={THEMES}
          selectedId={wizard.themeId}
          onSelect={wizard.setTheme}
        />
      )}

      {error && <p className="mt-4 text-sm text-[#D24A43]">{error}</p>}

      <div className="mt-8 flex justify-between">
        <button
          type="button"
          disabled={wizard.step === 0}
          onClick={() => wizard.setStep(wizard.step - 1)}
          className="rounded-full px-5 py-2 text-sm font-medium text-[#5B6B63] disabled:opacity-0"
        >
          Kembali
        </button>
        {wizard.step < 2 ? (
          <button
            type="button"
            disabled={!canGoNext}
            onClick={() => wizard.setStep(wizard.step + 1)}
            className="rounded-full bg-[#12352A] px-6 py-2 text-sm font-semibold text-white disabled:opacity-40"
          >
            Lanjut
          </button>
        ) : (
          <button
            type="button"
            disabled={!canGoNext || submitting}
            onClick={handleSubmit}
            className="rounded-full bg-[#1E9E6A] px-6 py-2 text-sm font-semibold text-white disabled:opacity-40"
          >
            {submitting ? "Membuat situs..." : "Buat Situs"}
          </button>
        )}
      </div>
    </div>
  );
}

function StepGrid({
  title,
  items,
  selectedId,
  onSelect,
}: {
  title: string;
  items: { id: string; name: string; description?: string }[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <div>
      <h1 className="mb-4 text-xl font-bold text-[#12352A]">{title}</h1>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className={`rounded-2xl border-2 p-4 text-left transition ${
              selectedId === item.id ? "border-[#1E9E6A] bg-[#F7F4EC]" : "border-transparent bg-[#F7F4EC]/50"
            }`}
          >
            <p className="font-semibold text-[#12352A]">{item.name}</p>
            {"description" in item && item.description && (
              <p className="mt-1 text-sm text-[#5B6B63]">{item.description}</p>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}