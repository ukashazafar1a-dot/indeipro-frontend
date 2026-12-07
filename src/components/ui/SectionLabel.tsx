type SectionLabelProps = {
  children: React.ReactNode;
  align?: "center" | "left";
  className?: string;
};

export function SectionLabel({
  children,
  align = "center",
  className = "",
}: SectionLabelProps) {
  const label = (
    <p className="font-display text-[12px] font-medium tracking-[0.32em] text-gold uppercase md:text-[13px]">
      {children}
    </p>
  );

  if (align === "left") {
    return (
      <div className={`mb-10 flex items-center gap-4 ${className}`}>
        <span className="h-px w-9 shrink-0 bg-gold" aria-hidden />
        {label}
      </div>
    );
  }

  return (
    <div className={`mb-9 flex items-center justify-center gap-4 ${className}`}>
      <span className="h-px w-9 shrink-0 bg-gold" aria-hidden />
      {label}
    </div>
  );
}
