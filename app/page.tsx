import Image from "next/image";

import photo from "@/assets/hero-alla.png";
import { Button } from "@/components/Button/Button";
import { Navigation } from "@/components/Navigation/Navigation";
import { Pill } from "@/components/Pill/Pill";
import { Sheet } from "@/components/Sheet/Sheet";
import { Stamp } from "@/components/Stamp/Stamp";

// Pages from the plan do not exist yet, so the menu points to anchors.
const menu = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <div className="flex flex-col overflow-x-clip py-8 md:flex-row-reverse md:items-start">
      <header className="flex justify-end px-4 md:pt-8 md:pl-0">
        <div className="md:w-tab-active md:pt-8">
          <Navigation items={menu} currentHref="#home" variant="tabs" />
        </div>
      </header>
      <main className="min-w-0 flex-1 px-4 md:pr-0 md:pl-8">
        <section id="home">
          <Sheet>
            <div className="flex flex-col items-center gap-4 px-8 pt-8">
              <Pill>UX/UI Designer</Pill>
              <h1 className="text-center font-display text-heading uppercase lg:text-display">
                Alla Kulykova
              </h1>
            </div>
            <div className="grid gap-6 px-8 md:grid-cols-4">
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
              </div>
              <div className="order-last self-end md:order-none md:col-span-2">
                <Image
                  src={photo}
                  alt="Portrait of Alla Kulykova"
                  sizes="(min-width: 768px) 50vw, 100vw"
                  loading="eager"
                  fetchPriority="high"
                  className="aspect-portrait w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between gap-6 md:py-8">
                <dl className="flex flex-col gap-2">
                  <dt className="text-caption uppercase text-ink-muted">Based in</dt>
                  <dd className="font-display text-heading uppercase">Spain</dd>
                  <dt className="text-caption uppercase text-ink-muted">Languages</dt>
                  <dd className="font-display text-heading uppercase">EN · UA · ES</dd>
                </dl>
                <div className="self-end">
                  <Stamp>Open to projects and roles</Stamp>
                </div>
              </div>
            </div>
          </Sheet>
        </section>
        {/* Targets for the menu anchors; their content comes in the next steps. */}
        <section id="projects" />
        <section id="about" />
        <section id="contact" />
      </main>
    </div>
  );
}
