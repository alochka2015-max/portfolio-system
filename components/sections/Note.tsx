type NoteProps = {
  /** Short heading of the note. */
  title: string;
  /** One or two sentences. */
  children: string;
  className?: string;
};

/** Note pinned to the sheet. It has a border instead of a shadow. */
export function Note({ title, children, className }: NoteProps) {
  return (
    <aside
      className={`relative rotate-2 rounded-card border border-ink-muted/30 bg-surface p-4${className ? ` ${className}` : ""}`}
    >
      <span
        aria-hidden="true"
        className="absolute -top-2 left-1/2 size-4 rounded-control border border-canvas bg-ink"
      />
      <h3 className="text-caption uppercase">{title}</h3>
      <p className="pt-2 text-body">{children}</p>
    </aside>
  );
}
