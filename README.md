<p align="center">
  <a href="https://rendip.app"><img src="https://docs.rendip.app/logo-large.png" width="112" alt="Rendip"></a>
</p>

<h1 align="center">Rendip</h1>

[Rendip](https://rendip.app) keeps the ideas and decisions behind your project, so you and your coding agent can find them again. This repository is the public home of its command line tool and its MCP server.

## Command line tool

```bash
pipx install rendip-walpole
```

`rendip map` reads a repository on your own machine and lists the services, data stores and endpoints it recognizes. It needs no account and does not upload your code. With a Rendip account, `rendip capture` saves a decision and `rendip recall` finds it again.

[Command reference](https://docs.rendip.app/cli) · [rendip-walpole on PyPI](https://pypi.org/project/rendip-walpole/)

## MCP server

Claude Code, Codex, Cursor, VS Code and Gemini CLI can search the same history and save to it. The server is hosted, so there is nothing to run yourself. You need a [Rendip account](https://rendip.app/pricing) and an API key, which `rendip login` creates.

```bash
claude mcp add --transport http --scope user rendip https://api.rendip.app/mcp \
  --header "Authorization: Bearer $RENDIP_API_KEY"
```

[Setup for each client](https://docs.rendip.app/mcp-clients) · [All tools](https://docs.rendip.app/api-reference)

## What is in this repository

The code here packages the command line tool for npm, so people can use it without Python. **It is not on npm yet.** Until it is, install with `pipx`.

- `build/build.py` builds the program for the platform it runs on.
- `build/launchers.js` writes the small packages that start it.
- `test/` checks the launcher and a real installation.
- `server.json` describes the MCP server for the [MCP Registry](https://registry.modelcontextprotocol.io).

Questions and problems: [open an issue](https://github.com/Rendip-AI/rendip/issues) or write to hello@rendip.app.
