// No network: a fake platform package stands in for the real program.
"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { NAMES, PLATFORMS, manifest } = require("../build/launchers.js");

const platform = `${process.platform}-${process.arch}`;
const skip = process.platform === "win32" && "the fake program is a POSIX script";

function run(t, body, args) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "rendip-npm-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.cpSync(path.join(__dirname, "..", "launcher"), path.join(root, "launcher"), { recursive: true });
  if (body) {
    const program = path.join(root, "node_modules", "@rendip", `cli-${platform}`, "rendip");
    fs.mkdirSync(program, { recursive: true });
    fs.writeFileSync(path.join(program, "..", "package.json"), "{}");
    fs.writeFileSync(path.join(program, "rendip"), `#!/bin/sh\nprintf '%s\\n' "$@"\n${body}\n`, { mode: 0o755 });
  }
  return spawnSync(process.execPath, [path.join(root, "launcher", "bin", "rendip.js"), ...args], { encoding: "utf8" });
}

test("arguments reach the program unchanged", { skip }, (t) => {
  const args = ["map", ".", "a b", "", "$HOME", "*", '"quoted"', "--", "-x"];
  const result = run(t, "exit 0", args);
  assert.equal(result.status, 0);
  assert.equal(result.stdout, args.map((arg) => `${arg}\n`).join(""));
});

test("the exit code is the program's", { skip }, (t) => {
  assert.equal(run(t, "exit 3", ["whoami"]).status, 3);
});

test("a signal that ends the program ends the launcher", { skip }, (t) => {
  assert.equal(run(t, "kill -TERM $$", ["map"]).signal, "SIGTERM");
});

test("without a program for this platform it says what to do and fails", (t) => {
  const result = run(t, null, ["map"]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /pipx install rendip-walpole/);
});

test("every name installs the same programs at the same version", () => {
  for (const name of Object.keys(NAMES)) {
    const { optionalDependencies, bin } = manifest(name, "1.2.3");
    assert.deepEqual(Object.keys(optionalDependencies), PLATFORMS.map((p) => `@rendip/cli-${p}`));
    assert.ok(Object.values(optionalDependencies).every((version) => version === "1.2.3"));
    assert.equal(bin.rendip, "bin/rendip.js");
  }
});
