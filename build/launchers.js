// Writes the launcher packages: node build/launchers.js <version> <out folder>
// The same launcher is published under each name. The program itself is in @rendip/cli-<platform>.
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const NAMES = { "@rendip/cli": "cli", "rendip": "rendip", "rendip-walpole": "rendip-walpole" };
const PLATFORMS = ["darwin-arm64", "darwin-x64", "linux-arm64", "linux-x64", "win32-x64"];

function manifest(name, version) {
  const bin = { rendip: "bin/rendip.js" };
  if (name === "rendip-walpole") bin["rendip-walpole"] = "bin/rendip.js";
  return {
    name,
    version,
    description: "The Rendip command line tool: map a repository, keep your team's decisions, check what your AI agent wrote.",
    keywords: ["rendip", "cli", "ai-agents", "claude-code", "system-map", "architecture", "developer-tools"],
    homepage: "https://rendip.app",
    repository: { type: "git", url: "git+https://github.com/Rendip-AI/rendip.git" },
    bin,
    files: ["bin/", "README.md"],
    scripts: { postinstall: "node bin/warm.js" },
    engines: { node: ">=18" },
    optionalDependencies: Object.fromEntries(PLATFORMS.map((platform) => [`@rendip/cli-${platform}`, version])),
    publishConfig: { access: "public" },
  };
}

function write(version, out) {
  const root = path.join(__dirname, "..");
  for (const [name, folder] of Object.entries(NAMES)) {
    const target = path.join(out, folder);
    fs.rmSync(target, { recursive: true, force: true });
    fs.cpSync(path.join(root, "launcher"), target, { recursive: true });
    fs.writeFileSync(path.join(target, "package.json"), JSON.stringify(manifest(name, version), null, 2) + "\n");
  }
}

module.exports = { NAMES, PLATFORMS, manifest };
if (require.main === module) write(process.argv[2], path.resolve(process.argv[3]));
