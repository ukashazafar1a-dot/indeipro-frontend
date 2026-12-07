"use client";

type GearSectionProps = {
  label: string;
  gearKey: string;
  brands: readonly string[];
  extra: readonly string[];
  value: Record<string, unknown>;
  onChange: (key: string, val: Record<string, unknown>) => void;
};

export function GearSection({
  label,
  gearKey,
  brands,
  extra,
  value,
  onChange,
}: GearSectionProps) {
  const selectedBrands: string[] = Array.isArray(value.brands)
    ? (value.brands as string[])
    : [];

  function toggleBrand(brand: string) {
    const next = selectedBrands.includes(brand)
      ? selectedBrands.filter((b) => b !== brand)
      : [...selectedBrands, brand];
    onChange(gearKey, { ...value, brands: next });
  }

  function setField(field: string, val: string) {
    onChange(gearKey, { ...value, [field]: val });
  }

  return (
    <div className="mb-8">
      <h3 className="mb-4 font-display text-lg italic text-white">{label}</h3>
      <p className="mb-3 text-xs tracking-wide text-white/70">
        Brand (able to check more than 1)
      </p>
      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {brands.map((brand) => (
          <label key={brand} className="flex cursor-pointer items-center gap-2 text-sm text-white">
            <input
              type="checkbox"
              checked={selectedBrands.includes(brand)}
              onChange={() => toggleBrand(brand)}
              className="h-4 w-4 rounded border border-white/40 bg-transparent accent-gold"
            />
            {brand}
          </label>
        ))}
      </div>

      {selectedBrands.includes("Other") && (
        <input
          type="text"
          placeholder="Other brand"
          value={String(value.otherBrand ?? "")}
          onChange={(e) => setField("otherBrand", e.target.value)}
          className="mb-3 w-full rounded-sm border border-white/20 bg-[#1a2b40] px-3 py-2 text-sm text-white placeholder-white/40"
        />
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        {extra.map((field) => (
          <input
            key={field}
            type="text"
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={String((value as Record<string, unknown>)[field] ?? "")}
            onChange={(e) => setField(field, e.target.value)}
            className="rounded-sm border border-white/20 bg-[#1a2b40] px-3 py-2 text-sm text-white placeholder-white/40"
          />
        ))}
      </div>
    </div>
  );
}
