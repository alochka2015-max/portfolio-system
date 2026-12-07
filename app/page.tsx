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
  { label: "Projects", href: behanceUrl },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-page flex-col overflow-x-clip p-4 md:flex-row-reverse md:p-8">
      <header className="relative z-10 flex justify-end md:-ml-4 md:pt-8">
        <div className="md:w-tab-active md:pt-8">
          <div className="md:mt-8">
            <Navigation items={menu} currentHref="#home" variant="tabs" />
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
