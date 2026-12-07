export type Language = "en" | "ua" | "es";

type LanguageSwitcherProps = {
  /** Language that is marked as active. */
  current?: Language;
};

// `lang` is the standard code: Ukrainian is "uk", while the label says UA.
const languages: { id: Language; label: string; lang: string }[] = [
  { id: "en", label: "EN", lang: "en" },
  { id: "ua", label: "UA", lang: "uk" },
  { id: "es", label: "ES", lang: "es" },
];

/**
 * Language switcher of the site. Translations do not exist yet,
 * so pressing a button changes nothing.
 */
export function LanguageSwitcher({ current = "en" }: LanguageSwitcherProps) {
  return (
    <div role="group" aria-label="Language" className="flex items-center">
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
