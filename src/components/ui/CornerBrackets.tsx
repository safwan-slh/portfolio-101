interface CornerBracketsProps {
  size?: "sm" | "md" | "lg";
  tone?: "outline" | "primary";
  hoverPrimary?: boolean;
  /** "border" aligns brackets flush over a 1px outer border (-inset-px); "inset" aligns at 0px. */
  align?: "inset" | "border";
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
  align = "inset",
}: CornerBracketsProps) {
  const sizeClass = SIZE_MAP[size];
  const toneClass = TONE_MAP[tone];
  const hoverClass = hoverPrimary
    ? "transition-colors duration-state-change ease-state-change group-hover/btn:border-primary group-hover:border-primary"
    : "";

  const top = align === "border" ? "-top-px" : "top-0";
  const bottom = align === "border" ? "-bottom-px" : "bottom-0";
  const left = align === "border" ? "-left-px" : "left-0";
  const right = align === "border" ? "-right-px" : "right-0";

  return (
    <>
      <span
        className={`absolute ${top} ${left} z-20 ${sizeClass} border-t border-l ${toneClass} ${hoverClass} pointer-events-none`}
        aria-hidden="true"
      />
      <span
        className={`absolute ${top} ${right} z-20 ${sizeClass} border-t border-r ${toneClass} ${hoverClass} pointer-events-none`}
        aria-hidden="true"
      />
      <span
        className={`absolute ${bottom} ${left} z-20 ${sizeClass} border-b border-l ${toneClass} ${hoverClass} pointer-events-none`}
        aria-hidden="true"
      />
      <span
        className={`absolute ${bottom} ${right} z-20 ${sizeClass} border-b border-r ${toneClass} ${hoverClass} pointer-events-none`}
        aria-hidden="true"
      />
    </>
  );
}
