const PYODIDE_VERSION = "314.0.3";
const INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

let pyodide = null;

async function boot() {
  if (pyodide) return pyodide;

  postMessage({ type: "status", status: "loading" });
  importScripts(`${INDEX_URL}pyodide.js`);
  pyodide = await loadPyodide({ indexURL: INDEX_URL });
  postMessage({ type: "status", status: "ready" });
  return pyodide;
}

async function run(id, code) {
  const started = performance.now();
  let stdout = "";
  let stderr = "";

  try {
    const py = await boot();

    // Package loading writes progress to stdout, so capture only after it.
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

onmessage = (event) => {
  const { type, id, code } = event.data;
  if (type === "run") void run(id, code);
  if (type === "boot") void boot();
};
