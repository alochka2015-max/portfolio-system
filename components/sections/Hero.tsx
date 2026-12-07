import Image from "next/image";

import photo from "@/assets/hero-alla.png";
import { Button } from "@/components/Button/Button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher/LanguageSwitcher";
import { Pill } from "@/components/Pill/Pill";
import { Sheet } from "@/components/Sheet/Sheet";
import { Stamp } from "@/components/Stamp/Stamp";

import { behanceUrl } from "./links";

export function Hero() {
  // From `xl` the hero is one screen high and its parts are placed on the sheet
  // in the same proportions as in the Figma frame. The negative margin cancels
  // the page padding, so the section is exactly as high as the screen.
  return (
    <section id="home" className="xl:-my-8 xl:h-screen xl:py-8">
      <Sheet>
        {/* Below `xl` the parts form a column in this order. */}
        <div className="flex flex-col gap-6 py-8 xl:h-full">
          <div className="flex justify-center xl:absolute xl:inset-x-0 xl:top-1/12 xl:z-20">
            <Pill>UX/UI Designer</Pill>
          </div>
          <h1 className="px-8 text-center font-display text-heading uppercase lg:text-display xl:absolute xl:inset-x-0 xl:top-1/6 xl:whitespace-nowrap">
            Alla Kulykova
          </h1>
          <div className="relative aspect-portrait w-full md:max-xl:w-3/4 md:max-xl:self-center xl:absolute xl:top-1/3 xl:left-1/2 xl:z-10 xl:h-3/4 xl:w-auto xl:-translate-x-1/2">
            <Image
              src={photo}
              alt="Portrait of Alla Kulykova"
              fill
              sizes="(min-width: 1280px) 50vw, 100vw"
              loading="eager"
              fetchPriority="high"
              className="object-cover"
            />
            {/* Below `lg` the stamp lies over the right edge of the photo. */}
            <div className="absolute right-2 bottom-8 lg:hidden">
              <Stamp>Open to junior roles</Stamp>
            </div>
          </div>
          <div className="flex flex-col items-start gap-6 pl-8 max-xl:pr-8 xl:absolute xl:top-5/11 xl:left-8 xl:z-20 xl:w-1/4">
            <p>
              I design user-friendly and visually distinctive interfaces for businesses and
              product teams — easy to use and easy to recognise.
            </p>
            <div className="flex flex-col gap-3 self-stretch md:flex-row md:flex-wrap">
              <Button href="mailto:alochka2015@gmail.com">Email me</Button>
              <Button variant="secondary" href={behanceUrl} external>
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
          <div className="px-6 xl:absolute xl:top-8 xl:left-8 xl:z-20 xl:px-8">
            <LanguageSwitcher />
          </div>
          <div className="self-end max-lg:hidden max-xl:px-8 xl:absolute xl:right-4 xl:bottom-8 xl:z-20">
            <Stamp>Open to junior roles</Stamp>
          </div>
        </div>
      </Sheet>
    </section>
  );
}
