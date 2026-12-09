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
    <p className="font-display text-[14px] font-medium tracking-[0.3em] text-gold uppercase md:text-[15px]">
      {children}
    </p>
  );

  // Live site always uses a single gold rule to the LEFT of the label
  if (align === "left") {
    return (
      <div className={`mb-9 flex items-center gap-[14px] ${className}`}>
        <span className="h-px w-8 shrink-0 bg-gold" aria-hidden />
        {label}
      </div>
    );
  }

  return (
    <div className={`mb-8 flex items-center justify-center gap-[14px] ${className}`}>
      <span className="h-px w-8 shrink-0 bg-gold" aria-hidden />
      {label}
    </div>
  );
}
