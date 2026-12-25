<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project rules

These apply to everyone working in this repository, people and AI agents alike.

## Code

- Page files stay under about 100 lines, components under about 150. Files in `src/content/` are exempt: they hold text and data, and the privacy policy alone is over 400 lines per language.
- One component does one job and has a clear name.
- If the same thing is used twice, it becomes a shared component.
- Comments explain why, not what.
- Use `'use client'` only when a component really needs the browser.
- Don't add a dependency or an outside service without asking a maintainer first.
- Changes to the privacy policy wording need the Data Protection Officer's approval before they are merged.

## Where things go

```text
src/
  app/            routes only; each page puts sections together
  components/
    ui/           small reusable parts: Button, Card, IconCard, LinkCard, Badge, Avatar,
                  IconTile, Divider, CopyButton
    layout/       what every page shares: SiteNav, Footer, ThemeToggle, PageHero, Section, Glow
    sections/     the parts of each page, one folder per page; PeopleList and
                  OfficialDetails are used by more than one page
    privacy/      the consent banner and the policy page
  content/        all text and data: organisation, people, navigation, emails,
                  one file per page, and the privacy policy in privacy/
  lib/            small helpers: cn (class names), theme, privacy choices, Sentry
                  loading, mailto
```

Changing a text or adding a team member should mean editing one file in `src/content/`.

## Before opening a pull request

```sh
bun run format:check
bun run lint
bun run typecheck
bun run build
bun run snapshots
```

CI runs the same checks. After a build, `node scripts/js-size.mjs` prints how much JavaScript each page loads and fails if a page is over the budget set in that file. CI runs it too.

Bun's version is set in two places that must match: `packageManager` in `package.json` and `BUN_IMAGE` in the `Dockerfile`. Write `bun.lock` with that version, because a lockfile from another Bun version has broken CI before.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
