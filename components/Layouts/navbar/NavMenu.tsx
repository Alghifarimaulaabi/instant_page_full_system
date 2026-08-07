"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavMenuProps {
  onItemClick?: () => void;
  className?: string;
  isMobile?: boolean;
}

export function NavMenu({ onItemClick, className = "", isMobile = false }: NavMenuProps) {
  const pathname = usePathname();

  const navItems = [
    { label: "Beranda", href: "/" },
    { label: "Tentang", href: "/#tentang" },
    { label: "Fitur", href: "/#fitur" },
    { label: "Template", href: "/#template" },
    { label: "Harga", href: "/#harga" },
    { label: "Masuk", href: "/login" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return pathname === "/";
    return pathname === href || pathname.startsWith(href);
  };

  return (
    <nav
      className={`flex ${
        isMobile
          ? "flex-col space-y-1 w-full"
          : "items-center space-x-1 lg:space-x-2"
      } ${className}`}
    >
      {navItems.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={onItemClick}
            className={`font-medium text-sm transition-all duration-150 ${
              isMobile
                ? `py-2.5 px-4 rounded-xl flex items-center gap-2 ${
                    active
                      ? "bg-[#12352A] text-white"
                      : "text-[#12352A] hover:bg-[#F7F4EC]"
                  }`
                : `px-3.5 py-2 rounded-full ${
                    active
                      ? "bg-[#12352A] text-white"
                      : "text-[#5B6B63] hover:text-[#12352A] hover:bg-[#F7F4EC]"
                  }`
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export default NavMenu;
