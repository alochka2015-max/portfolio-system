"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/Button/Button";
import { Sheet } from "@/components/Sheet/Sheet";
import { WorkCard } from "@/components/WorkCard/WorkCard";
import { useLang } from "@/lib/i18n";

import { SectionTabs } from "./SectionTabs";
import aurum from "@/assets/work-aurum.png";
import bookMood from "@/assets/work-book-mood.png";
import mathur from "@/assets/work-mathur-gastrobar.png";
import olga from "@/assets/work-olga.png";
import receipt from "@/assets/work-never-lose-your-receipt.png";

import { behanceUrl } from "./links";

type Filter = "all" | "web" | "mobile" | "research";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "filter.all2" },
  { id: "web", label: "filter.web2" },
  { id: "mobile", label: "filter.mobile2" },
  { id: "research", label: "filter.ux2" },
];

const projects = [
  {
    title: "Never lose your receipt",
    kind: "kind.app",
    badge: "badge.concept",
    image: receipt,
    imageAlt: "Never Lose Your Receipt app screens",
    text: "p1.text",
    href: "https://www.behance.net/gallery/257982835/Never-Lose-a-Receipt-Mobile-App-UXUI-Case-Study",
    tags: ["mobile"],
  },
  {
    title: "Mathur Gastrobar",
    kind: "kind.web",
    badge: "badge.study",
    image: mathur,
    imageAlt: "Mathur Gastrobar website",
    text: "p2.text",
    href: "https://www.behance.net/gallery/258110297/Madhur-Gastrobar-Restaurant-Website-Design",
    tags: ["web"],
  },
  {
    title: "Olga",
    kind: "kind.web",
    badge: "badge.study",
    image: olga,
    imageAlt: "Olga website",
    text: "p3.text",
    href: "https://www.behance.net/gallery/258003953/OLGA-Website-for-a-Hair-Stylist",
    tags: ["web"],
  },
  {
    title: "Aurum",
    kind: "kind.web",
    badge: "badge.study",
    image: aurum,
    imageAlt: "Aurum dental clinic website",
    text: "p4.text",
    href: "https://www.behance.net/gallery/257937079/AURUM-Dental-Clinic-Website-Branding",
    tags: ["web"],
  },
  {
    title: "Book Mood",
    kind: "kind.app",
    badge: "badge.research",
    image: bookMood,
    imageAlt: "Book Mood reading app screens",
    text: "p5.text",
    href: "https://www.behance.net/gallery/258314857/BOOK-MOOD-Social-Reading-App-UXUI-Case-Study",
    tags: ["mobile", "research"],
  },
];

export function Projects() {
  const { t } = useLang();
  const [active, setActive] = useState<Filter>("all");
  const row = useRef<HTMLUListElement>(null);
  const shown = projects.filter((project) => active === "all" || project.tags.includes(active));

  // A new filter starts the gallery from its first card.
  useEffect(() => {
    row.current?.scrollTo({ left: 0 });
  }, [active]);

  // One step is one card with its gap.
  const step = (direction: 1 | -1) => {
    const card = row.current?.firstElementChild as HTMLElement | undefined;
    if (!row.current || !card) return;
    row.current.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: "smooth" });
  };

  return (
    <section id="projects" data-intro-group="projects" aria-labelledby="projects-title" className="relative">
      <SectionTabs section="projects" />
      <Sheet>
        <div className="py-8 pr-4 pl-8 lg:pr-8">
          <div className="flex flex-col gap-8 pl-3">
            <div className="flex flex-col items-start gap-6">
              <p data-intro="projects-1" className="rounded-control border border-ink px-4 py-2 text-caption uppercase">
                03 {t("proj.eyebrow")}
              </p>
              <h2 data-intro="projects-0" id="projects-title" className="font-display text-heading uppercase">
                {t("proj.title")} ({projects.length})
              </h2>
              <p data-intro="projects-3" className="text-lead">{t("proj.lead")}</p>
              <div data-intro="projects-2" role="group" aria-label={t("filter.group")} className="flex flex-wrap gap-3">
                {filters.map((filter) => (
                  <Button
                    key={filter.id}
                    variant={active === filter.id ? "primary" : "secondary"}
                    aria-pressed={active === filter.id}
                    onClick={() => setActive(filter.id)}
                  >
                    {t(filter.label)}
                  </Button>
                ))}
              </div>
            </div>
            <ul
              ref={row}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto py-4 scrollbar-none"
            >
              {shown.map((project, index) => (
                <li key={project.title} data-intro={`projects-${[0, 2, 3, 4, 1][index]}`} className="w-4/5 shrink-0 snap-start md:w-2/5 xl:w-1/3 lg:odd:rotate-1 lg:even:-rotate-1">
                  <WorkCard
                    image={project.image}
                    imageAlt={project.imageAlt}
                    kind={t(project.kind)}
                    badge={t(project.badge)}
                    title={project.title}
                    text={t(project.text)}
                    href={project.href}
                    linkLabel={t("proj.viewCase")}
                  />
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between gap-4">
              <p className="text-caption uppercase text-ink-muted">{t("proj.swipe")}</p>
              <div className="flex gap-3">
                <Button variant="secondary" aria-label={t("proj.prev")} onClick={() => step(-1)}>
                  ←
                </Button>
                <Button variant="secondary" aria-label={t("proj.next")} onClick={() => step(1)}>
                  →
                </Button>
              </div>
            </div>
            <div data-intro="projects-2" className="flex flex-col items-start gap-3">
              <p className="text-caption uppercase text-ink-muted">
                {t("proj.stickyLabel")}: {t("proj.stickyText")}
              </p>
              <Button href={behanceUrl} external>
                {t("proj.all")}
              </Button>
            </div>
          </div>
        </div>
      </Sheet>
    </section>
  );
}
