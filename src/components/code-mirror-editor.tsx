"use client";

import { Compartment, EditorState } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { autocompleteExtension } from "@/lib/editor/autocomplete-extension";
import { pythonExtensions } from "@/lib/editor/python-extensions";
import {
  getEditorSettings,
  getServerEditorSettings,
  subscribeToEditorSettings,
} from "@/lib/settings/editor-settings-store";

export function CodeMirrorEditor({
  value,
  onChange,
  onRun,
}: {
  value: string;
  onChange: (next: string) => void;
  onRun: () => void;
}) {
  const settings = useSyncExternalStore(
    subscribeToEditorSettings,
    getEditorSettings,
    getServerEditorSettings,
  );
  const [autocompleteCompartment] = useState(() => new Compartment());
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const initial = useRef({ value, autocomplete: settings.autocomplete });
  const handlers = useRef({ onChange, onRun });

  // Declared first so the editor is built against current handlers, and so
  // the extensions never have to be rebuilt when a callback identity changes.
  useEffect(() => {
    handlers.current = { onChange, onRun };
  });

  useEffect(() => {
    const parent = host.current;
    if (!parent) return;

    const instance = new EditorView({
      parent,
      state: EditorState.create({
        doc: initial.current.value,
        extensions: pythonExtensions({
          onChange: (next) => handlers.current.onChange(next),
          onRun: () => handlers.current.onRun(),
          autocomplete: initial.current.autocomplete,
          autocompleteCompartment,
        }),
      }),
    });
    view.current = instance;

    return () => {
      instance.destroy();
      view.current = null;
    };
  }, [autocompleteCompartment]);

  // A change from outside — the reset button — has to reach the document.
  useEffect(() => {
    const instance = view.current;
    if (!instance || instance.state.doc.toString() === value) return;
    instance.dispatch({
      changes: { from: 0, to: instance.state.doc.length, insert: value },
    });
  }, [value]);

  useEffect(() => {
    view.current?.dispatch({
      effects: autocompleteCompartment.reconfigure(
        settings.autocomplete ? autocompleteExtension : [],
      ),
    });
  }, [autocompleteCompartment, settings.autocomplete]);

  return <div ref={host} className="code-surface text-xs" />;
}
