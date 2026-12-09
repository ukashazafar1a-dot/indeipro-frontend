import Link from "next/link";

type LogoProps = {
  variant?: "header" | "footer";
  className?: string;
};

export function Logo({ variant = "header", className = "" }: LogoProps) {
  const indieClass = variant === "footer" ? "text-white" : "text-navy";
  const proBoxClass =
    variant === "footer"
      ? "bg-gold text-navy"
      : "bg-navy text-bg";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-1.5 font-display text-[1.35rem] font-bold tracking-[0.04em] uppercase sm:gap-2 sm:text-[1.65rem] md:text-[1.95rem] ${className}`}
      aria-label="Indie Pro home"
    >
      <span className={indieClass}>INDIE</span>
      <span
        className={`rounded-[5px] px-[0.42em] py-[0.2em] text-[0.92em] leading-none ${proBoxClass}`}
      >
        PRO
      </span>
    </Link>
  );
}
