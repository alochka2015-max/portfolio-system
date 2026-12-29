import Image, { type StaticImageData } from "next/image";

type WorkCardProps = {
  /** Cover image of the project. Shown with the `aspect-cover` ratio. */
  image: StaticImageData;
  /** Text description of the cover for screen readers. */
  imageAlt: string;
  /** Project type, for example "Website" or "Mobile app". */
  kind: string;
  /** Short status label, for example "Concept" or "Study project". */
  badge: string;
  /** Project name. */
  title: string;
  /** One sentence about the concept. */
  text: string;
  /** Address of the case page. The whole card is a link. */
  href: string;
  /** Label of the link line at the bottom of the card. */
  linkLabel?: string;
};

/**
 * Card of one portfolio project.
 * The whole card is one link: it has hover and a visible focus outline.
 */
export function WorkCard({
  image,
  imageAlt,
  kind,
  badge,
  title,
  text,
  href,
  linkLabel = "View case →",
}: WorkCardProps) {
  return (
    <a
      href={href}
      className="flex flex-col gap-4 rounded-card border border-ink-muted/30 bg-surface p-4 text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <div className="relative aspect-cover overflow-hidden rounded-card">
        <Image src={image} alt={imageAlt} fill className="object-cover" />
      </div>
      <div className="flex items-center gap-3">
        <span className="text-caption uppercase text-ink-muted">{kind}</span>
        <span className="rounded-control bg-highlight px-3 py-2 text-caption uppercase text-ink">
          {badge}
        </span>
      </div>
      <h3 className="font-display text-heading">{title}</h3>
      <p className="text-body">{text}</p>
      <span className="text-button underline">{linkLabel}</span>
    </a>
  );
}
