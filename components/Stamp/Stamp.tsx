import Image from "next/image";

import dashes from "../../assets/stamp-ring.png";

type StampProps = {
  /** A few words, three to five. */
  children: string;
};

/** Round stamp with a dashed ring for a short status. It is not a button. */
export function Stamp({ children }: StampProps) {
  return (
    <p className="relative flex size-stamp -rotate-12 items-center justify-center rounded-control bg-stamp p-4 text-center text-caption uppercase text-canvas">
      <span aria-hidden="true" className="absolute inset-2">
        <Image src={dashes} alt="" fill sizes="132px" />
      </span>
      <span className="relative">{children}</span>
    </p>
  );
}
