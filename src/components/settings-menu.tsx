"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  getEditorSettings,
  getServerEditorSettings,
  setEditorSettings,
  subscribeToEditorSettings,
} from "@/lib/settings/editor-settings-store";

export function SettingsMenu() {
  const settings = useSyncExternalStore(
    subscribeToEditorSettings,
    getEditorSettings,
    getServerEditorSettings,
  );
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const closeOnOutside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-label="Settings"
        aria-expanded={open}
        title="Settings"
        className="flex h-11 w-11 items-center justify-center rounded-lg border border-current/20 hover:border-current/40"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full z-30 mt-2 w-72 rounded-lg border border-current/20 bg-[var(--background)] p-1 shadow-lg">
          <label className="flex cursor-pointer items-start gap-3 rounded-md p-3 hover:bg-current/5">
            <input
              type="checkbox"
              checked={settings.autocomplete}
              onChange={(event) =>
                setEditorSettings({
                  ...settings,
                  autocomplete: event.target.checked,
                })
              }
              className="mt-0.5 h-4 w-4 shrink-0 accent-sky-600"
            />
            <span>
              <span className="block text-sm">Suggestions as you type</span>
              <span className="mt-0.5 block text-xs leading-relaxed opacity-55">
                Keywords, builtins and names already in the block you are
                editing. Enter or Tab accepts, Esc dismisses.
              </span>
            </span>
          </label>
        </div>
      )}
    </div>
  );
}
