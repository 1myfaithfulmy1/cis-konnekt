import { ChevronDown, type LucideIcon } from "lucide-react";

export function SelectField({
  value,
  onChange,
  options,
  ariaLabel,
  icon: Icon,
}: {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  ariaLabel: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="relative flex-1">
      {Icon ? (
        <Icon size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
      ) : null}
      <select
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full appearance-none truncate rounded-xl border border-border bg-surface-2 py-2.5 ${
          Icon ? "pl-8" : "pl-3"
        } pr-7 text-xs text-foreground transition-colors duration-150 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={14}
        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-muted"
      />
    </div>
  );
}
