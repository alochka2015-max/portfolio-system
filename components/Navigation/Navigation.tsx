"use client";

import { useEffect, useId, useRef, useState } from "react";

export type NavigationItem = {
  label: string;
  href: string;
  /** Link to another site: opens in a new tab and is never active. */
  external?: boolean;
};

type NavigationProps = {
  /** Menu items in the order they are shown. */
  items: NavigationItem[];
  /**
   * Address of the current page. Its item is marked as active.
   * When items point to anchors on the page, the active item follows the scroll.
   */
  currentHref: string;
  /** Text of the menu button on narrow screens. */
  menuLabel?: string;
  /** Name shown next to the menu button on narrow screens. */
  name?: string;
  /**
   * `bar` is a row of items from 768px, `tabs` is a column of coloured notebook tabs
   * from 1024px.
   */
  variant?: "bar" | "tabs";
  /** Accessible name of the navigation landmark. */
  ariaLabel?: string;
};

const link =
  "block rounded-control px-4 py-2 text-button uppercase transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

// Tab colours repeat in this order.
const tabColors = [
  "lg:bg-accent lg:text-canvas",
  "lg:bg-highlight lg:text-ink",
  "lg:bg-surface lg:text-ink",
  "lg:bg-ink lg:text-canvas",
];

const tab =
  "lg:flex lg:h-tab-height lg:items-center lg:justify-center lg:rounded-l-none lg:rounded-r-card lg:hover:underline";

// Each variant switches from the menu button to the open list at its own width.
const layout = {
  bar: {
    narrowOnly: "md:hidden",
    list: "max-md:border-b max-md:p-4 md:static md:flex md:flex-row",
  },
  tabs: {
    narrowOnly: "lg:hidden",
    list: "max-lg:border-b max-lg:p-4 lg:static lg:flex lg:flex-col lg:bg-transparent",
  },
};

/** The anchor item whose section is on screen, or `null` when the page has none. */
function useScrolledHref(items: NavigationItem[]) {
  const [href, setHref] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const sections = items.flatMap((item) => {
        const element = item.href.startsWith("#") ? document.getElementById(item.href.slice(1)) : null;
        return element ? [{ href: item.href, top: element.getBoundingClientRect().top }] : [];
      });
      if (sections.length === 0) return;

      const atBottom =
        window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      // A section is current once its top passes the upper third of the screen.
      // The last sections may never get there, so the bottom of the page is a special case.
      const current = atBottom
        ? (sections.find((section) => section.href === window.location.hash && section.top < window.innerHeight) ??
          sections.at(-1))
        : (sections.filter((section) => section.top <= window.innerHeight / 3).at(-1) ?? sections[0]);
      setHref(current!.href);
    };

    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [items]);

  return href;
}

/**
 * Main navigation of the site.
 * On wide screens the items are always visible. On narrow screens a button opens
 * the menu over the page content; Escape closes it.
 */
export function Navigation({
  items,
  currentHref,
  menuLabel = "Menu",
  ariaLabel = "Main",
  variant = "bar",
  name,
}: NavigationProps) {
  const scrolledHref = useScrolledHref(items);
  const activeHref = scrolledHref ?? currentHref;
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

  const { narrowOnly, list } = layout[variant];

  return (
    <nav aria-label={ariaLabel} className={`relative ${variant === "tabs" ? "" : "bg-canvas"}`}>
      <div className={`flex items-center gap-4 ${name ? "justify-between" : "justify-end"} ${narrowOnly}`}>
        {name && <span className="font-display text-heading uppercase">{name}</span>}
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((value) => !value)}
          className="rounded-control border border-ink-muted px-4 py-2 text-button uppercase text-ink transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {menuLabel}
        </button>
      </div>
      <ul
        id={listId}
        className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full z-10 flex-col gap-2 border-ink-muted/30 bg-canvas ${list}`}
      >
        {items.map((item, index) => {
          const current = !item.external && item.href === activeHref;
          return (
            <li key={item.href}>
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                aria-current={current ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`${link} ${current ? "bg-accent text-canvas" : "text-ink hover:bg-surface"}${
                  variant === "tabs"
                    ? ` ${tab} ${tabColors[index % tabColors.length]} ${current ? "lg:w-tab-active" : "lg:w-tab"}`
                    : ""
                }`}
              >
                <span className={variant === "tabs" ? "lg:writing-vertical" : undefined}>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
