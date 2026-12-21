import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as api from "../index.js";

test("programmatic entrypoint exports public API", () => {
  assert.ok("quickCheck" in api, "missing export quickCheck");
  assert.ok("passesCheck" in api, "missing export passesCheck");
  assert.ok("createCopyFilter" in api, "missing export createCopyFilter");
  assert.ok("formatAlert" in api, "missing export formatAlert");
  assert.ok("createNotifier" in api, "missing export createNotifier");
});

test("CLI --version and -v print package version", () => {
  const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  const bin = fileURLToPath(new URL("../bin/alert-bot.js", import.meta.url));
  for (const flag of ["--version", "-v"]) {
    const r = spawnSync(process.execPath, [bin, flag], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    assert.equal(r.stdout.trim(), version);
  }
});
