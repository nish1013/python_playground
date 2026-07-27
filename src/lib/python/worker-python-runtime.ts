import type { PythonRuntime, RuntimeStatus } from "./python-runtime";
import type { RunResult } from "./run-result";

const WORKER_URL = "/pyodide-worker.js";
const TIMEOUT_MS = 15_000;

type Pending = {
  resolve: (result: RunResult) => void;
  timer: ReturnType<typeof setTimeout>;
};

export function createWorkerPythonRuntime(): PythonRuntime {
  let worker: Worker | null = null;
  let status: RuntimeStatus = "idle";
  let nextId = 0;
  const pending = new Map<number, Pending>();
  const listeners = new Set<(status: RuntimeStatus) => void>();

  function setStatus(next: RuntimeStatus) {
    status = next;
    for (const listener of listeners) listener(next);
  }

  function spawn(): Worker {
    const created = new Worker(WORKER_URL, { type: "module" });
    created.onmessage = (event: MessageEvent) => {
      const data = event.data;
      if (data.type === "status") {
        setStatus(data.status);
        return;
      }
      const waiting = pending.get(data.id);
      if (!waiting) return;
      clearTimeout(waiting.timer);
      pending.delete(data.id);
      waiting.resolve({
        ok: data.ok,
        stdout: data.stdout,
        stderr: data.stderr,
        durationMs: data.durationMs,
        timedOut: false,
      });
    };
    return created;
  }

  function terminate() {
    worker?.terminate();
    worker = null;
    setStatus("idle");
  }

  return {
    run(code: string) {
      worker ??= spawn();
      const id = nextId++;

      return new Promise<RunResult>((resolve) => {
        const timer = setTimeout(() => {
          pending.delete(id);
          // The only way to stop Python mid-execution in a browser.
          terminate();
          resolve({
            ok: false,
            stdout: "",
            stderr: `Stopped after ${TIMEOUT_MS / 1000}s — an infinite loop, perhaps?`,
            durationMs: TIMEOUT_MS,
            timedOut: true,
          });
        }, TIMEOUT_MS);

        pending.set(id, { resolve, timer });
        worker?.postMessage({ type: "run", id, code });
      });
    },

    cancel: terminate,

    onStatusChange(listener) {
      listeners.add(listener);
      listener(status);
      return () => listeners.delete(listener);
    },
  };
}
