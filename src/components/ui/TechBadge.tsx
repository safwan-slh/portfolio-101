interface TechBadgeProps {
  label: string;
  variant?: "project" | "skill" | "modal";
}

const VARIANT_STYLES = {
  project:
    "inline-flex items-center px-gutter-sm py-gutter-xs bg-surface-container border border-outline-variant rounded-sm text-on-surface font-mono text-label-sm uppercase",
  skill:
    "inline-flex items-center px-gutter-sm py-gutter-xs bg-surface-container-low border border-outline-variant hover:border-primary hover:bg-surface rounded-sm text-on-surface font-mono text-label-md transition-colors duration-state-change ease-state-change",
  modal:
    "inline-flex items-center px-gutter-sm py-gutter-xs bg-surface border border-outline-variant rounded-sm text-on-surface font-mono text-label-sm uppercase",
} as const;

export function TechBadge({ label, variant = "project" }: TechBadgeProps) {
  return <span className={VARIANT_STYLES[variant]}>{label}</span>;
}
