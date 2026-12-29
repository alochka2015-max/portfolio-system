import { Sheet } from "@/components/Sheet/Sheet";

import { Note } from "./Note";

const skills = [
  "UX/UI Design",
  "User scenarios",
  "Interface structure",
  "Visual hierarchy",
  "Composition",
  "Typography",
  "Adaptive design",
];

// Check marks take the accent colors in the order of the Figma frame.
const checkColors: Record<number, string> = { 0: "bg-accent", 4: "bg-highlight" };

const tools = [
  { name: "Figma", note: "Design & prototyping", sticker: "lg:-rotate-6 lg:bg-accent lg:text-canvas" },
  { name: "AI tools", note: "Ideas & speed", sticker: "lg:rotate-6 lg:-ml-4 lg:mt-8 lg:bg-highlight lg:text-ink" },
];

/**
 * Below `lg` the tools are a plain list. From `lg` each of them becomes a round sticker.
 */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title">
      <Sheet>
        <div className="py-8 pr-4 pl-8">
          <div className="flex flex-col gap-8 pl-3">
            <div className="flex flex-col items-start gap-6 lg:flex-row lg:justify-between">
              <div className="flex flex-col items-start gap-6">
                <p className="rounded-control border border-ink px-4 py-2 text-caption uppercase">
                  04 Skills &amp; tools
                </p>
                <h2 id="skills-title" className="font-display text-heading uppercase">
                  What I bring
                </h2>
              </div>
              <Note title="Always learning" className="max-lg:hidden lg:mt-4 lg:w-1/3">
                Every project in this portfolio is a step in learning UX/UI — from structure to final screens.
              </Note>
            </div>
            <div className="flex flex-col gap-8 xl:grid xl:grid-cols-2">
              <div className="flex flex-col gap-4">
                <h3 className="text-caption uppercase text-ink-muted">Skills</h3>
                <ul className="flex flex-col">
                  {skills.map((skill, index) => (
                    <li
                      key={skill}
                      className="flex items-center gap-3 border-b border-dashed border-ink-muted/30 py-2 font-display text-lead uppercase lg:text-heading"
                    >
                      <span
                        aria-hidden="true"
                        className={`flex size-6 shrink-0 items-center justify-center rounded-control text-canvas ${checkColors[index] ?? "bg-ink"}`}
                      >
                        <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M2 6.5 5 9l5-6" />
                        </svg>
                      </span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-caption uppercase text-ink-muted">Tools</h3>
                <ul className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-0">
                  {tools.map((tool) => (
                    <li
                      key={tool.name}
                      className={`relative flex flex-col lg:size-stamp lg:shrink-0 lg:items-center lg:justify-center lg:rounded-control lg:p-3 lg:text-center ${tool.sticker}`}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-2 hidden rounded-control border-2 border-dashed border-current lg:block"
                      />
                      <span className="relative font-display text-lead uppercase">{tool.name}</span>
                      <span className="relative text-caption uppercase text-ink-muted lg:text-current">{tool.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Sheet>
    </section>
  );
}
