"use client";

import { useState } from "react";

import { Button } from "@/components/Button/Button";
import { Sheet } from "@/components/Sheet/Sheet";
import { WorkCard } from "@/components/WorkCard/WorkCard";
import aurum from "@/assets/work-aurum.png";
import bookMood from "@/assets/work-book-mood.png";
import mathur from "@/assets/work-mathur-gastrobar.png";
import olga from "@/assets/work-olga.png";
import receipt from "@/assets/work-never-lose-your-receipt.png";

import { behanceUrl } from "./links";

type Filter = "all" | "web" | "mobile" | "research";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "research", label: "UX research" },
];

const projects = [
  {
    title: "Never lose your receipt",
    kind: "Mobile app",
    badge: "Concept",
    image: receipt,
    imageAlt: "Never Lose Your Receipt app screens",
    text: "A mobile assistant that keeps receipts in one place, tracks return and warranty terms, and reminds you before they expire.",
    href: "https://www.behance.net/gallery/257982835/Never-Lose-a-Receipt-Mobile-App-UXUI-Case-Study",
    tags: ["mobile"],
  },
  {
    title: "Mathur Gastrobar",
    kind: "Website",
    badge: "Study project",
    image: mathur,
    imageAlt: "Mathur Gastrobar website",
    text: "A gastrobar website with expressive visual storytelling — typography, page composition and a strong visual hierarchy.",
    href: "https://www.behance.net/gallery/258110297/Madhur-Gastrobar-Restaurant-Website-Design",
    tags: ["web"],
  },
  {
    title: "Olga",
    kind: "Website",
    badge: "Study project",
    image: olga,
    imageAlt: "Olga website",
    text: "A website built on one visual concept across every page, with a consistent UI system and adaptive layouts.",
    href: "https://www.behance.net/gallery/258003953/OLGA-Website-for-a-Hair-Stylist",
    tags: ["web"],
  },
  {
    title: "Aurum",
    kind: "Website",
    badge: "Study project",
    image: aurum,
    imageAlt: "Aurum dental clinic website",
    text: "A premium website and brand identity for a dental implant clinic — a clear page structure and a calm, trustworthy visual system.",
    href: "https://www.behance.net/gallery/257937079/AURUM-Dental-Clinic-Website-Branding",
    tags: ["web"],
  },
  {
    title: "Book Mood",
    kind: "Mobile app",
    badge: "UX research + UI",
    image: bookMood,
    imageAlt: "Book Mood reading app screens",
    text: "A social reading app with book clubs, shared deadlines and gentle motivation — from persona and competitor analysis to user flow and UI.",
    href: "https://www.behance.net/gallery/258314857/BOOK-MOOD-Social-Reading-App-UXUI-Case-Study",
    tags: ["mobile", "research"],
  },
];

export function Projects() {
  const [active, setActive] = useState<Filter>("all");
  const shown = projects.filter((project) => active === "all" || project.tags.includes(active));

  return (
    <section id="projects" aria-labelledby="projects-title">
      <Sheet>
        <div className="py-8 pr-4 pl-8">
          <div className="flex flex-col gap-8 pl-3">
            <div className="flex flex-col items-start gap-6">
              <p className="rounded-control border border-ink px-4 py-2 text-caption uppercase">
                03 Selected projects
              </p>
              <h2 id="projects-title" className="font-display text-heading uppercase">
                Selected projects ({projects.length})
              </h2>
              <p className="text-lead">
                Five projects — two mobile apps and three websites. Each opens a short case: concept,
                research or goal, key decisions and final screens.
              </p>
              <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-3">
                {filters.map((filter) => (
                  <Button
                    key={filter.id}
                    variant={active === filter.id ? "primary" : "secondary"}
                    aria-pressed={active === filter.id}
                    onClick={() => setActive(filter.id)}
                  >
                    {filter.label}
                  </Button>
                ))}
              </div>
            </div>
            <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {shown.map((project) => (
                <li key={project.title} className="lg:odd:rotate-1 lg:even:-rotate-1">
                  <WorkCard
                    image={project.image}
                    imageAlt={project.imageAlt}
                    kind={project.kind}
                    badge={project.badge}
                    title={project.title}
                    text={project.text}
                    href={project.href}
                    linkLabel="View case →"
                  />
                </li>
              ))}
            </ul>
            <div className="flex flex-col items-start gap-3">
              <p className="text-caption uppercase text-ink-muted">
                Full UX process: persona → competitors → user flow → UI
              </p>
              <Button href={behanceUrl} external>
                All projects →
              </Button>
            </div>
          </div>
        </div>
      </Sheet>
    </section>
  );
}
