"use client";

import { useLang } from "@/lib/i18n";

import { SiteMenu } from "./SiteMenu";

/**
 * Notebook tabs stuck to the right edge of one sheet from 1024px.
 * They scroll with their sheet and stay on screen only while it is on screen.
 */
export function SectionTabs({
  section,
}: {
  section: "home" | "projects" | "about" | "contact" | "skills";
}) {
  const { t } = useLang();
  const names = {
    home: "tab.home",
    projects: "tab.projects",
    about: "tab.about",
    contact: "tab.contact",
    skills: "nav.menu",
  } as const;
  return (
    <div className="absolute inset-y-0 left-full z-10 -ml-4 w-tab-active max-lg:hidden">
      <div className="sticky top-8 pt-8">
        <div className="pt-8">
          <SiteMenu
            ariaLabel={
              section === "skills"
                ? t("nav.menu")
                : `${t("nav.menu")} · ${t(names[section])}`
            }
          />
        </div>
      </div>
    </div>
  );
}
