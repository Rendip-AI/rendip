"""Builds the npm package of the platform this runs on: python build/build.py <version> <out folder>"""

import json
import platform
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).parent
SYSTEMS = {"darwin": "darwin", "linux": "linux", "win32": "win32"}
MACHINES = {"arm64": "arm64", "aarch64": "arm64", "x86_64": "x64", "amd64": "x64"}


def without_links(program: Path) -> None:
    """npm leaves symbolic links out of a package, so each link becomes the file it points to. On macOS the Python
    library then exists once, at the place the program loads it from, and its framework folder is not needed."""
    for link in [path for path in program.rglob("*") if path.is_symlink()]:
        target = link.resolve()
        link.unlink()
        if target.is_file():
            shutil.copy2(target, link)
    for framework in program.rglob("Python.framework"):
        shutil.rmtree(framework)
    if left := [str(path) for path in program.rglob("*") if path.is_symlink()]:
        raise SystemExit(f"links left in the package: {left}")


def main(version: str, out: Path) -> None:
    system, machine = SYSTEMS[sys.platform], MACHINES[platform.machine().lower()]
    name = f"cli-{system}-{machine}"
    package, work = out / name, out / "work"
    shutil.rmtree(package, ignore_errors=True)
    subprocess.run([sys.executable, "-m", "PyInstaller", "--noconfirm", "--clean", "--onedir", "--console", "--name", "rendip",
                    "--collect-submodules", "rendip_walpole", "--copy-metadata", "rendip-walpole", "--copy-metadata", "mcp",
                    "--distpath", str(package), "--workpath", str(work), "--specpath", str(work), str(HERE / "entry.py")], check=True)
    without_links(package / "rendip")
    manifest = {
        "name": f"@rendip/{name}", "version": version,
        "description": f"The Rendip command line tool for {system} {machine}. Installed by @rendip/cli.",
        "homepage": "https://rendip.app", "os": [system], "cpu": [machine], "files": ["rendip/"],
        "publishConfig": {"access": "public"},
    }
    if system == "linux":
        manifest["libc"] = ["glibc"]
    (package / "package.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    (package / "README.md").write_text(f"# @rendip/{name}\n\nInstalled by [@rendip/cli](https://www.npmjs.com/package/@rendip/cli). "
                                       "Do not install it yourself.\n", encoding="utf-8")


if __name__ == "__main__":
    main(sys.argv[1], Path(sys.argv[2]).resolve())
