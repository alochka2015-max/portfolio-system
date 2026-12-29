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
  { name: "UI", cursor: "bg-highlight text-ink", frame: "border-highlight" },
  { name: "Research", cursor: "bg-accent text-canvas", frame: "border-accent" },
  { name: "Layout", cursor: "bg-surface text-ink border border-ink", frame: "border-ink-muted" },
  { name: "Copy", cursor: "bg-ink-muted text-canvas", frame: "border-ink-muted" },
  { name: "Prototype", cursor: "bg-ink text-canvas", frame: "border-ink" },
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

  for (const part of parts) {
    const box = part.getBoundingClientRect();
    const x = Math.max(8, Math.min(window.innerWidth - 120, box.left + 8));
    const y = Math.max(8, Math.min(window.innerHeight - 40, box.top + Math.min(box.height / 2, 40)));
    const here = pointer.getBoundingClientRect();
    const fromX = here.left || (agent % 2 ? window.innerWidth - 40 : 40);
    const fromY = here.top || window.innerHeight / 2 + agent * 24;
    pointer.style.opacity = "1";
    await pointer.animate(
      [
        { transform: `translate(${fromX}px, ${fromY}px)` },
        { transform: `translate(${(fromX + x) / 2}px, ${fromY - 60}px)` },
        { transform: `translate(${x}px, ${y}px)` },
      ],
      { duration: 800, easing: "ease-in-out", fill: "forwards" },
    ).finished;

    const outline = document.createElement("div");
    outline.setAttribute("aria-hidden", "true");
    outline.className = `pointer-events-none fixed z-40 rounded-card border-2 ${frame}`;
    Object.assign(outline.style, {
      left: `${box.left}px`,
      top: `${box.top}px`,
      width: `${box.width}px`,
      height: `${box.height}px`,
    });
    layer.appendChild(outline);
    await outline.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, fill: "forwards" }).finished;
    reveal(part);
    outline.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, delay: 300, fill: "forwards" }).finished.then(() =>
      outline.remove(),
    );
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
