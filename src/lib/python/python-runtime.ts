import type { RunResult } from "./run-result";

export type RuntimeStatus = "idle" | "loading" | "ready";

export type PythonRuntime = {
  run(code: string): Promise<RunResult>;
  cancel(): void;
  onStatusChange(listener: (status: RuntimeStatus) => void): () => void;
};
