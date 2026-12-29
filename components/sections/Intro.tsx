"use client";

import { useEffect } from "react";

/**
 * Intro animation: five labelled cursors fly to the parts of a section, draw a selection
 * frame around each part, and the part appears. A part joins an animation with
 * `data-intro="<group>-<agent>"`: the group is the section (hero, about, projects, skills,
 * contact) and the agent is a number from 0 to 4. The hero plays on load, the other sections
 * play when they scroll into view. It plays even with reduced motion: it is a short, decorative part of the design.
 */

const agents = [
  { name: "UI", cursor: "bg-highlight text-ink", frame: "border-highlight bg-highlight/10" },
  { name: "Research", cursor: "bg-accent text-canvas", frame: "border-accent bg-accent/10" },
  { name: "Layout", cursor: "bg-ink-muted text-canvas", frame: "border-ink-muted bg-ink-muted/10" },
  { name: "Copy", cursor: "bg-ink-muted text-canvas", frame: "border-ink-muted bg-ink-muted/10" },
  { name: "Prototype", cursor: "bg-ink text-canvas", frame: "border-ink bg-ink/10" },
];

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function reveal(el: HTMLElement) {
  el.classList.remove("intro-pending");
  el.animate(
    [
      { opacity: 0, transform: "translateY(8px)" },
      { opacity: 1, transform: "translateY(0)" },
    ],
    { duration: 450, easing: "ease-out" },
  );
}

/** The box of the content itself: a paragraph gets its text, a row gets its children. */
function contentBox(el: HTMLElement) {
  const range = document.createRange();
  range.selectNodeContents(el);
  const box = range.getBoundingClientRect();
  return box.width > 0 && box.height > 0 ? box : el.getBoundingClientRect();
}

const inView = (box: DOMRect) =>
  box.bottom > 0 && box.top < window.innerHeight && box.right > 0 && box.left < window.innerWidth;

async function play(agent: number, parts: HTMLElement[], delay: number) {
  await sleep(delay);
  const { name, cursor, frame } = agents[agent];
  const layer = document.body;

  const pointer = document.createElement("div");
  pointer.setAttribute("aria-hidden", "true");
  pointer.className = `pointer-events-none fixed top-0 left-0 z-50 flex items-start gap-2`;
  pointer.innerHTML =
    `<svg viewBox="0 0 16 16" class="size-4 text-ink" fill="currentColor"><path d="M2 1l11 5-4.5 1.5L7 12z"/></svg>` +
    `<span class="rounded-control px-3 py-2 text-caption uppercase ${cursor}">${name}</span>`;
  pointer.style.opacity = "0";
  layer.appendChild(pointer);

  let at = { x: agent % 2 ? window.innerWidth - 40 : 40, y: window.innerHeight / 2 + agent * 24 };
  const fly = async (x: number, y: number, duration: number, easing = "ease-in-out") => {
    pointer.style.opacity = "1";
    const lift = duration > 500 ? 60 : 0;
    await pointer.animate(
      [
        { transform: `translate(${at.x}px, ${at.y}px)` },
        { transform: `translate(${(at.x + x) / 2}px, ${Math.min(at.y, y) - lift}px)` },
        { transform: `translate(${x}px, ${y}px)` },
      ],
      { duration, easing, fill: "forwards" },
    ).finished;
    at = { x, y };
  };

  for (const part of parts) {
    const box = contentBox(part);
    // Off screen: nothing to draw, the part just appears.
    if (!inView(box)) {
      reveal(part);
      continue;
    }
    const left = box.left - 4;
    const top = box.top - 4;
    const width = box.width + 8;
    const height = box.height + 8;
    await fly(left, top, 800);

    // Marker-style selection: dashed, lightly tinted, with a dot in each corner and a size tag.
    const outline = document.createElement("div");
    outline.setAttribute("aria-hidden", "true");
    outline.className = `pointer-events-none fixed z-40 border-2 border-dashed ${frame}`;
    Object.assign(outline.style, { left: `${left}px`, top: `${top}px`, width: "0px", height: "0px" });
    outline.innerHTML =
      [
        "left-0 top-0 -translate-x-1/2 -translate-y-1/2",
        "right-0 top-0 translate-x-1/2 -translate-y-1/2",
        "left-0 bottom-0 -translate-x-1/2 translate-y-1/2",
        "right-0 bottom-0 translate-x-1/2 translate-y-1/2",
      ]
        .map((place) => `<i class="absolute size-2 rounded-control ${cursor.split(" ")[0]} ${place}"></i>`)
        .join("") +
      `<em class="absolute top-full right-0 mt-2 rounded-control px-2 py-2 text-caption not-italic whitespace-nowrap ${cursor}">${Math.round(box.width)} × ${Math.round(box.height)}</em>`;
    layer.appendChild(outline);

    // The cursor drags to the opposite corner and the frame grows behind it.
    const grow = outline.animate([{ width: "0px", height: "0px" }, { width: `${width}px`, height: `${height}px` }], {
      duration: 650,
      easing: "ease-in-out",
      fill: "forwards",
    }).finished;
    await Promise.all([fly(left + width, top + height, 650), grow]);
    reveal(part);
    outline
      .animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, delay: 380, fill: "forwards" })
      .finished.then(() => outline.remove());
  }

  await pointer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, delay: 300, fill: "forwards" }).finished;
  pointer.remove();
}

function run(group: string) {
  const parts = Array.from(document.querySelectorAll<HTMLElement>(`[data-intro^="${group}-"]`)).filter((el) =>
    el.classList.contains("intro-pending"),
  );
  agents.forEach((_, agent) => {
    const mine = parts.filter((el) => el.dataset.intro === `${group}-${agent}`);
    if (mine.length) void play(agent, mine, agent * 150);
  });
  // Safety net: nothing may stay hidden if an animation fails.
  setTimeout(() => parts.forEach((el) => el.classList.remove("intro-pending")), 9000);
}

export function Intro() {
  useEffect(() => {
    const all = Array.from(document.querySelectorAll<HTMLElement>("[data-intro]"));
    all.forEach((el) => el.classList.add("intro-pending"));
    document.documentElement.classList.remove("intro-boot");

    const groups = Array.from(new Set(all.map((el) => el.dataset.intro!.split("-")[0])));
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          watcher.unobserve(entry.target);
          run((entry.target as HTMLElement).dataset.introGroup!);
        }
      },
      { threshold: 0.1 },
    );
    groups.forEach((group) => {
      const section = document.querySelector<HTMLElement>(`[data-intro-group="${group}"]`);
      if (section) watcher.observe(section);
      else run(group);
    });
    return () => watcher.disconnect();
  }, []);
  return null;
}
