import Image from "next/image";

import photo from "@/assets/hero-alla.png";
import { Button } from "@/components/Button/Button";
import { Navigation } from "@/components/Navigation/Navigation";

// Pages from the plan do not exist yet, so the menu points to anchors.
const menu = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <>
      <header className="flex justify-end p-4">
        <Navigation items={menu} currentHref="#home" />
      </header>
      <main>
        <section id="home" className="flex flex-col gap-6 px-8 pt-8">
          <p className="text-center text-caption uppercase text-ink-muted">UX/UI Designer</p>
          <h1 className="text-center font-display text-heading uppercase md:text-display">
            Alla Kulykova
          </h1>
          <div className="grid gap-8 md:grid-cols-4">
            <div className="flex flex-col items-start gap-6 md:pt-8">
              <p>
                I design user-friendly and visually distinctive interfaces for businesses and
                product teams — easy to use and easy to recognise.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button href="mailto:alochka2015@gmail.com">Email me</Button>
                <Button variant="secondary" href="#projects">
                  Projects
                </Button>
              </div>
              <p className="text-caption uppercase">Open to projects and roles</p>
            </div>
            <div className="md:col-span-2">
              <Image
                src={photo}
                alt="Portrait of Alla Kulykova"
                sizes="(min-width: 768px) 50vw, 100vw"
                loading="eager"
                fetchPriority="high"
                className="aspect-portrait w-full object-cover"
              />
            </div>
            <dl className="flex flex-col gap-2 md:pt-8">
              <dt className="text-caption uppercase text-ink-muted">Based in</dt>
              <dd className="font-display text-heading uppercase">Spain</dd>
              <dt className="text-caption uppercase text-ink-muted">Languages</dt>
              <dd className="font-display text-heading uppercase">EN · UA · ES</dd>
            </dl>
          </div>
        </section>
        {/* Targets for the menu anchors; their content comes in the next steps. */}
        <section id="projects" />
        <section id="about" />
        <section id="contact" />
      </main>
    </>
  );
}
