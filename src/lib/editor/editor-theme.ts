import { EditorView } from "@codemirror/view";

const dim = (percent: number) =>
  `color-mix(in srgb, var(--foreground) ${percent}%, transparent)`;

export const editorTheme = EditorView.theme({
  "&": {
    color: "var(--foreground)",
    backgroundColor: "transparent",
    // The wrapper sets the size, so one media query keeps every editor at
    // 16px on phones and iOS never zooms the page on focus.
    fontSize: "inherit",
  },
  "&.cm-focused": { outline: "none" },
  ".cm-scroller": {
    fontFamily: "var(--font-mono)",
    lineHeight: "1.625",
    overflowX: "auto",
  },
  ".cm-content": { padding: "0.75rem 0", caretColor: "var(--foreground)" },
  ".cm-line": { padding: "0 0.75rem" },
  ".cm-gutters": {
    backgroundColor: "transparent",
    color: dim(30),
    border: "none",
    paddingLeft: "0.5rem",
  },
  ".cm-activeLine": { backgroundColor: dim(4) },
  ".cm-activeLineGutter": { backgroundColor: "transparent", color: dim(55) },
  "&.cm-focused .cm-cursor": { borderLeftColor: "var(--foreground)" },
  "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection":
    { backgroundColor: dim(22) },
  ".cm-matchingBracket, &.cm-focused .cm-matchingBracket": {
    backgroundColor: dim(14),
    outline: "none",
  },

  // The completion popup. It has to read well on a phone, so the rows are
  // finger-sized rather than the library default.
  ".cm-tooltip": {
    backgroundColor: "var(--background)",
    border: "1px solid " + dim(20),
    borderRadius: "0.5rem",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.18)",
    overflow: "hidden",
  },
  ".cm-tooltip.cm-tooltip-autocomplete > ul": {
    fontFamily: "var(--font-mono)",
    fontSize: "0.85em",
    maxHeight: "14rem",
  },
  ".cm-tooltip.cm-tooltip-autocomplete > ul > li": {
    padding: "0.5rem 0.75rem",
    lineHeight: "1.4",
    display: "flex",
    alignItems: "center",
    gap: "1.5rem",
  },
  // The only type information available without a language server: whether the
  // name is a class, a function, a keyword or a plain variable.
  ".cm-completionKind": {
    marginLeft: "auto",
    fontSize: "0.85em",
    color: dim(42),
  },
  ".cm-tooltip.cm-tooltip-autocomplete > ul > li[aria-selected]": {
    backgroundColor: dim(12),
    color: "var(--foreground)",
  },
  ".cm-completionMatchedText": {
    textDecoration: "none",
    fontWeight: "600",
    color: "var(--tok-function)",
  },
  ".cm-completionDetail": { color: dim(45), fontStyle: "normal" },

  "@media (max-width: 640px)": {
    ".cm-tooltip.cm-tooltip-autocomplete > ul > li": {
      padding: "0.7rem 0.9rem",
      minHeight: "2.75rem",
      display: "flex",
      alignItems: "center",
    },
    ".cm-tooltip.cm-tooltip-autocomplete > ul": { maxHeight: "11rem" },
  },
});
