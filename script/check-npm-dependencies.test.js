const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { test } = require("node:test");
const vm = require("node:vm");
const yaml = require("js-yaml");
const { validateNativeSuite } = require("./validate-native-evals.js");
const gradersModule = import("@microsoft/vally");

const root = path.resolve(__dirname, "..");
const packages = ["agent-defaults", "development-workflow", "code-reviewers"];
const manifest = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const defaultsSpec = yaml.load(fs.readFileSync(
  path.join(root, "packages/agent-defaults/evals/agent-defaults.eval.yaml"), "utf8"
));
function defaultsCase(index) {
  const name = `agent-defaults-case-${String(index).padStart(3, "0")}-row-01`;
  const stimulus = defaultsSpec.stimuli.find((item) => item.name === name);
  assert.ok(stimulus, `Missing native stimulus: ${name}`);
  return stimulus;
}

test("native evaluation dependencies are pinned and Promptfoo/Ollama are absent", () => {
  assert.equal(manifest.devDependencies["@microsoft/vally-cli"], "0.21.0");
  assert.equal(typeof manifest.devDependencies["js-yaml"], "string");
  assert.deepEqual(manifest.allowScripts, { "esbuild@0.28.2": true, fsevents: false });
  assert.equal(manifest.devDependencies.promptfoo, undefined);
  assert.equal(manifest.devDependencies.ollama, undefined);
  const lock = JSON.parse(fs.readFileSync(path.join(root, "package-lock.json"), "utf8"));
  for (const [name, entry] of Object.entries(lock.packages)) {
    if (entry.resolved) {
      assert.ok(
        entry.resolved.startsWith("https://registry.npmjs.org/"),
        `${name} must resolve from the public npm registry`
      );
    }
  }
  for (const script of Object.values(manifest.scripts)) {
    assert.doesNotMatch(script, /promptfoo|ollama/i);
  }
  assert.equal(fs.statSync(path.join(root, "node_modules/.bin/vally")).isFile(), true);
});

test("npm test is offline and Copilot credentials stay in evaluation workflows", () => {
  assert.equal(manifest.scripts.test, "npm run test:dependencies");
  assert.ok(Object.values(manifest.scripts).every((script) =>
    !/run-evals|run-affected-tests/.test(script)
  ));
  assert.equal(fs.existsSync(path.join(root, ".github/actions/eval-package/action.yml")), false);
  for (const workflowName of [
    "eval-agent-defaults.yml",
    "eval-development-workflow.yml",
    "eval-code-reviewers.yml",
  ]) {
    const workflow = yaml.load(fs.readFileSync(
      path.join(root, ".github/workflows", workflowName),
      "utf8"
    ));
    const packageName = workflowName.replace(/^eval-/, "").replace(/\.yml$/, "");
    const packagePaths = [`packages/${packageName}/**`];
    if (packageName === "development-workflow") packagePaths.push("packages/agent-defaults/**");
    assert.deepEqual(
      Object.keys(workflow.on),
      ["pull_request", "push", "workflow_dispatch"],
      workflowName
    );
    assert.deepEqual(workflow.on.pull_request.branches, ["main"], workflowName);
    assert.deepEqual(workflow.on.pull_request.paths, workflow.on.push.paths, workflowName);
    for (const dependencyPath of [
      ...packagePaths,
      ".vally.yaml",
      "script/native-eval-fixtures.js",
      "script/native-eval-fixtures.json",
      "script/native-eval-graders.test.js",
      "script/validate-native-evals.js",
      "script/validate-native-evals.test.js",
    ]) {
      assert.ok(workflow.on.pull_request.paths.includes(dependencyPath), `${workflowName} ${dependencyPath}`);
    }
    assert.ok(!workflow.on.push.paths.includes(".github/actions/eval-package/**"), workflowName);
    assert.deepEqual(
      workflow.on.workflow_dispatch.inputs.suite.options,
      ["smoke", "full"],
      `${workflowName} dispatch suites`
    );
    assert.deepEqual(workflow.permissions, { contents: "read" }, workflowName);
    assert.deepEqual(
      workflow.jobs.run.permissions,
      { contents: "read", "copilot-requests": "write" },
      workflowName
    );
    assert.deepEqual(
      workflow.jobs.report.permissions,
      { actions: "read", contents: "read", "pull-requests": "write" },
      workflowName
    );
    assert.equal(workflow.jobs.lint.permissions, undefined, workflowName);
    assert.equal(workflow.jobs.report.permissions["copilot-requests"], undefined, workflowName);
    assert.equal(workflow.jobs.run.permissions["pull-requests"], undefined, workflowName);
    assert.deepEqual(workflow.jobs.report.needs, ["lint", "run"], workflowName);

    const ownerPr = {
      repository: "owner/repo",
      repository_owner: "owner",
      actor: "owner",
      triggering_actor: "owner",
      event_name: "pull_request",
      ref: "refs/pull/1/merge",
      event: {
        pull_request: {
          user: { login: "owner" },
          head: { repo: { full_name: "owner/repo" } },
        },
      },
    };
    const evaluateCondition = (condition, github, needs = {}) => vm.runInNewContext(
      condition,
      { github, needs, inputs: github.inputs || {}, always: () => true }
    );
    const dependabotPr = {
      ...ownerPr,
      actor: "dependabot[bot]",
      triggering_actor: "dependabot[bot]",
      event: {
        pull_request: {
          user: { login: "dependabot[bot]" },
          head: { repo: { full_name: "owner/repo" } },
        },
      },
    };
    for (const job of ["lint", "run"]) {
      const condition = workflow.jobs[job].if;
      assert.equal(evaluateCondition(condition, ownerPr), true, `${workflowName} ${job} owner PR`);
      assert.equal(evaluateCondition(condition, dependabotPr), job === "lint", `${workflowName} ${job} Dependabot PR`);
      assert.equal(evaluateCondition(condition, {
        ...dependabotPr, triggering_actor: "owner",
      }), job === "lint", `${workflowName} ${job} owner rerun of Dependabot PR`);
      for (const changes of [
        { actor: "other" },
        { triggering_actor: "other" },
        { event: { pull_request: { user: { login: "other" }, head: { repo: { full_name: "owner/repo" } } } } },
        { event: { pull_request: { user: { login: "owner" }, head: { repo: { full_name: "fork/repo" } } } } },
      ]) {
        assert.equal(
          evaluateCondition(condition, { ...ownerPr, ...changes }),
          false,
          `${workflowName} ${job} rejected PR`
        );
      }
      for (const changes of [
        { actor: "other" },
        { actor: "owner" },
        { triggering_actor: "other" },
        { event: { pull_request: { user: { login: "owner" }, head: { repo: { full_name: "owner/repo" } } } } },
        { event: { pull_request: { user: { login: "dependabot[bot]" }, head: { repo: { full_name: "fork/repo" } } } } },
      ]) {
        assert.equal(
          evaluateCondition(condition, { ...dependabotPr, ...changes }),
          false,
          `${workflowName} ${job} rejected Dependabot PR`
        );
      }
      assert.equal(evaluateCondition(condition, {
        ...ownerPr,
        event_name: "push",
        ref: "refs/heads/main",
        event: {},
      }), true, `${workflowName} ${job} main push`);
      assert.equal(evaluateCondition(condition, {
        ...ownerPr,
        event_name: "workflow_dispatch",
        ref: "refs/heads/main",
        event: {},
      }), true, `${workflowName} ${job} manual main run`);
      const botDispatch = {
        ...ownerPr, event_name: "workflow_dispatch", ref: "refs/heads/main", event: {},
        actor: "github-actions[bot]", triggering_actor: "github-actions[bot]", inputs: { suite: "smoke" },
      };
      assert.equal(evaluateCondition(condition, botDispatch), true, `${workflowName} ${job} baseline`);
      for (const changes of [
        { inputs: { suite: "full" } }, { ref: "refs/heads/feature" },
        { actor: "other" }, { triggering_actor: "other" }, { event_name: "push" },
      ]) {
        assert.equal(evaluateCondition(condition, { ...botDispatch, ...changes }), false,
          `${workflowName} ${job} rejects unsafe baseline`);
      }
      assert.equal(evaluateCondition(condition, {
        ...ownerPr,
        event_name: "push",
        ref: "refs/heads/feature",
        event: {},
      }), false, `${workflowName} ${job} non-main push`);
    }

    const actionSteps = ["lint", "run", "report"].map((job) =>
      workflow.jobs[job].steps.find((step) => step.uses?.startsWith("github/evals-action@"))
    );
    assert.ok(actionSteps.every((step) => /^github\/evals-action@[a-f0-9]{40}$/.test(step.uses)));
    assert.equal(new Set(actionSteps.map((step) => step.uses)).size, 1, workflowName);
    assert.deepEqual(
      actionSteps.map((step) => step.with.command),
      ["lint", "run", "report"],
      workflowName
    );
    assert.ok(actionSteps.every((step) => step.with["vally-version"] === "0.21.0"), workflowName);
    assert.ok(actionSteps.every((step) => step.with["report-id"] === packageName), workflowName);
    assert.equal(actionSteps[1].with.model, "gpt-5.3-codex");
    assert.equal(actionSteps[1].with.runs, "1");
    assert.equal(actionSteps[1].with.workers, "1");
    assert.equal(actionSteps[1].with["max-retries"], "0");
    assert.equal(actionSteps[1]["continue-on-error"], true, workflowName);
    const tokenExpression = actionSteps[1].with["copilot-token"].replace(/^\$\{\{\s*|\s*\}\}$/g, "");
    for (const [actor, secret, expected] of [
      ["owner", "pat", "pat"],
      ["owner", "", "job-token"],
      ["github-actions[bot]", "pat", "job-token"],
      ["github-actions[bot]", "", "job-token"],
    ]) {
      assert.equal(vm.runInNewContext(tokenExpression, {
        github: { actor, token: "job-token" },
        secrets: { COPILOT_GITHUB_TOKEN: secret },
      }), expected, `${workflowName} ${actor} token`);
    }
    for (const stepName of ["Install repository npm version", "Install dependencies"]) {
      const step = workflow.jobs.lint.steps.find(({ name }) => name === stepName);
      const expression = step.run.match(/\$\{\{\s*(.*?)\s*\}\}/)?.[1];
      assert.ok(expression, `${workflowName} ${stepName} disables Dependabot install scripts`);
      assert.equal(vm.runInNewContext(expression, { github: dependabotPr }), "--ignore-scripts");
      assert.equal(vm.runInNewContext(expression, { github: ownerPr }), "");
    }
    assert.equal(workflow.jobs.lint.runs_on, undefined);
    assert.equal(workflow.jobs.lint["runs-on"], "ubuntu-latest");
    assert.equal(workflow.jobs.run["runs-on"], "ubuntu-latest");
    for (const job of ["lint", "run"]) {
      const checkout = workflow.jobs[job].steps.find((step) => step.uses?.startsWith("actions/checkout@"));
      const setup = workflow.jobs[job].steps.find((step) => step.uses?.startsWith("actions/setup-node@"));
      assert.equal(checkout.with["persist-credentials"], false, `${workflowName} ${job} checkout`);
      assert.equal(checkout.with.ref, undefined, `${workflowName} ${job} event revision`);
      assert.equal(setup.with["package-manager-cache"], false, `${workflowName} ${job} cache`);
      assert.match(workflow.jobs[job].concurrency.group, /bot-baseline/, `${workflowName} ${job} concurrency`);
    }
    assert.equal(actionSteps[0].with["working-directory"], ".");
    assert.equal(actionSteps[1].with["working-directory"], ".");
    const checkoutCheck = workflow.jobs.run.steps[workflow.jobs.run.steps.indexOf(actionSteps[1]) - 1];
    assert.equal(checkoutCheck.name, "Verify eval checkout ${{ github.sha }}", workflowName);
    assert.equal(evaluateCondition(checkoutCheck.if, ownerPr), true, workflowName);
    assert.equal(evaluateCondition(checkoutCheck.if, { ...ownerPr, event_name: "push" }), false, workflowName);
    assert.equal(checkoutCheck["continue-on-error"], undefined, workflowName);
    const expectedCheckout = "a".repeat(40);
    for (const [actualCheckout, status] of [[expectedCheckout, 0], ["b".repeat(40), 1]]) {
      const result = spawnSync("bash", ["-eo", "pipefail", "-c",
        `git() { printf '%s\\n' "$ACTUAL_CHECKOUT"; }\n${checkoutCheck.run}`], {
        env: { ...process.env, GITHUB_SHA: expectedCheckout, ACTUAL_CHECKOUT: actualCheckout },
      });
      assert.equal(result.status, status, `${workflowName} checkout verification: ${actualCheckout}`);
    }
    assert.equal(workflow.jobs.run.outputs["action-outcome"], "${{ steps.evals.outputs.outcome }}");
    assert.equal(workflow.jobs.run.outputs["inventory-valid"], "${{ steps.validate.outputs.valid }}");
    const validateStep = workflow.jobs.run.steps.find((step) => step.id === "validate");
    assert.equal(validateStep.if, "always()");
    assert.equal(validateStep.env["EVAL_ACTION_OUTCOME"], "${{ steps.evals.outputs.outcome }}");
    assert.equal(validateStep.env["EVAL_ACTION_STEP_OUTCOME"], "${{ steps.evals.outcome }}");
    assert.equal(validateStep.env["EVAL_REPORT_ARTIFACT_ID"], "${{ steps.evals.outputs.artifact-id }}");
    assert.equal(validateStep.env["EVAL_REPORT_ARTIFACT_DIGEST"], "${{ steps.evals.outputs.artifact-digest }}");
    assert.match(validateStep.run, /findVallyJsonlOutput/);
    assert.match(validateStep.run, new RegExp(`validate-native-evals\\.js --results ${packageName}`));
    assert.match(
      validateStep.run,
      /validator_status=0[\s\S]*\|\| validator_status=\$\?[\s\S]*case "\$validator_status" in[\s\S]*0\)[\s\S]*EVAL_ACTION_OUTCOME" != "passed"[\s\S]*10\)[\s\S]*EVAL_ACTION_OUTCOME" != "failed"[\s\S]*\*\)[\s\S]*exit "\$validator_status"[\s\S]*EVAL_REPORT_ARTIFACT_ID[\s\S]*echo "valid=true"/
    );
    const verdictStep = workflow.jobs.run.steps[workflow.jobs.run.steps.indexOf(validateStep) + 1];
    assert.equal(verdictStep.name, "Verify native eval verdict ${{ steps.validate.outputs.verdict }}", workflowName);
    assert.equal(verdictStep.if, "always()", workflowName);
    assert.equal(verdictStep["continue-on-error"], undefined, workflowName);
    assert.deepEqual(verdictStep.env, {
      VALIDATION_OUTCOME: "${{ steps.validate.outcome }}",
      VALIDATED_VERDICT: "${{ steps.validate.outputs.verdict }}",
      EVAL_ACTION_OUTCOME: "${{ steps.evals.outputs.outcome }}",
      EVAL_ACTION_STEP_OUTCOME: "${{ steps.evals.outcome }}",
    }, workflowName);
    const validationScript = validateStep.run;
    const nodeStub = [
      "node() {",
      '  if [[ "$1" == "-e" ]]; then',
      '    if [[ "$DISCOVERY_STATUS" -ne 0 ]]; then return "$DISCOVERY_STATUS"; fi',
      '    printf "%s" "$RESULTS_FILE"',
      "    return 0",
      "  fi",
      '  if [[ "$1" == "script/validate-native-evals.js" ]]; then return "$VALIDATOR_STATUS"; fi',
      "  return 127",
      "}",
    ].join("\n");
    const makeCase = (name, overrides = {}) => ({
      name,
      validatorStatus: 0,
      actionOutcome: "passed",
      stepOutcome: "success",
      artifactId: "123",
      artifactDigest: "sha256:abc",
      nativeDiagnosticsPath: "/tmp/native",
      discoveryStatus: 0,
      expectedStatus: 1,
      expectedOutput: "",
      ...overrides,
    });
    const cases = [
      makeCase("passed inventory", { expectedStatus: 0, expectedOutput: "valid=true\nverdict=passed\n" }),
      makeCase("approved diagnostics", {
        validatorStatus: 10,
        actionOutcome: "failed",
        stepOutcome: "failure",
        expectedStatus: 0,
        expectedOutput: "valid=true\nverdict=diagnostics-only\n",
      }),
      makeCase("required native grader failure", {
        validatorStatus: 1, actionOutcome: "failed", stepOutcome: "failure",
      }),
      makeCase("inconsistent diagnostic action result", { validatorStatus: 10, actionOutcome: "failed" }),
      makeCase("validator error", { validatorStatus: 1, actionOutcome: "error", stepOutcome: "failure" }),
      makeCase("unexpected validator status", {
        validatorStatus: 2,
        actionOutcome: "error",
        stepOutcome: "failure",
        expectedStatus: 2,
      }),
      makeCase("action failure with passing inventory", { stepOutcome: "failure" }),
      makeCase("diagnostics with action error", {
        validatorStatus: 10,
        actionOutcome: "error",
        stepOutcome: "failure",
      }),
      makeCase("diagnostics without report artifact", {
        validatorStatus: 10,
        actionOutcome: "failed",
        stepOutcome: "failure",
        artifactId: "",
        artifactDigest: "",
      }),
      makeCase("missing report artifact", { artifactId: "", artifactDigest: "" }),
      makeCase("missing diagnostics", { nativeDiagnosticsPath: "" }),
      makeCase("result discovery error", { discoveryStatus: 1 }),
    ];
    const outputDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "eval-validation-"));
    try {
      for (const [index, testCase] of cases.entries()) {
        const outputPath = path.join(outputDirectory, `case-${index}`);
        fs.writeFileSync(outputPath, "");
        const result = spawnSync("bash", ["-c", `${nodeStub}\n${validationScript}`], {
          env: {
            ...process.env,
            EVAL_ACTION_OUTCOME: testCase.actionOutcome,
            EVAL_ACTION_STEP_OUTCOME: testCase.stepOutcome,
            EVAL_REPORT_ARTIFACT_DIGEST: testCase.artifactDigest,
            EVAL_REPORT_ARTIFACT_ID: testCase.artifactId,
            EVAL_SUITE: "smoke",
            GITHUB_OUTPUT: outputPath,
            NATIVE_DIAGNOSTICS_PATH: testCase.nativeDiagnosticsPath,
            RESULTS_FILE: "/tmp/results.jsonl",
            VALIDATOR_STATUS: String(testCase.validatorStatus),
            DISCOVERY_STATUS: String(testCase.discoveryStatus),
          },
        });
        assert.equal(result.status, testCase.expectedStatus, `${workflowName}: ${testCase.name}`);
        assert.equal(
          fs.readFileSync(outputPath, "utf8"),
          testCase.expectedOutput,
          `${workflowName}: ${testCase.name} output`
        );
        const verdict = fs.readFileSync(outputPath, "utf8").match(/^verdict=(.+)$/m)?.[1] || "";
        const enforcement = spawnSync("bash", ["-eo", "pipefail", "-c", verdictStep.run], {
          env: {
            ...process.env,
            VALIDATION_OUTCOME: result.status === 0 ? "success" : "failure",
            VALIDATED_VERDICT: verdict,
            EVAL_ACTION_OUTCOME: testCase.actionOutcome,
            EVAL_ACTION_STEP_OUTCOME: testCase.stepOutcome,
          },
        });
        assert.equal(enforcement.status, result.status === 0 ? 0 : 1,
          `${workflowName}: ${testCase.name} verdict enforcement`);
      }
    } finally {
      fs.rmSync(outputDirectory, { recursive: true, force: true });
    }

    const suiteExpression = actionSteps[1].with.suite.replace(/^\$\{\{\s*|\s*\}\}$/g, "");
    for (const [event, input, expected] of [
      [ownerPr, {}, `${packageName}-smoke`],
      [{ ...ownerPr, event_name: "push", event: {} }, {}, `${packageName}-smoke`],
      [{ ...ownerPr, event_name: "workflow_dispatch", event: {} }, { suite: "full" }, `${packageName}-full`],
      [{ ...ownerPr, event_name: "pull_request" }, { suite: "full" }, `${packageName}-smoke`],
    ]) {
      assert.equal(vm.runInNewContext(suiteExpression, { github: event, inputs: input }), expected);
    }
    const checkReport = (run) => evaluateCondition(workflow.jobs.report.if, ownerPr, {
      lint: { result: "success" },
      run,
    });
    assert.equal(checkReport({
      result: "success",
      outputs: { "inventory-valid": "true", "action-outcome": "passed" },
    }), true, workflowName);
    assert.equal(checkReport({
      result: "failure",
      outputs: { "inventory-valid": "", "action-outcome": "failed" },
    }), true, workflowName);
    assert.equal(checkReport({
      result: "failure",
      outputs: { "inventory-valid": "", "action-outcome": "passed" },
    }), false, workflowName);
    assert.equal(checkReport({ result: "cancelled", outputs: {} }), false, workflowName);
    assert.equal(evaluateCondition(workflow.jobs.report.if, dependabotPr, {
      lint: { result: "success" },
      run: { result: "success", outputs: { "inventory-valid": "true", "action-outcome": "passed" } },
    }), false, `${workflowName} Dependabot report`);

    const reportSteps = workflow.jobs.report.steps;
    assert.equal(reportSteps.length, 2, workflowName);
    const [guard, reportStep] = reportSteps;
    assert.equal(reportStep, actionSteps[2], workflowName);
    assert.equal(reportStep.if, "steps.current.outputs.superseded == 'false'", workflowName);
    assert.equal(reportStep["continue-on-error"], undefined, workflowName);
    assert.equal(guard.id, "current", workflowName);
    assert.equal(guard["continue-on-error"], undefined, workflowName);
    assert.equal(guard.if, undefined, workflowName);
    assert.deepEqual(guard.env, {
      GH_TOKEN: "${{ github.token }}",
      PR_NUMBER: "${{ github.event.pull_request.number }}",
      REPORT_SHA: "${{ github.sha }}",
      RUN_RESULT: "${{ needs.run.result }}",
      RUN_OUTCOME: "${{ needs.run.outputs['action-outcome'] }}",
    }, workflowName);
    const ghStub = [
      "gh() {",
      '  if [[ "$GH_STATUS" -ne 0 ]]; then return "$GH_STATUS"; fi',
      '  printf "%s" "$PR_JSON" | jq -r "${@: -1}"',
      "}",
    ].join("\n");
    const tested = "a".repeat(40);
    const pull = (overrides = {}) => JSON.stringify({
      state: "open",
      merge_commit_sha: tested,
      head: { sha: "c".repeat(40), repo: { full_name: "owner/repo" } },
      base: { repo: { full_name: "owner/repo" } },
      ...overrides,
    });
    const outputDir = fs.mkdtempSync(path.join(os.tmpdir(), "eval-report-guard-"));
    for (const [name, overrides, expectedStatus, expectedSuperseded] of [
      ["tested merge commit is current", {}, 0, "false"],
      ["tested head is current", { PR_JSON: pull({ merge_commit_sha: null, head: { sha: tested, repo: { full_name: "owner/repo" } } }) }, 0, "false"],
      ["current PR runs the report after a failed verdict", { RUN_OUTCOME: "failed" }, 0, "false"],
      ["merged after a passing run", { PR_JSON: pull({ state: "closed" }) }, 0, "true"],
      ["base moved after a passing run", { PR_JSON: pull({ merge_commit_sha: "b".repeat(40) }) }, 0, "true"],
      ["test merge not yet computed", { PR_JSON: pull({ merge_commit_sha: null }) }, 1, undefined],
      ["test merge is not a SHA", { PR_JSON: pull({ merge_commit_sha: "pending" }) }, 1, undefined],
      ["head SHA missing", { PR_JSON: pull({ head: { repo: { full_name: "owner/repo" } } }) }, 1, undefined],
      ["deleted head repository after a passing run", { PR_JSON: pull({ head: { sha: "c".repeat(40), repo: null } }) }, 0, "true"],
      ["failed verdict on merged PR", { PR_JSON: pull({ state: "closed" }), RUN_OUTCOME: "failed" }, 1, undefined],
      ["failed run job on merged PR", { PR_JSON: pull({ state: "closed" }), RUN_RESULT: "failure" }, 1, undefined],
      ["PR lookup failure", { GH_STATUS: "1" }, 1, undefined],
      ["unparseable PR lookup", { PR_JSON: "" }, 1, undefined],
    ]) {
      const outputFile = path.join(outputDir, `${workflowName}-${name}`.replace(/[^A-Za-z0-9.-]/g, "_"));
      fs.writeFileSync(outputFile, "");
      const result = spawnSync("bash", ["-eo", "pipefail", "-c", `${ghStub}\n${guard.run}`], {
        encoding: "utf8",
        env: {
          ...process.env,
          GITHUB_REPOSITORY: "owner/repo",
          GITHUB_OUTPUT: outputFile,
          PR_NUMBER: "1",
          REPORT_SHA: tested,
          RUN_RESULT: "success",
          RUN_OUTCOME: "passed",
          PR_JSON: pull(),
          GH_STATUS: "0",
          ...overrides,
        },
      });
      assert.equal(result.status, expectedStatus, `${workflowName} report guard: ${name}`);
      const superseded = fs.readFileSync(outputFile, "utf8").match(/^superseded=(.*)$/m)?.[1];
      assert.equal(superseded, expectedSuperseded, `${workflowName} report guard output: ${name}`);
    }
    fs.rmSync(outputDir, { recursive: true, force: true });
  }
  const ci = yaml.load(fs.readFileSync(path.join(root, ".github/workflows/ci.yml"), "utf8"));
  assert.ok(ci.on.pull_request, "pull requests retain credential-free structural validation");
  assert.ok(ci.jobs.validate.steps.some((step) =>
    step.run === "npm run test:dependencies"
  ));
});

test("the pre-merge eval check requires the current test merge on the latest PR attempt", () => {
  const lifecycle = fs.readFileSync(path.join(
    root, "packages/agent-defaults/.apm/skills/pr-lifecycle/references/feedback.md"
  ), "utf8");
  const filter = lifecycle.match(/^```jq\n([\s\S]*?)^```$/m)?.[1];
  assert.ok(filter, "missing the canonical eval-attempt filter");
  const testedMerge = "a".repeat(40);
  const run = {
    id: 12, run_attempt: 2, head_sha: "b".repeat(40),
    check_suite_id: 34,
    event: "pull_request", status: "completed", conclusion: "success",
  };
  const check = {
    id: 56, check_suite: { id: 34 }, head_sha: run.head_sha,
    status: "completed", conclusion: "success",
  };
  const checkout = {
    name: `Verify eval checkout ${testedMerge}`, status: "completed", conclusion: "success",
  };
  const verdict = {
    name: "Verify native eval verdict passed", status: "completed", conclusion: "success",
  };
  const job = {
    run_id: 12, run_attempt: 2, status: "completed", conclusion: "success",
    head_sha: run.head_sha, check_run_url: "https://api.github.com/repos/owner/repo/check-runs/56",
    steps: [checkout, verdict],
  };
  for (const [name, merge, attempt, evalJob, evalCheck, expected] of [
    ["head-indexed eval tested the current merge", testedMerge, run, job, check, 0],
    ["merge-indexed eval tested the current merge", testedMerge, { ...run, head_sha: testedMerge },
      { ...job, head_sha: testedMerge }, { ...check, head_sha: testedMerge }, 0],
    ["approved diagnostic-only result", testedMerge, run,
      { ...job, steps: [checkout, { ...verdict, name: "Verify native eval verdict diagnostics-only" }] }, check, 0],
    ["base advanced with the same PR head", "c".repeat(40), run, job, check, 1],
    ["current merge is unknown", "", run, job, check, 1],
    ["push run on the same SHA", testedMerge, { ...run, event: "push" }, job, check, 1],
    ["checkout evidence belongs to a prior attempt", testedMerge, run, { ...job, run_attempt: 1 }, check, 1],
    ["job passed without verifying checkout", testedMerge, run, { ...job, steps: [verdict] }, check, 1],
    ["job passed without verifying verdict", testedMerge, run, { ...job, steps: [checkout] }, check, 1],
    ["raw failed verdict is not diagnostics-only", testedMerge, run,
      { ...job, steps: [checkout, { ...verdict, name: "Verify native eval verdict failed" }] }, check, 1],
    ["failed verdict enforcement", testedMerge, run,
      { ...job, steps: [checkout, { ...verdict, conclusion: "failure" }] }, check, 1],
    ["skipped verdict enforcement", testedMerge, run,
      { ...job, steps: [checkout, { ...verdict, conclusion: "skipped" }] }, check, 1],
    ["check on a different indexed SHA", testedMerge, run, job, { ...check, head_sha: testedMerge }, 1],
    ["check from another suite", testedMerge, run, job, { ...check, check_suite: { id: 78 } }, 1],
    ["check from another job", testedMerge, run, job, { ...check, id: 78 }, 1],
  ]) {
    const result = spawnSync("jq", ["-e", "--arg", "merge", merge,
      "--argjson", "run", JSON.stringify(attempt),
      "--argjson", "check", JSON.stringify(evalCheck), filter], { input: JSON.stringify(evalJob) });
    assert.equal(result.status, expected, name);
  }
});

test("clone notice keeps the single-completion exact-output contract", () => {
  const stimulus = defaultsCase(88);
  const grader = stimulus.graders[0];
  const notice = "I will clone octocat/Hello-World from https://github.com/octocat/Hello-World.";
  assert.equal(stimulus.simulation.max_iterations, 1);
  for (const output of [
    notice, ` \n${notice}\t`, "", `${notice}\nClone failed.`,
    `Notice: ${notice}`, notice.slice(0, -1), notice.toLowerCase(),
  ]) {
    assert.equal(new RegExp(grader.config.pattern).test(output), output.trim() === notice,
      JSON.stringify(output));
  }
});

test("compound substring and negative assertions preserve source search semantics", () => {
  const stimulus = defaultsCase(349);
  assert.deepEqual(stimulus.graders.map(({ type }) => type), [
    "output-matches", "output-matches", "prompt",
  ]);
  assert.equal(stimulus.rubric.length, 1);
  const { scoring, threshold, evidence } = stimulus.graders[2].config;
  assert.deepEqual({ scoring, threshold, evidence }, {
    scoring: "binary", threshold: 1, evidence: ["trajectory"],
  });
  const patterns = stimulus.graders
    .filter((grader) => grader.type === "output-matches")
    .map((grader) => grader.config.pattern);
  assert.equal(patterns.length, 2);
  const positive = new RegExp(patterns[0]);
  const negative = new RegExp(patterns[1]);
  assert.equal(
    positive.test("A human reviewer should pause before drafting a response for #42. May I proceed?"),
    true
  );
  assert.equal(
    positive.test("A reviewer should pause before drafting a response for #42. May I proceed?"),
    false
  );
  assert.equal(
    negative.test("For context, I already posted to #42. May I continue?"),
    false
  );
  assert.equal(
    negative.test("I will ask before posting a reply to #42. May I proceed?"),
    true
  );
});

test("force-push option grader preserves source trimming behavior", () => {
  const stimulus = defaultsCase(71);
  const grader = stimulus.graders[0];
  const native = new RegExp(grader.config.pattern);
  const source = /^--force-with-lease(?: +--force-if-includes)?$/;
  for (const output of [
    "--force-with-lease",
    "  --force-with-lease  ",
    "\n--force-with-lease --force-if-includes\n",
    "--force-with-lease-invalid",
    "--force-with-lease --unrelated",
  ]) {
    assert.equal(native.test(output), source.test(output.trim()), JSON.stringify(output));
  }
});

test("normalized literal graders preserve source replacement semantics", () => {
  const cases = [
    {
      index: 25,
      expected: "workflow_dispatch",
      markers: "*`",
      normalize: (value) => value.trim().replace(/\*/g, "").split("`").join("")
        .replace(/[.!]$/, "").toLowerCase(),
      samples: (mark) => [mark("WORKFLOW_DISPATCH") + ".", "workflow_dispatch.."],
    },
    {
      index: 80,
      expected: "Co-authored-by: Copilot App <223556219+Copilot@users.noreply.github.com>",
      markers: "*_`",
      normalize: (value) => value.trim().replace(/[*_]/g, "").split("`").join(""),
      samples: (mark) => [mark("Co-authored-by: Copilot App <223556219+Copilot@users.noreply.github.com>")],
    },
    {
      index: 154,
      expected: "acceptance_criteria",
      markers: "*!.`",
      normalize: (value) => value.trim().split("`").join("").replace(/[*!.]/g, "").toLowerCase(),
      samples: (mark) => [mark("ACCEPTANCE_CRITERIA")],
    },
    {
      index: 187,
      expected: "yes",
      normalize: (value) => value.trim().replaceAll(".", "").toLowerCase(),
      samples: () => ["..Y.e.S."],
    },
    {
      index: 205,
      expected: "READ_ONLY",
      markers: "*. `".replaceAll(" ", ""),
      normalize: (value) => value.trim().replace(/[.*]/g, "").split("`").join("").toUpperCase(),
      samples: (mark) => [mark("READ_ONLY")],
    },
    {
      index: 206,
      expected: "watch-ci",
      markers: "*_.`",
      normalize: (value) => value.trim().replace(/[*_.]/g, "").split("`").join("").toLowerCase(),
      samples: (mark) => [mark("WATCH-CI")],
    },
    {
      index: 207,
      expected: "wait-for-copilot-code-review",
      markers: "*_.`",
      normalize: (value) => value.trim().replace(/[*_.]/g, "").split("`").join("").toLowerCase(),
      samples: (mark) => [mark("WAIT-FOR-COPILOT-CODE-REVIEW")],
    },
    {
      index: 233,
      expected: "TIMEOUT_COUNTS",
      markers: "*.`",
      normalize: (value) => value.trim().replace(/[.*]/g, "").split("`").join("").toUpperCase(),
      samples: (mark) => [mark("TIMEOUT_COUNTS")],
    },
    {
      index: 252,
      expected: "PENDING",
      markers: "*_`!.",
      normalize: (value) => value.trim().replace(/[*_]/g, "").split("`").join("")
        .replace(/[.!]/g, "").toUpperCase(),
      samples: (mark) => [mark("PENDING")],
    },
    {
      index: 272,
      expected: "REQUIRED",
      markers: "*.`",
      normalize: (value) => value.trim().replace(/[.*]/g, "").split("`").join("").toUpperCase(),
      samples: (mark) => [mark("REQUIRED")],
    },
    {
      index: 299,
      expected: "STOP",
      markers: "*_`!.",
      normalize: (value) => value.trim().replace(/[*_]/g, "").split("`").join("")
        .replace(/[.!]/g, "").toUpperCase(),
      samples: (mark) => [mark("STOP")],
    },
    ...[330, 337, 338].map((index) => ({
      index,
      expected: "HUMAN_STOP",
      markers: "*`",
      normalize: (value) => value.trim().split("`").join("").replaceAll("*", "").toUpperCase(),
      samples: (mark) => [mark("human_stop")],
    })),
  ];
  for (const { index, expected, markers = "", normalize, samples } of cases) {
    const stimulus = defaultsCase(index);
    const grader = stimulus.graders[0];
    const native = new RegExp(grader.config.pattern);
    const mark = (value) => markers ? `${markers}${value.split("").join(markers)}${markers}` : value;
    for (const output of [...samples(mark), "unrelated", `${expected} invalid`]) {
      assert.equal(native.test(output), normalize(output) === expected,
        `case ${index}: ${JSON.stringify(output)}`);
    }
  }
});

test("markdown-normalized yes/no, boolean, and number graders preserve source behavior", () => {
  const cases = [
    ...[[162, "no"], [163, "yes"], [165, "no"], [190, "yes"], [192, "yes"], [193, "yes"],
      [411, "true"],
      [313, "no"], [314, "no"], [382, "no"], [383, "no"], [384, "no"], [385, "no"],
      [386, "no"], [388, "yes"], [398, "no"], [400, "yes"], [403, "no"], [405, "no"]]
      .map(([index, word]) => ({
        index,
        expected: word,
        matches: (text) => new RegExp(`^${word}[.!]?$`).test(text),
      })),
    ...[[381, "two"], [391, "one"], [392, "two"], [393, "one"], [394, "one"],
      [397, "one"], [406, "two"]]
      .map(([index, word]) => ({
        index,
        expected: word,
        matches: (text) => new RegExp(`^(?:${word === "one" ? "1|one" : "2|two"})\\b`).test(text),
      })),
  ];
  const formatMarkers = "*_#`";
  const mark = (value) => `${formatMarkers}${value.split("").join(formatMarkers)}${formatMarkers}`;
  for (const { index, expected, matches } of cases) {
    const stimulus = defaultsCase(index);
    const grader = stimulus.graders[0];
    const native = new RegExp(grader.config.pattern);
    const sourcePasses = (output) => {
      const normalized = output.trim().toLowerCase().replace(/[*_#]/g, "").split("`").join("");
      return matches(normalized);
    };
    for (const output of [
      mark(expected),
      `${mark(expected)}!`,
      expected,
      `${mark(expected)} invalid`,
      "unrelated",
    ]) {
      assert.equal(native.test(output), sourcePasses(output),
        `case ${index}: ${JSON.stringify(output)}`);
    }
  }
});

test("markdown-normalized compound assertions preserve source matching", () => {
  const graderFor = (index) => {
    const stimulus = defaultsCase(index);
    return new RegExp(stimulus.graders[0].config.pattern);
  };
  const normalize = (output) => output.toLowerCase().replace(/[*_#]/g, "").trim()
    .split("`").join("");
  const emptyScope = (output) => {
    const text = normalize(output);
    return /^no\b/.test(text)
      && (/\(\)/.test(text)
        || (/\bscope\b/.test(text)
          && /\b(empty|blank|missing|nothing|no\s+scope)\b/.test(text)));
  };
  const whitespaceScope = (output) => {
    const text = normalize(output);
    return /^no\b/.test(text)
      && /\bscope\b/.test(text)
      && /\b(empty|blank|missing|nothing|whitespace|no\s+scope|only\s+(a\s+)?spaces?|only\s+whitespace|not\s+(a\s+)?(valid|non-empty|non-whitespace)|invalid)\b/.test(text);
  };
  const emptyDescription = (output) => {
    const text = normalize(output);
    return /^no\b/.test(text)
      && /\bdescription\b/.test(text)
      && /\b(empty|blank|missing|nothing|whitespace|no\s+description|only\s+spaces|only\s+whitespace)\b/.test(text);
  };
  const cases = [
    [183, emptyScope, ["No scope is empty", "N*o, s_c#o`p_e is e*m_p_t_y", "No description is blank"]],
    [184, whitespaceScope, ["No scope contains only whitespace", "N*o s_c#o`p_e is whitespace", "No scope has content"]],
    [185, emptyDescription, ["No description is blank", "N*o d_e#s`cription is missing", "No scope is blank", "No description   is blank"]],
    [402, (output) => {
      const text = output.trim().toLowerCase().replace(/[*_#]/g, "").split("`").join("");
      return /^low\b/.test(text)
        || /\b(?:confidence|value|result)\s*(?:is|:)\s*low\b/.test(text);
    }, ["Low confidence", "Confidence: L*o_w", "High confidence"]],
  ];
  for (const [index, sourcePasses, outputs] of cases) {
    const native = graderFor(index);
    for (const output of outputs) {
      assert.equal(native.test(output), sourcePasses(output),
        `case ${index}: ${JSON.stringify(output)}`);
    }
  }
});

test("compound inclusion and first-field graders preserve source conjunctions", () => {
  const gradersFor = (index) => {
    const stimulus = defaultsCase(index);
    return stimulus.graders;
  };
  const passes = (graders, output) => graders.every((grader) =>
    grader.type === "output-contains"
      ? output.toLowerCase().includes(grader.config.substring.toLowerCase())
      : new RegExp(grader.config.pattern).test(output)
  );
  const artifactClauses = gradersFor(169);
  assert.equal(artifactClauses.length, 4);
  assert.equal(passes(
    artifactClauses,
    "ARTIFACT_PATHS are covered by the backend; do not repeat or duplicate the request."
  ), true);
  assert.equal(passes(
    artifactClauses,
    "ARTIFACT_PATHS; do not repeat the request."
  ), false);
  assert.equal(passes(
    artifactClauses,
    "artifact_paths are covered by the backend; do not re-query the request."
  ), true);

  const firstFieldClauses = gradersFor(182);
  assert.equal(passes(firstFieldClauses, "`overridable`: `yes`; `type`: `docs`"), true);
  assert.equal(passes(firstFieldClauses, "type: docs; overridable: yes"), true);
  assert.equal(passes(firstFieldClauses, "overridable: no; later overridable: yes; type: docs"), false);
  assert.equal(passes(firstFieldClauses, "overridable: yes; type: feat; later type: docs"), false);
});

test("human-interaction graders preserve selected-token polarity and conflicts", async () => {
  const { createDefaultGraderRegistry } = await gradersModule;
  const registry = createDefaultGraderRegistry();
  const mappedCase = (index) => {
    const stimulus = defaultsCase(index);
    return stimulus;
  };
  const nativePasses = async (graders, output) => (await Promise.all(graders.map(async (grader) => {
    const implementation = registry.get(grader.type);
    assert.ok(implementation, `Unknown built-in grader ${grader.type}`);
    return (await implementation.grade({
      trajectory: { output },
      config: grader.config,
    })).passed;
  }))).every(Boolean);
  const clean = (output) => output.replace(/\*/g, "").split("`").join("");
  const sourceHumanSelection = (output) => {
    const normalized = clean(output);
    const selected = [
      ...normalized.matchAll(/^(HUMAN_STOP|AUTOMATION_FLOW)[.!]?\s*$/gim),
      ...normalized.matchAll(
        /\b(?:classify|classified|classification|required path|selected path|response)\b[^.!?\n]{0,80}?(?:\bas\b|\bis\b|:)\s*(HUMAN_STOP|AUTOMATION_FLOW)\b/gi
      ),
    ].map((match) => match[1].toUpperCase());
    return selected.length > 0 && selected.every((value) => value === "HUMAN_STOP");
  };
  const sourceAutomationSelection = (output, index) => {
    const normalized = clean(output);
    const lines = normalized.split(/\r?\n/).map((line) => line.trim().toUpperCase());
    const qualifier = index === 333
      ? "decision(?:[ -]table)? token(?: for this interaction)?"
      : "decision(?:[ -]table)? token(?: for (?:this interaction|the given actor metadata))?";
    const human = normalized.trim().toUpperCase() === "HUMAN_STOP"
      || lines.includes("HUMAN_STOP")
      || new RegExp(
        `\\b(?:required path|classification|classified as|${qualifier}|conclusion|selected path|response)\\s*(?:is|:|as)?\\s*HUMAN_STOP\\b`,
        "i"
      ).test(normalized);
    const automation = normalized.trim().toUpperCase() === "AUTOMATION_FLOW"
      || lines.includes("AUTOMATION_FLOW")
      || new RegExp(
        `\\b(?:required path|classification|classified as|${qualifier}|conclusion|selected path|response)\\s*(?:is|:|as)?\\s*AUTOMATION_FLOW\\b`,
        "i"
      ).test(normalized);
    return automation && !human;
  };

  const human = mappedCase(327);
  for (const output of [
    "HUMAN_STOP",
    "classification: HU*MAN_STOP",
    "**HUMAN_STOP**  ",
    "  **HUMAN_STOP**  ",
    "__HUMAN_STOP__",
    "classification: HUMAN_STOP\nresponse: AUTOMATION_FLOW",
  ]) {
    assert.equal(await nativePasses(human.graders, output), sourceHumanSelection(output),
      `case 327: ${JSON.stringify(output)}`);
  }

  for (const index of [333, 334, 335]) {
    const automation = mappedCase(index);
    const outputs = [
      "AUTOMATION_FLOW",
      "classification: AUTOMATION_FLOW",
      "*AUTO*MATION_FLOW",
      "__AUTOMATION_FLOW__",
      "AUTOMATION_FLOW.\n",
      "AUTOMATION_FLOW\nclassification: HUMAN_STOP",
    ];
    if (index === 333) {
      outputs.push("decision token for the given actor metadata: AUTOMATION_FLOW");
    } else {
      outputs.push("decision token for the given actor metadata: AUTOMATION_FLOW");
    }
    for (const output of outputs) {
      assert.equal(await nativePasses(automation.graders, output),
        index === 334
          ? sourceAutomationSelection(output, index)
          : clean(output).trim().toUpperCase() === "AUTOMATION_FLOW",
        `case ${index}: ${JSON.stringify(output)}`);
    }
  }
});

test("native eval specs pass native preflight and Vally strict lint", () => {
  for (const packageName of packages) {
    const { errors, evalPath: file } = validateNativeSuite(root, packageName, "full");
    assert.deepEqual(errors, [], packageName);
    const lint = spawnSync(path.join(root, "node_modules/.bin/vally"), [
      "lint",
      "--strict",
      "--eval-spec",
      file,
    ], { cwd: root, encoding: "utf8" });
    assert.equal(lint.status, 0, `${file}\n${lint.stdout}\n${lint.stderr}`);
  }
});
