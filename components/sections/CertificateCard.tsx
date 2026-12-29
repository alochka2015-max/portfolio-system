import Image from "next/image";

type CertificateCardProps = {
  /** Address of the scan in `public/`. */
  src: string;
  /** Size of the scan in pixels. */
  width: number;
  height: number;
  /** Text description of the scan. */
  alt: string;
  /** Course, program and date under the scan. */
  caption: string;
  /** Text of the link under the caption. */
  linkLabel?: string;
};

/** Card with the scan of a certificate. The link opens the full scan in a new tab. */
export function CertificateCard({ src, width, height, alt, caption, linkLabel = "View certificate" }: CertificateCardProps) {
  return (
    <article className="flex flex-col gap-3 rounded-card border border-ink-muted/30 bg-surface p-4">
      <Image
        src={src}
        width={width}
        height={height}
        alt={alt}
        sizes="(min-width: 1024px) 40vw, 90vw"
        className="aspect-cover w-full rounded-card border border-ink-muted/30 object-cover"
      />
      <p className="text-caption uppercase text-ink-muted">{caption}</p>
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="self-start rounded-control text-button uppercase text-ink underline underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        {linkLabel}
      </a>
    </article>
  );
}
