import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Projects } from "@/components/sections/Projects";
import { SiteMenu } from "@/components/sections/SiteMenu";
import { Skills } from "@/components/sections/Skills";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-page flex-col overflow-x-clip p-4 md:p-8">
      {/* The menu stays on screen: a bar on top below `lg`, tabs on the side from `lg`. */}
      <header className="sticky top-0 z-30 -mx-4 -mt-4 bg-canvas px-4 py-3 md:-mx-8 md:-mt-8 md:px-8 lg:hidden">
        <SiteMenu />
      </header>
      <Intro />
      <div className="flex min-w-0 flex-1 flex-col gap-section lg:mr-tab-active">
        <main className="flex flex-col gap-section">
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
