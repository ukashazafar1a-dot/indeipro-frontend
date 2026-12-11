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

        <nav className="hidden items-center gap-1 lg:flex xl:gap-2" aria-label="Main">
          {mainNav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            // Live: Oswald 400 / 14px / ls 1.4px; active gold; inactive black; CONTACT gold pill
            if (item.pill) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full border border-gold px-[19px] py-[5px] font-display text-[14px] font-normal tracking-[1.4px] uppercase transition-colors ${
                    active ? "text-gold" : "text-black hover:text-gold"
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
                className={`px-[19px] py-[13px] font-display text-[14px] font-normal tracking-[1.4px] uppercase transition-colors ${
                  active ? "text-gold" : "text-black hover:text-gold"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-6 flex-col gap-[5px]">
            <span className="block h-[2px] w-full bg-black" />
            <span className="block h-[2px] w-full bg-black" />
            <span className="block h-[2px] w-full bg-black" />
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
                  className={`mt-1 rounded-full border border-gold px-4 py-3 text-center font-display text-[18px] font-normal tracking-[2.3px] uppercase ${
                    active ? "text-gold" : "text-black"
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
                className={`rounded px-2 py-3 font-display text-[18px] font-normal tracking-[2.3px] uppercase ${
                  active ? "text-gold" : "text-black"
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
