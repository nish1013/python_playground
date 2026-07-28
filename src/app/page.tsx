import { SettingsMenu } from "@/components/settings-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { steps } from "@/lib/guide/steps";
import { Guide } from "./guide";

const SOURCE_URL = "https://github.com/nish1013/python_playground";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="mb-8 sm:mb-10">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
            Python, step by step
          </h1>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={SOURCE_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Source code on GitHub"
              title="Source code on GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-current/20 hover:border-current/40"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.1.82-.26.82-.58v-2.2c-3.34.72-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.4 1.24-3.24-.12-.3-.54-1.53.12-3.18 0 0 1-.32 3.3 1.23a11.4 11.4 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.77.84 1.23 1.92 1.23 3.24 0 4.63-2.8 5.65-5.48 5.95.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .5Z" />
              </svg>
            </a>
            <SettingsMenu />
            <ThemeToggle />
          </div>
        </div>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed opacity-75">
          For people who already write TypeScript. Read straight down — every
          step is one idea and a few lines of code. Run each block, then change
          something small and run it again. That second part is where it sticks.
        </p>
        <p className="mt-2 text-sm opacity-55">
          Python runs in your browser, so nothing is sent anywhere and there is
          no server to wait for. {steps.length} steps.
        </p>
      </header>

      <Guide />

      <footer className="mt-12 border-t border-current/10 pt-8 text-sm opacity-60">
        <p>
          Built by{" "}
          <a href="https://github.com/nish1013" className="underline" rel="noreferrer">
            nish1013
          </a>
          .{" "}
          <a href={SOURCE_URL} className="underline" target="_blank" rel="noreferrer">
            Source on GitHub
          </a>
          . Python in the browser via{" "}
          <a href="https://pyodide.org" className="underline" rel="noreferrer">
            Pyodide
          </a>
          .
        </p>
      </footer>
    </main>
  );
}
