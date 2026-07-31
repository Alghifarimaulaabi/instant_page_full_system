import { notFound } from "next/navigation";
import { unstable_cache } from "next/cache";
import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import type { Data } from "@puckeditor/core";
import PuckRenderClient from "@/components/public/PuckRenderClient";

interface PublicPageProps {
  params: Promise<{ slug: string }>;
}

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

export async function generateMetadata({ params }: PublicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const site = await getPublicSiteBySlug(slug);

  if (!site || site.status !== "published") {
    return {
      title: "Halaman Tidak Ditemukan - InstanPage",
    };
  }

  return {
    title: site.title || "InstanPage Site",
    description: `Landing page ${site.title} dipublikasikan melalui InstanPage`,
  };
}

export default async function PublicSlugPage({ params }: PublicPageProps) {
  const { slug } = await params;

  const site = await getPublicSiteBySlug(slug);

  // SSR Guard for Task 4.4 / 4.5: Only published sites with publishedData can be rendered
  if (!site || site.status !== "published" || !site.publishedData) {
    notFound();
  }

  const publishedData = site.publishedData as unknown as Data;

  return <PuckRenderClient data={publishedData} />;
}
