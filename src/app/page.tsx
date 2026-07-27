import { steps } from "@/lib/guide/steps";
import { Guide } from "./guide";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <header className="mb-10">
        <h1 className="text-2xl font-semibold tracking-tight">
          Python, step by step
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed opacity-75">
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
          <a
            href="https://github.com/nish1013"
            className="underline"
            rel="noreferrer"
          >
            nish1013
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
