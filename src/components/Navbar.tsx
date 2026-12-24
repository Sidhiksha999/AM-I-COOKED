"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#FFF5DF] border-b-[2.5px] border-[#211D19]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand Lockup + Playful Badge */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3448D6]"
          >
            <span
              aria-hidden="true"
              className="w-8 h-8 bg-[#E6533D] ink-border hard-shadow-sm flex items-center justify-center -rotate-3 group-hover:rotate-3 transition-transform shrink-0"
            >
              <span className="font-display text-sm text-[#FFF5DF] leading-none">
                !
              </span>
            </span>
            <span className="font-display text-lg sm:text-xl text-[#211D19] tracking-tight truncate">
              am i cooked?
            </span>
          </Link>

          <span className="hidden sm:inline-block bg-[#F6D34A] text-[#211D19] font-grotesk text-[11px] font-bold px-2.5 py-0.5 ink-border rotate-2 shrink-0">
            100% UNFILTERED
          </span>
        </div>

        {/* Desktop & Tablet Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden sm:flex items-center gap-6 font-grotesk text-sm font-bold"
        >
          <a
            href="#how-it-works"
            className="py-2 text-[#211D19] underline decoration-2 decoration-[#E6533D] underline-offset-4 hover:text-[#3448D6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3448D6]"
          >
            How it works
          </a>
          <a
            href="#about"
            className="py-2 text-[#211D19] hover:text-[#3448D6] hover:underline decoration-2 decoration-[#3448D6] underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3448D6]"
          >
            About
          </a>
        </nav>

        {/* Mobile Hamburger Toggle (44x44px touch target) */}
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="sm:hidden w-11 h-11 bg-[#F6D34A] ink-border hard-shadow-sm flex flex-col items-center justify-center gap-1.5 cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3448D6]"
        >
          <span
            className={`block w-5 h-0.5 bg-[#211D19] transition-transform ${
              menuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-[#211D19] transition-opacity ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-[#211D19] transition-transform ${
              menuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="sm:hidden border-t-[2.5px] border-[#211D19] bg-[#F6D34A] px-4 py-4 space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="inline-block bg-[#FFF5DF] text-[#211D19] font-grotesk text-[11px] font-bold px-2.5 py-0.5 ink-border -rotate-1">
              100% UNFILTERED
            </span>
            <span className="font-hand text-sm font-bold text-[#211D19]">
              zero mercy zone
            </span>
          </div>
          <div className="flex flex-col gap-2 font-grotesk text-base font-bold">
            <a
              href="#how-it-works"
              onClick={() => setMenuOpen(false)}
              className="block bg-[#FFF5DF] text-[#211D19] ink-border hard-shadow-sm px-4 py-3 active:translate-x-[2px] active:translate-y-[2px]"
            >
              How it works →
            </a>
            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="block bg-[#FFF5DF] text-[#211D19] ink-border hard-shadow-sm px-4 py-3 active:translate-x-[2px] active:translate-y-[2px]"
            >
              About →
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
