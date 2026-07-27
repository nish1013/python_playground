// Runs every guide step through the same Pyodide build the browser loads and
// checks it prints what the step claims.

import { readFileSync } from "node:fs";
import { loadPyodide } from "pyodide";

const steps = JSON.parse(readFileSync("content/steps.json", "utf8"));

const pyodide = await loadPyodide();
let stdout = "";
let stderr = "";

const failures = [];

for (const step of steps) {
  let raised = false;

  try {
    // Package loading writes progress to stdout, so capture only after it.
    await pyodide.loadPackagesFromImports(step.code);
    stdout = "";
    stderr = "";
    pyodide.setStdout({ batched: (line) => (stdout += line + "\n") });
    pyodide.setStderr({ batched: (line) => (stderr += line + "\n") });
    await pyodide.runPythonAsync(step.code);
  } catch {
    raised = true;
  } finally {
    pyodide.setStdout({});
    pyodide.setStderr({});
  }

  const actual = stdout.replace(/\n+$/, "");
  const expected = step.expected_stdout.replace(/\n+$/, "");

  if (actual !== expected) {
    failures.push({ id: step.id, reason: "stdout", expected, actual });
  } else if (step.expect_error && !raised) {
    failures.push({ id: step.id, reason: "expected an error, none raised" });
  } else if (!step.expect_error && raised) {
    failures.push({ id: step.id, reason: `unexpected error: ${stderr.trim()}` });
  }
}

if (failures.length) {
  console.error(`\n${failures.length} of ${steps.length} steps failed:\n`);
  for (const f of failures) {
    console.error(`  ${f.id} — ${f.reason}`);
    if (f.expected !== undefined) {
      console.error(`    expected: ${JSON.stringify(f.expected)}`);
      console.error(`    actual:   ${JSON.stringify(f.actual)}`);
    }
  }
  process.exit(1);
}

console.log(`all ${steps.length} steps print what they claim`);
