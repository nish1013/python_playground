import type { EditorSettings } from "./editor-settings";

export const EDITOR_SETTINGS_STORAGE_KEY = "editor-settings";

export const DEFAULT_EDITOR_SETTINGS: EditorSettings = { autocomplete: true };

export function readEditorSettings(raw: string | null): EditorSettings {
  if (raw === null) return DEFAULT_EDITOR_SETTINGS;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return DEFAULT_EDITOR_SETTINGS;
  }

  if (typeof parsed !== "object" || parsed === null) {
    return DEFAULT_EDITOR_SETTINGS;
  }

  const { autocomplete } = parsed as Record<string, unknown>;
  return {
    autocomplete:
      typeof autocomplete === "boolean"
        ? autocomplete
        : DEFAULT_EDITOR_SETTINGS.autocomplete,
  };
}
