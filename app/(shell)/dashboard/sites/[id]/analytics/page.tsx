import { redirect } from "next/navigation";

export default async function SiteAnalyticsRedirectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/dashboard/sites/${id}/insights`);
}
