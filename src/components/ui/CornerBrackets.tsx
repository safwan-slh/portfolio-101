interface CornerBracketsProps {
  size?: "sm" | "md" | "lg";
  tone?: "outline" | "primary";
  hoverPrimary?: boolean;
}

const SIZE_MAP = {
  sm: "w-1.5 h-1.5",
  md: "w-2 h-2",
  lg: "w-3 h-3",
} as const;

const TONE_MAP = {
  outline: "border-outline",
  primary: "border-primary",
} as const;

export function CornerBrackets({
  size = "sm",
  tone = "outline",
  hoverPrimary = false,
}: CornerBracketsProps) {
  const sizeClass = SIZE_MAP[size];
  const toneClass = TONE_MAP[tone];
  const hoverClass = hoverPrimary
    ? "transition-colors duration-state-change ease-state-change group-hover:border-primary"
    : "";

  return (
    <>
      <span
        className={`absolute top-0 left-0 ${sizeClass} border-t border-l ${toneClass} ${hoverClass} pointer-events-none`}
        aria-hidden="true"
      />
      <span
        className={`absolute top-0 right-0 ${sizeClass} border-t border-r ${toneClass} ${hoverClass} pointer-events-none`}
        aria-hidden="true"
      />
      <span
        className={`absolute bottom-0 left-0 ${sizeClass} border-b border-l ${toneClass} ${hoverClass} pointer-events-none`}
        aria-hidden="true"
      />
      <span
        className={`absolute bottom-0 right-0 ${sizeClass} border-b border-r ${toneClass} ${hoverClass} pointer-events-none`}
        aria-hidden="true"
      />
    </>
  );
}
