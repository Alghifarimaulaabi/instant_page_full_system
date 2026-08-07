"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MarketingNavbar } from "@/components/marketing/MarketingNavbar";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flow-page auth-page">
      <MarketingNavbar />
      <main id="top" className="flow-main">
        <div className="container auth-shell">
          <div className="auth-card reveal">
            {children}
          </div>
        </div>
      </main>
      <MarketingFooter />
    </div>
  );
}
