import { describe, expect, it } from "vitest";
import { readEditorSettings } from "./read-editor-settings";

describe("readEditorSettings", () => {
  it("defaults to suggestions on when nothing is stored", () => {
    expect(readEditorSettings(null)).toEqual({ autocomplete: true });
  });

  it("reads a stored choice in both directions", () => {
    expect(readEditorSettings('{"autocomplete":false}')).toEqual({
      autocomplete: false,
    });
    expect(readEditorSettings('{"autocomplete":true}')).toEqual({
      autocomplete: true,
    });
  });

  it("falls back to the default for anything malformed", () => {
    expect(readEditorSettings("not json")).toEqual({ autocomplete: true });
    expect(readEditorSettings("null")).toEqual({ autocomplete: true });
    expect(readEditorSettings("[]")).toEqual({ autocomplete: true });
    expect(readEditorSettings('{"autocomplete":"no"}')).toEqual({
      autocomplete: true,
    });
    expect(readEditorSettings("{}")).toEqual({ autocomplete: true });
  });
});
