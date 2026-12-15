import type { ComponentPropsWithoutRef } from "react";
import { useId } from "react";

type FieldProps = {
  /** Visible label above the field. It is linked to the field with `htmlFor`. */
  label: string;
  /** Short hint under the field. Shown while there is no error. */
  hint?: string;
  /** Error text. When set, it replaces the hint and the field becomes invalid. */
  error?: string;
  /** Hidden prefix read by screen readers before the error text. */
  errorPrefix?: string;
  /** Several rows for a message. The text is never cut at a limit. */
  multiline?: boolean;
  /** Number of visible rows of the multiline field. */
  rows?: number;
} & Omit<ComponentPropsWithoutRef<"input">, "maxLength" | "size">;

const control =
  "w-full border bg-surface px-6 py-3 text-body text-ink placeholder:text-ink-muted " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/**
 * Text field of the portfolio system: label, field, hint or error.
 * Colors, radius and text size come only from tokens.
 */
export function Field({
  label,
  hint,
  error,
  errorPrefix = "Помилка:",
  multiline = false,
  rows = 5,
  id,
  className,
  ...rest
}: FieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const messageId = `${fieldId}-message`;
  const message = error ?? hint;

  const shared = {
    id: fieldId,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": message ? messageId : undefined,
    className: `${control} ${error ? "border-danger" : "border-ink-muted"}`,
  };

  return (
    <div className={`flex flex-col gap-2${className ? ` ${className}` : ""}`}>
      <label htmlFor={fieldId} className="text-caption text-ink">
        {label}
      </label>
      {multiline ? (
        <textarea
          {...(rest as ComponentPropsWithoutRef<"textarea">)}
          {...shared}
          rows={rows}
          className={`${shared.className} resize-y rounded-card`}
        />
      ) : (
        <input type="text" {...rest} {...shared} className={`${shared.className} rounded-control`} />
      )}
      {message && (
        <p
          id={messageId}
          className={`flex items-start gap-2 text-caption ${error ? "text-danger" : "text-ink-muted"}`}
        >
          {error && (
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="size-4 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="8" cy="8" r="7" />
              <path d="M8 4.5v4M8 11.5v.01" />
            </svg>
          )}
          <span>
            {error && <span className="sr-only">{errorPrefix} </span>}
            {message}
          </span>
        </p>
      )}
    </div>
  );
}
