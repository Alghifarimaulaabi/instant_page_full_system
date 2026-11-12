"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import {
  Share2,
  MessageCircle,
  AtSign,
  ExternalLink,
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
  Radio,
  Settings2,
} from "lucide-react";
import Modal from "@/components/ui/Modal";
import {
  buildInstagramUrl,
  buildWhatsAppUrl,
  cleanInstagramUsername,
  cleanWhatsAppDisplayNumber,
  normalizeInstagramInput,
} from "@/lib/social-links";

export interface SocialMediaModalProps {
  site: {
    id: string;
    title: string;
    slug: string;
    status?: string | null;
    socialWhatsapp?: string | null;
    socialInstagram?: string | null;
  };
  open: boolean;
  onClose: () => void;
  onSaved?: (updated: {
    socialWhatsapp: string | null;
    socialInstagram: string | null;
  }) => void;
  onOpenSeoSettings?: () => void;
}

function SocialMediaForm({
  site,
  onClose,
  onSaved,
  onOpenSeoSettings,
}: Omit<SocialMediaModalProps, "open">) {
  const t = useTranslations("Dashboard.editorModals.social");
  const [socialWhatsapp, setSocialWhatsapp] = useState(
    cleanWhatsAppDisplayNumber(site.socialWhatsapp)
  );
  const [socialInstagram, setSocialInstagram] = useState(
    cleanInstagramUsername(site.socialInstagram)
  );
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const cleanWa = cleanWhatsAppDisplayNumber(socialWhatsapp);
  const cleanIg = cleanInstagramUsername(socialInstagram);
  const previewWaUrl = buildWhatsAppUrl(cleanWa);
  const previewIgUrl = buildInstagramUrl(cleanIg);
  const isPublished = site.status === "published";
  const showShortWaWarning = cleanWa.length > 0 && cleanWa.length < 8;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveStatus("idle");
    setErrorMsg(null);

    const normalizedWhatsapp = cleanWa ? `62${cleanWa}` : null;
    const normalizedInstagram = cleanIg || null;

    try {
      const res = await fetch(`/api/sites/${site.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          socialWhatsapp: normalizedWhatsapp,
          socialInstagram: normalizedInstagram,
        }),
      });

      const json = await res.json();
      if (res.ok && json.success) {
        const savedWa = json.data?.socialWhatsapp ?? normalizedWhatsapp;
        const savedIg = json.data?.socialInstagram ?? normalizedInstagram;
        setSaveStatus("success");
        onSaved?.({
          socialWhatsapp: savedWa ?? null,
          socialInstagram: savedIg ?? null,
        });
        setTimeout(() => {
          setSaveStatus("idle");
          onClose();
        }, 700);
      } else {
        setSaveStatus("error");
        setErrorMsg(json.error?.message || t("saveError"));
      }
    } catch {
      setSaveStatus("error");
      setErrorMsg(t("networkError"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
        {/* Publish / Live sync indicator */}
        <div
          className={`flex items-start gap-3 rounded-xl border px-3.5 py-3 text-xs leading-relaxed ${
            isPublished
              ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
              : "border-[var(--line)] bg-[var(--surface-soft)] text-[var(--muted)]"
          }`}
        >
          <Radio
            className={`w-4 h-4 mt-0.5 shrink-0 ${
              isPublished ? "text-emerald-600 dark:text-emerald-400" : "text-[var(--muted)]"
            }`}
          />
          <p className="font-medium">
            {isPublished ? t("liveStatusNote") : t("draftStatusNote")}
          </p>
        </div>

        {/* WhatsApp Field */}
        <div className="space-y-1.5">
          <label
            htmlFor="social-wa-input"
            className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink)]"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>{t("waLabel")}</span>
          </label>
          <div className="flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-600 transition overflow-hidden">
            <span className="px-3.5 py-2.5 text-xs font-mono font-semibold text-[var(--muted)] bg-[var(--surface-soft)] border-r border-[var(--line)] select-none shrink-0">
              +62
            </span>
            <input
              id="social-wa-input"
              type="tel"
              inputMode="numeric"
              value={socialWhatsapp}
              onChange={(e) => {
                setSocialWhatsapp(cleanWhatsAppDisplayNumber(e.target.value));
                if (saveStatus !== "idle") setSaveStatus("idle");
              }}
              placeholder={t("waPlaceholder")}
              className="flex-1 min-w-0 px-3.5 py-2.5 text-xs font-medium bg-transparent text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
            />
            {socialWhatsapp && (
              <button
                type="button"
                onClick={() => setSocialWhatsapp("")}
                aria-label={t("clearWa")}
                title={t("clearWa")}
                className="mr-1.5 p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-hidden transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <p className="text-[11px] text-[var(--muted)] leading-relaxed">
            {t("waHint")}
          </p>
          {showShortWaWarning && (
            <p className="text-[11px] font-medium text-amber-600 dark:text-amber-400">
              {t("waLengthHint")}
            </p>
          )}
          {previewWaUrl && (
            <a
              href={previewWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-hidden transition"
            >
              <ExternalLink className="w-3 h-3 shrink-0" />
              <span>{t("previewWa")}:</span>
              <span className="font-mono underline-offset-2 hover:underline truncate max-w-[260px]">
                {previewWaUrl}
              </span>
            </a>
          )}
        </div>

        {/* Instagram Field */}
        <div className="space-y-1.5">
          <label
            htmlFor="social-ig-input"
            className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink)]"
          >
            <AtSign className="w-3.5 h-3.5 text-pink-600 dark:text-pink-400" />
            <span>{t("igLabel")}</span>
          </label>
          <div className="flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-600 transition overflow-hidden">
            <span className="px-3.5 py-2.5 text-xs font-mono font-semibold text-[var(--muted)] bg-[var(--surface-soft)] border-r border-[var(--line)] select-none shrink-0">
              @
            </span>
            <input
              id="social-ig-input"
              type="text"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              value={socialInstagram}
              onChange={(e) => {
                setSocialInstagram(normalizeInstagramInput(e.target.value));
                if (saveStatus !== "idle") setSaveStatus("idle");
              }}
              placeholder={t("igPlaceholder")}
              className="flex-1 min-w-0 px-3.5 py-2.5 text-xs font-medium bg-transparent text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
            />
            {socialInstagram && (
              <button
                type="button"
                onClick={() => setSocialInstagram("")}
                aria-label={t("clearIg")}
                title={t("clearIg")}
                className="mr-1.5 p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-hidden transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <p className="text-[11px] text-[var(--muted)] leading-relaxed">
            {t("igHint")}
          </p>
          {previewIgUrl && (
            <a
              href={previewIgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-pink-500/10 border border-pink-500/20 text-[11px] font-semibold text-pink-700 dark:text-pink-300 hover:bg-pink-500/15 focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:outline-hidden transition"
            >
              <ExternalLink className="w-3 h-3 shrink-0" />
              <span>{t("previewIg")}:</span>
              <span className="font-mono underline-offset-2 hover:underline truncate max-w-[260px]">
                {previewIgUrl}
              </span>
            </a>
          )}
        </div>

        {/* Inline Status Message + Secondary Action */}
        {(saveStatus === "success" || saveStatus === "error" || onOpenSeoSettings) && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="min-w-0">
              {saveStatus === "success" && (
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{t("savedSuccess")}</span>
                </span>
              )}
              {saveStatus === "error" && (
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </span>
              )}
            </div>

            {onOpenSeoSettings && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSeoSettings();
                }}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-hidden rounded-lg px-2 py-1 transition cursor-pointer"
              >
                <Settings2 className="w-3.5 h-3.5" />
                <span>{t("openFullSettings")}</span>
              </button>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="-mx-6 -mb-5 px-6 py-4 border-t border-[var(--line)] bg-[var(--surface-soft)] flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] rounded-xl font-semibold text-xs transition focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-hidden cursor-pointer"
          >
            {t("cancel")}
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition disabled:opacity-60 flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-hidden cursor-pointer"
          >
            {saving ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>{t("saving")}</span>
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                <span>{t("save")}</span>
              </>
            )}
          </button>
        </div>
      </form>
  );
}

export default function SocialMediaModal({
  site,
  open,
  onClose,
  onSaved,
  onOpenSeoSettings,
}: SocialMediaModalProps) {
  const t = useTranslations("Dashboard.editorModals.social");
  if (!open) return null;

  return (
    <Modal
      isOpen={open}
      onClose={onClose}
      title={
        <span className="flex items-center gap-2">
          <Share2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{t("title")}</span>
        </span>
      }
      description={t("subtitle", { title: site.title })}
      maxWidth="lg"
    >
      <SocialMediaForm
        key={`${site.id}:${site.socialWhatsapp ?? ""}:${site.socialInstagram ?? ""}`}
        site={site}
        onClose={onClose}
        onSaved={onSaved}
        onOpenSeoSettings={onOpenSeoSettings}
      />
    </Modal>
  );
}
