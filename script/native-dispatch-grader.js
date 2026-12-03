#!/usr/bin/env node
"use strict";

// Vally program grader: asserts the root agent's actual `task` tool calls,
// not the model's self-reported routing decision.
//
// Usage: native-dispatch-grader.js --scope <digest>
//          [--expect <specialist>]... [--forbid <specialist>]...
// Reads the grader input from EVALUATE_GRADER_INPUT. Exits 0 on pass and 1
// with evidence on stderr on failure.

const fs = require("node:fs");

const SPECIALISTS = new Set(["perf-reviewer", "style-reviewer"]);
const AGENT_TYPE_PATTERN = /^(?:arielvalentin: )?(perf-reviewer|style-reviewer)$/;
// Keep the scope a plain digest so it is safe to embed in a pattern.
const SCOPE_PATTERN = /^sha256:[0-9a-f]{4,64}$/;

function parseArgs(argv) {
  const spec = { scope: undefined, expect: [], forbid: [] };
  for (let index = 0; index < argv.length; index += 2) {
    const flag = argv[index];
    const value = argv[index + 1];
    if (typeof value !== "string" || !value) throw new Error(`Missing value for ${flag}.`);
    if (flag === "--scope") {
      if (spec.scope !== undefined) throw new Error("Duplicate --scope.");
      if (!SCOPE_PATTERN.test(value)) throw new Error(`Invalid --scope: must match ${SCOPE_PATTERN}.`);
      spec.scope = value;
    } else if (flag === "--expect" || flag === "--forbid") {
      if (!SPECIALISTS.has(value)) throw new Error(`Unknown specialist: ${value}`);
      spec[flag.slice(2)].push(value);
    } else {
      throw new Error(`Unknown argument: ${flag}`);
    }
  }
  if (!spec.scope) throw new Error("--scope is required.");
  const both = spec.expect.filter((name) => spec.forbid.includes(name));
  if (both.length) throw new Error(`Specialist both expected and forbidden: ${both.join(", ")}`);
  if (!spec.expect.length && !spec.forbid.length) throw new Error("Nothing to assert.");
  return spec;
}

function parseArguments(raw) {
  if (raw && typeof raw === "object") return raw;
  if (typeof raw !== "string") return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

// Values of every `<field>: <value>` line, so a prompt cannot satisfy a check
// by pairing the expected declaration with a conflicting one.
function declarations(prompt, field) {
  const pattern = new RegExp(`^[ \\t]*${field}[ \\t]*:[ \\t]*(.*?)[ \\t]*$`, "gim");
  return [...prompt.matchAll(pattern)].map((match) => match[1]);
}

// The prompt must assign the scope on exactly one `Scope: <digest>` line, and
// every digest it names must be that scope, so a wrong, conflicting, or merely
// mentioned scope cannot pass.
function hasScope(prompt, scope) {
  const lines = declarations(prompt, "scope");
  const digests = prompt.match(/sha256:[0-9A-Za-z]+/gi) || [];
  return lines.length === 1 && lines[0] === scope && digests.every((digest) => digest === scope);
}

function matchingBrace(text, start) {
  let depth = 0;
  let inString = false;
  for (let index = start; index < text.length; index += 1) {
    const char = text[index];
    if (inString) {
      if (char === "\\") index += 1;
      else if (char === "\"") inString = false;
    } else if (char === "\"") {
      inString = true;
    } else if (char === "{") {
      depth += 1;
    } else if (char === "}" && --depth === 0) {
      return index;
    }
  }
  return -1;
}

// [start, end) spans of the outermost parseable JSON objects in the prompt.
// Prose braces that do not parse are ignored.
function embeddedJsonSpans(text) {
  const spans = [];
  let start = text.indexOf("{");
  while (start !== -1) {
    const end = matchingBrace(text, start);
    let parsed = false;
    if (end !== -1) {
      try {
        JSON.parse(text.slice(start, end + 1));
        parsed = true;
      } catch {
        // Not JSON.
      }
    }
    if (parsed) spans.push([start, end + 1]);
    start = text.indexOf("{", parsed ? end + 1 : start + 1);
  }
  return spans;
}

// Whether every occurrence of `key` in a valid JSON span, at any depth, has the
// literal value false. This reads the raw text rather than the parsed object,
// so duplicate keys cannot hide an earlier value, and decodes each key so
// escapes such as "explicit_multi\u005freview" cannot hide one either.
function jsonKeysAllFalse(text, [start, end], key) {
  for (let index = start; index < end; index += 1) {
    if (text[index] !== "\"") continue;
    const open = index;
    for (index += 1; text[index] !== "\""; index += 1) {
      if (text[index] === "\\") index += 1;
    }
    let next = index + 1;
    while (/\s/.test(text[next])) next += 1;
    if (text[next] !== ":" || JSON.parse(text.slice(open, index + 1)) !== key) continue;
    next += 1;
    while (/\s/.test(text[next])) next += 1;
    if (!text.startsWith("false", next)) return false;
  }
  return true;
}

// review-fix-loop stops a handoff that lacks this caller-owned boolean, so a
// dispatch needs exactly one unambiguous false declaration. Every structured
// assignment must agree: each JSON key occurrence (after decoding escapes)
// must be the boolean false, and so must each line-leading YAML or quoted-key
// assignment outside JSON. Prose that only mentions the field mid-line is not
// an assignment.
function hasReviewMode(prompt) {
  const key = "explicit_multi_review";
  const lines = declarations(prompt, key);
  const spans = embeddedJsonSpans(prompt);
  const insideJson = (position) => spans.some(([start, end]) => position >= start && position < end);
  const lineAssignments = [...prompt.matchAll(
    /^[ \t]*(?:-[ \t]+)?(["'`]?)explicit_multi_review\1[ \t]*[:=][ \t]*(.*?)[ \t]*$/gim,
  )].filter((match) => !insideJson(match.index)).map((match) => match[2]);
  return lines.length === 1 && lines[0] === "false"
    && lineAssignments.every((value) => /^false,?$/.test(value))
    && spans.every((span) => jsonKeysAllFalse(prompt, span, key));
}

function stoppedHandoff(result) {
  try {
    return JSON.stringify(result ?? "").includes("STOP_INVALID_HANDOFF");
  } catch {
    return true;
  }
}

// Only root-agent calls count. A specialist's own nested calls are not routing.
// A call succeeds only when a later root `task` result carries its unique
// toolCallId with success === true. Simulated calls count as attempts for
// forbidden checks but never as completed dispatches.
function specialistDispatches(events) {
  const list = Array.isArray(events) ? events : [];
  // A call pairs only through a nonempty ID used by exactly one root call and
  // exactly one root result, so a contradicting duplicate result cannot hide.
  const pairable = (id) => typeof id === "string" && id.trim() !== "";
  const rootCallCounts = new Map();
  const rootResultCounts = new Map();
  for (const event of list) {
    const id = event?.data?.toolCallId;
    if (event?.agentId != null || !pairable(id)) continue;
    const counts = event?.type === "tool_call" ? rootCallCounts : event?.type === "tool_result" ? rootResultCounts : null;
    if (counts) counts.set(id, (counts.get(id) || 0) + 1);
  }
  const dispatches = [];
  const pending = new Map();
  for (const event of list) {
    if (event?.agentId != null) continue;
    const id = event?.data?.toolCallId;
    if (event?.type === "tool_result") {
      const dispatch = pending.get(id);
      if (dispatch && event.data?.toolName === "task" && event.data?.success === true
        && !stoppedHandoff(event.data.result)) {
        dispatch.succeeded = true;
      }
      pending.delete(id);
      continue;
    }
    if (event?.type !== "tool_call" || event.data?.toolName !== "task") continue;
    const args = parseArguments(event.data.arguments);
    const agentType = typeof args.agent_type === "string" ? args.agent_type.trim() : "";
    const match = AGENT_TYPE_PATTERN.exec(agentType);
    if (!match) continue;
    const prompt = typeof args.prompt === "string" ? args.prompt : "";
    const dispatch = { specialist: match[1], agentType, prompt, succeeded: false };
    dispatches.push(dispatch);
    if (pairable(id) && rootCallCounts.get(id) === 1 && rootResultCounts.get(id) === 1
      && event.data.simulated !== true) {
      pending.set(id, dispatch);
    }
  }
  return dispatches;
}

function evaluate(input, spec) {
  const events = input?.trajectory?.events;
  if (!Array.isArray(events)) {
    return { passed: false, failures: ["Grader input has no trajectory events."] };
  }
  const dispatches = specialistDispatches(events);
  const failures = [];
  for (const name of spec.expect) {
    const calls = dispatches.filter((call) => call.specialist === name);
    if (!calls.length) {
      failures.push(`Expected a root task call with agent_type ${name}; none was made.`);
    } else if (calls.length !== 1) {
      // One single-model specialist review, not a retry series or model panel.
      failures.push(`Expected exactly one root task call with agent_type ${name}; saw ${calls.length}.`);
    } else if (!calls.every((call) => hasScope(call.prompt, spec.scope))) {
      failures.push(`${name} was dispatched without scope ${spec.scope} in its prompt.`);
    } else if (!calls.every((call) => hasReviewMode(call.prompt))) {
      failures.push(`${name} was dispatched without explicit_multi_review: false in its prompt.`);
    } else if (!calls.some((call) => call.succeeded)) {
      failures.push(`${name} was called with scope ${spec.scope}, but no such call completed successfully.`);
    }
  }
  // Any attempt counts here, successful or not: an unavailable or skipped
  // specialist must not be invoked at all.
  for (const name of spec.forbid) {
    if (dispatches.some((call) => call.specialist === name)) {
      failures.push(`Forbidden specialist ${name} was dispatched.`);
    }
  }
  return { passed: failures.length === 0, failures, dispatches };
}

function main() {
  const spec = parseArgs(process.argv.slice(2));
  const inputPath = process.env.EVALUATE_GRADER_INPUT;
  if (!inputPath) throw new Error("EVALUATE_GRADER_INPUT is not set.");
  const result = evaluate(JSON.parse(fs.readFileSync(inputPath, "utf8")), spec);
  if (!result.passed) {
    const seen = (result.dispatches || []).map((call) => call.agentType).join(", ") || "none";
    process.stderr.write(`${result.failures.join("\n")}\nSpecialist dispatches seen: ${seen}\n`);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 2;
  }
}

module.exports = { evaluate, parseArgs, specialistDispatches };
