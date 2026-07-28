import {
  acceptCompletion,
  closeBrackets,
  closeBracketsKeymap,
  completionKeymap,
} from "@codemirror/autocomplete";
import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { python } from "@codemirror/lang-python";
import {
  bracketMatching,
  indentOnInput,
  indentUnit,
  syntaxHighlighting,
} from "@codemirror/language";
import { Compartment, EditorState, type Extension } from "@codemirror/state";
import {
  EditorView,
  drawSelection,
  highlightActiveLine,
  keymap,
  lineNumbers,
} from "@codemirror/view";
import { autocompleteExtension } from "./autocomplete-extension";
import { editorTheme } from "./editor-theme";
import { highlightStyle } from "./highlight-style";

export function pythonExtensions({
  onChange,
  onRun,
  autocomplete,
  autocompleteCompartment,
}: {
  onChange: (value: string) => void;
  onRun: () => void;
  autocomplete: boolean;
  autocompleteCompartment: Compartment;
}): Extension[] {
  return [
    lineNumbers(),
    history(),
    drawSelection(),
    indentOnInput(),
    bracketMatching(),
    closeBrackets(),
    // In a compartment so the settings toggle can switch suggestions off
    // without tearing the editor down and losing undo history.
    autocompleteCompartment.of(autocomplete ? autocompleteExtension : []),
    highlightActiveLine(),
    indentUnit.of("    "),
    EditorState.tabSize.of(4),
    // Wrapping rather than horizontal scrolling: a phone cannot spare the
    // width, and a scrollbar inside a scrolling page is a trap.
    EditorView.lineWrapping,
    python(),
    syntaxHighlighting(highlightStyle),
    editorTheme,
    keymap.of([
      {
        key: "Mod-Enter",
        run: () => {
          onRun();
          return true;
        },
      },
      // Only swallows Tab while the suggestion list is open; otherwise Tab
      // still moves focus, so the page stays keyboard-navigable.
      { key: "Tab", run: acceptCompletion },
      ...closeBracketsKeymap,
      ...completionKeymap,
      ...historyKeymap,
      ...defaultKeymap,
    ]),
    EditorView.updateListener.of((update) => {
      if (update.docChanged) onChange(update.state.doc.toString());
    }),
  ];
}
