"use client";

import { Sheet } from "@/components/Sheet/Sheet";
import { useLang } from "@/lib/i18n";

import { SectionTabs } from "./SectionTabs";

import { CertificateCard } from "./CertificateCard";

export function About() {
  const { t } = useLang();
  return (
    <section id="about" data-intro-group="about" aria-labelledby="about-title" className="relative">
      <SectionTabs section="about" />
      <Sheet>
        <div className="py-8 pr-4 pl-8 lg:pr-8">
          <div className="flex flex-col gap-8 pl-3 lg:grid lg:grid-cols-2 lg:items-center">
            <div className="flex flex-col items-start gap-6">
              <p data-intro="about-1" className="rounded-control border border-ink px-4 py-2 text-caption uppercase">
                02 {t("path.eyebrow")}
              </p>
              <h2 data-intro="about-0" id="about-title" className="font-display text-heading uppercase">
                {t("path.l1")} {t("path.l2a")}{t("path.l2b")}
              </h2>
              <p data-intro="about-3">{t("path.text")}</p>
              <p data-intro="about-4" className="flex items-center gap-3 text-button">
                <span aria-hidden="true" className="size-2 shrink-0 rounded-control bg-highlight" />
                {t("path.noteM")}
              </p>
            </div>
            <div data-intro="about-2" className="flex flex-col gap-6 md:max-lg:w-2/3 md:max-lg:self-center">
              <CertificateCard
                src="/certificates/goit-ux-ui.webp"
                width={1532}
                height={1080}
                alt={t("path.certAlt")}
                caption={t("path.cert")}
                linkLabel={t("cert.view")}
              />
              <CertificateCard
                src="/certificates/ai-web-designer.webp"
                width={1525}
                height={1007}
                alt={t("path.cert2Alt")}
                caption={t("path.cert2")}
                linkLabel={t("cert.view")}
              />
            </div>
          </div>
        </div>
      </Sheet>
    </section>
  );
}
