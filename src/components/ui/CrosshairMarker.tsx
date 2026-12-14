interface CrosshairMarkerProps {
  className?: string;
}

export function CrosshairMarker({ className = "" }: CrosshairMarkerProps) {
  return (
    <svg
      className={`w-4 h-4 text-outline pointer-events-none ${className}`}
      viewBox="0 0 15 15"
      fill="none"
      aria-hidden="true"
    >
      <path d="M7.5 0V15M0 7.5H15" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
