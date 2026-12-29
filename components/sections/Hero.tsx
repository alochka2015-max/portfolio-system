"use client";

import Image from "next/image";

import photo from "@/assets/hero-alla.png";
import { Button } from "@/components/Button/Button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher/LanguageSwitcher";
import { Pill } from "@/components/Pill/Pill";
import { Sheet } from "@/components/Sheet/Sheet";
import { Stamp } from "@/components/Stamp/Stamp";
import { useLang } from "@/lib/i18n";

import { SectionTabs } from "./SectionTabs";

export function Hero() {
  const { lang, setLang, t } = useLang();
  // From `xl` the hero is one screen high and its parts are placed on the sheet
  // in the same proportions as in the Figma frame. The negative margin cancels
  // the page padding, so the section is exactly as high as the screen.
  return (
    <section id="home" data-intro-group="hero" className="relative xl:-my-8 xl:h-screen xl:py-8">
      <SectionTabs section="home" />
      <Sheet>
        {/* Below `xl` the parts form a column in this order. */}
        <div className="flex flex-col gap-6 py-8 xl:h-full">
          <div data-intro="hero-1" className="flex justify-center xl:absolute xl:inset-x-0 xl:top-1/12 xl:z-20">
            <Pill>{t("hero.role")}</Pill>
          </div>
          <h1 data-intro="hero-0" className={`px-8 text-center font-display text-heading uppercase lg:text-display xl:absolute xl:inset-x-0 xl:top-1/6 xl:whitespace-nowrap ${lang === "ua" ? "xl:tracking-tighter" : ""}`}>
            {t("name.1")} {t("name.2")}
          </h1>
          <div data-intro="hero-2" className="relative aspect-portrait w-full md:max-xl:w-3/4 md:max-xl:self-center xl:absolute xl:top-1/3 xl:left-1/2 xl:z-10 xl:h-3/4 xl:w-auto xl:-translate-x-1/2">
            <Image
              src={photo}
              alt={t("hero.portraitAlt")}
              fill
              sizes="(min-width: 1280px) 50vw, 100vw"
              loading="eager"
              fetchPriority="high"
              className="object-cover"
            />
            {/* Below `lg` the stamp lies over the right edge of the photo. */}
            <div data-intro="hero-4" className="absolute right-2 bottom-8 lg:hidden">
              <Stamp>{t("hero.stamp")}</Stamp>
            </div>
          </div>
          <div data-intro="hero-3" className="flex flex-col items-start gap-6 pl-8 max-xl:pr-8 xl:absolute xl:top-5/11 xl:left-8 xl:z-20 xl:w-1/4">
            <p>{t("hero.lead")}</p>
            <div className="flex flex-col gap-3 self-stretch md:flex-row md:flex-wrap">
              <Button href="mailto:alochka2015@gmail.com">{t("hero.email")}</Button>
              <Button variant="secondary" href="#projects">
                {t("hero.projects")}
              </Button>
            </div>
          </div>
          <dl data-intro="hero-1" className="flex flex-col gap-2 max-xl:px-8 xl:absolute xl:top-5/11 xl:left-3/4 xl:z-20">
            <dt className="text-caption uppercase text-ink-muted">{t("hero.basedIn")}</dt>
            <dd className="font-display text-heading uppercase">{t("hero.spain")}</dd>
            <dt className="text-caption uppercase text-ink-muted">{t("hero.languages")}</dt>
            <dd className="font-display text-heading uppercase">EN · UA · ES</dd>
          </dl>
          <div data-intro="hero-3" className="px-6 xl:absolute xl:top-8 xl:left-8 xl:z-20 xl:px-8">
            <LanguageSwitcher current={lang} onChange={setLang} label={t("lang.group")} />
          </div>
          <div data-intro="hero-4" className="self-end max-lg:hidden max-xl:px-8 xl:absolute xl:right-4 xl:bottom-8 xl:z-20">
            <Stamp>{t("hero.stamp")}</Stamp>
          </div>
        </div>
      </Sheet>
    </section>
  );
}
