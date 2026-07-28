"use client";

import { useRef } from "react";
import { CodeMirrorEditor } from "./code-mirror-editor";
import { useNearViewport } from "@/lib/editor/use-near-viewport";
import { highlight, type Language } from "@/lib/highlight";

// One CodeMirror instance per step would be 84 of them on this page. Each is
// built only as its step comes within reach of the viewport; until then the
// step shows the same code as a highlighted block, at the same metrics.
export function CodeEditor({
  value,
  onChange,
  onRun,
}: {
  value: string;
  onChange: (next: string) => void;
  onRun: () => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const mounted = useNearViewport(host);

  return (
    <div ref={host}>
      {mounted ? (
        <CodeMirrorEditor value={value} onChange={onChange} onRun={onRun} />
      ) : (
        <CodeBlock code={value} language="python" className="pl-10" />
      )}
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
      className={`code-surface m-0 overflow-x-auto p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap [tab-size:4] ${className}`}
      dangerouslySetInnerHTML={{ __html: highlight(code, language) }}
    />
  );
}
