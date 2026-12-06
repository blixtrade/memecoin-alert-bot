import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { checkFlags } from "../lib/options.js";

test("checkFlags accepts known flags and --no-<flag> forms", () => {
  assert.doesNotThrow(() => {
    checkFlags({ _: [], launches: true, "no-launches": false, name: "ai" }, ["launches", "name"]);
  });
});

test("checkFlags rejects unknown flags and positional arguments", () => {
  assert.throws(() => checkFlags({ _: [], migration: true }, ["migrations"]), /unknown option --migration/);
  assert.throws(() => checkFlags({ _: ["stray"] }, ["migrations"]), /unexpected argument/);
});

test("alert-bot --migration exits 1 with flag name on stderr and -h prints help", () => {
  assert.throws(
    () => execFileSync(process.execPath, ["bin/alert-bot.js", "--migration"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }),
    (err) => err.status === 1 && /--migration/.test(err.stderr),
  );
  const helpOut = execFileSync(process.execPath, ["bin/alert-bot.js", "-h"], { encoding: "utf8" });
  assert.match(helpOut, /--migrations/);
});
