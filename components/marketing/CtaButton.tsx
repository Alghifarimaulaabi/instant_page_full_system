"use client";

import React from "react";
import NextLink from "next/link";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { useSession } from "next-auth/react";

interface CtaButtonProps {
  label?: string;
  className?: string;
  variant?: "primary" | "secondary" | "light";
  showArrow?: boolean;
}

export function CtaButton({
  label,
  className = "",
  variant = "primary",
  showArrow = false,
}: CtaButtonProps) {
  const t = useTranslations("Common");
  const { data: session } = useSession();
  const isLoggedIn = !!session?.user;

  const btnClass =
    variant === "primary"
      ? "btn btn-primary"
      : variant === "secondary"
      ? "btn btn-secondary"
      : "btn btn-light";

  const displayLabel = label ?? t("tryNow");

  if (isLoggedIn) {
    return (
      <NextLink href="/dashboard" className={`${btnClass} ${className}`}>
        <span>{displayLabel}</span>
        {showArrow && <span aria-hidden="true">→</span>}
      </NextLink>
    );
  }

  return (
    <Link href="/register" className={`${btnClass} ${className}`}>
      <span>{displayLabel}</span>
      {showArrow && <span aria-hidden="true">→</span>}
    </Link>
  );
}


