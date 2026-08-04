import { notFound } from "next/navigation";
import { unstable_cache } from "next/cache";
import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import type { Data } from "@puckeditor/core";
import PuckRenderClient from "@/components/public/PuckRenderClient";
import SiteSuspendedTakedown from "@/components/public/SiteSuspendedTakedown";
import GlobalLeadModal from "@/components/public/GlobalLeadModal";

interface PublicPageProps {
  params: Promise<{ slug: string }>;
}

const getBaseUrl = () => {
  return process.env.AUTH_URL || "https://instan.page";
};

// Cached database query tagged with site:${slug} and site-${slug} for Task 4.3 revalidateTag integration
const getPublicSiteBySlug = async (slug: string) => {
  return unstable_cache(
    async () => {
      return prisma.site.findUnique({
        where: { slug },
        select: {
          id: true,
          title: true,
          slug: true,
          status: true,
          suspendedReason: true,
          themeId: true,
          layoutId: true,
          publishedData: true,
          publishedAt: true,
          updatedAt: true,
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
  const pageTitle = site.title || "InstanPage Site";
  const puckData = site.publishedData as unknown as Data | null;
  const rootProps = puckData?.root?.props as { title?: string; description?: string } | undefined;
  const description =
    rootProps?.description ||
    `Landing page resmi ${pageTitle}. Dibuat dan dipublikasikan dengan InstanPage.`;

  return {
    metadataBase: new URL(baseUrl),
    title: pageTitle,
    description,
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
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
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

  const layoutId = site.layoutId || "petcare";

  return (
    <>
      <PuckRenderClient data={publishedData} layoutId={layoutId} />
      <GlobalLeadModal siteId={site.id} />
    </>
  );
}
