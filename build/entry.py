"""Entry point of the standalone program.

The CLI starts some of its own modules as `<python> -m rendip_walpole.<module>` (for example the Claude Code hook that
`rendip harness connect` installs). In the standalone program `sys.executable` is this program, so it accepts `-m` too."""

import os
import runpy
import sys

PACKAGE = "rendip_walpole."


def main() -> None:
    os.environ.setdefault("RENDIP_NO_UPDATE_CHECK", "1")  # updates come from npm, the CLI would point to PyPI
    if len(sys.argv) > 2 and sys.argv[1] == "-m" and sys.argv[2].startswith(PACKAGE):
        module = sys.argv[2]
        sys.argv = [module, *sys.argv[3:]]
        runpy.run_module(module, run_name="__main__", alter_sys=True)
        return
    from rendip_walpole.main import run

    run()


if __name__ == "__main__":
    main()
