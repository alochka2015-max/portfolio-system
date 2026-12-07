import Image from "next/image";

import photo from "@/assets/hero-alla.png";
import { Button } from "@/components/Button/Button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher/LanguageSwitcher";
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
  // From `xl` the hero is one screen high and its parts are placed on the sheet
  // in the same proportions as in the Figma frame.
  return (
    <div className="flex flex-col overflow-x-clip p-4 md:flex-row-reverse md:p-8 xl:h-screen">
      <header className="relative z-10 flex justify-end md:-ml-4 md:pt-8">
        <div className="md:w-tab-active md:pt-8">
          <div className="md:mt-8">
            <Navigation items={menu} currentHref="#home" variant="tabs" />
          </div>
        </div>
      </header>
      <main className="flex min-w-0 flex-1 flex-col">
        <section id="home" className="flex-1">
          <Sheet>
            <div className="flex flex-col gap-6 pt-8 xl:h-full">
              <div className="px-8 xl:absolute xl:top-8 xl:left-8 xl:z-20">
                <LanguageSwitcher />
              </div>
              <div className="flex justify-center xl:absolute xl:inset-x-0 xl:top-1/12 xl:z-20">
                <Pill>UX/UI Designer</Pill>
              </div>
              <h1 className="px-8 text-center font-display text-heading uppercase lg:text-display xl:absolute xl:inset-x-0 xl:top-1/6 xl:whitespace-nowrap">
                Alla Kulykova
              </h1>
              <div className="flex flex-col items-start gap-6 pl-8 max-xl:pr-8 xl:absolute xl:top-5/11 xl:left-8 xl:z-20 xl:w-1/4">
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
              <dl className="flex flex-col gap-2 max-xl:px-8 xl:absolute xl:top-5/11 xl:left-3/4 xl:z-20">
                <dt className="text-caption uppercase text-ink-muted">Based in</dt>
                <dd className="font-display text-heading uppercase">Spain</dd>
                <dt className="text-caption uppercase text-ink-muted">Languages</dt>
                <dd className="font-display text-heading uppercase">EN · UA · ES</dd>
              </dl>
              <div className="self-end max-xl:px-8 xl:absolute xl:right-4 xl:bottom-8 xl:z-20">
                <Stamp>Open to junior roles</Stamp>
              </div>
              <div className="relative aspect-portrait w-full xl:absolute xl:top-1/3 xl:left-1/2 xl:z-10 xl:h-3/4 xl:w-auto xl:-translate-x-1/2">
                <Image
                  src={photo}
                  alt="Portrait of Alla Kulykova"
                  fill
                  sizes="(min-width: 1280px) 50vw, 100vw"
                  loading="eager"
                  fetchPriority="high"
                  className="object-cover"
                />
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
