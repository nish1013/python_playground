import type { GuideStep } from "./guide-step";
import type { Part } from "./part";

export function toParts(steps: GuideStep[]): Part[] {
  const parts: Part[] = [];

  for (const step of steps) {
    const last = parts.at(-1);
    if (last && last.title === step.part) last.steps.push(step);
    else parts.push({ title: step.part, steps: [step] });
  }

  return parts;
}
