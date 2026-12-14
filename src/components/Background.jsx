/** Fixed decorative backdrop: soft drifting glows over a faint grid. */
export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute -left-[10%] -top-[15%] h-[55vmax] w-[55vmax] animate-drift rounded-full bg-cobalt/20 blur-[110px] dark:bg-cobalt/15" />
      <div className="absolute -right-[15%] top-[20%] h-[45vmax] w-[45vmax] animate-drift-slow rounded-full bg-coral/15 blur-[120px] dark:bg-coral/12" />
    </div>
  );
}
