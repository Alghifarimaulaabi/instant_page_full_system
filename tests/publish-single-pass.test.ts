import { describe, it, expect, beforeEach, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { NextRequest } from "next/server";

const mockRequireSiteOwner = vi.fn();
const mockCheckPublishQuota = vi.fn();
const mockSiteFindUnique = vi.fn();
const mockSiteUpdate = vi.fn();
const mockLogActivity = vi.fn();
const mockRevalidateTag = vi.fn();
const mockRevalidatePath = vi.fn();

vi.mock("@/lib/auth/require-site-owner", () => ({
  requireSiteOwner: (...args: unknown[]) => mockRequireSiteOwner(...args),
}));

vi.mock("@/lib/domain/plans", () => ({
  checkPublishQuota: (...args: unknown[]) => mockCheckPublishQuota(...args),
  getUserActivePlan: vi.fn(),
  shouldShowBrandingMark: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    site: {
      findUnique: (...args: unknown[]) => mockSiteFindUnique(...args),
      update: (...args: unknown[]) => mockSiteUpdate(...args),
      findMany: vi.fn().mockResolvedValue([]),
    },
  },
}));

vi.mock("@/lib/activity-logger", () => ({
  logActivity: (...args: unknown[]) => mockLogActivity(...args),
}));

vi.mock("next/cache", () => ({
  revalidateTag: (...args: unknown[]) => mockRevalidateTag(...args),
  revalidatePath: (...args: unknown[]) => mockRevalidatePath(...args),
}));

import { POST as publishPOST } from "@/app/api/sites/[id]/publish/route";
import { POST as unpublishPOST } from "@/app/api/sites/[id]/unpublish/route";

describe("Single-pass Publish & Cache Revalidation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockCheckPublishQuota.mockResolvedValue({ allowed: true, limit: 5 });
    mockLogActivity.mockResolvedValue(true);
  });

  it("POST /api/sites/:id/publish revalidates old and new slug caches immediately with expire: 0 and /p/[slug]", async () => {
    mockRequireSiteOwner.mockResolvedValue({
      authorized: true,
      user: { id: "user-1" },
      site: {
        id: "site-1",
        slug: "klinik-draft-abc123",
        status: "draft",
        draftData: { content: [{ type: "Hero", props: { title: "Updated" } }], root: { props: {} } },
      },
    });
    mockSiteFindUnique.mockResolvedValue(null);
    mockSiteUpdate.mockResolvedValue({
      id: "site-1",
      slug: "klinik-sehat",
      status: "published",
      publishedAt: new Date("2026-11-12T07:00:00Z"),
    });

    const req = new NextRequest("http://localhost:3000/api/sites/site-1/publish", {
      method: "POST",
      body: JSON.stringify({ slug: "klinik-sehat" }),
    });

    const res = await publishPOST(req, { params: Promise.resolve({ id: "site-1" }) });
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.success).toBe(true);
    expect(json.data.slug).toBe("klinik-sehat");
    expect(json.data.status).toBe("published");

    // Both new and previous slugs must be invalidated with { expire: 0 } and both public & /p routes
    expect(mockRevalidateTag).toHaveBeenCalledWith("site:klinik-sehat", { expire: 0 });
    expect(mockRevalidateTag).toHaveBeenCalledWith("site-klinik-sehat", { expire: 0 });
    expect(mockRevalidatePath).toHaveBeenCalledWith("/klinik-sehat");
    expect(mockRevalidatePath).toHaveBeenCalledWith("/p/klinik-sehat");

    expect(mockRevalidateTag).toHaveBeenCalledWith("site:klinik-draft-abc123", { expire: 0 });
    expect(mockRevalidateTag).toHaveBeenCalledWith("site-klinik-draft-abc123", { expire: 0 });
    expect(mockRevalidatePath).toHaveBeenCalledWith("/klinik-draft-abc123");
    expect(mockRevalidatePath).toHaveBeenCalledWith("/p/klinik-draft-abc123");
  });

  it("POST /api/sites/:id/unpublish revalidates slug cache immediately with expire: 0 and /p/[slug]", async () => {
    mockRequireSiteOwner.mockResolvedValue({
      authorized: true,
      user: { id: "user-1" },
      site: {
        id: "site-1",
        slug: "klinik-sehat",
        status: "published",
      },
    });
    mockSiteUpdate.mockResolvedValue({
      id: "site-1",
      slug: "klinik-sehat",
      status: "draft",
    });

    const req = new NextRequest("http://localhost:3000/api/sites/site-1/unpublish", {
      method: "POST",
    });

    const res = await unpublishPOST(req, { params: Promise.resolve({ id: "site-1" }) });
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.success).toBe(true);
    expect(json.data.status).toBe("draft");

    expect(mockRevalidateTag).toHaveBeenCalledWith("site:klinik-sehat", { expire: 0 });
    expect(mockRevalidateTag).toHaveBeenCalledWith("site-klinik-sehat", { expire: 0 });
    expect(mockRevalidatePath).toHaveBeenCalledWith("/klinik-sehat");
    expect(mockRevalidatePath).toHaveBeenCalledWith("/p/klinik-sehat");
  });

  it("PublishModal only resets step on [open] transitions and flushes pending autosave before publishing", () => {
    const publishModalSrc = fs.readFileSync(
      path.join(process.cwd(), "components/Landing/editor/PublishModal.tsx"),
      "utf8"
    );
    const puckEditorSrc = fs.readFileSync(
      path.join(process.cwd(), "components/Landing/editor/PuckEditorClient.tsx"),
      "utf8"
    );

    // Must not depend on [open, currentSlug] which resets step="success" back to "edit" when slug updates
    expect(publishModalSrc).not.toContain("}, [open, currentSlug]);");
    expect(publishModalSrc).toContain("latestCurrentSlugRef");
    expect(publishModalSrc).toContain("onBeforePublish");
    expect(puckEditorSrc).toContain("onBeforePublish={flushPendingSave}");
    // Standalone top-level SocialMediaModal must not be rendered directly by PuckEditorClient
    expect(puckEditorSrc).not.toContain("SocialMediaModal");
    expect(puckEditorSrc).not.toContain("onOpenSocialModal");
  });
});
