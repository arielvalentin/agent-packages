import assert from "node:assert/strict";
import fs from "node:fs";
import { createDefaultGraderRegistry } from "@microsoft/vally";

const registry = createDefaultGraderRegistry();
const checks = JSON.parse(fs.readFileSync(0, "utf8"));
const failures = [];
for (const [stimulus, output, expected] of checks) {
  // This output-only runner cannot supply trajectory evidence to prompt graders.
  const graders = stimulus.graders.filter(({ type }) => type !== "prompt");
  assert.ok(graders.length, `${stimulus.name}: missing static graders`);
  const results = await Promise.all(graders.map(async ({ type, config }) => {
    const grader = registry.get(type);
    assert.ok(grader, `${stimulus.name}: unknown grader ${type}`);
    const trajectory = { output };
    const result = await grader.grade({ trajectory, config }, config);
    assert.notEqual(result.status, "error", `${stimulus.name}: ${result.evidence}`);
    assert.equal(typeof result.passed, "boolean", `${stimulus.name}: missing grader verdict`);
    return result;
  }));
  if (results.every(({ passed }) => passed) !== expected) {
    failures.push(`${stimulus.name}: expected ${expected} for ${JSON.stringify(output)}`);
  }
}
assert.equal(failures.length, 0, failures.join("\n"));
console.log(`OK: ${checks.length} native policy grader regressions.`);
