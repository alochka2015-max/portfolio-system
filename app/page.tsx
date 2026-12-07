import { Navigation } from "@/components/Navigation/Navigation";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { behanceUrl } from "@/components/sections/links";
import { Skills } from "@/components/sections/Skills";

// Pages from the plan do not exist yet, so the menu points to anchors.
// There is no projects block on the home page, so Projects leads to Behance.
const menu = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: behanceUrl, external: true },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-page flex-col overflow-x-clip p-4 md:p-8 lg:flex-row-reverse">
      {/* The menu stays on screen: a bar on top below `lg`, tabs on the side from `lg`. */}
      <header className="max-lg:sticky max-lg:top-0 max-lg:z-30 max-lg:-mx-4 max-lg:-mt-4 max-lg:bg-canvas max-lg:px-4 max-lg:py-3 md:max-lg:-mx-8 md:max-lg:-mt-8 md:max-lg:px-8 lg:relative lg:z-10 lg:-ml-4 lg:pt-8">
        <div className="lg:sticky lg:top-8 lg:w-tab-active lg:pt-8">
          <div className="lg:pt-8">
            <Navigation items={menu} currentHref="#home" variant="tabs" name="Alla Kulykova" />
          </div>
        </div>
      </header>
      <div className="flex min-w-0 flex-1 flex-col gap-section">
        <main className="flex flex-col gap-section">
          <Hero />
          <About />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
