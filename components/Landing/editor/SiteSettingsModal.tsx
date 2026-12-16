"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  Search,
  FileText,
  Tag,
  Image as ImageIcon,
  MessageCircle,
  AtSign,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Save,
  Share2,
  Lightbulb,
  Globe,
  ShieldCheck,
  Trash2,
  Copy,
  ArrowUpRight,
  X,
  Radio,
} from "lucide-react";
import Modal from "@/components/ui/Modal";
import {
  cleanWhatsAppDisplayNumber,
  buildWhatsAppUrl,
  buildInstagramUrl,
  cleanInstagramUsername,
  normalizeInstagramInput,
} from "@/lib/social-links";

export { cleanWhatsAppDisplayNumber, buildWhatsAppUrl };

interface SiteSettingsModalProps {
  site: {
    id: string;
    title: string;
    slug: string;
    status?: string | null;
    seoTitle?: string | null;
    seoDescription?: string | null;
    seoKeywords?: string | null;
    seoOgImage?: string | null;
    socialWhatsapp?: string | null;
    socialInstagram?: string | null;
  };
  open: boolean;
  onClose: () => void;
  onSaved?: () => void;
  initialTab?: "seo" | "social" | "domain";
}

interface DomainData {
  domain: string;
  status: string;
  verifyToken: string;
  verifiedAt?: string | null;
}

export default function SiteSettingsModal(props: SiteSettingsModalProps) {
  if (!props.open) return null;

  const syncKey = [
    props.site.id,
    props.site.seoTitle ?? "",
    props.site.seoDescription ?? "",
    props.site.seoKeywords ?? "",
    props.site.seoOgImage ?? "",
    props.site.socialWhatsapp ?? "",
    props.site.socialInstagram ?? "",
    props.initialTab ?? "seo",
  ].join("|");

  return <SiteSettingsModalContent key={syncKey} {...props} />;
}

function SiteSettingsModalContent({
  site,
  open,
  onClose,
  onSaved,
  initialTab = "seo",
}: SiteSettingsModalProps) {
  const t = useTranslations("Dashboard.editorModals.settings");
  const [seoTitle, setSeoTitle] = useState(site.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(site.seoDescription || "");
  const [seoKeywords, setSeoKeywords] = useState(site.seoKeywords || "");
  const [seoOgImage, setSeoOgImage] = useState(site.seoOgImage || "");
  const [socialWhatsapp, setSocialWhatsapp] = useState(cleanWhatsAppDisplayNumber(site.socialWhatsapp));
  const [socialInstagram, setSocialInstagram] = useState(cleanInstagramUsername(site.socialInstagram));

  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"seo" | "social" | "domain">(initialTab);

  // === Custom Domain & Plan State ===
  const [domainInput, setDomainInput] = useState("");
  const [domainData, setDomainData] = useState<DomainData | null>(null);
  const [domainLoading, setDomainLoading] = useState(true);
  const [domainSaving, setDomainSaving] = useState(false);
  const [domainVerifying, setDomainVerifying] = useState(false);
  const [domainMsg, setDomainMsg] = useState<{ type: "success" | "error" | "info"; text: string } | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [userPlanConfig, setUserPlanConfig] = useState<{ customDomainAllowed: boolean; name: string } | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadDomainAndPlan = async () => {
      try {
        const [domRes, subRes] = await Promise.all([
          fetch(`/api/sites/${site.id}/domain`),
          fetch(`/api/billing/subscription`),
        ]);
        const domJson = await domRes.json();
        const subJson = await subRes.json();
        if (cancelled) return;

        if (domRes.ok && domJson.data) {
          setDomainData(domJson.data);
          setDomainInput(domJson.data.domain || "");
        } else {
          setDomainData(null);
          setDomainInput("");
        }

        if (subRes.ok && subJson.data?.plan) {
          setUserPlanConfig({
            customDomainAllowed: !!subJson.data.plan.customDomainAllowed,
            name: subJson.data.plan.name || "Starter",
          });
        } else {
          setUserPlanConfig({ customDomainAllowed: false, name: "Starter" });
        }
      } catch {
        if (!cancelled) {
          setDomainData(null);
        }
      } finally {
        if (!cancelled) {
          setDomainLoading(false);
        }
      }
    };

    void loadDomainAndPlan();
    return () => {
      cancelled = true;
    };
  }, [site.id]);

  const handleSaveDomain = async () => {
    setDomainSaving(true);
    setDomainMsg(null);
    try {
      const res = await fetch(`/api/sites/${site.id}/domain`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: domainInput.trim().toLowerCase() }),
      });
      const json = await res.json();
      if (res.ok && json.data) {
        setDomainData(json.data);
        setDomainMsg({ type: "success", text: t("domainSavedSuccess") });
      } else {
        setDomainMsg({ type: "error", text: json.error?.message || t("domainSaveError") });
      }
    } catch {
      setDomainMsg({ type: "error", text: t("networkError") });
    } finally {
      setDomainSaving(false);
    }
  };

  const handleVerifyDomain = async () => {
    setDomainVerifying(true);
    setDomainMsg(null);
    try {
      const res = await fetch(`/api/sites/${site.id}/domain/verify`, { method: "POST" });
      const json = await res.json();
      if (res.ok && json.data?.verified) {
        setDomainData((prev) => (prev ? { ...prev, status: "active", verifiedAt: json.data.verifiedAt } : prev));
        setDomainMsg({ type: "success", text: t("domainVerifySuccess") });
      } else if (res.ok && !json.data?.verified) {
        setDomainMsg({ type: "error", text: json.data?.message || t("domainVerifyPending") });
      } else {
        setDomainMsg({ type: "error", text: json.error?.message || t("domainVerifyError") });
      }
    } catch {
      setDomainMsg({ type: "error", text: t("networkError") });
    } finally {
      setDomainVerifying(false);
    }
  };

  const handleDeleteDomain = async () => {
    if (!confirm(t("confirmDeleteDomain"))) return;
    setDomainSaving(true);
    setDomainMsg(null);
    try {
      const res = await fetch(`/api/sites/${site.id}/domain`, { method: "DELETE" });
      if (res.ok) {
        setDomainData(null);
        setDomainInput("");
        setDomainMsg({ type: "info", text: t("domainDeletedInfo") });
      }
    } catch {
      setDomainMsg({ type: "error", text: t("domainDeleteError") });
    } finally {
      setDomainSaving(false);
    }
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const displayTitle = seoTitle || site.title;
  const displayDesc = seoDescription || t("defaultSiteDesc", { title: site.title });
  const baseUrl = "instan.page";
  const cleanWaDigits = cleanWhatsAppDisplayNumber(socialWhatsapp);
  const cleanIgHandle = cleanInstagramUsername(socialInstagram);
  const hasSocialConfigured = Boolean(cleanWaDigits || cleanIgHandle);
  const showShortWaWarning = cleanWaDigits.length > 0 && cleanWaDigits.length < 8;

  const handleSave = async () => {
    setSaving(true);
    setSaveStatus("idle");
    setErrorMsg(null);

    const cleanWa = cleanWhatsAppDisplayNumber(socialWhatsapp);
    const normalizedWhatsapp = cleanWa ? `62${cleanWa}` : null;
    const normalizedInstagram = cleanInstagramUsername(socialInstagram) || null;

    try {
      const res = await fetch(`/api/sites/${site.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          seoTitle: seoTitle || null,
          seoDescription: seoDescription || null,
          seoKeywords: seoKeywords || null,
          seoOgImage: seoOgImage || null,
          socialWhatsapp: normalizedWhatsapp,
          socialInstagram: normalizedInstagram,
        }),
      });

      const json = await res.json();
      if (res.ok && json.success) {
        setSaveStatus("success");
        onSaved?.();
        setTimeout(() => setSaveStatus("idle"), 3000);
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
    <Modal
      isOpen={open}
      onClose={onClose}
      title={
        <span className="flex items-center gap-2">
          <Search className="w-5 h-5 text-emerald-600 shrink-0" />
          {t("title")}
        </span>
      }
      description={`${site.title} · ${baseUrl}/${site.slug}`}
      maxWidth="2xl"
    >
      {/* Tab Navigation */}
      <div className="-mx-6 -mt-2 px-6 py-2.5 border-b border-[var(--line)] flex gap-1.5 bg-[var(--surface-soft)]">
        <button
          type="button"
          onClick={() => setActiveTab("seo")}
          className={`px-3.5 py-2 text-xs font-bold rounded-lg transition flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
            activeTab === "seo"
              ? "bg-[var(--surface)] text-emerald-700 dark:text-emerald-300 shadow-xs ring-1 ring-[var(--line)]"
              : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]/70"
          }`}
        >
          <Search className="w-3.5 h-3.5" />
          <span>{t("tabSeo")}</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("social")}
          className={`px-3.5 py-2 text-xs font-bold rounded-lg transition flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
            activeTab === "social"
              ? "bg-[var(--surface)] text-emerald-700 dark:text-emerald-300 shadow-xs ring-1 ring-[var(--line)]"
              : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]/70"
          }`}
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>{t("tabSocial")}</span>
          {hasSocialConfigured && (
            <span className="w-2 h-2 bg-emerald-500 rounded-full shrink-0" />
          )}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("domain")}
          className={`px-3.5 py-2 text-xs font-bold rounded-lg transition flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
            activeTab === "domain"
              ? "bg-[var(--surface)] text-emerald-700 dark:text-emerald-300 shadow-xs ring-1 ring-[var(--line)]"
              : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]/70"
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>{t("tabDomain")}</span>
        </button>
      </div>

      {/* Content */}
      <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-1 pt-4">
          {activeTab === "seo" && (
            <>
              {/* SEO Incomplete Warning */}
              {(!seoTitle || !seoDescription) && (
                <div
                  className="flex items-start gap-3 rounded-xl border border-amber-400/50 bg-amber-500/10 px-4 py-3"
                  role="alert"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-amber-500" />
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-amber-700 dark:text-amber-300">
                      {t("seoIncompleteTitle")}
                    </p>
                    <p className="text-[11px] leading-relaxed text-amber-600 dark:text-amber-400">
                      {!seoTitle && !seoDescription
                        ? t("seoIncompleteBoth")
                        : !seoTitle
                        ? t("seoIncompleteTitleOnly")
                        : t("seoIncompleteDescOnly")}{" "}
                      {t("seoIncompleteHint")}
                    </p>
                  </div>
                </div>
              )}

              {/* SEO Title */}
              <div>
                <label className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-emerald-600" />
                    {t("seoTitleLabel")}
                  </span>
                  <span className={`text-xs font-mono font-semibold ${seoTitle.length > 55 ? "text-amber-600" : "text-[var(--muted)]"}`}>
                    {seoTitle.length}/60
                  </span>
                </label>
                <input
                  type="text"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value.slice(0, 60))}
                  placeholder={site.title}
                  className="w-full px-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition placeholder:text-[var(--muted)]"
                />
                <p className="text-[11px] text-[var(--muted)] font-medium mt-1">
                  {t("seoTitleHintPrefix")} <em>&ldquo;{site.title}&rdquo;</em>
                </p>
              </div>

              {/* Meta Description */}
              <div>
                <label className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-emerald-600" />
                    {t("metaDescLabel")}
                  </span>
                  <span className={`text-xs font-mono font-semibold ${seoDescription.length > 145 ? "text-amber-600" : "text-[var(--muted)]"}`}>
                    {seoDescription.length}/160
                  </span>
                </label>
                <textarea
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value.slice(0, 160))}
                  placeholder={t("metaDescPlaceholder")}
                  rows={3}
                  className="w-full px-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition placeholder:text-[var(--muted)] resize-none"
                />
              </div>

              {/* Keywords */}
              <div>
                <label className="block mb-1.5">
                  <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-emerald-500" />
                    {t("keywordsLabel")}
                  </span>
                </label>
                <input
                  type="text"
                  value={seoKeywords}
                  onChange={(e) => setSeoKeywords(e.target.value)}
                  placeholder={t("keywordsPlaceholder")}
                  className="w-full px-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition placeholder:text-[var(--muted)]"
                />
                <p className="text-[11px] text-[var(--muted)] mt-1">{t("keywordsHint")}</p>
              </div>

              {/* OG Image */}
              <div>
                <label className="block mb-1.5">
                  <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                    {t("ogImageLabel")}
                  </span>
                </label>
                <input
                  type="url"
                  value={seoOgImage}
                  onChange={(e) => setSeoOgImage(e.target.value)}
                  placeholder="https://cdn.example.com/thumbnail.jpg"
                  className="w-full px-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition placeholder:text-[var(--muted)]"
                />
                {seoOgImage && (
                  <div className="mt-2 rounded-xl overflow-hidden border border-[var(--line)] bg-[var(--surface-soft)] p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={seoOgImage}
                      alt="OG Preview"
                      className="w-full h-32 object-cover rounded-lg"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  </div>
                )}
                <p className="text-[11px] text-[var(--muted)] mt-1">{t("ogImageHint")}</p>
              </div>

              {/* Google SERP Preview */}
              <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] p-4 space-y-1.5">
                <p className="text-xs font-bold text-[var(--ink)] mb-2 flex items-center gap-1.5">
                  <Search className="w-3.5 h-3.5 text-emerald-600" />
                  {t("googlePreviewTitle")}
                </p>
                <div className="text-[11px] text-emerald-700 font-mono font-semibold">
                  {baseUrl}/{site.slug}
                </div>
                <div className="text-sm font-bold text-blue-700 leading-snug truncate">
                  {displayTitle || t("googlePreviewFallbackTitle")}
                </div>
                <div className="text-xs text-[var(--muted)] leading-relaxed line-clamp-2 font-normal">
                  {displayDesc || t("googlePreviewFallbackDesc")}
                </div>
              </div>

              {/* Social Media Entry Point inside SEO Modal */}
              <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0 space-y-0.5">
                  <p className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                    <Share2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">{t("socialSectionTitle")}</span>
                  </p>
                  <p className="text-[11px] text-[var(--muted)] truncate">
                    {hasSocialConfigured
                      ? `${t("socialSectionConfigured")} ${[
                          cleanWaDigits ? `+62${cleanWaDigits}` : null,
                          cleanIgHandle ? `@${cleanIgHandle}` : null,
                        ]
                          .filter(Boolean)
                          .join(" · ")}`
                      : t("socialSectionEmpty")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("social")}
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    hasSocialConfigured
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20"
                      : "bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] hover:bg-[var(--surface-soft)]"
                  }`}
                >
                  <Share2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{t("openSocialTabBtn")}</span>
                </button>
              </div>
            </>
          )}

          {activeTab === "social" && (
            <>
              {site.status && (
                <div
                  className={`flex items-start gap-3 rounded-xl border px-3.5 py-3 text-xs leading-relaxed ${
                    site.status === "published"
                      ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
                      : "border-[var(--line)] bg-[var(--surface-soft)] text-[var(--muted)]"
                  }`}
                >
                  <Radio
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      site.status === "published"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-[var(--muted)]"
                    }`}
                  />
                  <p className="font-medium">
                    {site.status === "published" ? t("liveStatusNote") : t("draftStatusNote")}
                  </p>
                </div>
              )}

              {/* WhatsApp */}
              <div>
                <label className="block mb-1.5">
                  <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                    {t("waLabel")}
                  </span>
                </label>
                <div className="flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-600 transition overflow-hidden">
                  <span className="px-3.5 py-2.5 text-xs text-[var(--muted)] font-mono font-semibold bg-[var(--surface-soft)] border-r border-[var(--line)] select-none shrink-0">+62</span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    value={socialWhatsapp}
                    onChange={(e) => setSocialWhatsapp(cleanWhatsAppDisplayNumber(e.target.value))}
                    placeholder="8123456789"
                    className="flex-1 min-w-0 px-3.5 py-2.5 text-xs font-medium bg-transparent text-[var(--ink)] focus:outline-none placeholder:text-[var(--muted)]"
                  />
                  {socialWhatsapp && (
                    <button
                      type="button"
                      onClick={() => setSocialWhatsapp("")}
                      aria-label={t("clearWa")}
                      title={t("clearWa")}
                      className="mr-1.5 p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] transition cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <p className="text-[11px] text-[var(--muted)] mt-1">
                  {t("waHintPrefix")} <strong>{t("waHintHighlight")}</strong>{t("waHintSuffix")}
                </p>
                {showShortWaWarning && (
                  <p className="text-[11px] font-medium text-amber-600 dark:text-amber-400 mt-1">
                    {t("waLengthHint")}
                  </p>
                )}
                {socialWhatsapp && (
                  <a
                    href={buildWhatsAppUrl(socialWhatsapp)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                  >
                    <ExternalLink className="w-3 h-3" />
                    {t("testWaLink")}
                  </a>
                )}
              </div>

              {/* Instagram */}
              <div>
                <label className="block mb-1.5">
                  <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                    <AtSign className="w-3.5 h-3.5 text-emerald-500" />
                    {t("igLabel")}
                  </span>
                </label>
                <div className="flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-600 transition overflow-hidden">
                  <span className="px-3.5 py-2.5 text-xs text-[var(--muted)] font-mono font-semibold bg-[var(--surface-soft)] border-r border-[var(--line)] select-none shrink-0">@</span>
                  <input
                    type="text"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    value={socialInstagram}
                    onChange={(e) => setSocialInstagram(normalizeInstagramInput(e.target.value))}
                    placeholder={t("igPlaceholder")}
                    className="flex-1 min-w-0 px-3.5 py-2.5 text-xs font-medium bg-transparent text-[var(--ink)] focus:outline-none placeholder:text-[var(--muted)]"
                  />
                  {socialInstagram && (
                    <button
                      type="button"
                      onClick={() => setSocialInstagram("")}
                      aria-label={t("clearIg")}
                      title={t("clearIg")}
                      className="mr-1.5 p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] transition cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                {cleanInstagramUsername(socialInstagram) && (
                  <a
                    href={buildInstagramUrl(socialInstagram)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs text-pink-600 dark:text-pink-400 font-bold hover:underline"
                  >
                    <ExternalLink className="w-3 h-3" />
                    {t("viewIgProfile")}
                  </a>
                )}
              </div>

              {/* Informasi tambahan */}
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-xs text-emerald-700 leading-relaxed">
                <p className="font-bold mb-1 flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                  {t("tipsTitle")}
                </p>
                <p>{t("tipsDesc")}</p>
              </div>
            </>
          )}

          {activeTab === "domain" && (
            <>
              {domainLoading ? (
                <div className="flex items-center justify-center py-10">
                  <Loader2 className="w-5 h-5 animate-spin text-emerald-500" />
                </div>
              ) : (
                <>
                  {/* Domain Gating Warning for Starter Plan */}
                  {userPlanConfig && !userPlanConfig.customDomainAllowed && (
                    <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 space-y-2.5">
                      <div className="flex items-start gap-2.5 text-amber-700 dark:text-amber-300">
                        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />
                        <div className="space-y-1">
                          <h4 className="text-xs font-bold">{t("gatedTitle")}</h4>
                          <p className="text-[11px] leading-relaxed text-amber-600 dark:text-amber-400">
                            {t("gatedDesc")}
                          </p>
                        </div>
                      </div>
                      <Link
                        href="/dashboard/billing"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg transition"
                      >
                        {t("upgradePlan")}
                      </Link>
                    </div>
                  )}

                  {/* Domain Status Badge */}
                  {domainData && (
                    <div className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-bold ${
                      domainData.status === "active"
                        ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-300"
                        : "bg-amber-500/10 border-amber-500/20 text-amber-700 dark:text-amber-300"
                    }`}>
                      {domainData.status === "active" ? (
                        <><ShieldCheck className="w-4 h-4" /> {t("domainActiveBadge")}</>
                      ) : (
                        <><AlertCircle className="w-4 h-4" /> {t("domainPendingBadge")}</>
                      )}
                    </div>
                  )}

                  {/* Domain Input */}
                  <div>
                    <label className="block mb-1.5">
                      <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-emerald-500" />
                        {t("customDomainLabel")}
                      </span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={domainInput}
                        onChange={(e) => setDomainInput(e.target.value)}
                        placeholder={t("domainPlaceholder")}
                        title={domainInput || t("domainPlaceholder")}
                        disabled={domainData?.status === "active" || (userPlanConfig !== null && !userPlanConfig.customDomainAllowed)}
                        className="flex-1 px-3.5 py-2.5 text-xs font-medium border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition placeholder:text-[var(--muted)] disabled:opacity-50"
                      />
                      {domainData?.status !== "active" && (
                        <button
                          onClick={handleSaveDomain}
                          disabled={domainSaving || !domainInput.trim() || (userPlanConfig !== null && !userPlanConfig.customDomainAllowed)}
                          className="px-4 py-2.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition shadow-xs disabled:opacity-60 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                        >
                          {domainSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                          {t("save")}
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] text-[var(--muted)] mt-1">{t("domainHint")}</p>
                  </div>

                  {/* DNS Instructions */}
                  {domainData && (
                    <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] p-4 space-y-4">
                      <p className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                        {t("dnsConfigTitle")}
                      </p>
                      <p className="text-[11px] text-[var(--muted)] leading-relaxed">
                        {t("dnsConfigDesc")}
                      </p>

                      {/* CNAME Record */}
                      <div className="space-y-1">
                        <p className="text-[11px] font-bold text-[var(--ink)]">{t("cnameOptionTitle")}</p>
                        <div className="flex items-center gap-2">
                          <code
                            className="flex-1 px-3 py-2 bg-[var(--surface)] border border-[var(--line)] rounded-lg text-[11px] font-mono text-[var(--ink)] break-all select-all"
                            title={`${domainData.domain} → cname.instan.page`}
                          >
                            {domainData.domain} → cname.instan.page
                          </code>
                          <button
                            onClick={() => copyToClipboard("cname.instan.page", "cname")}
                            className="p-2 rounded-lg hover:bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] transition cursor-pointer shrink-0"
                            title={t("copyTitle")}
                          >
                            {copied === "cname" ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>

                      {/* TXT Record */}
                      <div className="space-y-1">
                        <p className="text-[11px] font-bold text-[var(--ink)]">{t("txtOptionTitle")}</p>
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] text-[var(--muted)] w-12 shrink-0">{t("hostLabel")}</span>
                            <code
                              className="flex-1 px-3 py-2 bg-[var(--surface)] border border-[var(--line)] rounded-lg text-[11px] font-mono text-[var(--ink)] break-all select-all"
                              title={`_instanpage-challenge.${domainData.domain}`}
                            >
                              _instanpage-challenge.{domainData.domain}
                            </code>
                            <button
                              onClick={() => copyToClipboard(`_instanpage-challenge.${domainData.domain}`, "txt-host")}
                              className="p-2 rounded-lg hover:bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] transition cursor-pointer shrink-0"
                              title={t("copyTitle")}
                            >
                              {copied === "txt-host" ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] text-[var(--muted)] w-12 shrink-0">{t("valueLabel")}</span>
                            <code
                              className="flex-1 px-3 py-2 bg-[var(--surface)] border border-[var(--line)] rounded-lg text-[11px] font-mono text-[var(--ink)] break-all select-all"
                              title={domainData.verifyToken}
                            >
                              {domainData.verifyToken}
                            </code>
                            <button
                              onClick={() => copyToClipboard(domainData.verifyToken, "txt-val")}
                              className="p-2 rounded-lg hover:bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] transition cursor-pointer shrink-0"
                              title={t("copyTitle")}
                            >
                              {copied === "txt-val" ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2 pt-2 border-t border-[var(--line)]">
                        <button
                          onClick={handleVerifyDomain}
                          disabled={domainVerifying}
                          className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition shadow-xs disabled:opacity-60 flex items-center gap-1.5 cursor-pointer"
                        >
                          {domainVerifying ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                          {t("verifyNow")}
                        </button>
                        <button
                          onClick={handleDeleteDomain}
                          disabled={domainSaving}
                          className="px-4 py-2 text-xs font-bold text-rose-600 hover:text-white border border-rose-500/30 hover:bg-rose-600 rounded-xl transition flex items-center gap-1.5 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          {t("deleteDomain")}
                        </button>
                        {domainData.status === "active" && (
                          <a
                            href={`https://${domainData.domain}`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2 text-xs font-bold text-emerald-600 hover:text-emerald-700 border border-emerald-500/30 rounded-xl transition flex items-center gap-1.5 ml-auto"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" />
                            {t("open")}
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Domain messages */}
                  {domainMsg && (
                    <div className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 ${
                      domainMsg.type === "success" ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300" :
                      domainMsg.type === "error" ? "bg-rose-500/10 border border-rose-500/20 text-rose-600" :
                      "bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-300"
                    }`}>
                      {domainMsg.type === "success" ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                      {domainMsg.text}
                    </div>
                  )}
                </>
              )}
            </>
          )}
      </div>

      {/* Footer Actions */}
      <div className="-mx-6 -mb-5 px-6 py-4 border-t border-[var(--line)] flex items-center justify-between gap-3 bg-[var(--surface-soft)] mt-5">
        <div className="flex-1">
          {saveStatus === "success" && (
            <span className="text-xs text-emerald-700 font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              {t("savedSuccess")}
            </span>
          )}
          {saveStatus === "error" && (
            <span className="text-xs text-rose-700 font-bold flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-rose-600" />
              {errorMsg}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] rounded-xl font-semibold text-xs shrink-0 transition cursor-pointer"
          >
            {t("close")}
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition disabled:opacity-60 flex items-center gap-1.5 cursor-pointer"
          >
            {saving ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                {t("saving")}
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                {t("saveSettings")}
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
}
