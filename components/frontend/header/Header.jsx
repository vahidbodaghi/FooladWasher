
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import Logo from "./Logo";
import Navigation from "./Navigation";
import HeaderActions from "./HeaderActions";
import MobileMenu from "./MobileMenu";

export default function Header({ cartCount = 0 }) {
const pathname = usePathname();
const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-primary-700 bg-primary-900 text-white">
      <div className="mx-auto flex h-18 max-w-7xl items-center gap-6 px-4 lg:px-8">
        <Logo />

        <Navigation pathname={pathname} />

        <HeaderActions cartCount={cartCount} />

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "بستن منو" : "باز کردن منو"}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors hover:bg-primary-700 focus-visible:outline-2 focus-visible:outline-accent-500 lg:hidden"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      <MobileMenu open={open} pathname={pathname} />
    </header>
  );
}
