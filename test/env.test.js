import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseEnv, loadEnv } from "../lib/env.js";

test("parse plain and exported values, stripping only paired quotes", () => {
  const text = [
    " # comment", "", "A=x=y", "  export B = ' spaced ' ", 'C="ok"',
    "MISMATCH=\"abc'", "OPEN='abc", "EMPTY=", "exportBAD", "A=later",
  ].join("\r\n");
  assert.deepEqual(parseEnv(text), {
    A: "x=y", B: " spaced ", C: "ok", MISMATCH: "\"abc'", OPEN: "'abc", EMPTY: "",
  });
});

test("missing files are optional and existing values including empty strings win", t => {
  const dir = mkdtempSync(join(tmpdir(), "bot-env-"));
  t.after(() => rmSync(dir, { recursive: true }));
  const path = join(dir, ".env");
  const env = { A: "", B: "existing" };
  loadEnv(path, env);
  writeFileSync(path, "A=file\nB=file\nexport SYNTHETIC_KEY=fake\n");
  loadEnv(path, env);
  assert.deepEqual(env, { A: "", B: "existing", SYNTHETIC_KEY: "fake" });
});
