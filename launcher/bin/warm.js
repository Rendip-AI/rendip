// macOS checks every library of a new program the first time it opens, which takes several seconds.
// Opening it once during the installation spares the first command that wait. A failure here changes nothing.
"use strict";

const { spawnSync } = require("node:child_process");
const path = require("node:path");

if (process.platform === "darwin") {
  spawnSync(process.execPath, [path.join(__dirname, "rendip.js"), "--help"], { stdio: "ignore", timeout: 60_000 });
}
