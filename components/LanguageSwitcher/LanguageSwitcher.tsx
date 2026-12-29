export type Language = "en" | "ua" | "es";

type LanguageSwitcherProps = {
  /** Language that is marked as active. */
  current?: Language;
  /** Called with the chosen language. Without it the buttons only look pressed. */
  onChange?: (language: Language) => void;
  /** Accessible name of the group. */
  label?: string;
};

// `lang` is the standard code: Ukrainian is "uk", while the label says UA.
const languages: { id: Language; label: string; lang: string }[] = [
  { id: "en", label: "EN", lang: "en" },
  { id: "ua", label: "UA", lang: "uk" },
  { id: "es", label: "ES", lang: "es" },
];

/**
 * Language switcher of the site. The page keeps the chosen language
 * and passes it back as `current`.
 */
export function LanguageSwitcher({ current = "en", onChange, label = "Language" }: LanguageSwitcherProps) {
  return (
    <div role="group" aria-label={label} className="flex items-center">
      {languages.map((language, index) => {
        const active = language.id === current;
        return (
          <span key={language.id} className="flex items-center">
            {index > 0 && (
              <span aria-hidden="true" className="text-caption text-ink-muted">
                ·
              </span>
            )}
            <button
            type="button"
            lang={language.lang}
            onClick={() => onChange?.(language.id)}
            aria-current={active ? "true" : undefined}
            className={`cursor-pointer rounded-control p-2 text-caption transition-colors hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${active ? "text-ink" : "text-ink-muted"}`}
          >
              {language.label}
            </button>
          </span>
        );
      })}
    </div>
  );
}
