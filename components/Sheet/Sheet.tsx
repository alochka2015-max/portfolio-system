import Image from "next/image";
import type { ReactNode } from "react";

import ring from "../../assets/spiral-ring.svg";

type SheetProps = {
  /** Content written on the sheet. */
  children: ReactNode;
};

const rings = Array.from({ length: 28 }, (_, index) => index);

/**
 * Notebook sheet: squared paper with a margin line, a second sheet behind it
 * and a spiral binding on top.
 */
export function Sheet({ children }: SheetProps) {
  return (
    <div className="relative flex h-full flex-col pt-8">
      <div className="relative flex-1">
        <div aria-hidden="true" className="absolute inset-0 rotate-1 rounded-card bg-surface" />
        <div className="paper-grid relative h-full overflow-hidden rounded-card border border-surface bg-canvas">
          <div aria-hidden="true" className="absolute inset-y-0 left-8 w-px bg-ink-muted/30" />
          <div className="relative h-full">{children}</div>
        </div>
        <div aria-hidden="true" className="absolute inset-x-8 -top-8 flex justify-between">
          {rings.map((index) => (
            <Image key={index} src={ring} alt="" className={`h-auto w-6 ${index < 10 ? "" : "hidden lg:block"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
