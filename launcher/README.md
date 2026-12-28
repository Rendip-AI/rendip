# Rendip

The command line tool of [Rendip](https://rendip.app). It maps your repository on your own machine, keeps your team's ideas and decisions, and checks what your AI agent wrote against your own rules.

## Install

```bash
npm install -g @rendip/cli
```

Or run it without installing:

```bash
npx rendip map
```

The program comes with the package, so you do not need Python. It runs on macOS, Linux (glibc) and Windows. On other systems use Python: `pipx install rendip-walpole`.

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
