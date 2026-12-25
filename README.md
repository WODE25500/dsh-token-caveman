# dsh-token-caveman

[![CI](https://github.com/WODE25500/dsh-token-caveman/actions/workflows/ci.yml/badge.svg)](https://github.com/WODE25500/dsh-token-caveman/actions/workflows/ci.yml)

**dsh-token-caveman** is a DeepSeek Harness (DSH) skill that makes agent replies shorter without dropping required information.

It enforces answer-first, direct prose so recurring throat-clearing and repetition do not consume output tokens. It changes style, not substance.

Part of [dsh-token-skills](https://github.com/WODE25500/dsh-token-skills), alongside handoff, rtk, and headroom.

## Install

This package is not published to npm. Install the fixed `v0.1.1` release from GitHub.

### DSH Desktop

1. Open **Plugins → Add plugin**.
2. Add this repository or a local checkout instead of the unpublished npm name.
3. Make sure `dsh-token-caveman` is enabled in the Desktop profile.
4. Start a new session.

### Command line

Requires DSH and `pnpm` on `PATH`. Use the profile you actually run:

```powershell
dsh plugin --profile desktop add https://codeload.github.com/WODE25500/dsh-token-caveman/tar.gz/refs/tags/v0.1.1
```

`desktop` and `web` are separate profiles. Installing into one does not enable the skill in the other.

After installing, start a new session and invoke `dsh-token-caveman`.

### Verify the install

```powershell
dsh --profile desktop --dump-config | Select-String "token-caveman|skill-filesystem"
```

The composed configuration should contain:

- `token-caveman-skill-filesystem`
- `providerName: token-caveman-plugin`
- a `bundledSkillDir` entry

## Troubleshooting

**`Unexpected token` during installation:** use `v0.1.1` or newer. Older archives contained a UTF-8 BOM in `package.json`.

**Install succeeds but the skill is absent:** confirm the plugin is enabled in the profile you run, then start a new session. DSH does not scan package-local `skills/` directories unless the bundle registers a skill provider.

## Upstream

Inspired by [skill-caveman](https://www.npmjs.com/package/skill-caveman). This repository is the DSH adaptation.

## License

MIT
