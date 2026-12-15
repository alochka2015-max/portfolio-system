import { Sheet } from "@/components/Sheet/Sheet";

import { CertificateCard } from "./CertificateCard";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <Sheet>
        <div className="py-8 pr-4 pl-8">
          <div className="flex flex-col gap-8 pl-3 lg:grid lg:grid-cols-2 lg:items-center">
            <div className="flex flex-col items-start gap-6">
              <p className="rounded-control border border-ink px-4 py-2 text-caption uppercase">
                02 My path
              </p>
              <h2 id="about-title" className="font-display text-heading uppercase">
                How I got into design
              </h2>
              <p>
                I got into design after moving to Spain. In April 2026 I completed the UX/UI Design course
                at GoIT: 292 hours of web design, mobile app design and service design. I also finished the
                AI Web Designer mini-course on AI tools for web development.
              </p>
              <p className="flex items-center gap-3 text-button">
                <span aria-hidden="true" className="size-2 shrink-0 rounded-control bg-highlight" />
                All projects here are study and concept work.
              </p>
            </div>
            <div className="flex flex-col gap-6 md:max-lg:w-2/3 md:max-lg:self-center">
              <CertificateCard
                src="/certificates/goit-ux-ui.webp"
                width={1532}
                height={1080}
                alt="Certificate: Alla Kulykova completed the UX/UI Design course at GoIT, 15 April 2026"
                caption="GoIT · UX/UI Design · 15.04.2026"
              />
              <CertificateCard
                src="/certificates/ai-web-designer.webp"
                width={1525}
                height={1007}
                alt="Certificate: Alla Kulykova completed the AI Web Designer mini-course"
                caption="AI Web Designer · Mini-course"
              />
            </div>
          </div>
        </div>
      </Sheet>
    </section>
  );
}
