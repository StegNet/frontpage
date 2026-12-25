# StegNet frontpage

The public website of Udruga za digitalne tehnologije StegNet, at
[stegnet.com](https://stegnet.com).

It is a static site. [Next.js](https://nextjs.org) builds plain HTML, CSS and
JavaScript into `out/`, and [Caddy](https://caddyserver.com) serves those files
from a small Docker image. There is no server code and no database.

Built with Next.js 16 (App Router, static export), React 19, TypeScript,
Tailwind CSS v4 and [Bun](https://bun.sh). Errors are reported to Sentry, but
only for visitors who agree to it.

## Getting started

You need:

- Bun 1.3.14 (see [Bun version](#bun-version) for why the exact version matters)
- Node.js 22 or newer, which the type check, the tests and one script run on
- Git

```sh
git clone https://github.com/StegNet/frontpage.git
cd frontpage
bun install
bun dev
```

Open <http://localhost:3000>. The page updates as you save files. You don't
need any environment variables for local work.

Before you write code, read [AGENTS.md](AGENTS.md). It holds the project rules,
and it explains why this version of Next.js may not behave the way you remember.

On Windows, see [Line endings](#line-endings-on-windows) if the format check
fails on a fresh clone.

## Where things are

```text
src/
  app/            one folder per route; a page file only puts sections together
  components/
    ui/           small reusable parts: Button, Card, Badge, Avatar, ...
    layout/       what every page shares: SiteNav, Footer, PageHero, Section, ...
    sections/     the parts of each page, one folder per page
    privacy/      the consent banner and the policy page
  content/        all text and data
  lib/            small helpers: theme, privacy choices, Sentry loading
snapshots/        Playwright tests and the screenshots they take
scripts/          js-size.mjs, the JavaScript size check, and precompress.mjs,
                  which the image build runs to make Brotli and gzip copies
Caddyfile         how the built site is served, including security headers
Dockerfile        builds the site and packs it with Caddy
```

The text and data in `src/content/`:

| File                 | What it holds                                          |
| -------------------- | ------------------------------------------------------ |
| `organisation.ts`    | Name, address, OIB, registry number, email addresses   |
| `people.ts`          | Leadership and team members                            |
| `navigation.ts`      | The list of pages, read by the nav, footer and sitemap |
| `emails.ts`          | Subjects and outlines for the ready-made emails        |
| `home.ts`            | Home page text, and the site's title and description   |
| `about.ts`           | About page text                                        |
| `contact.ts`         | Contact page text                                      |
| `not-found.ts`       | 404 page text                                          |
| `privacy/en.tsx`     | The privacy policy in English                          |
| `privacy/hr.tsx`     | The privacy policy in Croatian                         |
| `privacy/policy.ts`  | The policy's version and date                          |
| `privacy/choices.ts` | The consent banner's text                              |

## Common tasks

### Change a text

Find it in the table above and edit that file. Nothing else needs to change.

### Add or remove a team member

Edit `src/content/people.ts`. Each person has a `name`, `initials` (shown in
the round avatar), a list of `roles` and a Croatian `title`. People in
`leadership` are authorised to represent the association; everyone else goes in
`team`. The home and about pages both read these lists.

### Add a page

1. Create `src/app/<name>/page.tsx`. Keep it short: metadata and a list of
   sections.
2. Put the page's sections in `src/components/sections/<name>/` and its text in
   `src/content/<name>.ts`. `src/app/contact/page.tsx` is a good one to copy.
3. Add the page to `pages` in `src/content/navigation.ts`. That puts it in the
   nav, the footer and the sitemap, depending on the flags you set.
4. Add it to the `pages` list in `snapshots/pages.spec.ts` so it gets
   screenshots.

### Change the privacy policy

The policy is legal text. A change to its wording needs the Data Protection
Officer's approval before it is merged.

- Edit both `src/content/privacy/en.tsx` and `src/content/privacy/hr.tsx`. They
  must keep the same sections; a test checks this.
- Update `policyVersion` and `effective` in `src/content/privacy/policy.ts`.
- If the change affects what visitors consent to, also raise `VERSION` in
  `src/lib/privacy-choices.ts`. Every visitor is then asked again.

### Change colours, fonts or spacing

Design tokens and the few custom utilities (`enter`, `reveal`, `link`) are in
`src/app/globals.css`.

## How the site works

**Static export.** `output: 'export'` in `next.config.ts` makes `bun run build`
write the whole site to `out/`. Nothing runs on a server, so features that need
one (API routes, server actions, image optimisation) are not available.

**Theme.** `src/lib/theme.ts` reads and stores the visitor's choice of light,
dark or system under the `theme` key in local storage. A small inline script in
`src/app/layout.tsx` applies it before the page is drawn, so there is no flash.

**Privacy and Sentry.** Nothing is sent to Sentry until the visitor says yes.

- The banner in `src/components/privacy/` stores the answer under
  `privacy-choices` in local storage.
- `src/lib/monitoring.ts` downloads the Sentry code only after a yes, and
  switches it off again as soon as the answer changes to no.
- The `Content-Security-Policy` header in the `Caddyfile` lets the browser
  connect only to the site itself and to Sentry's EU endpoint.

If you change any of this, the privacy policy probably has to change with it.

**Environments.** One build serves every environment. The Sentry environment is
worked out in the browser from the hostname: `staging.*` is staging,
`localhost` is development, anything else is production.

## Checks

Run these before you open a pull request. CI runs the same ones.

```sh
bun run format:check   # Prettier; `bun run format` fixes what it finds
bun run lint           # ESLint
bun run typecheck      # TypeScript
bun run build          # writes the site to out/
bun run snapshots      # Playwright tests, against the build in out/
node scripts/js-size.mjs
```

The last one prints how much JavaScript each page loads on a first visit and
fails if a page is over the budget set at the top of the script.

## Tests and screenshots

The tests are in `snapshots/` and run with Playwright against the built site,
on a desktop and a phone-sized screen.

```sh
bunx playwright install chromium   # once
bun run build
bun run snapshots
```

Besides testing behaviour, `pages.spec.ts` takes a screenshot of every page and
of each section, in light and dark, into `snapshots/out/`. In CI those are
uploaded to [Sentry Snapshots](https://docs.sentry.io/product/snapshots/),
which compares them with the base branch and adds a **Snapshot Testing** check
to the pull request. When a pull request changes how something looks, someone
has to look at the difference in Sentry and approve it.

Screenshots are matched by file name. A section's screenshot is named after its
`aria-labelledby` or `aria-label`, so renaming those shows up in Sentry as a
removed and an added screenshot.

`snapshots/out/` is not cleared between runs. Delete it if you want to be sure
it only holds screenshots from the current build.

## Environment variables

None are needed to develop. Put local values in `.env.local`, which git ignores.

| Variable                  | Used for                                             |
| ------------------------- | ---------------------------------------------------- |
| `NEXT_PUBLIC_SENTRY_DSN`  | Where Sentry reports go. Without it nothing is sent. |
| `NEXT_PUBLIC_APP_VERSION` | The version shown in the footer. Set by the build.   |
| `NEXT_PUBLIC_COMMIT_SHA`  | The commit shown in the footer. Set by the build.    |
| `SENTRY_AUTH_TOKEN`       | Lets a release build upload source maps. CI only.    |

The `NEXT_PUBLIC_` values are read at build time and end up in the JavaScript
sent to browsers, so never put a secret in one.

## Docker

The production image builds the site and serves it with Caddy on port 8080, as
a non-root user. TLS is handled upstream by Traefik.

```sh
docker build -t stegnet-frontpage .
docker run --rm -p 8080:8080 stegnet-frontpage
```

A release build also passes the version, the commit, the Sentry address and the
Sentry token:

```sh
docker build \
  --build-arg VERSION=1.2.3 \
  --build-arg COMMIT_SHA="$(git rev-parse HEAD)" \
  --build-arg NEXT_PUBLIC_SENTRY_DSN="$NEXT_PUBLIC_SENTRY_DSN" \
  --secret id=SENTRY_AUTH_TOKEN,env=SENTRY_AUTH_TOKEN \
  -t stegnet-frontpage .
```

The Dockerfile also has a `dev` stage, for running `bun dev` in a container
with the dependencies already installed. Mount your checkout over the app
folder and keep the container's own `node_modules`:

```sh
docker build --target dev -t stegnet-frontpage-dev .
docker run --rm -p 3000:3000 \
  -v "$PWD:/usr/src/app" -v /usr/src/app/node_modules \
  stegnet-frontpage-dev
```

## Release and deploy

A release is a git tag. Pushing a `vX.Y.Z` tag starts
`.github/workflows/publish-image.yml`, which:

1. builds the image with the version and commit in it, and creates the Sentry
   release with source maps,
2. pushes `ghcr.io/stegnet/frontpage:<version>` and `:latest` to GHCR,
3. creates the GitHub release and records the deploy in Sentry.

```sh
git tag v1.2.3
git push origin v1.2.3
```

Portainer pulls the new image from GHCR and Caddy serves it behind Traefik.
`docker-compose.prod.yml` holds the service definition with its Traefik labels.

## Bun version

Bun's version is set in two places that must match: `packageManager` in
`package.json` and `BUN_IMAGE` in the `Dockerfile`. CI fails if they differ.

Use that same version when you change dependencies. A `bun.lock` written by
another Bun version has broken CI before.

## Line endings on Windows

`.gitattributes` keeps every file on LF. A clone made before it was added may
still have CRLF files, which makes `bun run format:check` fail. Refresh it once:

```sh
git stash              # only if you have uncommitted changes
git rm -r --cached -q .
git reset --hard       # rewrites files with LF; discards uncommitted changes
git stash pop          # only if you stashed
```

Or make a fresh clone.
