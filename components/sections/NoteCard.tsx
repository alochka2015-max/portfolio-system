type NoteCardProps = {
  /** Short heading of the note. */
  title: string;
  /** One or two sentences. */
  children: string;
};

/** Sticky note pinned to the sheet. The pin is shown from `lg`. */
export function NoteCard({ title, children }: NoteCardProps) {
  return (
    <div className="relative -rotate-3 rounded-card bg-accent p-6 text-canvas">
      <span
        aria-hidden="true"
        className="absolute -top-2 left-1/2 size-4 rounded-control border border-canvas bg-ink max-lg:hidden"
      />
      <h3 className="text-caption uppercase">{title}</h3>
      <p className="pt-2">{children}</p>
    </div>
  );
}
