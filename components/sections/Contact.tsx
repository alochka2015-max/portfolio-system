"use client";

import { Button } from "@/components/Button/Button";
import { Sheet } from "@/components/Sheet/Sheet";
import { useLang } from "@/lib/i18n";

import { SectionTabs } from "./SectionTabs";

import { ContactForm } from "./ContactForm";
import { behanceUrl, linkedinUrl } from "./links";

const email = "alochka2015@gmail.com";

const contacts = [
  { label: "Email", value: email, href: `mailto:${email}` },
  { label: "LinkedIn", value: "alla-kulykova-designer", href: linkedinUrl },
  { label: "Behance", value: "alla-kulykova", href: behanceUrl },
];

export function Contact() {
  const { t } = useLang();
  return (
    <section id="contact" data-intro-group="contact" aria-labelledby="contact-title" className="relative">
      <SectionTabs section="contact" />
      <Sheet>
        <div className="p-8">
          <div className="flex flex-col gap-8 px-3 lg:grid lg:grid-cols-2 lg:items-start">
            <div className="flex flex-col items-start gap-6">
              <p data-intro="contact-1" className="rounded-control border border-ink px-4 py-2 text-caption uppercase">05 {t("contact.eyebrow")}</p>
              <h2 data-intro="contact-0" id="contact-title" className="font-display text-heading uppercase">
                {t("contact.write")}
              </h2>
              <p data-intro="contact-3">{t("contact.text")}</p>
              <div data-intro="contact-4" className="flex flex-wrap gap-3">
                <Button href="/cv/Alla_Kulykova_UIUX_CV.pdf" external>
                  {t("contact.cvEn")}
                </Button>
                <Button variant="secondary" href="/cv/Alla_Kulykova_UIUX_CV_ES.pdf" external>
                  {t("contact.cvEs")}
                </Button>
              </div>
              <div data-intro="contact-2" className="relative w-full -rotate-1 rounded-card border border-ink-muted/30 bg-surface p-4">
                <p className="text-caption uppercase text-ink-muted">{t("card.postmark").replace("\n", " · ")}</p>
                <p className="pt-2 text-caption uppercase">{t("card.to")}</p>
                <h3 className="pt-3 font-display text-heading uppercase">{t("card.hello")}</h3>
                <ul className="flex flex-col gap-3 pt-3">
                  {contacts.map((contact) => (
                    <li key={contact.label}>
                      <a
                        href={contact.href}
                        {...(contact.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="flex flex-col rounded-control py-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                      >
                        <span className="text-caption uppercase text-ink-muted">{contact.label}</span>
                        <span className="text-body">{contact.value}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div data-intro="contact-0">
              <ContactForm />
            </div>
          </div>
        </div>
      </Sheet>
    </section>
  );
}
