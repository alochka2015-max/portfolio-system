type PillProps = {
  /** Short label, for example the role. */
  children: string;
};

/** Slightly tilted label stuck on the page. It is not a button. */
export function Pill({ children }: PillProps) {
  return (
    <span className="inline-block -rotate-3 rounded-control border border-ink bg-accent px-6 py-2 text-button uppercase text-canvas">
      {children}
    </span>
  );
}
