interface StatusDotProps {
  variant?: "active" | "past" | "education";
  ariaLabel?: string;
  className?: string;
}

const DOT_STYLES = {
  active: "bg-primary",
  past: "bg-outline",
  education: "border border-outline bg-transparent",
} as const;

export function StatusDot({
  variant = "active",
  ariaLabel,
  className = "",
}: StatusDotProps) {
  return (
    <span
      role={ariaLabel ? "status" : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      className={`inline-block w-2 h-2 rounded-full shrink-0 ${DOT_STYLES[variant]} ${className}`}
    />
  );
}
