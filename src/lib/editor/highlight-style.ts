import { HighlightStyle } from "@codemirror/language";
import { tags } from "@lezer/highlight";

// The colours are the same CSS variables the rest of the page uses, so the
// theme toggle needs no knowledge of the editor.
export const highlightStyle = HighlightStyle.define([
  { tag: [tags.comment, tags.lineComment, tags.blockComment], color: "var(--tok-comment)", fontStyle: "italic" },
  {
    tag: [
      tags.keyword,
      tags.controlKeyword,
      tags.definitionKeyword,
      tags.moduleKeyword,
      tags.operatorKeyword,
      tags.bool,
      tags.null,
      tags.self,
    ],
    color: "var(--tok-keyword)",
  },
  { tag: [tags.string, tags.docString, tags.character, tags.regexp, tags.escape], color: "var(--tok-string)" },
  { tag: [tags.number, tags.integer, tags.float, tags.literal], color: "var(--tok-number)" },
  { tag: [tags.function(tags.variableName), tags.function(tags.propertyName)], color: "var(--tok-function)" },
  { tag: [tags.className, tags.definition(tags.className), tags.typeName], color: "var(--tok-class)" },
  { tag: [tags.standard(tags.variableName), tags.propertyName, tags.attributeName], color: "var(--tok-builtin)" },
  { tag: [tags.operator, tags.punctuation, tags.separator, tags.bracket], color: "var(--tok-punct)" },
  { tag: [tags.meta, tags.annotation], color: "var(--tok-class)" },
  { tag: [tags.invalid], color: "var(--tok-keyword)" },
]);
