"use client";

import { useState } from "react";
import { CodeBlock, CodeEditor } from "@/components/code-editor";
import { RichText } from "@/components/rich-text";
import type { GuideStep } from "@/lib/guide/guide-step";
import type { PythonRuntime } from "@/lib/python/python-runtime";
import type { RunResult } from "@/lib/python/run-result";

export function StepBlock({
  step,
  index,
  runtime,
}: {
  step: GuideStep;
  index: number;
  runtime: PythonRuntime;
}) {
  const [code, setCode] = useState(step.code);
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);

  const edited = code !== step.code;

  async function run() {
    setRunning(true);
    try {
      setResult(await runtime.run(code));
    } finally {
      setRunning(false);
    }
  }

  return (
    <article
      id={step.id}
      className="scroll-mt-6 border-t border-current/10 py-8"
    >
      <h3 className="text-base font-medium">
        <span className="mr-2 font-mono text-xs opacity-40">
          {String(index).padStart(2, "0")}
        </span>
        {step.title}
      </h3>
      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed opacity-75">
        <RichText text={step.prose} />
      </p>

      {step.background && (
        <details className="group mt-2 max-w-2xl">
          <summary className="cursor-pointer list-none py-1.5 text-xs opacity-45 hover:opacity-80">
            <span className="inline-block w-3 transition-transform group-open:rotate-90">
              ›
            </span>
            Going further
          </summary>
          <p className="mt-2 border-l border-current/20 pl-3 text-sm leading-relaxed opacity-70">
            <RichText text={step.background} />
          </p>
        </details>
      )}

      {step.typescript && (
        <div className="mt-4">
          <div className="mb-1 text-[0.65rem] uppercase tracking-wide opacity-40">
            TypeScript you already know
          </div>
          <CodeBlock
            code={step.typescript}
            language="typescript"
            className="rounded border border-current/10 bg-current/[0.03] opacity-70"
          />
        </div>
      )}

      <div className="mt-4">
        <div className="mb-1 flex items-baseline gap-2">
          <span className="text-[0.65rem] uppercase tracking-wide opacity-40">
            Python — edit me
          </span>
          {edited && (
            <button
              onClick={() => {
                setCode(step.code);
                setResult(null);
              }}
              className="px-2 py-1 text-xs underline opacity-50 hover:opacity-100"
            >
              reset
            </button>
          )}
        </div>

        <div className="rounded border border-current/20">
          <CodeEditor value={code} onChange={setCode} onRun={() => void run()} />
          <div className="flex items-center gap-3 border-t border-current/15 px-3 py-2">
            <button
              onClick={() => void run()}
              disabled={running}
              className="min-h-11 rounded-lg border border-current/30 px-4 text-sm font-medium disabled:opacity-40 sm:min-h-9 sm:text-xs"
            >
              {running ? "Running…" : "▶ Run"}
            </button>
            <span className="text-[0.65rem] opacity-40">⌘/Ctrl + Enter</span>
            {result && (
              <span className="ml-auto text-[0.65rem] opacity-40">
                {result.durationMs} ms
              </span>
            )}
          </div>
        </div>
      </div>

      {step.try_this && (
        <p className="mt-3 max-w-2xl text-sm opacity-60">
          <span className="opacity-70">Try this — </span>
          <RichText text={step.try_this} />
        </p>
      )}

      {result && (
        <div className="mt-3">
          <div className="mb-1 text-[0.65rem] uppercase tracking-wide opacity-40">
            {result.ok
              ? "Output"
              : step.expect_error && !edited
                ? "Output — it fails on purpose, that is the lesson"
                : "Output — it raised"}
          </div>
          <pre className="overflow-x-auto rounded border border-current/15 bg-current/[0.03] p-3 text-xs leading-relaxed">
            {result.stdout ||
              (!result.stderr && (
                <span className="opacity-40">(nothing printed)</span>
              ))}
            {result.stderr && (
              <span className="opacity-70">
                {result.stdout ? "\n" : ""}
                {result.stderr}
              </span>
            )}
          </pre>
        </div>
      )}
    </article>
  );
}
