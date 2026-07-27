import { describe, expect, it } from "vitest";
import type { GuideStep } from "./guide-step";
import { toParts } from "./to-parts";

function step(id: string, part: string): GuideStep {
  return {
    id,
    part,
    title: id,
    prose: "",
    background: null,
    typescript: null,
    code: "",
    expected_stdout: "",
    expect_error: false,
    try_this: null,
  };
}

describe("toParts", () => {
  it("groups consecutive steps sharing a part", () => {
    const parts = toParts([step("a", "one"), step("b", "one"), step("c", "two")]);

    expect(parts.map((p) => [p.title, p.steps.length])).toEqual([
      ["one", 2],
      ["two", 1],
    ]);
  });

  it("keeps the order the steps were written in", () => {
    const parts = toParts([step("a", "two"), step("b", "one")]);

    expect(parts.map((p) => p.title)).toEqual(["two", "one"]);
  });

  it("starts a new group if a part title reappears later", () => {
    const parts = toParts([step("a", "one"), step("b", "two"), step("c", "one")]);

    expect(parts).toHaveLength(3);
  });

  it("returns nothing for no steps", () => {
    expect(toParts([])).toEqual([]);
  });
});
