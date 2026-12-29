<p align="center">
  <a href="https://rendip.app"><img src="https://docs.rendip.app/logo-large.png" width="112" alt="Rendip"></a>
</p>

<h1 align="center">Rendip</h1>

<p align="center">Your code shows what is there. Rendip keeps why.</p>

<p align="center">
  <a href="https://rendip.app">Website</a> ·
  <a href="https://docs.rendip.app/quickstart">Quickstart</a> ·
  <a href="https://docs.rendip.app/claude-code">Use with Claude Code</a> ·
  <a href="https://rendip.app/pricing">Pricing</a>
</p>

This is the command line tool of [Rendip](https://rendip.app). It maps your repository on your own machine, and it keeps your team's decisions where you and your coding agent can find them again.

## Install

```bash
npm install -g @rendip/cli
```

Or run it without installing:

```bash
npx rendip map
```

The program comes with the package, so you do not need Python. It runs on macOS, Linux (glibc) and Windows. On other systems use Python: `pipx install rendip-walpole`.

## What you get with a Rendip account

[![Rendip](https://rendip.app/brand/share.jpg)](https://rendip.app)

Open today: a web workspace for projects, decisions and documents, this command line tool, and an MCP server that Claude Code, Cursor and other clients can connect to.

In development: the line that takes an issue to a reviewed pull request. We run it on our own repositories; it is not open on the plans yet.

Plans start at $20 a month for up to 3 people, with a 3-day trial. [See how it works](https://rendip.app) or [compare plans](https://rendip.app/pricing).

## Try it without an account

```bash
cd your-repo
rendip map
```

`map` lists the services, data stores, endpoints and pages it finds in the code, and shows what changed since the last run. It runs locally, calls no language model and does not upload your code.

## With an account

```bash
rendip login
rendip capture "We keep sessions in Postgres"
rendip recall "sessions"
rendip harness connect
```

After `rendip harness connect`, each time Claude Code finishes in that folder its answer goes through the checks of your harness. Your request and the final answer are sent to Rendip and not stored. Files and commands are not sent. Install with `npm install -g` before you use it, because the hook needs the program to stay in place.

All commands: [docs.rendip.app/cli](https://docs.rendip.app/cli)
