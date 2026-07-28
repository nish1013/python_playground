import { autocompletion } from "@codemirror/autocomplete";
import type { Extension } from "@codemirror/state";

// The stock kind icons are glyphs from a font this site does not ship, so they
// arrive as stray marks. The kind is worth keeping though — it is the only
// type information available without a language server — so it is rendered as
// a word on the right of each row instead.
export const autocompleteExtension: Extension = autocompletion({
  icons: false,
  addToOptions: [
    {
      position: 100,
      render: (completion) => {
        if (!completion.type) return null;
        const kind = document.createElement("span");
        kind.className = "cm-completionKind";
        kind.textContent = completion.type;
        return kind;
      },
    },
  ],
});
