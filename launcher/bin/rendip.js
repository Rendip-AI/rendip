#!/usr/bin/env node
// Starts the program that npm installed for this platform.
"use strict";

const { spawn } = require("node:child_process");
const path = require("node:path");

const platform = `${process.platform}-${process.arch}`;

function programPath() {
  const manifest = require.resolve(`@rendip/cli-${platform}/package.json`);
  return path.join(path.dirname(manifest), "rendip", process.platform === "win32" ? "rendip.exe" : "rendip");
}

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

function launch(program, args) {
  const child = spawn(program, args, { stdio: "inherit" });
  // Ctrl+C reaches the child from the terminal. The other signals may reach only this process.
  const handlers = {
    SIGINT: () => {},
    SIGTERM: () => child.kill("SIGTERM"),
    SIGHUP: () => child.kill("SIGHUP"),
  };
  for (const [signal, handler] of Object.entries(handlers)) process.on(signal, handler);
  child.on("error", (error) => fail(`rendip could not start: ${error.message}`));
  child.on("exit", (code, signal) => {
    for (const [name, handler] of Object.entries(handlers)) process.off(name, handler);
    if (signal) process.kill(process.pid, signal);
    else process.exitCode = code;
  });
}

let program;
try {
  program = programPath();
} catch {
  fail(
    `rendip has no program for ${platform} here. If your system is supported, reinstall without --omit=optional. ` +
      "Otherwise use Python: pipx install rendip-walpole",
  );
}
if (program) launch(program, process.argv.slice(2));
