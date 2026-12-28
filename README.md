# Rendip for npm

Packaging of the [Rendip](https://rendip.app) command line tool for npm. The program is built from [rendip-walpole](https://pypi.org/project/rendip-walpole/) on PyPI, so people can use it without Python.

**Not on npm yet.** Until it is, install with `pipx install rendip-walpole`.

- `build/build.py` builds the program for the platform it runs on.
- `build/launchers.js` writes the small packages that start it.
- `test/` checks the launcher and a real installation.
- `.github/workflows/release.yml` does this on macOS, Linux and Windows.

Documentation: [docs.rendip.app/cli](https://docs.rendip.app/cli)
