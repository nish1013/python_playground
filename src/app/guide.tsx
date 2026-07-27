"use client";

import { useEffect, useMemo, useState } from "react";
import { steps } from "@/lib/guide/steps";
import { toParts } from "@/lib/guide/to-parts";
import type { RuntimeStatus } from "@/lib/python/python-runtime";
import { createWorkerPythonRuntime } from "@/lib/python/worker-python-runtime";
import { StepBlock } from "./step-block";

export function Guide() {
  const runtime = useMemo(() => createWorkerPythonRuntime(), []);
  const [status, setStatus] = useState<RuntimeStatus>("idle");
  const parts = useMemo(() => toParts(steps), []);

  useEffect(() => runtime.onStatusChange(setStatus), [runtime]);

  let counter = 0;

  return (
    <>
      <nav className="mb-10 rounded border border-current/15 p-4">
        <div className="mb-2 flex items-baseline justify-between gap-4">
          <span className="text-[0.65rem] uppercase tracking-wide opacity-40">
            Contents
          </span>
          <span className="text-[0.65rem] opacity-40">
            {status === "loading" && "starting Python…"}
            {status === "ready" && "Python ready"}
          </span>
        </div>
        <ol className="space-y-1 text-sm">
          {parts.map((part) => (
            <li key={part.title}>
              <a
                href={`#${part.steps[0].id}`}
                className="underline opacity-70 hover:opacity-100"
              >
                {part.title}
              </a>
              <span className="ml-2 text-xs opacity-40">
                {part.steps.length} steps
              </span>
            </li>
          ))}
        </ol>
      </nav>

      {parts.map((part) => (
        <section key={part.title} className="mb-4">
          <h2 className="mt-10 text-sm font-medium uppercase tracking-wide opacity-50">
            {part.title}
          </h2>
          {part.steps.map((step) => (
            <StepBlock
              key={step.id}
              step={step}
              index={++counter}
              runtime={runtime}
            />
          ))}
        </section>
      ))}
    </>
  );
}
