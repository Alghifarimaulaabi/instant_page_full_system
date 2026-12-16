import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { getBillingQueryErrorMessage } from "@/lib/billing/query-params";
import { getInitialWizardParams, parseWizardQueryParams } from "@/lib/wizard/query-params";

describe("PR #4 Regression Fixes", () => {
  describe("Phase 1: Billing hydration & query params", () => {
    it("returns localized error messages for notice=no_plan, status=unfinish, and status=error", () => {
      expect(
        getBillingQueryErrorMessage(new URLSearchParams("notice=no_plan"), "id")
      ).toContain("belum memiliki paket langganan aktif");
      expect(
        getBillingQueryErrorMessage(new URLSearchParams("notice=no_plan"), "en")
      ).toContain("do not have an active subscription");

      expect(
        getBillingQueryErrorMessage(new URLSearchParams("status=unfinish"), "id")
      ).toContain("Pembayaran belum diselesaikan");
      expect(
        getBillingQueryErrorMessage(new URLSearchParams("status=unfinish"), "en")
      ).toContain("Payment has not been completed");

      expect(
        getBillingQueryErrorMessage(new URLSearchParams("status=error"), "id")
      ).toContain("Pembayaran gagal");
      expect(
        getBillingQueryErrorMessage(new URLSearchParams("status=error"), "en")
      ).toContain("Payment failed");

      expect(
        getBillingQueryErrorMessage(new URLSearchParams("status=success&order_id=ORD-1"), "id")
      ).toBeNull();
    });

    it("initializes billing errorMessage to null to avoid SSR/client hydration mismatch", () => {
      const billingSource = fs.readFileSync(
        path.join(process.cwd(), "app/(shell)/dashboard/billing/page.tsx"),
        "utf8"
      );
      expect(billingSource).toContain("useState<string | null>(null)");
      expect(billingSource).not.toContain("useState<string | null>(() =>");
    });
  });

  describe("Phase 2: Leads loading state and AbortController", () => {
    it("uses AbortController and resets loading/error when fetching leads", () => {
      const leadsSource = fs.readFileSync(
        path.join(process.cwd(), "app/(shell)/dashboard/sites/[id]/leads/page.tsx"),
        "utf8"
      );
      expect(leadsSource).toContain("new AbortController()");
      expect(leadsSource).toContain("setLoading(true);");
      expect(leadsSource).toContain('setError("");');
      expect(leadsSource).toContain("fetchLeads(controller.signal)");
      expect(leadsSource).toContain("controller.abort()");
    });
  });

  describe("Phase 3: Wizard URL query parameter synchronization", () => {
    it("parses type, niche, template, and layout query parameters accurately", () => {
      expect(parseWizardQueryParams(new URLSearchParams("type=kuliner"))).toEqual({
        businessType: "kuliner",
        selectedVersionId: "kuliner-v1",
        selectedPresetId: "artisan-gold",
      });

      expect(parseWizardQueryParams(new URLSearchParams("niche=fashion"))).toEqual({
        businessType: "fashion",
        selectedVersionId: "fashion-v1",
        selectedPresetId: "editorial-camel",
      });

      expect(parseWizardQueryParams(new URLSearchParams("template=smilecare"))).toEqual({
        businessType: "klinik-gigi",
        selectedVersionId: "v2",
        selectedPresetId: "emerald-fresh",
      });

      expect(parseWizardQueryParams(new URLSearchParams("template=vetcare"))).toEqual({
        businessType: "klinik-hewan",
        selectedVersionId: "v2",
        selectedPresetId: "warm-terracotta",
      });

      expect(parseWizardQueryParams(new URLSearchParams("layout=center"))).toEqual({
        selectedLayoutAlignment: "center",
      });
    });

    it("gives template priority over type when both are present", () => {
      expect(
        parseWizardQueryParams(new URLSearchParams("type=kuliner&template=smilecare&layout=left"))
      ).toEqual({
        businessType: "klinik-gigi",
        selectedVersionId: "v2",
        selectedPresetId: "emerald-fresh",
        selectedLayoutAlignment: "left",
      });
    });

    it("ignores invalid query parameters without throwing or resetting defaults", () => {
      expect(
        parseWizardQueryParams(new URLSearchParams("type=invalid&template=unknown&layout=top"))
      ).toEqual({});

      expect(
        getInitialWizardParams(new URLSearchParams("type=invalid&layout=top"))
      ).toEqual({
        businessType: "klinik-hewan",
        selectedVersionId: "v1",
        selectedPresetId: "warm-terracotta",
        selectedLayoutAlignment: "right",
      });
    });
  });
});
