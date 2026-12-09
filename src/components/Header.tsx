"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";
import { mainNav } from "@/lib/nav";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-bg">
      <div className="flex w-full items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-6 md:px-10 md:py-7">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex xl:gap-10" aria-label="Main">
          {mainNav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (item.pill) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full border px-6 py-2 text-[14px] font-semibold tracking-[0.14em] transition-colors ${
                    active
                      ? "border-gold text-gold"
                      : "border-navy text-navy hover:border-gold hover:text-gold"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[14px] font-semibold tracking-[0.14em] transition-colors ${
                  active
                    ? "text-gold"
                    : "text-navy hover:text-gold"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded border border-navy/30 lg:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-5 flex-col gap-1.5">
            <span className="block h-0.5 w-full bg-navy" />
            <span className="block h-0.5 w-full bg-navy" />
            <span className="block h-0.5 w-full bg-navy" />
          </div>
        </button>
      </div>

      {open ? (
        <nav
          className="flex flex-col gap-1 border-t border-navy/10 px-4 py-3 sm:px-6 md:px-10 lg:hidden"
          aria-label="Mobile"
        >
          {mainNav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            if (item.pill) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`mt-1 rounded-full border px-4 py-3 text-center text-sm font-semibold tracking-widest ${
                    active
                      ? "border-gold text-gold"
                      : "border-navy text-navy"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded px-2 py-3 text-sm font-semibold tracking-widest ${
                  active ? "text-gold" : "text-navy"
                }`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      ) : null}
    </header>
  );
}
