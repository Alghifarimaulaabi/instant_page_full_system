"use client";

import React from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";

interface CtaButtonProps {
  label?: string;
  className?: string;
  variant?: "primary" | "secondary" | "light";
  showArrow?: boolean;
}

export function CtaButton({
  label = "Coba Sekarang",
  className = "",
  variant = "primary",
  showArrow = false,
}: CtaButtonProps) {
  const { data: session } = useSession();
  const targetHref = session?.user ? "/dashboard" : "/register";

  const btnClass =
    variant === "primary"
      ? "btn btn-primary"
      : variant === "secondary"
      ? "btn btn-secondary"
      : "btn btn-light";

  return (
    <Link href={targetHref} className={`${btnClass} ${className}`}>
      <span>{label}</span>
      {showArrow && <span aria-hidden="true">→</span>}
    </Link>
  );
}
