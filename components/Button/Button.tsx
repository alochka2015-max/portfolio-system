import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { useId } from "react";

export type ButtonVariant = "primary" | "secondary";

type ButtonProps = {
  /** Visual weight of the button. `primary` is filled with accent, `secondary` is an outline. */
  variant?: ButtonVariant;
  /** Turns the button off. Uses `aria-disabled`, so the button stays reachable with the keyboard. */
  disabled?: boolean;
  /** Short text that explains why the button is off. Shown under the button and linked with `aria-describedby`. */
  disabledReason?: string;
  /** When set, the button renders as a link (for example `mailto:` or an in-page anchor). */
  href?: string;
  /** For a link to another site: opens it in a new tab. Works only with `href`. */
  external?: boolean;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"button">, "disabled" | "children">;

const base =
  "inline-flex items-center justify-center rounded-control px-6 py-3 text-button transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const enabled: Record<ButtonVariant, string> = {
  primary: "bg-accent text-canvas hover:bg-ink cursor-pointer",
  secondary: "bg-canvas text-ink border border-ink-muted hover:bg-surface cursor-pointer",
};

const off = "bg-surface text-ink-muted border border-surface cursor-not-allowed";

/**
 * Main action button of the portfolio system.
 * Colors, radius and text size come only from tokens.
 */
export function Button({
  variant = "primary",
  disabled = false,
  disabledReason,
  href,
  external = false,
  children,
  className,
  onClick,
  ...rest
}: ButtonProps) {
  const reasonId = useId();
  const describedBy = disabled && disabledReason ? reasonId : undefined;
  const classes = `${base} ${disabled ? off : enabled[variant]}${className ? ` ${className}` : ""}`;

  const handleClick: ButtonProps["onClick"] = (event) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  const control = href ? (
    <a
      href={disabled ? undefined : href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      role={disabled ? "link" : undefined}
      tabIndex={disabled ? 0 : undefined}
      aria-disabled={disabled || undefined}
      aria-describedby={describedBy}
      className={classes}
    >
      {children}
    </a>
  ) : (
    <button
      type="button"
      aria-disabled={disabled || undefined}
      aria-describedby={describedBy}
      className={classes}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </button>
  );

  if (!(disabled && disabledReason)) return control;

  return (
    <span className="inline-flex flex-col items-start gap-2">
      {control}
      <span id={reasonId} className="text-caption text-ink-muted">
        {disabledReason}
      </span>
    </span>
  );
}
