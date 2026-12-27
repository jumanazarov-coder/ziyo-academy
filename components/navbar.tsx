"use client";

import { useState } from "react";
import { Logo } from "@/components/logo";

const links = [
  { href: "#kurslar", label: "Kurslar" },
  { href: "#afzalliklar", label: "Nega biz" },
  { href: "#ariza", label: "Ariza" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="shrink-0" aria-label="Ziyo Academy bosh sahifa">
          <Logo />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Asosiy menyu">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-muted transition-colors hover:text-navy"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#ariza"
          className="hidden rounded-full bg-amber px-4 py-2.5 text-sm font-bold text-navy-deep shadow-sm transition hover:bg-amber-deep md:inline-flex"
        >
          Bepul darsga yozilish
        </a>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line text-navy md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Menyuni yopish" : "Menyuni ochish"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menyu</span>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            {open ? (
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M3 5h12M3 9h12M3 13h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-line bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobil menyu">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-3 text-base font-semibold text-navy"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#ariza"
              className="mt-2 rounded-full bg-amber px-4 py-3 text-center text-sm font-bold text-navy-deep"
              onClick={() => setOpen(false)}
            >
              Bepul darsga yozilish
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
