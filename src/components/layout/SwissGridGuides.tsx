export function SwissGridGuides() {
  return (
    <div
      className="grid grid-cols-4 absolute inset-y-0 left-gutter-lg right-gutter-lg md:left-gutter-xl md:right-gutter-xl lg:left-44 lg:right-0 pointer-events-none z-0 border-l border-r lg:border-r-0 border-outline-variant/45"
      aria-hidden="true"
    >
      <div className="border-r border-outline-variant/35 h-full" />
      <div className="border-r border-outline-variant/35 h-full" />
      <div className="border-r border-outline-variant/35 h-full" />
      <div className="h-full" />
    </div>
  );
}
