import Link from "next/link";

type GoldButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function GoldButton({ href, children, className = "" }: GoldButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center bg-gold px-6 py-3 text-[11px] font-bold tracking-[0.16em] text-navy uppercase transition-opacity hover:opacity-90 ${className}`}
    >
      {children}
    </Link>
  );
}
