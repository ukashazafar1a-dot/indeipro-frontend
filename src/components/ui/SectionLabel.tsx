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
  // Live about labels: Oswald 500, ~29–30px, letter-spacing 2.6px, single gold rule on the left
  const label = (
    <p className="font-display text-[29px] font-medium leading-none tracking-[2.6px] text-gold uppercase md:text-[30px]">
      {children}
    </p>
  );

  const rule = (
    <span
      className="h-[1.6px] w-[50px] shrink-0 bg-gold md:w-[60px]"
      aria-hidden
    />
  );

  if (align === "left") {
    return (
      <div className={`mb-9 flex items-center gap-[14px] ${className}`}>
        {rule}
        {label}
      </div>
    );
  }

  return (
    <div
      className={`mb-8 flex items-center justify-center gap-[14px] ${className}`}
    >
      {rule}
      {label}
    </div>
  );
}
