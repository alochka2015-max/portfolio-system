"use client";

import { Navigation } from "@/components/Navigation/Navigation";
import { useLang } from "@/lib/i18n";

/** The main menu of the page, in the chosen language. */
export function SiteMenu({ ariaLabel }: { ariaLabel?: string }) {
  const { t } = useLang();
  const items = [
    { label: t("tab.home"), href: "#home" },
    { label: t("tab.projects"), href: "#projects" },
    { label: t("tab.about"), href: "#about" },
    { label: t("tab.contact"), href: "#contact" },
  ];
  return (
    <Navigation
      items={items}
      currentHref="#home"
      variant="tabs"
      name={`${t("name.1")} ${t("name.2")}`}
      menuLabel={t("nav.menu")}
      ariaLabel={ariaLabel}
    />
  );
}
