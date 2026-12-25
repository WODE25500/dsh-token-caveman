# Changelog

## 0.1.1 (2026-12-25)

### Fixed

- Removed UTF-8 BOMs that made Node's `JSON.parse` reject `package.json` during DSH installation.
- Registered the bundled skill through an enabled `@deepseek-ai/dsh-skill-filesystem` provider, so `skills/caveman/SKILL.md` is discovered after installation.
- Added LF line-ending enforcement, a package-manifest guard, and a bundle-registration test.

### Changed

- Installation instructions now use the fixed GitHub release because this package is not published to npm.
- Added CI checks on Linux and Windows with Node 22 and Node 24.

## 0.1.0 (2026-08-30)
- Initial release: dsh-token-caveman dsh skill.

### Added
- One bundled skill (skills/caveman/SKILL.md) with lifecycle metadata (source, whenToUse, retire_when).
- dsh.bundle manifest + cordis patch + minimal plugin entry.
- Dependency-free smoke test (scripts/check-skills.mjs).
- Bilingual README (en/zh) + MIT license.
