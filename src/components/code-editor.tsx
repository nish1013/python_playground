"use client";

import { useRef } from "react";
import { highlight, type Language } from "@/lib/highlight";

const metrics =
  "code-surface p-3 font-mono text-xs leading-relaxed whitespace-pre [tab-size:4]";

export function CodeEditor({
  value,
  onChange,
  onRun,
  language = "python",
}: {
  value: string;
  onChange: (next: string) => void;
  onRun?: () => void;
  language?: Language;
}) {
  const preRef = useRef<HTMLPreElement>(null);

  // The pre sets the height, so it must never render shorter than the text.
  const painted = value === "" || value.endsWith("\n") ? value + " " : value;

  return (
    <div className="relative overflow-hidden ring-inset focus-within:ring-2 focus-within:ring-sky-500/40">
      <pre
        ref={preRef}
        aria-hidden
        // The textarea is the only scroller; this layer mirrors its offset.
        className={`${metrics} pointer-events-none overflow-hidden m-0`}
        dangerouslySetInnerHTML={{ __html: highlight(painted, language) }}
      />
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onScroll={(event) => {
          if (preRef.current) {
            preRef.current.scrollLeft = event.currentTarget.scrollLeft;
            preRef.current.scrollTop = event.currentTarget.scrollTop;
          }
        }}
        onKeyDown={(event) => {
          if (onRun && (event.metaKey || event.ctrlKey) && event.key === "Enter") {
            event.preventDefault();
            onRun();
            return;
          }
          if (event.key === "Tab") {
            event.preventDefault();
            const el = event.currentTarget;
            const { selectionStart: start, selectionEnd: end } = el;
            onChange(value.slice(0, start) + "    " + value.slice(end));
            requestAnimationFrame(() => {
              el.selectionStart = el.selectionEnd = start + 4;
            });
          }
        }}
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        wrap="off"
        // The caret needs an explicit colour; currentColor here is transparent.
        className={`code-input ${metrics} absolute inset-0 h-full w-full resize-none overflow-auto border-0 bg-transparent text-transparent [caret-color:var(--foreground)] outline-none`}
      />
    </div>
  );
}

export function CodeBlock({
  code,
  language,
  className = "",
}: {
  code: string;
  language: Language;
  className?: string;
}) {
  return (
    <pre
      className={`${metrics} overflow-x-auto m-0 ${className}`}
      dangerouslySetInnerHTML={{ __html: highlight(code, language) }}
    />
  );
}
