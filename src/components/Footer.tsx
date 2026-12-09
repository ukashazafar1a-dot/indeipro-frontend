import Link from "next/link";
import { Logo } from "./Logo";
import { footerNav, socialLinks } from "@/lib/nav";

function SocialIcon({ label }: { label: string }) {
  if (label === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
        <path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v7h3v-7h2.5l.5-3H14V9z" />
      </svg>
    );
  }
  if (label === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
        <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 4.5A4.5 4.5 0 1 0 16.5 12 4.5 4.5 0 0 0 12 7.5zm0 7.2A2.7 2.7 0 1 1 14.7 12 2.7 2.7 0 0 1 12 14.7zM17.8 6.9a1.05 1.05 0 1 0 1.05 1.05A1.05 1.05 0 0 0 17.8 6.9z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
      <path d="M18.2 3H21l-6.6 7.5L22 21h-5.8l-4.5-5.9L6.4 21H3.6l7-8L2.2 3h5.9l4.1 5.4L18.2 3z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto bg-navy text-white">
      <div className="flex w-full flex-col gap-10 px-4 py-12 sm:px-6 sm:py-14 md:flex-row md:items-start md:justify-between md:px-10">
        <div className="space-y-6">
          <Logo variant="footer" />
          <nav className="flex flex-wrap gap-x-5 gap-y-3 sm:gap-x-7" aria-label="Footer">
            {footerNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13px] font-semibold tracking-[0.16em] text-white/85 transition-opacity hover:opacity-70 sm:text-[14px] md:text-[15px]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start gap-5 md:items-end">
          <div className="flex items-center gap-3.5">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold transition-colors hover:bg-gold hover:text-navy"
                aria-label={item.label}
              >
                <SocialIcon label={item.label} />
              </a>
            ))}
          </div>
          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center rounded-sm bg-gold px-7 py-3.5 text-[13px] font-bold tracking-[0.16em] text-navy transition-opacity hover:opacity-90 sm:w-auto md:text-[14px]"
          >
            GET IN TOUCH
          </Link>
          <div className="flex flex-wrap gap-x-5 gap-y-2 sm:gap-x-6">
            <Link
              href="/privacy-policy"
              className="text-[11px] tracking-[0.14em] text-white/70 hover:text-white sm:text-[12px] md:text-[13px]"
            >
              PRIVACY POLICY
            </Link>
            <Link
              href="/terms-and-conditions"
              className="text-[11px] tracking-[0.14em] text-white/70 hover:text-white sm:text-[12px] md:text-[13px]"
            >
              TERMS &amp; CONDITIONS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
