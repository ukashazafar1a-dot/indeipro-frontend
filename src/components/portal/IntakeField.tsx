type IntakeFieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  onChange: (val: string) => void;
};

export function IntakeField({
  label,
  type = "text",
  required,
  placeholder,
  value,
  onChange,
}: IntakeFieldProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs tracking-wide text-white/80">
        {label}
        {required && <span className="ml-0.5 text-red-400">*</span>}
      </span>
      <input
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-sm border border-white/20 bg-[#1a2b40] px-3 py-2.5 text-sm text-white placeholder-white/40 focus:border-gold focus:outline-none"
      />
    </label>
  );
}
