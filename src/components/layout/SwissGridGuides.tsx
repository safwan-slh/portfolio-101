export function SwissGridGuides() {
  return (
    <div
      className="hidden lg:grid grid-cols-4 absolute inset-y-0 left-44 right-0 pointer-events-none z-0 border-l border-outline-variant/45"
      aria-hidden="true"
    >
      <div className="border-r border-outline-variant/35 h-full" />
      <div className="border-r border-outline-variant/35 h-full" />
      <div className="border-r border-outline-variant/35 h-full" />
      <div className="h-full" />
    </div>
  );
}
