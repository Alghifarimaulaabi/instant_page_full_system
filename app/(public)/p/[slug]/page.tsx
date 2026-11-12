import { notFound } from "next/navigation";
import { unstable_cache } from "next/cache";
import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import type { Data } from "@puckeditor/core";
import PuckRenderClient from "@/components/public/PuckRenderClient";
import SiteSuspendedTakedown from "@/components/public/SiteSuspendedTakedown";
import GlobalLeadModal from "@/components/public/GlobalLeadModal";
import SiteAnalyticsTracker from "@/components/public/SiteAnalyticsTracker";
import { getThemeHref, THEME_GOOGLE_FONTS_URL, FONT_AWESOME_CSS_URL } from "@/lib/puckeditor/theme-utils";
import { getUserActivePlan, shouldShowBrandingMark } from "@/lib/domain/plans";

export const dynamic = "force-dynamic";

interface PublicPageProps {
  params: Promise<{ slug: string }>;
}

const getBaseUrl = () => {
  return process.env.AUTH_URL || "https://instan.page";
};

// Cached database query tagged with site:${slug} and site-${slug} for Task 4.3 revalidateTag integration
const getPublicSiteBySlug = async (slug: string) => {
  if (process.env.NODE_ENV === "development") {
    return prisma.site.findUnique({
      where: { slug },
      select: {
        id: true,
        userId: true,
        title: true,
        slug: true,
        status: true,
        suspendedReason: true,
        themeId: true,
        layoutId: true,
        themeOverrides: true,
        publishedData: true,
        publishedAt: true,
        updatedAt: true,
        seoTitle: true,
        seoDescription: true,
        seoKeywords: true,
        seoOgImage: true,
        socialWhatsapp: true,
        socialInstagram: true,
      },
    });
  }

  return unstable_cache(
    async () => {
      return prisma.site.findUnique({
        where: { slug },
        select: {
          id: true,
          userId: true,
          title: true,
          slug: true,
          status: true,
          suspendedReason: true,
          themeId: true,
          layoutId: true,
          themeOverrides: true,
          publishedData: true,
          publishedAt: true,
          updatedAt: true,
          seoTitle: true,
          seoDescription: true,
          seoKeywords: true,
          seoOgImage: true,
          socialWhatsapp: true,
          socialInstagram: true,
        },
      });
    },
    [`public-site-slug-${slug}`],
    {
      tags: [`site:${slug}`, `site-${slug}`],
      revalidate: 60,
    }
  )();
};

// Task 4.6 - SEO Dynamic Metadata (OpenGraph, Twitter Card, Robots, Canonical)
export async function generateMetadata({ params }: PublicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const site = await getPublicSiteBySlug(slug);

  if (!site) {
    return {
      title: "Halaman Tidak Ditemukan - InstanPage",
      robots: { index: false, follow: false },
    };
  }

  if (site.status === "suspended") {
    return {
      title: "Situs Ditangguhkan - InstanPage",
      robots: { index: false, follow: false },
    };
  }

  if (site.status !== "published") {
    return {
      title: "Halaman Tidak Ditemukan - InstanPage",
      robots: { index: false, follow: false },
    };
  }

  const baseUrl = getBaseUrl();
  const pageTitle = site.seoTitle || site.title || "InstanPage Site";
  const puckData = site.publishedData as unknown as Data | null;
  const rootProps = puckData?.root?.props as { title?: string; description?: string } | undefined;
  const description =
    site.seoDescription ||
    rootProps?.description ||
    `Landing page resmi ${site.title}. Dibuat dan dipublikasikan dengan InstanPage.`;
  const keywords = site.seoKeywords || undefined;
  const ogImage = site.seoOgImage || `${baseUrl}/og-image.jpg`;

  return {
    metadataBase: new URL(baseUrl),
    title: pageTitle,
    description,
    keywords,
    alternates: {
      canonical: `/${site.slug}`,
    },
    openGraph: {
      title: pageTitle,
      description,
      url: `/${site.slug}`,
      siteName: "InstanPage",
      locale: "id_ID",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

// Task 4.5 - SSR Guard & Render
export default async function PublicSlugPage({ params }: PublicPageProps) {
  const { slug } = await params;

  const site = await getPublicSiteBySlug(slug);

  // SSR Guard 1: Not found if site doesn't exist
  if (!site) {
    notFound();
  }

  // SSR Guard 2: If site status is 'suspended', show dedicated takedown UI (HTTP 403 / takedown notice)
  if (site.status === "suspended") {
    return (
      <SiteSuspendedTakedown
        title={site.title}
        suspendedReason={site.suspendedReason}
      />
    );
  }

  // SSR Guard 3: Not found for other non-published statuses ('draft', 'offline_downgraded', 'archived', etc.)
  if (site.status !== "published" || !site.publishedData) {
    notFound();
  }

  const publishedData = site.publishedData as unknown as Data;

  const ownerPlan = site.userId
    ? await getUserActivePlan(site.userId).catch(() => null)
    : null;
  const showBrandingMark = shouldShowBrandingMark(ownerPlan);

  const layoutId = site.layoutId || "petcare";
  const themeCssHref = getThemeHref(layoutId);

  return (
    <>
      <link rel="stylesheet" href={THEME_GOOGLE_FONTS_URL} precedence="high" />
      <link rel="stylesheet" href={FONT_AWESOME_CSS_URL} precedence="high" />
      <link rel="stylesheet" href={themeCssHref} precedence="high" />
      <PuckRenderClient
        data={publishedData}
        layoutId={layoutId}
        themeOverrides={site.themeOverrides}
        showBrandingMark={showBrandingMark}
        socialWhatsapp={site.socialWhatsapp ?? null}
        socialInstagram={site.socialInstagram ?? null}
      />
      <GlobalLeadModal siteId={site.id} />
      <SiteAnalyticsTracker siteId={site.id} />
    </>
  );
}
