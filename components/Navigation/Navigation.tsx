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
  /** Accessible name of the navigation landmark. */
  ariaLabel?: string;
};

const link =
  "block rounded-control px-4 py-2 text-button uppercase transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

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
    <nav aria-label={ariaLabel} className="relative bg-canvas">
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
        className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full z-10 flex-col gap-2 border-b border-line bg-canvas p-4 md:static md:flex md:flex-row md:border-0 md:p-0`}
      >
        {items.map((item) => {
          const current = item.href === currentHref;
          return (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={current ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`${link} ${current ? "bg-accent text-canvas" : "text-ink hover:bg-surface"}`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
