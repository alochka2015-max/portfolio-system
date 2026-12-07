"use client";

import { useEffect, useId, useRef, useState } from "react";

export type NavigationItem = {
  label: string;
  href: string;
};

type NavigationProps = {
  /** Menu items in the order they are shown. */
  items: NavigationItem[];
  /** Address of the current page. Its item is marked as active. */
  currentHref: string;
  /** Text of the menu button on narrow screens. */
  menuLabel?: string;
  /** `bar` is a row of items, `tabs` is a column of coloured notebook tabs on wide screens. */
  variant?: "bar" | "tabs";
  /** Accessible name of the navigation landmark. */
  ariaLabel?: string;
};

const link =
  "block rounded-control px-4 py-2 text-button uppercase transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

// Tab colours repeat in this order.
const tabColors = [
  "md:bg-accent md:text-canvas",
  "md:bg-highlight md:text-ink",
  "md:bg-line md:text-ink",
  "md:bg-ink md:text-canvas",
];

const tab =
  "md:flex md:h-tab-height md:items-center md:justify-center md:rounded-l-none md:rounded-r-card md:hover:underline";

/**
 * Main navigation of the site.
 * On wide screens the items sit in one row. On narrow screens a button opens
 * the menu over the page content; Escape closes it.
 */
export function Navigation({
  items,
  currentHref,
  menuLabel = "Menu",
  ariaLabel = "Main",
  variant = "bar",
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <nav aria-label={ariaLabel} className={`relative ${variant === "tabs" ? "" : "bg-canvas"}`}>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className="rounded-control border border-ink-muted px-4 py-2 text-button uppercase text-ink transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:hidden"
      >
        {menuLabel}
      </button>
      <ul
        id={listId}
        className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full z-10 flex-col gap-2 border-line bg-canvas max-md:border-b max-md:p-4 md:static md:flex ${variant === "tabs" ? "md:flex-col md:bg-transparent" : "md:flex-row"}`}
      >
        {items.map((item, index) => {
          const current = item.href === currentHref;
          return (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={current ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`${link} ${current ? "bg-accent text-canvas" : "text-ink hover:bg-surface"}${
                  variant === "tabs"
                    ? ` ${tab} ${tabColors[index % tabColors.length]} ${current ? "md:w-tab-active" : "md:w-tab"}`
                    : ""
                }`}
              >
                <span className={variant === "tabs" ? "md:writing-vertical" : undefined}>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
