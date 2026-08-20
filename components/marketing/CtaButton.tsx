"use client";

import React from "react";
import NextLink from "next/link";
import { useTranslations } from "next-intl";

interface CtaButtonProps {
  label?: string;
  className?: string;
  variant?: "primary" | "secondary" | "light";
  showArrow?: boolean;
  href?: string;
}

export function CtaButton({
  label,
  className = "",
  variant = "primary",
  showArrow = false,
  href = "/wizard",
}: CtaButtonProps) {
  const t = useTranslations("Common");

  const btnClass =
    variant === "primary"
      ? "btn btn-primary"
      : variant === "secondary"
      ? "btn btn-secondary"
      : "btn btn-light";

  const displayLabel = label ?? t("tryNow");

  return (
    <NextLink href={href} className={`${btnClass} ${className}`}>
      <span>{displayLabel}</span>
      {showArrow && <span aria-hidden="true">→</span>}
    </NextLink>
  );
}



