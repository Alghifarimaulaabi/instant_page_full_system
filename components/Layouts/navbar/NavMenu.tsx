"use client";

import React from "react";
import Link from "next/link";

interface NavMenuProps {
  onItemClick?: () => void;
  className?: string;
  isMobile?: boolean;
}

export function NavMenu({ onItemClick, className = "", isMobile = false }: NavMenuProps) {
  const navItems = [
    { label: "Tentang", href: "#tentang" },
    { label: "Fitur", href: "#fitur" },
    { label: "Template", href: "#template" },
    { label: "Harga", href: "#harga" },
    { label: "Masuk", href: "/login" },
  ];

  return (
    <nav
      className={`flex ${
        isMobile
          ? "flex-col space-y-3 w-full"
          : "items-center space-x-6 lg:space-x-8"
      } ${className}`}
    >
      {navItems.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          onClick={onItemClick}
          className={`font-medium text-sm transition-colors duration-150 ${
            isMobile
              ? "py-2 px-4 rounded-lg hover:bg-[#F7F4EC] text-[#12352A]"
              : "text-[#5B6B63] hover:text-[#12352A]"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export default NavMenu;
