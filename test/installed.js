// Installs the built packages as a person would and runs them: node test/installed.js <dist>
"use strict";

const assert = require("node:assert/strict");
const { execFileSync, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const dist = path.resolve(process.argv[2]);
const shell = process.platform === "win32";
const root = fs.mkdtempSync(path.join(os.tmpdir(), "rendip installed "));
const home = path.join(root, "home");
const repo = path.join(root, "repo");
const env = { ...process.env, HOME: home, USERPROFILE: home, RENDIP_LANG: "en", PYTHONUTF8: "1" };
const quote = (text) => (shell ? `"${text}"` : text);
const npm = (...args) => execFileSync("npm", args.map(quote), { cwd: root, env, shell, encoding: "utf8" });

for (const folder of [home, path.join(repo, "app"), path.join(root, "packs")]) fs.mkdirSync(folder, { recursive: true });
fs.writeFileSync(path.join(repo, "requirements.txt"), "fastapi\n");
fs.writeFileSync(path.join(repo, "app", "main.py"), 'from fastapi import FastAPI\napp = FastAPI()\n@app.get("/items")\ndef items(): return []\n');
fs.writeFileSync(path.join(root, "package.json"), "{}");

const program = `cli-${process.platform}-${process.arch}`;
for (const folder of [program, "cli"]) npm("pack", path.join(dist, folder), "--pack-destination", path.join(root, "packs"));
const packs = fs.readdirSync(path.join(root, "packs")).map((file) => path.join(root, "packs", file));
npm("install", "--no-audit", "--no-fund", "--omit=optional", ...packs);

const launcher = path.join(root, "node_modules", "@rendip", "cli", "bin", "rendip.js");
function rendip(args, options = {}) {
  const started = Date.now();
  const result = spawnSync(process.execPath, [launcher, ...args], { cwd: repo, env, encoding: "utf8", timeout: 60_000, ...options });
  console.log(`rendip ${args.join(" ")} -> ${result.status} (${Date.now() - started} ms)`);
  assert.doesNotMatch(result.stdout + result.stderr, /Traceback/);
  return result;
}

const started = Date.now();
const map = rendip(["map", "."]);
assert.ok(Date.now() - started < 10_000, "the first command is slow: the installation did not open the program once");
assert.equal(map.status, 0, map.stderr);
assert.match(map.stdout, /FastAPI/);
assert.ok(fs.existsSync(path.join(repo, ".rendip", "system-map.json")));
assert.match(rendip(["--help"]).stdout, /harness/);

const account = rendip(["whoami"]);
assert.equal(account.status, 1);
assert.match(account.stdout + account.stderr, /rendip login/);

// The hook that `harness connect` installs runs the program as `<program> -m rendip_walpole.harness_turn <id>`.
const hook = rendip(["-m", "rendip_walpole.harness_turn", "no-such-harness"], { input: JSON.stringify({ last_assistant_message: "Done." }) });
assert.equal(hook.status, 0, hook.stderr);
assert.match(JSON.parse(hook.stdout).systemMessage, /Rendip/);

fs.rmSync(root, { recursive: true, force: true });
console.log("ok");
