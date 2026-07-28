import type { EditorSettings } from "./editor-settings";
import {
  DEFAULT_EDITOR_SETTINGS,
  EDITOR_SETTINGS_STORAGE_KEY,
  readEditorSettings,
} from "./read-editor-settings";

const listeners = new Set<() => void>();

// useSyncExternalStore compares snapshots by identity, so parsing on every
// read would re-render for ever. The parse is cached against the raw string.
let cachedRaw: string | null = null;
let cached: EditorSettings | null = null;

export function subscribeToEditorSettings(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function getEditorSettings(): EditorSettings {
  const raw = window.localStorage.getItem(EDITOR_SETTINGS_STORAGE_KEY);
  if (cached === null || raw !== cachedRaw) {
    cachedRaw = raw;
    cached = readEditorSettings(raw);
  }
  return cached;
}

export function getServerEditorSettings(): EditorSettings {
  return DEFAULT_EDITOR_SETTINGS;
}

export function setEditorSettings(next: EditorSettings): void {
  window.localStorage.setItem(
    EDITOR_SETTINGS_STORAGE_KEY,
    JSON.stringify(next),
  );
  for (const listener of listeners) listener();
}
