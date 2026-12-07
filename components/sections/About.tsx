import { Sheet } from "@/components/Sheet/Sheet";

import { NoteCard } from "./NoteCard";
import { WorkbookCard } from "./WorkbookCard";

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
                It all started with a <span className="text-accent">notebook</span>
              </h2>
              <p>
                I got into design after moving to Spain. While learning Spanish, I wanted to create a
                workbook for myself — and designing it turned out to be the part I loved most. That’s
                why this portfolio is a notebook too.
              </p>
              <p className="flex items-center gap-3 text-button">
                <span aria-hidden="true" className="size-2 shrink-0 rounded-control bg-highlight" />
                All projects here are study and concept work.
              </p>
            </div>
            {/* One under another; from `lg` the note lies over the bottom of the workbook. */}
            <div className="flex flex-col gap-6 md:max-lg:w-2/3 md:max-lg:self-center lg:gap-0 lg:pr-4">
              <div className="lg:w-3/4 lg:self-end">
                <WorkbookCard />
              </div>
              <div className="lg:relative lg:-mt-6 lg:w-2/3">
                <NoteCard title="Today">
                  I design interfaces for web and mobile — from user scenarios to adaptive layouts.
                </NoteCard>
              </div>
            </div>
          </div>
        </div>
      </Sheet>
    </section>
  );
}
