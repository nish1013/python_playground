import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v314.0.3/full/pyodide.mjs";

let pyodide = null;

async function boot() {
  if (pyodide) return pyodide;

  postMessage({ type: "status", status: "loading" });
  pyodide = await loadPyodide();
  postMessage({ type: "status", status: "ready" });
  return pyodide;
}

async function run(id, code) {
  const started = performance.now();
  let stdout = "";
  let stderr = "";

  try {
    const py = await boot();

    await py.loadPackagesFromImports(code);
    py.setStdout({ batched: (line) => (stdout += line + "\n") });
    py.setStderr({ batched: (line) => (stderr += line + "\n") });

    await py.runPythonAsync(code);

    postMessage({
      type: "result",
      id,
      ok: true,
      stdout,
      stderr,
      durationMs: Math.round(performance.now() - started),
    });
  } catch (error) {
    postMessage({
      type: "result",
      id,
      ok: false,
      stdout,
      stderr: stderr + String(error?.message ?? error),
      durationMs: Math.round(performance.now() - started),
    });
  } finally {
    pyodide?.setStdout({});
    pyodide?.setStderr({});
  }
}

let queue = Promise.resolve();

onmessage = (event) => {
  const { type, id, code } = event.data;
  if (type === "run") queue = queue.then(() => run(id, code));
  if (type === "boot") void boot();
};
