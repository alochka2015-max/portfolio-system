import Image from "next/image";

import dashes from "../../assets/stamp-ring.png";

type StampProps = {
  /** A few words, three to five. */
  children: string;
};

/** Round stamp with a dashed ring for a short status. It is not a button. */
export function Stamp({ children }: StampProps) {
  return (
    <p className="relative flex size-tab -rotate-12 items-center justify-center rounded-control bg-highlight p-2 text-center text-caption uppercase text-ink lg:size-stamp">
      <span aria-hidden="true" className="absolute inset-2">
        <Image src={dashes} alt="" className="size-full" />
      </span>
      <span className="relative">{children}</span>
    </p>
  );
}
